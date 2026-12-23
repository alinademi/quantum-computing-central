"""Focused offline tests for the reference checker and fetch policy."""
import gzip
import io
import importlib.util
from pathlib import Path
import tempfile
import threading
import time
from subprocess import CompletedProcess
import unittest
from unittest.mock import MagicMock, patch

spec = importlib.util.spec_from_file_location('check_ref', Path(__file__).with_name('check-ref.py'))
refs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refs)


class FetchPolicy(unittest.TestCase):
    def response(self, status=200, body=b'<h2 id="topic">Topic</h2>', headers=b''):
        # Feed real HTTPResponse parsing with synthetic wire bytes only.
        wire = b'HTTP/1.1 %d Test\r\n' % status + headers + b'\r\n' + body
        sock = MagicMock()
        sock.makefile.return_value = io.BytesIO(wire)
        response = refs.http.client.HTTPResponse(sock)
        response.begin()
        conn = MagicMock()
        conn.getresponse.return_value = response
        return conn

    def test_rejected_picks_never_fetch(self):
        urls = [
            ('file:///synthetic/never-read', 'k', 'Topic'),
            ('https://example.org/unknown', 'unknown', 'Topic'),
            ('https://example.org/empty', 'k', '-'),
            ('https://example.org/excess', 'k', 'Topic'),
        ]
        picks = [dict(stop='s', key=key, part=part, link=url) for url, key, part in urls]
        picks.append(dict(stop='valid', key='k', part='Topic', link='https://example.org/read#topic'))
        with patch.object(refs, 'table', return_value=picks), patch.object(
                refs, 'beginner_reading', return_value=[]), patch.object(
                refs, 'get', return_value=b'<h2 id="topic">Topic</h2>') as get:
            problems = refs.check_picks('', {'k'}, True, None)
        self.assertEqual(len(problems), 4)
        get.assert_called_once_with('https://example.org/read')

    def test_direct_links_reject_before_get(self):
        picks = [{'where': 's', 'part': '', 'link': url} for url in (
            'file:///synthetic/never-read', 'https://@example.org/topic',
            'https://doi.org/10.1/example', 'https://example.org/')]
        with patch.object(refs, 'get') as get:
            self.assertEqual(len(refs.check_links(picks)), 4)
        get.assert_not_called()

    def test_bad_urls_never_open_or_start_worker(self):
        for url in ('file:///synthetic', 'http://example.org/topic', 'https://@example.org/topic',
                    'https://user:secret@example.org/topic', 'https://localhost/topic',
                    'https://x.local/topic', 'https://127.0.0.1/topic', 'https://[::1]/topic',
                    'https://example.org:444/topic', 'https://example.org:bad/topic',
                    'https://example.org\n/topic', 'https://example.org%40evil.example/topic',
                    'https://example.org\\evil.example/topic'):
            with self.subTest(url=url), patch.object(refs, 'open_https') as open_https, patch.object(
                    refs.subprocess, 'run') as run:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.fetch_url(url)
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.get(url)
                open_https.assert_not_called()
                run.assert_not_called()

    def address(self, ip):
        v6 = ':' in ip
        return (refs.socket.AF_INET6 if v6 else refs.socket.AF_INET, refs.socket.SOCK_STREAM,
                refs.socket.IPPROTO_TCP, '', (ip, 443, 0, 0) if v6 else (ip, 443))

    def test_private_mixed_dns_never_connects(self):
        for ip in ('127.1.2.3', '10.0.0.1', '169.254.169.254', '100.64.0.1', '::1',
                   '::ffff:192.168.0.1', 'fc00::1', '224.0.0.1', '64:ff9b::7f00:1'):
            with self.subTest(ip=ip), patch.object(refs.socket, 'getaddrinfo',
                    return_value=[self.address('8.8.8.8'), self.address(ip)]), patch.object(
                    refs.socket, 'socket') as connect:
                with self.assertRaisesRegex(refs.urllib.error.URLError, 'non-public'):
                    refs.fetch_url('https://example.org/topic')
                connect.assert_not_called()

    def test_connection_pins_dns_and_retains_tls_name(self):
        addr = self.address('8.8.8.8')
        with patch.object(refs.socket, 'getaddrinfo', return_value=[addr]) as dns, patch.object(
                refs.socket, 'socket') as create, patch.object(refs.ssl, 'create_default_context') as context, patch.object(
                refs.http.client, 'HTTPSConnection') as https:
            conn = refs.open_https(refs.safe_url('https://example.org/read?x=y#topic'))
        dns.assert_called_once_with('example.org', 443, type=refs.socket.SOCK_STREAM, proto=refs.socket.IPPROTO_TCP)
        create.return_value.connect.assert_called_once_with(addr[-1])
        context.return_value.wrap_socket.assert_called_once_with(create.return_value, server_hostname='example.org')
        self.assertIs(conn.sock, context.return_value.wrap_socket.return_value)
        https.return_value.request.assert_called_once_with('GET', '/read?x=y', headers=refs.UA)

    def test_a_timeout_is_tried_once_more_and_nothing_else_is(self):
        timed_out = (b'{"reason":"fetch failed (TimeoutError)"}',
                     b'{"reason":"could not establish verified HTTPS connection (TimeoutError)"}')
        ok = CompletedProcess([], 0, b'Topic', b'')
        for error in timed_out:
            fail = CompletedProcess([], 1, b'', error)
            with self.subTest(error=error):
                with patch.object(refs.subprocess, 'run', side_effect=[fail, ok]):
                    self.assertEqual(refs.get('https://example.org/slow'), b'Topic')
                with patch.object(refs.subprocess, 'run', side_effect=[fail, fail, ok]) as run:
                    with self.assertRaisesRegex(refs.urllib.error.URLError, 'TimeoutError'):
                        refs.get('https://example.org/dead')
                    self.assertEqual(run.call_count, 2)
        # The arXiv API lookup has its own retries and time budget.
        with patch.object(refs.subprocess, 'run', side_effect=[CompletedProcess([], 1, b'', timed_out[0]), ok]) as run, \
                patch.object(refs, 'PACE', {'export.arxiv.org': 0}), \
                patch.object(refs, 'pace_locks', {'export.arxiv.org': threading.Lock()}), \
                patch.object(refs, 'last_start', {}):  # a fake clock test leaves its time there
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'TimeoutError'):
                refs.get('https://export.arxiv.org/api/query?id_list=1')
            self.assertEqual(run.call_count, 1)
        for error in (b'{"status":404}', b'{"reason":"could not establish verified HTTPS connection (certificate check failed: x)"}',
                      b'{"reason":"empty response"}'):
            with self.subTest(error=error), patch.object(
                    refs.subprocess, 'run', side_effect=[CompletedProcess([], 1, b'', error), ok]) as run:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.get('https://example.org/read')
                self.assertEqual(run.call_count, 1)

    def test_a_failed_connection_says_why(self):
        bad = refs.ssl.SSLCertVerificationError()
        bad.verify_message = 'unable to get local issuer certificate'
        for errors, why in (
                ([bad], 'certificate check failed: unable to get local issuer certificate'),
                ([TimeoutError()], 'TimeoutError'),
                # A certificate answer counts over a second address that does not connect.
                ([bad, OSError()], 'certificate check failed: unable to get local issuer certificate')):
            addresses = [self.address('8.8.8.8'), self.address('8.8.4.4')][:len(errors)]
            with self.subTest(why=why), patch.object(refs.socket, 'getaddrinfo', return_value=addresses), patch.object(
                    refs.socket, 'socket'), patch.object(refs.ssl, 'create_default_context') as context:
                context.return_value.wrap_socket.side_effect = errors
                with self.assertRaisesRegex(refs.urllib.error.URLError,
                                            f'could not establish verified HTTPS connection \\({why}\\)'):
                    refs.open_https(refs.safe_url('https://example.org/read'))

    def test_only_the_arxiv_api_gets_a_long_socket_timeout(self):
        # The live API took 8 to 13 s for new queries tonight, and over 15 s at times.
        for link, seconds in (('https://export.arxiv.org/api/query?id_list=1', 60), ('https://example.org/a', 15)):
            with patch.object(refs.socket, 'getaddrinfo', return_value=[self.address('8.8.8.8')]), patch.object(
                    refs.socket, 'socket') as create, patch.object(refs.ssl, 'create_default_context'), patch.object(
                    refs.http.client, 'HTTPSConnection') as https:
                refs.open_https(refs.safe_url(link))
            create.return_value.settimeout.assert_called_once_with(seconds)
            self.assertEqual(https.call_args.kwargs['timeout'], seconds)

    def test_redirect_policy_and_limits(self):
        for target in (b'http://example.org/read', b'https://@example.org/read',
                       b'https://localhost/read', b'file:///synthetic'):
            with self.subTest(target=target), patch.object(refs, 'open_https',
                    return_value=self.response(302, b'', b'Location: ' + target + b'\r\n')) as open_https:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.fetch_url('https://example.org/start')
                self.assertEqual(open_https.call_count, 1)
        with patch.object(refs, 'open_https', side_effect=[
                self.response(302, b'', b'Location: /read\r\n'), self.response()]) as open_https:
            self.assertIn(b'id="topic"', refs.fetch_url('https://example.org/start'))
            self.assertEqual(open_https.call_args.args[0].path, '/read')
        with patch.object(refs, 'open_https', side_effect=lambda url:
                self.response(302, b'', b'Location: /loop\r\n')) as open_https:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'redirect limit'):
                refs.fetch_url('https://example.org/start')
            self.assertEqual(open_https.call_count, refs.MAX_REDIRECTS + 1)
        # A new public-looking name on a redirect must undergo DNS validation too.
        first = self.response(302, b'', b'Location: https://other.example/read\r\n')
        real_open = refs.open_https
        with patch.object(refs, 'open_https', side_effect=lambda u: first if u.hostname == 'example.org' else real_open(u)), patch.object(
                refs.socket, 'getaddrinfo', return_value=[self.address('127.0.0.1')]) as dns, patch.object(
                refs.socket, 'socket') as connect:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'non-public'):
                refs.fetch_url('https://example.org/start')
            dns.assert_called_once_with('other.example', 443, type=refs.socket.SOCK_STREAM, proto=refs.socket.IPPROTO_TCP)
            connect.assert_not_called()

    def test_retry_budget_and_normal_retry(self):
        for delay in (b'86400', b'-1', b'not-a-date'):
            with self.subTest(delay=delay), patch.object(refs, 'open_https',
                    return_value=self.response(429, b'', b'Retry-After: ' + delay + b'\r\n')) as open_https, patch.object(
                    refs.time, 'sleep') as sleep:
                with self.assertRaisesRegex(refs.urllib.error.URLError, 'retry budget'):
                    refs.fetch_url('https://example.org/read')
                sleep.assert_not_called()
                self.assertEqual(open_https.call_count, 1)
        with patch.object(refs, 'open_https', side_effect=[
                self.response(429, b'', b'Retry-After: 2\r\n'), self.response()]), patch.object(
                refs.time, 'sleep') as sleep:
            self.assertIn(b'Topic', refs.fetch_url('https://example.org/read'))
            sleep.assert_called_once_with(2)
        with patch.object(refs, 'open_https', side_effect=lambda url:
                self.response(429, b'', b'Retry-After: 0\r\n')) as open_https, patch.object(refs.time, 'sleep'):
            with self.assertRaises(refs.urllib.error.HTTPError) as e:
                refs.fetch_url('https://example.org/read')
            self.assertEqual(e.exception.code, 429)
            self.assertEqual(open_https.call_count, refs.MAX_TRIES)

    def test_a_503_is_retried_like_a_429_and_a_lasting_one_fails(self):
        url = 'https://example.org/read'
        with patch.object(refs, 'open_https', side_effect=[self.response(503, b''), self.response(503, b''),
                self.response()]), patch.object(refs.time, 'sleep') as sleep:
            self.assertIn(b'Topic', refs.fetch_url(url))
            self.assertEqual([c.args[0] for c in sleep.call_args_list], [1, 2])
        with patch.object(refs, 'open_https', side_effect=lambda u: self.response(503, b'')) as open_https, \
                patch.object(refs.time, 'sleep') as sleep:
            with self.assertRaises(refs.urllib.error.HTTPError) as e:
                refs.fetch_url(url)
            self.assertEqual((e.exception.code, open_https.call_count), (503, refs.MAX_TRIES))
            self.assertEqual(sum(c.args[0] for c in sleep.call_args_list), 15)
        with patch.object(refs, 'open_https', return_value=self.response(503, b'', b'Retry-After: 3600\r\n')), \
                patch.object(refs.time, 'sleep') as sleep:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'HTTP 503: Retry-After .* retry budget'):
                refs.fetch_url(url)
            sleep.assert_not_called()
        # arXiv hosts and the arXiv API keep their own limits: one request here.
        for link, tries in (('https://arxiv.org/pdf/2001.00550', 5), ('https://export.arxiv.org/api/query?id_list=1', 1)):
            with self.subTest(link), patch.object(refs, 'open_https', return_value=self.response(503, b'')) as open_https:
                with self.assertRaises(refs.urllib.error.HTTPError):
                    refs.fetch_url(link, tries)
                self.assertEqual(open_https.call_count, 1)

    def test_a_doi_service_that_does_not_answer_is_not_called_not_found(self):
        md = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| a | Article | 2020 | 10.1234/a | - | - | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
"""
        def status(code):
            return refs.urllib.error.HTTPError('u', code, 'HTTP status failure', {}, None)
        cases = [(status(c), f'a: DOI service did not answer (HTTP {c}); run again') for c in (429, 500, 503)]
        cases += [(refs.urllib.error.URLError('fetch failed (TimeoutError)'),
                   'a: DOI service did not answer (fetch failed (TimeoutError)); run again'),
                  (status(404), 'a: DOI not found (HTTP Error 404'),
                  (LookupError('Crossref returned missing or different DOI'), 'a: DOI not found (Crossref')]
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(md)
            for error, line in cases:
                with self.subTest(line=line), patch.object(refs, 'doi', side_effect=error), \
                        patch.object(refs, 'lesson_link_rows', return_value=[]), \
                        patch('sys.stdout', io.StringIO()) as out, patch('sys.stderr', io.StringIO()):
                    self.assertFalse(refs.check_file(str(path)))
                    self.assertIn(line, out.getvalue())
                    self.assertIn('1 problems', out.getvalue())

    def test_response_and_decompression_limits(self):
        with patch.object(refs, 'MAX_WIRE_BYTES', 64), patch.object(refs, 'MAX_DECODED_BYTES', 128):
            for body, headers, expected in (
                    (b'x' * 65, b'', 'response byte limit'),
                    (b'x', b'Content-Length: 65\r\n', 'response byte limit'),
                    (b'x', b'Content-Length: 12\r\n', 'incomplete response'),
                    (gzip.compress(b'x' * 129), b'', 'decoded response byte limit'),
                    (gzip.compress(b'x' * 80) + gzip.compress(b'y' * 80), b'', 'decoded response byte limit')):
                with self.subTest(expected=expected), patch.object(refs, 'open_https', return_value=self.response(200, body, headers)):
                    with self.assertRaisesRegex(refs.urllib.error.URLError, expected):
                        refs.fetch_url('https://example.org/read')
            with patch.object(refs, 'open_https', return_value=self.response(200, gzip.compress(b'Topic'))):
                self.assertEqual(refs.fetch_url('https://example.org/read'), b'Topic')

    def test_only_the_listed_large_files_get_a_larger_limit(self):
        large = 'https://example.org/big.pdf'
        with patch.object(refs, 'MAX_WIRE_BYTES', 64), patch.object(refs, 'LARGE_FILES', {large}), patch.object(
                refs, 'LARGE_WIRE_BYTES', 128):
            for headers in (b'', b'Content-Length: 100\r\n'):
                with patch.object(refs, 'open_https', return_value=self.response(200, b'x' * 100, headers)):
                    self.assertEqual(refs.fetch_url(large), b'x' * 100)
            for url, size in ((large, 129), ('https://example.org/other.pdf', 100), (large + '?v=2', 100)):
                with self.subTest(url=url, size=size), patch.object(
                        refs, 'open_https', return_value=self.response(200, b'x' * size)):
                    with self.assertRaisesRegex(refs.urllib.error.URLError, 'response byte limit'):
                        refs.fetch_url(url)
        # The listed files were 38.6 to 40.7 MB on 23 December 2026.
        self.assertEqual(refs.MAX_WIRE_BYTES, 32 * 1024 * 1024)
        self.assertTrue(40_729_675 < refs.LARGE_WIRE_BYTES <= refs.MAX_DECODED_BYTES)

    def test_unreadable_responses_fail_explicitly(self):
        for status, body, headers in ((204, b'', b''), (206, b'Partial', b'')):
            with patch.object(refs, 'open_https', return_value=self.response(status, body, headers)):
                with self.assertRaises(refs.urllib.error.HTTPError) as e:
                    refs.fetch_url('https://example.org/read')
                self.assertEqual(e.exception.code, status)
        for body, headers, message in (
                (b'', b'', 'empty response'),
                (gzip.compress(b''), b'', 'empty response'),
                (gzip.compress(b'Topic')[:-3], b'', 'invalid gzip'),
                (b'content', b'Content-Encoding: br\r\n', 'unsupported response encoding')):
            with patch.object(refs, 'open_https', return_value=self.response(200, body, headers)):
                with self.assertRaisesRegex(refs.urllib.error.URLError, message):
                    refs.fetch_url('https://example.org/read')

    def test_worker_rejects_unsafe_input_without_network(self):
        result = refs.subprocess.run([refs.sys.executable, str(Path(refs.__file__)), '--fetch-worker'],
                                     input=b'["file:///synthetic/never-read", 5]', capture_output=True,
                                     timeout=5)
        self.assertEqual(result.returncode, 1)
        self.assertEqual(result.stdout, b'')
        self.assertIn(b'no credentials', result.stderr)

    def test_worker_deadline_and_http_status(self):
        with patch.object(refs.subprocess, 'run', side_effect=refs.subprocess.TimeoutExpired('worker', 90)) as run:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'deadline'):
                refs.get('https://example.org/read')
            self.assertEqual(run.call_args.kwargs['timeout'], refs.FETCH_TIMEOUT)
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 1, b'', b'{"status":404}')):
            with self.assertRaises(refs.urllib.error.HTTPError) as e:
                refs.get('https://example.org/read')
            self.assertEqual(e.exception.code, 404)
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 0, b'Topic', b'')):
            self.assertEqual(refs.get('https://example.org/read'), b'Topic')


class ArxivFallback(unittest.TestCase):
    def test_api_denied_uses_official_metadata(self):
        denied = refs.urllib.error.HTTPError('https://export.arxiv.org', 403, 'Forbidden', {}, None)
        page = b'<meta name="citation_title" content="A &amp; B"><meta name="citation_arxiv_id" content="2001.00550"><meta name="citation_date" content="2020/01/02"><meta name="citation_author" content="Doe, Jane">'
        def fetch(url, tries=None):
            if 'export' in url:
                raise denied
            return page
        with patch.object(refs, 'get', side_effect=fetch) as get, patch.object(refs, 'time', FakeClock()), patch(
                'sys.stderr', io.StringIO()):
            self.assertEqual(refs.arxiv(['2001.00550'])['2001.00550'],
                             {'title': 'A & B', 'year': '2020', 'venue': 'arXiv', 'authors': 'Doe'})
            self.assertEqual(get.call_args.args[0], 'https://arxiv.org/abs/2001.00550')

    def test_datacite_fallback(self):
        denied = refs.urllib.error.HTTPError('https://api.crossref.org', 404, 'Not Found', {}, None)
        record = b'{"data":{"attributes":{"doi":"10.4230/lipics.icalp.2019.99","titles":[{"title":"Example"}],"publicationYear":2019,"creators":[{"familyName":"Doe"}],"publisher":"Dagstuhl"}}}'
        with patch.object(refs, 'get', side_effect=[denied, record]):
            self.assertEqual(refs.doi('10.4230/LIPIcs.ICALP.2019.99'),
                             {'title':'Example','year':'2019','authors':'Doe','venue':'Dagstuhl'})

    def test_wrong_identifier_fails_closed(self):
        page = b'<meta name="citation_title" content="Wrong"><meta name="citation_arxiv_id" content="2001.00551"><meta name="citation_date" content="2020/01/02">'
        with patch.object(refs, 'get', return_value=page):
            with self.assertRaisesRegex(LookupError, 'different identifier'):
                refs.arxiv_abstract('2001.00550')


class DoiTitleDiscrepancy(unittest.TestCase):
    def test_shen_metadata_typo_is_narrow(self):
        doi = '10.1145/146585.146613'
        printed = 'IP = PSPACE: Simplified Proof'
        self.assertFalse(refs.same_title('IP = SPACE', printed))
        self.assertTrue(refs.doi_title_matches(doi, 'IP = SPACE', printed))
        self.assertTrue(refs.doi_title_matches(doi, printed, printed))
        self.assertFalse(refs.doi_title_matches('10.1145/146585.146609', 'IP = SPACE', printed))
        self.assertFalse(refs.doi_title_matches(doi, 'Unrelated paper', printed))
        self.assertFalse(refs.doi_title_matches(doi, 'IP = SPACE', 'A different result'))


class CrossrefLimits(unittest.TestCase):
    def test_doi_lookups_one_at_a_time_and_paced(self):
        # Given several DOIs and Crossref's public pool: 5 requests/s, 1 at a time
        md = '\n## Sources\n\n| key | year | title | doi | arxiv |\n|---|---|---|---|---|\n' + ''.join(
            f'| k{i} | 2020 | T{i} | 10.1/{i} | - |\n' for i in range(4))
        lock, active, peak, starts = threading.Lock(), [0], [0], []
        def get(url):
            with lock:
                active[0] += 1; peak[0] = max(peak[0], active[0]); starts.append(time.monotonic())
            time.sleep(0.02)
            with lock: active[0] -= 1
            return b'{"message":{"DOI":"10.1/%s","title":["T%s"],"issued":{"date-parts":[[2020]]}}}' % (url[-1:].encode(), url[-1:].encode())
        with tempfile.TemporaryDirectory() as d, patch.object(refs, 'get', side_effect=get), \
                patch.object(refs, 'check_picks', return_value=[]), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                patch.object(refs, 'check_lesson_links', return_value=[]), patch.object(refs, 'check_inline_arxiv_sources', return_value=[]):
            path = Path(d, 'references.md'); path.write_text(md)
            # When the file is checked
            ok = refs.check_file(str(path))
        # Then every DOI passes, requests never overlap and start at least 0.2 s apart
        self.assertTrue(ok)
        self.assertEqual(peak[0], 1)
        self.assertGreaterEqual(min(b - a for a, b in zip(starts, starts[1:])), 0.199)


class FullReplayFinishes(unittest.TestCase):
    """#548: the full --links replay must not wait for all metadata before opening links."""
    MD = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
""" + ''.join(f'| k{i} | T{i} | 2020 | 10.1/{i} | - | https://example.org/good{i} | Research |\n' for i in range(3)) + \
        '| bad | Bad | 2020 | - | - | https://example.org/bad | Research |\n\n## Learn more\n| stop | key | part | link |\n|---|---|---|---|\n'

    def run_replay(self, results=None):
        lock, events = threading.Lock(), []
        def get(url):
            with lock: events.append(('start', url, time.monotonic()))
            time.sleep(0.15 if 'crossref' in url else 0.01)
            with lock: events.append(('end', url, time.monotonic()))
            if 'crossref' in url:
                n = url[-1:].encode()
                return b'{"message":{"DOI":"10.1/%s","title":["T%s"],"issued":{"date-parts":[[2020]]}}}' % (n, n)
            return b'<title>Access denied</title>' if url.endswith('/bad') else b'<h1>Topic</h1><p>Text</p>'
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(self.MD)
            out, err = io.StringIO(), io.StringIO()
            with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                    patch('sys.stdout', out), patch('sys.stderr', err):
                ok = refs.check_file(str(path), True, **({'results': results} if results else {}))
        return ok, events, out.getvalue(), err.getvalue()

    def test_links_open_while_doi_lookups_run(self):
        # Given three slow Crossref lookups and four registry links
        ok, events, out, _ = self.run_replay()
        # Then a link body is fetched before the last DOI lookup ends,
        # Crossref still sees one request at a time, and the same failure is reported
        last_doi_end = max(t for kind, url, t in events if kind == 'end' and 'crossref' in url)
        first_link_start = min(t for kind, url, t in events if kind == 'start' and 'example.org' in url)
        self.assertLess(first_link_start, last_doi_end)
        active = peak = 0
        for kind, url, _ in sorted((e for e in events if 'crossref' in e[1]), key=lambda e: e[2]):
            active += 1 if kind == 'start' else -1
            peak = max(peak, active)
        self.assertEqual(peak, 1)
        self.assertFalse(ok)
        self.assertIn('Sources > bad: possible access wall or error page (HTTP 200)', out)
        self.assertIn('1 problems', out)

    def test_progress_and_machine_readable_results(self):
        with tempfile.TemporaryDirectory() as d:
            results = Path(d, 'results.json')
            ok, _, _, err = self.run_replay(str(results))
            data = refs.json.loads(results.read_text())
        self.assertIn('DOI lookups 3/3', err)
        self.assertIn('link URLs 4/4', err)
        self.assertEqual((data['sources'], data['problems'], data['ok']), (4, 1, False))
        self.assertEqual(data['results'], [{'row': 'Sources > bad', 'link': 'https://example.org/bad',
                                            'phase': 'links', 'reason': 'possible access wall or error page (HTTP 200)'}])


class OfflineReferenceChecks(unittest.TestCase):
    def test_offline_never_fetches_metadata_or_bodies_but_checks_link_rules(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            docs = root / 'docs'
            docs.mkdir()
            (docs / 'curriculum.md').write_text('')
            path = docs / 'references.md'
            path.write_text("""# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| paper | Article | 2020 | 10.1234/paper | arXiv:2001.00550 | https://arxiv.org/abs/2001.00550 | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
| s | paper | Topic | https://arxiv.org/abs/2001.00550 |
""")
            links = [{'where': 's.mdx:1', 'file': 's.mdx', 'link': 'https://example.org/topic', 'kind': 'markdown'}]
            with patch.object(refs, 'doi') as doi, patch.object(refs, 'arxiv') as arxiv, patch.object(
                    refs, 'get') as get, patch.object(refs, 'lesson_link_rows', return_value=links):
                self.assertTrue(refs.check_file(str(path), offline=True))
                links[0]['link'] = 'https://doi.org/10.1234/paper'
                self.assertFalse(refs.check_file(str(path), offline=True))
                doi.assert_not_called()
                arxiv.assert_not_called()
                get.assert_not_called()

    def test_offline_cannot_claim_live_replay(self):
        with self.assertRaises(ValueError):
            refs.check_file('unused.md', open_links=True, offline=True)


class PdfReading(unittest.TestCase):
    def test_text_layer_does_not_need_ocr(self):
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 0, 'Theorem 1', '')) as run:
            self.assertEqual(refs.pdf_page_text('sample.pdf', '4'), 'Theorem 1')
            self.assertEqual(run.call_count, 1)
            self.assertEqual(run.call_args.args[0][:5], ['pdftotext', '-f', '4', '-l', '4'])

    def test_scanned_page_uses_ocr(self):
        result = [CompletedProcess([], 0, '\f', ''),
                  CompletedProcess([], 0, b'', b''),
                  CompletedProcess([], 0, 'TABLE I', '')]
        with patch.object(refs.subprocess, 'run', side_effect=result) as run:
            self.assertEqual(refs.pdf_page_text('sample.pdf', '4'), 'TABLE I')
            self.assertEqual(run.call_args_list[1].args[0][:5], ['pdftoppm', '-f', '4', '-l', '4'])
            self.assertEqual(run.call_args_list[2].args[0][0], 'tesseract')
            # OCR runs beside other OCR (four link workers), so each uses one thread (#612).
            env = run.call_args_list[2].kwargs['env']
            self.assertEqual(env['OMP_THREAD_LIMIT'], '1')
            self.assertEqual(env['PATH'], refs.os.environ['PATH'])

    def test_bad_page_fails_and_missing_ocr_is_reported(self):
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 1, '', 'bad page')):
            with self.assertRaisesRegex(ValueError, 'no readable page'):
                refs.pdf_page_text('sample.pdf', '999')
        pick = {'link': 'https://example.org/paper.pdf#page=4', 'stop': 'zeno',
                'key': 'paper', 'part': 'Theorem 1'}
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
            refs, 'pdf_page_text', side_effect=FileNotFoundError('tesseract')):
            self.assertIn('could not verify PDF page 4', refs.check_links([pick])[0])
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
            refs, 'pdf_page_text', return_value='Unrelated'):
            self.assertIn('does not show "Theorem 1"', refs.check_links([pick])[0])


    def test_header_only_text_layer_falls_back_to_ocr(self):
        # Given a scanned reprint whose text layer holds only its running header,
        # when the Part is missing from that layer but shown by OCR, then the link passes.
        pick = {'link': 'https://example.org/scan.pdf#page=5', 'stop': 'reversible',
                'key': 'scan', 'part': 'Section 4, logical irreversibility and entropy generation'}
        text = lambda f, page, ocr=False: 'IBM J. RES. DEVELOP.' + (' 4. Logical irreversibility and entropy generation' if ocr else '')
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(refs, 'pdf_page_text', side_effect=text):
            self.assertEqual(refs.check_links([pick]), [])
        # Given OCR does not show the Part either, then the mismatch is still reported.
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
                refs, 'pdf_page_text', side_effect=lambda f, page, ocr=False: 'IBM J. RES. DEVELOP.'):
            self.assertIn('does not show', refs.check_links([pick])[0])

    def test_forced_ocr_keeps_the_text_layer(self):
        result = [CompletedProcess([], 0, 'HEADER', ''),
                  CompletedProcess([], 0, b'', b''),
                  CompletedProcess([], 0, 'Body text', '')]
        with patch.object(refs.subprocess, 'run', side_effect=result):
            self.assertEqual(refs.pdf_page_text('sample.pdf', '5', ocr=True), 'HEADER\nBody text')

class LessonLinks(unittest.TestCase):
    def test_mdx_syntax(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            directory = root / 'src/content/stops'
            directory.mkdir(parents=True)
            (directory / 'example.mdx').write_text(
                '---\nanswer: text\n---\n\n'
                'import Lab from "example";\n\n'
                '[nested](https://example.org/path_(part) "title")\n\n'
                '[reference][ref]\n\n[ref]: https://example.org/topic\n\n'
                'https://example.org/autolink\n\n'
                '<a href={"https://example.org/jsx"}>text</a>\n\n'
                '<Lab source="https://example.org/lab" />\n\n'
                '<a href={variable}>dynamic</a>\n\n'
                '`[not a link](https://example.org/ignored)`\n')
            rows = refs.lesson_link_rows(root)
            self.assertEqual([(r['link'], r['kind']) for r in rows], [
                ('https://example.org/path_(part)', 'markdown'),
                ('https://example.org/topic', 'reference'),
                ('https://example.org/autolink', 'markdown'),
                ('https://example.org/jsx', 'jsx'),
                ('https://example.org/lab', 'jsx'),
                (None, 'jsx')])
            self.assertEqual(rows[0]['where'], 'example.mdx:7')

    def test_word_pages_and_blog_posts(self):
        # Given a lesson, a word page and blog posts, each with links, when the
        # links are listed, then all are listed, with the file and line of each (#612).
        with tempfile.TemporaryDirectory() as tmp:
            content = Path(tmp) / 'src/content'
            for name, text in (
                    ('stops/a.mdx', '[lesson](https://example.org/lesson#x)\n'),
                    ('words/ket.md', '---\ntitle: "Ket"\nsources:\n  - key: k\n    part: "Part"\n'
                     '    link: https://example.org/source.pdf#page=2\n---\n\n'
                     'See [more](https://example.org/word) for $\\{x\\}$, not `https://example.org/code`.\n'),
                    ('posts/p.md', '---\ntitle: P\n---\n\n<https://example.org/post> and {braces}\n\n'
                     '<a href="https://example.org/html">raw</a>\n'),
                    ('posts/2026/q.mdx', '<a href="https://example.org/mdx">q</a>\n')):
                path = content / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(text)
            rows = refs.lesson_link_rows(Path(tmp))
        self.assertEqual([(r['where'], r['link']) for r in rows], [
            ('a.mdx:1', 'https://example.org/lesson#x'),
            ('words/ket.md:6', 'https://example.org/source.pdf#page=2'),
            ('words/ket.md:9', 'https://example.org/word'),
            ('posts/2026/q.mdx:1', 'https://example.org/mdx'),
            ('posts/p.md:5', 'https://example.org/post'),
            ('posts/p.md:7', 'https://example.org/html')])

    def test_word_and_blog_links_fail_like_lesson_links(self):
        md = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|

## Learn more
| stop | key | part | link |
|---|---|---|---|
"""
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / 'docs').mkdir()
            (root / 'docs/curriculum.md').write_text('# Curriculum\n')
            (root / 'docs/references.md').write_text(md)
            word = root / 'src/content/words/w.md'
            post = root / 'src/content/posts/p.md'
            word.parent.mkdir(parents=True)
            post.parent.mkdir(parents=True)
            (root / 'src/content/stops').mkdir()
            word.write_text('---\nsources:\n  - link: https://example.org/gone\n---\n')
            post.write_text('[post](https://example.org/wall)\n')
            missing = refs.urllib.error.HTTPError('u', 404, 'HTTP status failure', {}, None)
            def get(url, tries=None):
                if url.endswith('/gone'):
                    raise missing
                return b'<title>Page not found</title>'
            with patch.object(refs, 'get', side_effect=get), patch('sys.stdout', io.StringIO()) as out, \
                    patch('sys.stderr', io.StringIO()):
                self.assertFalse(refs.check_file(str(root / 'docs/references.md'), True))
            self.assertIn('words/w.md:3: link does not open (HTTP Error 404', out.getvalue())
            self.assertIn('posts/p.md:1: possible access wall or error page', out.getvalue())
            # File and line alone do not say which link failed, so it is printed too (#612).
            self.assertRegex(out.getvalue(), r'words/w\.md:3: .* <https://example\.org/gone>')
            self.assertRegex(out.getvalue(), r'posts/p\.md:1: .* <https://example\.org/wall>')
            # A link rule (no doi.org) applies with no network too.
            post.write_text('[post](https://doi.org/10.1234/x)\n')
            with patch('sys.stdout', io.StringIO()) as out:
                self.assertFalse(refs.check_file(str(root / 'docs/references.md'), offline=True))
            self.assertIn('posts/p.md:1: use the arXiv abstract page', out.getvalue())

    def test_rules(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'docs').mkdir()
            (root / 'docs/curriculum.md').write_text(
                '# Curriculum\n\n## Math (`math`)\n| id | Stop |\n| binary | Binary |\n'
                '\n## Lines\n| unknown | binary |\n')
            urls = [
                ('/learn/binary/', 'markdown'), ('/map/#binary', 'markdown'),
                ('https://arxiv.org/abs/1234.5678', 'markdown'),
                ('https://example.org/topic#part', 'markdown'),
                ('/learn/unknown/', 'markdown'), ('/map/#unknown', 'markdown'),
                ('/learn/binary/', 'jsx'), ('https://doi.org/10.1/2', 'markdown'),
                ('https://arxiv.org/pdf/1234.5678', 'markdown'), ('https://example.org/', 'markdown'),
                ('http://example.org/topic', 'markdown'), ('https://example.org/file.pdf#page=0', 'markdown'),
                (None, 'jsx')]
            rows = [{'where': str(i), 'link': url, 'kind': kind} for i, (url, kind) in enumerate(urls)]
            errors = refs.check_lesson_links(root, rows)
            self.assertEqual([int(e.split(':')[0]) for e in errors], list(range(4, len(rows))))

    def test_paywalled_publishers(self):
        for url in [
            'https://www.science.org/doi/10.1126/science.123',
            'https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.1.1',
            'https://link.aps.org/doi/10.1103/PhysRevLett.1.1',
            'https://harvest.aps.org/v2/journals/articles/10.1103/PhysRevA.52.R2493/fulltext',
            'https://epubs.siam.org/doi/10.1137/example',
            'https://pubs.acs.org/doi/10.1021/example',
            'https://www.nature.com/articles/s41586-026-12345-1',
            'https://link.springer.com/article/10.1007/example',
            'https://www.sciencedirect.com/science/article/pii/example',
        ]:
            self.assertIn('paywall', refs.external_link_problem(url))
        for url in [
            'https://www.nature.com/articles/s41467-026-12345-1',
            'https://www.nature.com/articles/s41586-023-06096-3.pdf',
            'https://www.nature.com/articles/s41534-026-12345-1',
            'https://link.aps.org/doi/10.1103/PhysRevResearch.1.1',
            'https://www.nature.com/articles/s41598-026-12345-1',
            'https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.1.1',
            'https://www.science.org/doi/10.1126/sciadv.example',
            'https://arxiv.org/abs/1234.5678',
        ]:
            self.assertIsNone(refs.external_link_problem(url))

    def test_pinned_pdf_page_links(self):
        for page in (83, 250, 254):
            self.assertIsNone(refs.external_link_problem(f'https://arxiv.org/pdf/1106.1445v8#page={page}'))
        for url in ('https://arxiv.org/pdf/1106.1445v8',
                    'https://arxiv.org/pdf/1106.1445#page=83',
                    'https://arxiv.org/pdf/1106.1445v8#page=0',
                    'https://arxiv.org/html/1106.1445v8#page=83'):
            self.assertIsNotNone(refs.external_link_problem(url))

    def test_inline_arxiv_registration(self):
        rows = [{'where': 'a.mdx:1', 'link': 'https://arxiv.org/pdf/1234.5678v3#page=2'},
                {'where': 'b.mdx:2', 'link': 'https://arxiv.org/abs/quant-ph/9511026v1'},
                {'where': 'c.mdx:3', 'link': 'https://arxiv.org/abs/9876.5432'},
                {'where': 'd.mdx:4', 'link': 'https://example.org/topic'}]
        sources = [{'arxiv': 'arXiv:1234.5678', 'url': '-'},
                   {'arxiv': '-', 'url': 'https://arxiv.org/abs/quant-ph/9511026'}]
        self.assertEqual(refs.check_inline_arxiv_sources(rows, sources),
                         ['c.mdx:3: arXiv:9876.5432 missing from Sources'])

    def test_live_fragment(self):
        rows = [{'where': 'example.mdx:1', 'link': 'https://example.org/topic#present', 'part': ''},
                {'where': 'example.mdx:2', 'link': 'https://example.org/topic#absent', 'part': ''},
                {'where': 'example.mdx:3', 'link': 'https://example.org/topic#page=2', 'part': ''}]
        with patch.object(refs, 'get', return_value=b"<h2 id='present'>Title</h2>"):
            errors = refs.check_links(rows)
        self.assertEqual(len(errors), 2)
        self.assertIn('no #absent', errors[0])
        self.assertIn('non-PDF', errors[1])



class SourceCoverage(unittest.TestCase):
    def test_http_200_block_pages_do_not_pass(self):
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        for body in (b'<html><title>Sign in to read</title><p>Purchase access</p></html>',
                     b'<html><h1>Access denied</h1><p>Please log in</p></html>',
                     b'<html><title>Just a moment...</title></html>',
                     b'<html><title>404 Not Found</title></html>'):
            with self.subTest(body=body):
                self.assertIsNotNone(refs.check_link_body(row, body))
        # A normal public article can have a login button in navigation.
        self.assertIsNone(refs.check_link_body(row, b'<html><title>Quantum theorem</title><nav>Sign in</nav><article><h1>Quantum theorem</h1>Proof.</article></html>'))

    def test_a_robot_check_page_is_an_access_limit_never_a_pass(self):
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        pdf = {'link': 'https://example.org/paper.pdf#page=4', 'where': 'test', 'part': 'Theorem 1'}
        # The title of the real page that passed (#612), other titles, and a small page
        # that says it only in its text.
        for body in (b'<title>Checking your browser - reCAPTCHA</title><div class="g-recaptcha"></div>Loading',
                     b'<title>Just a moment...</title>',
                     b'<title>Attention Required! | Cloudflare</title><p>Why do I have to complete a CAPTCHA?</p>',
                     b"<title>Making sure you're not a bot!</title><p>Loading</p>",
                     b'<title>example.org</title><p>Please verify you are a human to continue.</p>',
                     b'<h1>example.org</h1><noscript>Enable JavaScript and cookies to continue</noscript>'):
            for p in (row, pdf):
                with self.subTest(body=body, link=p['link']):
                    self.assertIn('robot check page', refs.check_link_body(p, body))

    def test_an_article_that_mentions_a_captcha_is_not_a_robot_check(self):
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        long = b'<p>' + b'Quantum theorem and its proof. ' * 100 + b'</p>'
        for body in (b'<title>Breaking audio CAPTCHAs</title><h1>Breaking audio CAPTCHAs</h1>' + long,
                     b'<title>Proofs of personhood</title>' + long + b'<p>Please verify you are a human, it asks.</p>',
                     b'<title>A history of the CAPTCHA</title>' + long,
                     # A small real page that only loads a captcha script for its feedback form.
                     b'<title>Hello qubit</title><script src="https://www.google.com/recaptcha/api.js"></script>'
                     b'<h1>Hello qubit</h1><p>A first circuit. This site is protected by reCAPTCHA.</p>'):
            with self.subTest(body=body[:60]):
                self.assertIsNone(refs.check_link_body(row, body))

    def test_a_chapter_of_a_registered_book_is_known_by_the_book_and_the_part(self):
        # The Error Correction Zoo names the code in citation_title and itself in
        # citation_inbook_title. The registered work is the whole Zoo (#612).
        def page(chapter, book='The Error Correction Zoo', anchor='description'):
            return (f'<meta name="citation_inbook_title" content="{book}">'
                    f'<meta name="citation_title" content="{chapter}">'
                    f'<title>{chapter} | Zoo</title><h2 id="{anchor}">Description</h2>'
                    f'<p>{chapter} description.</p>').encode()
        def pick(part):
            return {'link': 'https://example.org/c/x#description', 'where': 'test', 'part': part,
                    'source': {'title': 'The Error Correction Zoo', 'arxiv': '-', 'doi': '-'}}
        for chapter, part in (('[[7, 1, 3]] Steane code', 'Steane code: Description'),
                              ('Toric code', 'Kitaev toric code: Description'),
                              ('Square-lattice GKP code', 'GKP code: Description')):
            with self.subTest(chapter):
                self.assertIsNone(refs.check_link_body(pick(part), page(chapter)))
        for name, part, body, word in (
                ('wrong chapter', 'Steane code: Description', page('Toric code'), 'title does not match'),
                ('another book', 'Toric code: Description', page('Toric code', 'Quantum Cooking'), 'title does not match'),
                ('no chapter named', '', page('Toric code'), 'title does not match'),
                ('missing anchor', 'Toric code: Description', page('Toric code', anchor='history'), 'no #description'),
                ('missing page', 'Toric code: Description', b'<title>Page not found</title>', 'access wall or error page')):
            with self.subTest(name):
                self.assertIn(word, refs.check_link_body(pick(part), body))

    def test_a_home_page_of_index_boxes_has_readable_text(self):
        row = {'link': 'https://example.org/', 'where': 'test', 'part': '',
               'source': {'title': 'The Error Correction Zoo', 'arxiv': '-', 'doi': '-'}}
        head = b'<meta name="citation_title" content="The Error Correction Zoo"><title>Home</title>'
        self.assertIsNone(refs.check_link_body(row, head + b'<header><h1>Welcome</h1></header><main><nav>Code lists</nav></main>'))
        for body in (b'<nav>Menu</nav><div id="app"></div>', b'<nav>Menu</nav><main><div id="app"></div></main>'):
            with self.subTest(body):
                self.assertIn('no readable page text', refs.check_link_body(row, head + body))
        other = head.replace(b'The Error Correction Zoo', b'Another work') + b'<main><nav>Lists</nav></main>'
        self.assertIn('title does not match', refs.check_link_body(row, other))

    def test_same_anchor_does_not_prove_relevance(self):
        pick = {'link': 'https://example.org/article#theorem', 'where': 'test', 'part': 'Quantum theorem'}
        self.assertIsNotNone(refs.check_link_body(pick, b'<html><h1>Different paper</h1><div id="theorem">Unrelated theorem</div></html>'))
        self.assertIsNone(refs.check_link_body(pick, b'<html><h1>Quantum theorem</h1><div id="theorem">Quantum theorem</div></html>'))

    def test_inactive_anchor_and_paywall_form_do_not_pass(self):
        pick = {'link': 'https://example.org/article#theorem', 'where': 'test', 'part': 'Quantum theorem'}
        for fake in (b'<!-- <h2 id="theorem">Not rendered</h2> -->',
                     b"""<script>var html = '<h2 id="theorem">Not rendered</h2>';</script>""",
                     b'<template><h2 id="theorem">Not rendered</h2></template>',
                     b'<meta name="theorem" content="Not an anchor">'):
            with self.subTest(fake=fake):
                self.assertIsNotNone(refs.check_link_body(pick, b'<h1>Quantum theorem</h1>' + fake))
        article = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        self.assertIsNotNone(refs.check_link_body(article, b'<h1>Quantum theorem</h1><p>Abstract.</p><form action="/checkout"><button>Purchase access to read full article</button></form>'))
        self.assertIsNone(refs.check_link_body(article, b'<h1>Quantum theorem</h1><article>Proof.</article><nav><form><button>Sign in</button></form></nav>'))
        self.assertIsNotNone(refs.check_link_body(article, b'<title>Quantum theorem</title><nav>Home</nav><div id="app"></div><script>render()</script>'))

    def test_explicit_arxiv_versions_cannot_disagree(self):
        row = {'link': 'https://arxiv.org/abs/2001.00550v2', 'where': 'test', 'part': ''}
        for version, problem in (('v1', True), ('v2', False), ('', False)):
            body = f'<meta name="citation_arxiv_id" content="2001.00550{version}"><h1>Quantum theorem</h1>'.encode()
            self.assertEqual(refs.check_link_body(row, body) is not None, problem)

    def test_explicit_arxiv_pdf_stamp_cannot_disagree(self):
        row = {'link': 'https://arxiv.org/pdf/2001.00550v2#page=4', 'where': 'test', 'part': 'Quantum theorem'}
        for version, problem in (('v1', True), ('v2', False)):
            def page_text(filename, page, ocr=False):
                return 'Quantum theorem' if page == '4' else f'arXiv:2001.00550{version} [quant-ph] 1 Jan 2020'
            with patch.object(refs, 'pdf_page_text', side_effect=page_text):
                self.assertEqual(refs.check_link_body(row, b'%PDF sample') is not None, problem)

    def test_declared_identifiers_are_bound_to_reader_url_and_body(self):
        source = {'key': 'paper', 'arxiv': 'arXiv:2001.00550', 'doi': '10.1234/paper', 'title': 'Quantum theorem'}
        self.assertIsNotNone(refs.source_id_problem('https://arxiv.org/abs/2001.00551', source))
        self.assertIsNotNone(refs.source_id_problem('https://example.org/doi/10.1234/other', source))
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': '', 'source': source}
        wrong = b'<meta name="citation_doi" content="10.1234/other"><h1>Quantum theorem</h1>'
        self.assertIsNotNone(refs.check_link_body(row, wrong))
        correct = b'<meta name="citation_doi" content="10.1234/paper"><h1>Quantum theorem</h1>'
        self.assertIsNone(refs.check_link_body(row, correct))
        arxiv = {**row, 'link': 'https://arxiv.org/abs/2001.00550'}
        self.assertIsNotNone(refs.check_link_body(arxiv, b'<meta name="citation_arxiv_id" content="2001.00551"><h1>Quantum theorem</h1>'))

    def test_a_springer_supplement_path_is_read_up_to_mediaobjects(self):
        supplement = ('https://media.springernature.com/original/springer-static/esm/'
                      'art%3A10.1038%2Fs41567-019-0663-9/MediaObjects/41567_2019_663_MOESM1_ESM.pdf#page=4')
        row = {'arxiv': '-', 'doi': '10.1038/s41567-019-0663-9'}
        self.assertIsNone(refs.source_id_problem(supplement, row))
        self.assertEqual(refs.source_id_problem(supplement, {**row, 'doi': '10.1038/s41567-019-0000-0'}),
                         'URL DOI does not match source')
        # An ordinary DOI in a path is compared whole, as before.
        self.assertIsNone(refs.source_id_problem('https://example.org/doi/10.1038/s41567-019-0663-9', row))
        self.assertEqual(refs.source_id_problem('https://example.org/doi/10.1038/s41567-019-0663-9/other', row),
                         'URL DOI does not match source')

    def test_source_registry_urls_are_covered_deduplicated_and_blank_counted(self):
        sources = [
            {'key': 'a', 'url': 'https://example.org/topic', 'arxiv': '-', 'doi': '-'},
            {'key': 'b', 'url': 'https://example.org/other', 'arxiv': '-', 'doi': '-'},
            {'key': 'c', 'url': '-', 'arxiv': '-', 'doi': '10.1234/historical'},
        ]
        rows, blanks = refs.registry_links(sources)
        self.assertEqual(blanks, 1)
        self.assertEqual(len(rows), 2)
        pick = {'link': 'https://example.org/topic#heading', 'where': 'pick', 'part': ''}
        with patch.object(refs, 'get', return_value=b'<h2 id="heading">Topic</h2>') as get:
            self.assertEqual(refs.check_links(rows + [pick]), [])
        self.assertCountEqual([x.args[0] for x in get.call_args_list], ['https://example.org/topic', 'https://example.org/other'])

    def test_global_replay_includes_registry_only_link(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / 'docs').mkdir()
            (root / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = root / 'docs/references.md'
            path.write_text("""# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| source-only | Article | 2020 | - | - | https://example.org/source | Research |
| article | Article | 2020 | - | - | https://example.org/pick | Research |
| historical | Old article | 1920 | 10.1234/old | - | - | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
| s | article | Topic | https://example.org/pick#topic |
""")
            def get(url):
                return b'<title>Access denied</title>' if url.endswith('/source') else b'<h2 id="topic">Topic</h2>'
            with patch.object(refs, 'doi', return_value={'title': 'Old article', 'year': '1920'}), patch.object(
                refs, 'lesson_link_rows', return_value=[{'where': 's.mdx:1', 'link': 'https://example.org/pick', 'kind': 'markdown'}]), patch.object(
                refs, 'get', side_effect=get) as fetch:
                self.assertFalse(refs.check_file(str(path), True))
            self.assertCountEqual([x.args[0] for x in fetch.call_args_list], ['https://example.org/source', 'https://example.org/pick'])

    def test_wrong_pick_identifier_never_fetched(self):
        pick = dict(stop='s', key='paper', part='Topic', link='https://arxiv.org/abs/2001.00551')
        source = {'arxiv': 'arXiv:2001.00550', 'doi': '-'}
        with patch.object(refs, 'table', return_value=[pick]), patch.object(refs, 'beginner_reading', return_value=[]), patch.object(refs, 'get') as get:
            self.assertTrue(refs.check_picks('', {'paper'}, True, None, {'paper': source}))
        get.assert_not_called()

    def test_catalogue_homepage_not_a_reader_pick(self):
        self.assertIsNone(refs.external_link_problem('https://example.org/', catalogue=True))
        self.assertIsNotNone(refs.external_link_problem('https://example.org/'))
        self.assertIsNotNone(refs.external_link_problem('http://example.org/', catalogue=True))

    def test_crossref_response_must_identify_requested_doi(self):
        body = b'{"message":{"DOI":"10.1234/other","title":["Wrong paper"]}}'
        with patch.object(refs, 'get', return_value=body):
            with self.assertRaisesRegex(LookupError, 'different DOI'):
                refs.doi('10.1234/paper')

    def test_arxiv_abstract_requires_actual_pdf(self):
        row = {'link': 'https://arxiv.org/abs/2001.00550v2', 'where': 'test', 'part': ''}
        record = feed(('2001.00550v2', 'Quantum theorem'))
        def fetch(url, tries=None):
            return record if 'export' in url else b'<title>Sign in</title>'
        with patch.object(refs, 'get', side_effect=fetch) as get:
            self.assertTrue(refs.check_links([row]))
        self.assertIn('https://arxiv.org/pdf/2001.00550v2', [x.args[0] for x in get.call_args_list])
        with patch.object(refs, 'get', side_effect=lambda url, tries=None: record if 'export' in url else b'%PDF sample') as get, patch.object(
            refs, 'pdf_page_text', return_value='Quantum theorem'):
            self.assertEqual(refs.check_links([row, {**row, 'where': 'second use'}]), [])
        self.assertCountEqual([x.args[0] for x in get.call_args_list], [
            'https://export.arxiv.org/api/query?max_results=50&id_list=2001.00550v2', 'https://arxiv.org/pdf/2001.00550v2'])

class FakeClock:
    def __init__(self):
        self.now = 1000.0

    def monotonic(self):
        return self.now

    time = monotonic

    def sleep(self, seconds):
        self.now += seconds


def feed(*entries):
    """An arXiv API answer: (id with version, title) pairs."""
    return ('<feed xmlns="http://www.w3.org/2005/Atom">' + ''.join(
        f'<entry><id>http://arxiv.org/abs/{i}</id><published>2020-01-02T00:00:00Z</published>'
        f'<title>{t}</title><author><name>Jane Doe</name></author></entry>' for i, t in entries) + '</feed>').encode()


class ArxivPace(unittest.TestCase):
    """#554: arxiv.org/robots.txt asks for 15 s between requests; the API terms for 3 s."""

    def setUp(self):
        getattr(refs, 'last_start', {}).clear()
        self.clock, self.starts, self.answers = FakeClock(), [], []
        clock = patch.object(refs, 'time', self.clock)
        clock.start()
        self.addCleanup(clock.stop)

    def worker(self, cmd, input, capture_output, timeout):
        url = refs.json.loads(input)[0]
        self.starts.append((url, self.clock.now, timeout))
        return self.answers.pop(0) if self.answers else CompletedProcess(cmd, 0, b'body', b'')

    def get(self, *urls):
        with patch.object(refs.subprocess, 'run', side_effect=self.worker):
            for url in urls:
                refs.get(url)
        return [at - 1000.0 for _, at, _ in self.starts]

    def test_two_arxiv_requests_are_15_s_apart_and_waiting_is_not_fetch_time(self):
        times = self.get('https://arxiv.org/pdf/2001.00550', 'https://arxiv.org/pdf/2001.00551',
                         'https://www.arxiv.org/pdf/2001.00552')
        self.assertEqual(times, [0, 15, 30])
        # The wait is outside the worker: each fetch keeps its whole time limit.
        self.assertEqual({limit for _, _, limit in self.starts}, {refs.FETCH_TIMEOUT})

    def test_another_host_is_not_delayed(self):
        times = self.get('https://arxiv.org/pdf/2001.00550', 'https://example.org/a',
                         'https://example.org/b', 'https://arxiv.org/pdf/2001.00551')
        self.assertEqual(times, [0, 0, 0, 15])

    def test_api_requests_are_3_s_apart_in_groups_of_50(self):
        ids = [f'2001.{n:05d}' for n in range(120)]
        self.answers = [CompletedProcess([], 0, feed(*[(i + 'v1', 'T') for i in ids[n:n + 50]]), b'')
                        for n in (0, 50, 100)]
        with patch.object(refs.subprocess, 'run', side_effect=self.worker):
            self.assertEqual(len(refs.arxiv(ids)), 120)
        self.assertEqual([at - 1000.0 for _, at, _ in self.starts], [0, 3, 6])

    def test_a_429_retry_is_a_new_paced_request(self):
        self.answers = [CompletedProcess([], 1, b'', b'{"status":429,"retry_after":"2"}')]
        self.assertEqual(self.get('https://arxiv.org/pdf/2001.00550'), [0, 15])
        self.starts, self.answers = [], [CompletedProcess([], 1, b'', b'{"status":429,"retry_after":"86400"}')]
        with self.assertRaisesRegex(refs.urllib.error.URLError, 'retry budget'):
            self.get('https://arxiv.org/pdf/2001.00550')
        self.assertEqual(len(self.starts), 1)

    def test_a_redirect_to_arxiv_is_a_new_paced_request(self):
        hop = b'{"redirect":"https://arxiv.org/pdf/2001.00550"}'
        self.answers = [CompletedProcess([], 1, b'', hop)]
        self.assertEqual(self.get('https://arxiv.org/pdf/2001.00550.pdf'), [0, 15])
        self.assertEqual(self.starts[-1][0], 'https://arxiv.org/pdf/2001.00550')
        self.starts, self.answers = [], [CompletedProcess([], 1, b'', hop)] * (refs.MAX_REDIRECTS + 1)
        with self.assertRaisesRegex(refs.urllib.error.URLError, 'redirect limit'):
            self.get('https://example.org/start')

    def test_worker_hands_paced_redirects_and_429_back(self):
        wire = FetchPolicy().response
        for status, headers in ((302, b'Location: https://arxiv.org/pdf/2001.00550\r\n'),
                                (429, b'Retry-After: 2\r\n')):
            with self.subTest(status=status), patch.object(
                    refs, 'open_https', return_value=wire(status, b'', headers)) as open_https:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.fetch_url('https://arxiv.org/pdf/2001.00550.pdf')
                self.assertEqual(open_https.call_count, 1)
        self.assertEqual(self.clock.now, 1000.0)

    def test_worker_reports_a_hop_and_retry_after_to_the_parent(self):
        for error, told in (
                (refs.Redirect('https://arxiv.org/pdf/x'), {'redirect': 'https://arxiv.org/pdf/x'}),
                (refs.urllib.error.HTTPError('https://arxiv.org/pdf/x', 429, 'no', {'Retry-After': '2'}, None),
                 {'status': 429, 'retry_after': '2'})):
            err = io.StringIO()
            with patch.object(refs, 'fetch_url', side_effect=error), patch('sys.stderr', err), patch(
                    'sys.stdin', io.StringIO('["https://arxiv.org/pdf/x", 1]')):
                self.assertEqual(refs.fetch_worker(), 1)
            self.assertEqual(refs.json.loads(err.getvalue()), told)

    def test_api_fallback_keeps_the_page_pace_and_the_version(self):
        ids = ['2001.00550v2', '2001.00551']
        pages = [b'<meta name="citation_title" content="T"><meta name="citation_arxiv_id" content="%s">'
                 b'<meta name="citation_date" content="2020/01/02">' % i for i in (b'2001.00550', b'2001.00551')]
        def worker(cmd, input, capture_output, timeout):
            url = refs.json.loads(input)[0]
            self.starts.append((url, self.clock.now, timeout))
            if 'export' in url:
                return CompletedProcess(cmd, 1, b'', b'{"status":403}')
            return CompletedProcess(cmd, 0, pages['00551' in url], b'')
        with patch.object(refs.subprocess, 'run', side_effect=worker):
            found = refs.arxiv(ids)
        self.assertEqual([found[i]['title'] for i in ids], ['T', 'T'])
        fetched = [(url, at) for url, at, _ in self.starts if 'export' not in url]
        self.assertEqual(sorted(url for url, _ in fetched), ['https://arxiv.org/abs/' + i for i in ids])
        self.assertEqual(fetched[1][1] - fetched[0][1], 15)

    def test_each_version_gets_its_own_answer(self):
        def get(url, tries=None):
            asked = url.split('id_list=')[1].split(',')
            return feed(*[(i if 'v' in i else i + 'v3', 'Old' if i.endswith('v1') else 'New') for i in asked])
        with patch.object(refs, 'get', side_effect=get):
            found = refs.arxiv(['2001.00550', '2001.00550v1'])
        self.assertEqual((found['2001.00550']['title'], found['2001.00550v1']['title']), ('New', 'Old'))

    def test_arxiv_has_one_worker_and_other_hosts_do_not_wait(self):
        lock, others_done, running, peak, waited, others = threading.Lock(), threading.Event(), [0], [0], [], []
        def get(url):
            if 'arxiv.org' not in url:
                with lock:
                    others.append(url)
                    if len(others) == 3:
                        others_done.set()
                return b'<h1>Topic</h1><p>Text</p>'
            with lock:
                running[0] += 1
                peak[0] = max(peak[0], running[0])
            waited.append(others_done.wait(2))
            with lock:
                running[0] -= 1
            return b'%PDF sample'
        rows = [{'link': f'https://arxiv.org/pdf/2001.0055{n}v1#page=1', 'where': f'a{n}', 'part': ''} for n in range(6)]
        rows += [{'link': f'https://example.org/{n}', 'where': f'o{n}', 'part': ''} for n in range(3)]
        with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'pdf_page_text', return_value='Text'):
            self.assertEqual(refs.check_links(rows), [])
        self.assertEqual(peak[0], 1)
        self.assertEqual(waited, [True] * 6)


class ArxivApiRefused(unittest.TestCase):
    """An API that does not answer is asked again, later and in smaller parts, for a fixed time.
    It must not become a page crawl of hours at 15 s a page."""
    REFUSED = CompletedProcess([], 1, b'', b'{"status":403}')
    IDS = [f'2001.{n:05d}' for n in range(60)]

    def setUp(self):
        refs.last_start.clear()
        self.clock, self.asked, self.log = FakeClock(), [], io.StringIO()
        for patcher in (patch.object(refs, 'time', self.clock), patch('sys.stderr', self.log)):
            patcher.start()
            self.addCleanup(patcher.stop)

    def lookup(self, ids, *api, gone=(), **limits):
        """Run arxiv(ids). api: the worker's answers to API calls, the last one repeats, or one
        function from the URL to an answer. gone: ids whose abstract page is a 404."""
        answers = list(api)
        def worker(cmd, input, capture_output, timeout):
            url = refs.json.loads(input)[0]
            self.asked.append((url, self.clock.now - 1000.0))
            if 'export' in url:
                if callable(answers[0]):
                    return answers[0](url)
                return answers.pop(0) if len(answers) > 1 else answers[0]
            if url.split('/abs/')[1] in gone:
                return CompletedProcess(cmd, 1, b'', b'{"status":404}')
            page = ('<meta name="citation_title" content="T"><meta name="citation_arxiv_id" content="%s">'
                    '<meta name="citation_date" content="2020/01/02">' % url.split('/abs/')[1])
            return CompletedProcess(cmd, 0, page.encode(), b'')
        with patch.object(refs.subprocess, 'run', side_effect=worker):
            return refs.arxiv(ids, **limits)

    @staticmethod
    def good(url):
        return CompletedProcess([], 0, feed(*[(i if 'v' in i else i + 'v1', 'T')
                                              for i in url.split('id_list=')[1].split(',')]), b'')

    def pages(self):
        return [url for url, _ in self.asked if '/abs/' in url]

    def calls(self):
        return [(url.split('id_list=')[1].split(','), at) for url, at in self.asked if 'export' in url]

    def missing(self, ids, found):
        return [i for i in ids if not isinstance(found.get(i), dict)]

    def test_growing_waits_smaller_parts_then_fail_closed_after_the_budget(self):
        found = self.lookup(self.IDS, self.REFUSED)
        at = [when for _, when in self.calls()]
        self.assertEqual([b - a for a, b in zip(at, at[1:]) if b - a > 3], [15, 30, 60, 120])
        self.assertEqual([len(ids) for ids, _ in self.calls()][:6], [50, 10, 25, 25, 5, 5])
        self.assertLessEqual(self.clock.now - 1000.0, refs.LOOKUP_BUDGET + 3)
        self.assertEqual(self.pages(), [])
        self.assertEqual(self.missing(self.IDS, found), self.IDS)
        self.assertTrue(all('arXiv API did not answer; run again' in str(r) for r in found.values()))
        self.assertIn('arXiv API: HTTP 403 for 50 ids', self.log.getvalue())
        row = {'link': 'https://arxiv.org/abs/2001.00000', 'where': 'test', 'part': ''}
        self.assertIn('run again', refs.arxiv_record_problem(row, found['2001.00000']))

    def test_a_hanging_api_cannot_hold_the_lookup(self):
        def hang(url):
            self.clock.now += refs.API_SOCKET_TIMEOUT
            raise refs.subprocess.TimeoutExpired('worker', 90)
        ids = [f'2001.{n:05d}' for n in range(800)]
        found = self.lookup(ids, hang)
        self.assertLessEqual(self.clock.now - 1000.0, refs.LOOKUP_BUDGET + refs.FETCH_TIMEOUT)
        self.assertEqual((self.missing(ids, found), self.pages()), (ids, []))
        self.assertIn('arXiv API: fetch deadline exceeded for 50 ids', self.log.getvalue())

    def test_a_short_outage_passes_without_pages(self):
        for name, refusal in (('refused', self.REFUSED),
                              ('busy', CompletedProcess([], 1, b'', b'{"status":429}')),
                              ('overloaded', CompletedProcess([], 1, b'', b'{"status":503}')),
                              ('not XML', CompletedProcess([], 0, b'busy', b''))):
            with self.subTest(name):
                refs.last_start.clear()
                self.asked, self.clock.now = [], 1000.0
                found = self.lookup(self.IDS, lambda url: refusal if self.clock.now < 1120 else self.good(url))
                self.assertEqual((self.missing(self.IDS, found), self.pages()), ([], []))

    def test_a_small_rest_is_read_from_the_pages(self):
        def one_part_fails(url):
            return self.REFUSED if self.IDS[3] in url else self.good(url)
        found = self.lookup(self.IDS, one_part_fails)
        self.assertEqual(self.missing(self.IDS, found), [])
        self.assertIn('https://arxiv.org/abs/' + self.IDS[3], self.pages())
        self.assertLessEqual(len(self.pages()), refs.MAX_ODD_PAGES)

    def test_the_page_limit_is_20_ids(self):
        for count, pages in ((2, 2), (20, 20), (21, 0)):
            with self.subTest(count=count):
                refs.last_start.clear()
                self.asked, self.clock.now = [], 1000.0
                found = self.lookup(self.IDS[:count], self.REFUSED)
                self.assertEqual(len(self.pages()), pages)
                self.assertEqual(count - len(self.missing(self.IDS[:count], found)), pages)

    def test_retry_after_is_kept(self):
        short = CompletedProcess([], 1, b'', b'{"status":429,"retry_after":"40"}')
        found = self.lookup(['2001.00550'], short, self.good)
        self.assertEqual(self.missing(['2001.00550'], found), [])
        self.assertGreaterEqual(self.calls()[1][1], 40)

    def test_retry_after_beyond_the_budget_gives_up(self):
        late = CompletedProcess([], 1, b'', b'{"status":429,"retry_after":"86400"}')
        found = self.lookup(self.IDS, late)
        self.assertEqual(len(self.asked), 1)
        self.assertEqual(self.missing(self.IDS, found), self.IDS)
        self.assertEqual(self.clock.now, 1000.0)


class ArxivApiServerError(unittest.TestCase):
    """The API answers HTTP 500 for a whole batch that holds an id it cannot serve (seen live
    for the old versions quant-ph/0408052v1 and quant-ph/0203073v2)."""
    setUp, lookup, pages, calls, missing = (ArxivApiRefused.setUp, ArxivApiRefused.lookup,
                                            ArxivApiRefused.pages, ArxivApiRefused.calls, ArxivApiRefused.missing)
    good = staticmethod(ArxivApiRefused.good)
    IDS = [f'2001.{n:05d}v1' for n in range(60)]

    def bad(self, identifier):
        return lambda url: CompletedProcess([], 1, b'', b'{"status":500}') if identifier in url else self.good(url)

    def test_only_the_bad_id_is_looked_at_on_its_page(self):
        found = self.lookup(self.IDS, self.bad(self.IDS[7]))
        self.assertEqual(self.pages(), ['https://arxiv.org/abs/' + self.IDS[7]])
        self.assertEqual(self.missing(self.IDS, found), [])
        self.assertLessEqual(len(self.calls()), 2 + 2 * 6)  # 2 batches and 6 halvings

    def test_a_bad_id_without_a_page_fails_alone(self):
        found = self.lookup(self.IDS, self.bad(self.IDS[7]), gone=[self.IDS[7]])
        self.assertEqual(self.missing(self.IDS, found), [self.IDS[7]])
        self.assertIn('404', str(found[self.IDS[7]]))

    def test_an_api_that_only_answers_500_is_bounded(self):
        ids = [f'2001.{n:05d}v1' for n in range(600)]
        found = self.lookup(ids, CompletedProcess([], 1, b'', b'{"status":500}'))
        self.assertLessEqual(self.clock.now - 1000.0, refs.LOOKUP_BUDGET + 3 + 15 * refs.MAX_ODD_PAGES)
        self.assertLessEqual(len(self.calls()), refs.LOOKUP_BUDGET // 3 + 1)
        self.assertLessEqual(len(self.pages()), refs.MAX_ODD_PAGES)
        self.assertEqual(set(found), set(ids))


class ArxivReplayLimits(unittest.TestCase):
    """--links runs for hours, so it can outwait an API that a branch Check must give up on."""
    setUp, lookup, pages, calls, missing = (ArxivApiRefused.setUp, ArxivApiRefused.lookup,
                                            ArxivApiRefused.pages, ArxivApiRefused.calls, ArxivApiRefused.missing)
    good = staticmethod(ArxivApiRefused.good)
    IDS = [f'2001.{n:05d}' for n in range(966)]
    BUSY = CompletedProcess([], 1, b'', b'{"status":429}')
    OVERLOADED = CompletedProcess([], 1, b'', b'{"status":503}')

    def reset(self):
        refs.last_start.clear()
        self.asked, self.clock.now = [], 1000.0

    def outage(self, refusal, seconds):
        def answer(url):
            if self.clock.now - 1000.0 >= seconds:
                return self.good(url)
            if refusal is None:  # the API hangs
                self.clock.now += refs.API_SOCKET_TIMEOUT
                raise refs.subprocess.TimeoutExpired('worker', 90)
            return refusal
        return answer

    def test_a_20_minute_outage_passes_in_the_replay(self):
        for name, refusal in (('429', self.BUSY), ('503', self.OVERLOADED),
                              ('403', ArxivApiRefused.REFUSED), ('timeout', None)):
            with self.subTest(name):
                self.reset()
                found = self.lookup(self.IDS, self.outage(refusal, 1200), replay=True)
                self.assertEqual((len(self.missing(self.IDS, found)), self.pages()), (0, []))
                self.assertLessEqual(self.clock.now - 1000.0, 3600)

    def test_the_branch_limits_stay(self):
        found = self.lookup(self.IDS, self.outage(self.BUSY, 1200))
        self.assertEqual(self.missing(self.IDS, found), self.IDS)
        self.assertLessEqual(self.clock.now - 1000.0, 363)
        self.reset()
        self.lookup(self.IDS[:1], self.BUSY, self.good)
        self.assertEqual([at for _, at in self.calls()], [0, 15])

    def test_the_replay_waits_longer_after_429_and_503(self):
        for refusal in (self.BUSY, self.OVERLOADED):
            self.reset()
            self.lookup(self.IDS[:1], refusal, self.good, replay=True)
            self.assertGreaterEqual(self.calls()[1][1], 60)

    def test_an_outage_beyond_the_replay_budget_fails_closed(self):
        for refusal in (self.BUSY, self.OVERLOADED, ArxivApiRefused.REFUSED, None):
            self.reset()
            found = self.lookup(self.IDS, self.outage(refusal, 10 ** 9), replay=True)
            self.assertEqual((self.missing(self.IDS, found), self.pages()), (self.IDS, []))
            self.assertTrue(all('run again' in str(r) for r in found.values()))
            self.assertLessEqual(self.clock.now - 1000.0, 3600 + refs.FETCH_TIMEOUT)

    def test_the_replay_reads_at_most_100_pages(self):
        for count, pages in ((100, 100), (101, 0)):
            self.reset()
            found = self.lookup(self.IDS[:count], ArxivApiRefused.REFUSED, replay=True)
            self.assertEqual(len(self.pages()), pages)
            self.assertEqual(count - len(self.missing(self.IDS[:count], found)), pages)

    def test_only_the_link_replay_gets_the_replay_limits(self):
        md = ('\n## Sources\n| key | title | year | doi | arxiv | url | level |\n|---|---|---|---|---|---|---|\n'
              '| a | T | 2020 | - | arXiv:2001.00000 | - | Research |\n\n## Learn more\n| stop | key | part | link |\n|---|---|---|---|\n')
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(md)
            for links in (False, True):
                with patch.object(refs, 'arxiv', return_value={}) as arxiv, patch.object(
                        refs, 'lesson_link_rows', return_value=[]), patch('sys.stdout', io.StringIO()):
                    refs.check_file(str(path), links)
                arxiv.assert_called_once_with(['2001.00000'], replay=links)


class ArxivAbstractByApi(unittest.TestCase):
    ROW = {'link': 'https://arxiv.org/abs/2001.00550v2', 'where': 'test', 'part': '',
           'source': {'arxiv': 'arXiv:2001.00550', 'doi': '-', 'title': 'Quantum theorem'}}

    def check(self, answer=feed(('2001.00550v2', 'Quantum theorem')), pdf=b'%PDF sample', row=None):
        asked = []
        def get(url, tries=None):
            asked.append(url)
            body = answer if url.startswith('https://export.arxiv.org/') else pdf
            if '/abs/' in url:
                raise AssertionError('abstract page fetched')
            if isinstance(body, Exception):
                raise body
            return body
        with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'pdf_page_text', return_value='Text'):
            return refs.check_links([row or self.ROW]), asked

    def test_right_record_passes_without_the_abstract_page(self):
        problems, asked = self.check()
        self.assertEqual(problems, [])
        self.assertCountEqual(asked, ['https://export.arxiv.org/api/query?max_results=50&id_list=2001.00550v2',
                                      'https://arxiv.org/pdf/2001.00550v2'])
        row = {**self.ROW, 'source': {**self.ROW['source'], 'title': 'Journal name', 'note': 'arXiv title: "Quantum theorem"'}}
        self.assertEqual(self.check(row=row)[0], [])

    def test_each_failure_fails(self):
        missing_pdf = refs.urllib.error.HTTPError('https://arxiv.org/pdf/x', 404, 'Not Found', {}, None)
        for name, options, word in (
                ('wrong title', {'answer': feed(('2001.00550v2', 'Another paper entirely'))}, 'title'),
                ('wrong version', {'answer': feed(('2001.00550v3', 'Quantum theorem'))}, 'v3'),
                ('wrong id', {'answer': feed(('2001.00551v2', 'Quantum theorem'))}, 'no such arXiv id'),
                ('missing entry', {'answer': feed()}, 'no such arXiv id'),
                ('missing PDF', {'pdf': missing_pdf}, 'does not open'),
                ('full text is not a PDF', {'pdf': b'<title>Sign in</title>'}, 'did not return a PDF')):
            with self.subTest(name):
                problems, _ = self.check(**options)
                self.assertEqual(len(problems), 1, problems)
                self.assertIn(word, problems[0])

    def test_one_lookup_serves_metadata_and_links(self):
        md = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| a | Quantum theorem | 2020 | - | arXiv:2001.00550 | https://arxiv.org/abs/2001.00550 | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
"""
        asked = []
        def get(url, tries=None):
            asked.append(url)
            return feed(('2001.00550v2', 'Quantum theorem')) if 'export' in url else b'%PDF sample'
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(md)
            with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                    patch.object(refs, 'pdf_page_text', return_value='Text'), \
                    patch('sys.stdout', io.StringIO()), patch('sys.stderr', io.StringIO()) as log:
                self.assertTrue(refs.check_file(str(path), True))
        self.assertRegex(log.getvalue(), r'arXiv lookups done: 1 ids, 1 found, lookup took \d+ s')
        self.assertEqual(len([u for u in asked if 'export' in u]), 1)
        self.assertEqual(sorted(u for u in asked if 'export' not in u), ['https://arxiv.org/pdf/2001.00550'])


class KnownAccessLimits(unittest.TestCase):
    """#612: a listed access failure is printed and does not fail the run. Nothing else is excused."""
    BLOCKED = 'https://example.org/blocked.pdf#page=2'
    DENIED = 'link does not open (HTTP Error 403: HTTP status failure)'

    def run_checker(self, rows, answers, offline=False):
        md = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| a | Article | 2020 | - | - | https://example.org/blocked.pdf#page=2 | Research |
| b | Article | 2020 | - | - | https://example.org/open | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|

## Known access limits
| Link | What happens | Reason | Checked |
|---|---|---|---|
""" + ''.join(f'| {" | ".join(row)} |\n' for row in rows)

        def get(url, tries=None):
            body = answers.get(url, b'<h1>Open</h1><p>Text</p>')
            if isinstance(body, int):
                raise refs.urllib.error.HTTPError(url, body, 'HTTP status failure', {}, None)
            return body
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path, results = Path(d) / 'docs/references.md', Path(d) / 'results.json'
            path.write_text(md)
            with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                    patch.object(refs, 'pdf_page_text', return_value='Text'), \
                    patch('sys.stdout', io.StringIO()) as out, patch('sys.stderr', io.StringIO()):
                ok = refs.check_file(str(path), not offline, offline, None if offline else str(results))
            return ok, out.getvalue(), None if offline else refs.json.loads(results.read_text())

    def row(self, link=BLOCKED, happens=f'`{DENIED}`', reason='Refuses scripts', checked='2026-12-23'):
        return (link, happens, reason, checked)

    def test_a_listed_failure_is_printed_and_does_not_fail(self):
        ok, out, data = self.run_checker([self.row()], {'https://example.org/blocked.pdf': 403})
        self.assertTrue(ok, out)
        self.assertIn(f'{self.BLOCKED}: {self.DENIED}. Refuses scripts (last checked by hand 2026-12-23): still so', out)
        self.assertIn('0 problems', out)
        self.assertEqual((data['problems'], [r['state'] for r in data['known_limits']]), (0, ['still so']))

    def test_the_same_link_failing_another_way_still_fails(self):
        for answer, word in ((404, 'HTTP Error 404'), (b'<title>Sign in</title>', 'non-PDF'),
                             (b'<title>Just a moment...</title>', 'robot check page')):
            with self.subTest(word=word):
                ok, out, _ = self.run_checker([self.row()], {'https://example.org/blocked.pdf': answer})
                self.assertFalse(ok)
                self.assertRegex(out, f'Sources > a: .*{word}')
                self.assertIn('failed another way', out)

    def test_a_listed_limit_does_not_cover_another_link(self):
        answers = {'https://example.org/blocked.pdf': 403, 'https://example.org/open': 403}
        ok, out, _ = self.run_checker([self.row()], answers)
        self.assertFalse(ok)
        self.assertIn(f'Sources > b: {self.DENIED}', out)
        # The link must match to the character, page included.
        ok, out, _ = self.run_checker([self.row(link='https://example.org/blocked.pdf')],
                                      {'https://example.org/blocked.pdf': 403})
        self.assertFalse(ok)
        self.assertIn('no link uses it', out)

    def test_a_listed_link_that_works_is_reported(self):
        ok, out, _ = self.run_checker([self.row()], {'https://example.org/blocked.pdf': b'%PDF sample'})
        self.assertTrue(ok, out)
        self.assertIn('works now: remove this row', out)

    def test_only_access_failures_can_be_listed(self):
        wrong = (self.row(happens='page citation title does not match source (inspect actual body)'),
                 self.row(happens='no #topic on the page'),
                 self.row(happens='possible access wall or error page (HTTP 200)'),
                 self.row(happens='link does not open (HTTP Error 404: HTTP status failure)'),
                 self.row(happens='link does not open (HTTP Error 410: HTTP status failure)'),
                 self.row(reason='-'), self.row(checked='last week'), self.row(link=''))
        for row in wrong:
            with self.subTest(row=row):
                ok, out, _ = self.run_checker([row], {}, offline=True)
                self.assertFalse(ok)
                self.assertIn('Known access limits', out)
        ok, out, _ = self.run_checker([self.row(), self.row()], {}, offline=True)
        self.assertFalse(ok)
        self.assertIn('listed twice', out)
        for happens in (self.DENIED, 'robot check page (HTTP 200): access limit, not a pass'):
            self.assertTrue(self.run_checker([self.row(happens=happens)], {}, offline=True)[0])


class SecondTryAtTheEnd(unittest.TestCase):
    """#612: what got no answer is asked once more, after everything else. An answer is final."""
    PAGE = b'<h1>Topic</h1><p>Text</p>'
    URL = 'https://example.org/read'

    @staticmethod
    def row(link=URL, where='reversible.mdx:28'):
        return {'link': link, 'where': where, 'part': ''}

    @staticmethod
    def status(code):
        return refs.urllib.error.HTTPError('u', code, 'HTTP status failure', {}, None)

    @staticmethod
    def silent():
        error = refs.urllib.error.URLError
        return [SecondTryAtTheEnd.status(c) for c in (429, 500, 502, 503, 504)] + [error(reason) for reason in (
            'could not establish verified HTTPS connection (TimeoutError)',
            'could not establish verified HTTPS connection (ConnectionRefusedError)',
            'fetch failed (TimeoutError)', 'fetch failed (ConnectionResetError)', 'fetch failed (RemoteDisconnected)',
            'fetch failed (gaierror)', 'fetch deadline exceeded', 'incomplete response',
            'HTTP 503: Retry-After invalid or exceeds retry budget', 'Retry-After invalid or exceeds retry budget')]

    def check(self, *answers, row=None):
        with patch.object(refs, 'get', side_effect=list(answers)) as get, patch('sys.stderr', io.StringIO()):
            return refs.check_links([row or self.row()]), get.call_count

    def test_no_answer_then_a_page_passes(self):
        for error in self.silent():
            with self.subTest(error=str(error)):
                self.assertEqual(self.check(error, self.PAGE), ([], 2))

    def test_no_answer_twice_fails_with_the_same_reason_and_is_not_tried_a_third_time(self):
        for error in self.silent():
            with self.subTest(error=str(error)):
                self.assertEqual(self.check(error, error, self.PAGE),
                                 ([f'reversible.mdx:28: link does not open ({error}) <{self.URL}>'], 2))

    def test_an_answer_is_not_tried_again(self):
        error = refs.urllib.error.URLError
        answers = [self.status(c) for c in (403, 404, 410)] + [error(reason) for reason in (
            'could not establish verified HTTPS connection (certificate check failed: expired)',
            'DNS returned a non-public address', 'redirect limit exceeded or missing Location',
            'response byte limit exceeded', 'empty response', 'fetch failed (ValueError)', 'fetch worker failed')]
        answers += [b'<title>Just a moment...</title>', b'<title>Page not found</title>']
        for answer in answers:
            with self.subTest(answer=str(answer)):
                problems, calls = self.check(answer, self.PAGE)
                self.assertEqual((len(problems), calls), (1, 1))

    def test_a_wrong_page_on_the_second_try_fails_for_that_reason(self):
        problems, calls = self.check(self.status(503), b'<title>Page not found</title>')
        self.assertEqual((problems, calls),
                         ([f'reversible.mdx:28: possible access wall or error page (HTTP 200) <{self.URL}>'], 2))

    def test_the_second_tries_come_after_every_first_try_and_the_wait(self):
        events = []
        def get(url):
            events.append(url[-1])
            if url.endswith('a') and events.count('a') == 1:
                raise self.status(503)
            return self.PAGE
        rows = [self.row(f'https://example.org/{c}') for c in 'abc']
        with patch.object(refs, 'get', side_effect=get), patch('sys.stderr', io.StringIO()):
            self.assertEqual(refs.check_links(rows, wait=lambda: events.append('wait')), [])
        self.assertEqual((sorted(events[:3]), events[3:]), (['a', 'b', 'c'], ['wait', 'a']))

    def test_paced_hosts_keep_one_worker(self):
        lock, active, peak, calls = threading.Lock(), [0], [0], {}
        def get(url):
            with lock:
                calls[url] = calls.get(url, 0) + 1
                active[0] += 1
                peak[0] = max(peak[0], active[0])
            time.sleep(0.02)
            with lock:
                active[0] -= 1
            if calls[url] == 1:
                raise self.status(503)
            return self.PAGE
        rows = [self.row(f'https://arxiv.org/abs/2001.0000{i}#topic') for i in range(3)]
        with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'arxiv_pdf_url', return_value=None), \
                patch.object(refs, 'reading_page_problem', return_value=None), patch('sys.stderr', io.StringIO()):
            self.assertEqual(refs.check_links(rows), [])
        self.assertEqual((sorted(calls.values()), peak[0]), ([2, 2, 2], 1))

    def test_over_30_open_links_is_a_wide_outage_and_is_not_tried_again(self):
        for count, calls in ((30, 60), (31, 31)):
            rows = [self.row(f'https://example.org/{i}') for i in range(count)]
            with self.subTest(count=count), patch.object(refs, 'get', side_effect=self.status(503)) as get, \
                    patch('sys.stderr', io.StringIO()) as log:
                self.assertEqual(len(refs.check_links(rows)), count)
                self.assertEqual(get.call_count, calls)
                self.assertEqual('wide outage' in log.getvalue(), count > 30)

    MD = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
%s
## Learn more
| stop | key | part | link |
|---|---|---|---|

## Known access limits
| Link | What happens | Reason | Checked |
|---|---|---|---|
%s"""
    RECORD = {'year': '2020', 'authors': 'Doe', 'title': 'Article', 'venue': 'V'}

    def run_file(self, rows, doi, get=None, limits='', links=False):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(self.MD % (rows, limits))
            with patch.object(refs, 'doi', side_effect=doi) as lookup, patch.object(refs, 'get', side_effect=get), \
                    patch.object(refs, 'lesson_link_rows', return_value=[]), \
                    patch('sys.stdout', io.StringIO()) as out, patch('sys.stderr', io.StringIO()) as log:
                ok = refs.check_file(str(path), links)
        return ok, out.getvalue(), log.getvalue(), lookup.call_count

    @staticmethod
    def dois(count):
        return ''.join(f'| k{i} | Article | 2020 | 10.1234/{i} | - | - | Research |\n' for i in range(count))

    def test_a_doi_that_got_no_answer_is_looked_up_once_more(self):
        silent = refs.urllib.error.URLError('fetch failed (TimeoutError)')
        ok, out, _, calls = self.run_file(self.dois(1), [silent, self.RECORD])
        self.assertEqual((ok, calls), (True, 2), out)
        ok, out, _, calls = self.run_file(self.dois(1), [silent, silent, self.RECORD])
        self.assertEqual((ok, calls), (False, 2))
        self.assertIn('k0: DOI service did not answer (fetch failed (TimeoutError)); run again', out)
        for answer in (self.status(404), LookupError('DataCite returned a different DOI')):
            ok, _, _, calls = self.run_file(self.dois(1), [answer, self.RECORD])
            self.assertEqual((ok, calls), (False, 1))

    def test_over_30_open_dois_are_not_looked_up_again(self):
        for count, calls in ((30, 60), (31, 31)):
            with self.subTest(count=count):
                ok, _, log, made = self.run_file(self.dois(count), lambda d: (_ for _ in ()).throw(self.status(503)))
                self.assertEqual((ok, made, 'wide outage' in log), (False, calls, count > 30))

    def test_both_parts_are_tried_again_after_both_are_done(self):
        events = []
        def doi(d):
            time.sleep(0.05)
            events.append('doi')
            if events.count('doi') == 1:
                raise self.status(503)
            return self.RECORD
        def get(url):
            events.append('link')
            if events.count('link') == 1:
                raise self.status(503)
            return self.PAGE
        rows = self.dois(2) + f'| u | T | 2020 | - | - | {self.URL} | Research |\n'
        ok, out, _, _ = self.run_file(rows, doi, get, links=True)
        self.assertTrue(ok, out)
        # One first link try and two first DOI lookups in any order, then one second try of each.
        self.assertEqual((sorted(events[:3]), events[3:]), (['doi', 'doi', 'link'], ['link', 'doi']))

    def test_a_known_limit_still_matches_after_two_tries(self):
        happens = 'link does not open (<urlopen error could not establish verified HTTPS connection (TimeoutError)>)'
        calls = []
        def get(url):
            calls.append(url)
            raise refs.urllib.error.URLError('could not establish verified HTTPS connection (TimeoutError)')
        ok, out, _, _ = self.run_file(f'| u | T | 2020 | - | - | {self.URL} | Research |\n', [], get,
                                      f'| {self.URL} | `{happens}` | Host is silent | 2026-12-23 |\n', links=True)
        self.assertEqual((ok, len(calls)), (True, 2), out)
        self.assertIn('still so', out)
        self.assertIn('0 problems', out)


if __name__ == '__main__':
    unittest.main()
