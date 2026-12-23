"""Temporary (ticket 612): check the links that failed, on a GitHub runner. No arXiv."""
import importlib.util, subprocess, sys, time, urllib.parse
from pathlib import Path
spec = importlib.util.spec_from_file_location('c', 'scripts/check-ref.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
KEYS = ('maassen-1988-uncertainty shen-1992-ip-simplified benioff-1980-computer branson-2003-quantum eczoo eckmann-1979-borel '
        'eckmann-1976-scattering low-2019-qubitization mackay-2003-itila cirelson-1980-chsh tonomura-1989-single itano-1990-zeno '
        'misra-1977-zeno epr-1935 wootters-1982-cloning kochen-1967-problem hoeffding-1963-bounds woronowicz-1976-lowdim '
        'stinespring-1955-positive choi-1975-cp uhlmann-1976-transition deutsch-jozsa-1992 aharonov-1993-walk lubotzky-1988-ramanujan').split()
md = Path('docs/references.md').read_text()
src = {r['key']: r for r in m.table(md, 'Sources')}
picks, _ = m.registry_links([src[k] for k in KEYS])
picks += [{**p, 'source': src[p['key']]} for p in m.table(md, 'Learn more') if p['key'] in KEYS]
picks += [{'link': r['link'], 'where': r['where'], 'part': ''} for r in m.lesson_link_rows(Path('.'))
          if r['where'].startswith(('words/', 'posts/')) and r['link'].startswith('https://')]
picks = [p for p in picks if 'arxiv.org' not in p['link']]
print(len(picks), 'uses')
get = m.get
def timed(url, *a):
    start = time.monotonic()
    try:
        body = get(url, *a); print(f'  got {time.monotonic() - start:6.1f}s {len(body):>9} {url}', flush=True); return body
    except Exception as e:
        print(f'  err {time.monotonic() - start:6.1f}s {e} {url}', flush=True); raise
m.get = timed
ocr = m.pdf_page_text
def timed_ocr(name, page, ocr_=False, **kw):
    start = time.monotonic(); text = ocr(name, page, kw.get('ocr', ocr_))
    if time.monotonic() - start > 2: print(f'  pdf page {page}: {time.monotonic() - start:.1f}s', flush=True)
    return text
m.pdf_page_text = timed_ocr
start = time.monotonic()
records = []
problems = m.check_links(picks, records)
print(f'{len(problems)} problems in {time.monotonic() - start:.0f}s')
limits, bad = m.known_limits(md)
print('table problems:', bad)
for s in m.limit_states(limits, records, {p['link'] for p in picks}):
    print('LIMIT', s['state'], '|', s['link'][:90])
left = [r for r in records if (r['link'], r['reason']) not in limits]
print(f'NOT LISTED: {len(left)}')
for r in left: print('  ', r['row'], '|', r['reason'])
for host in sorted({urllib.parse.urlsplit(r).hostname for r in (p['link'] for p in picks)
                    if any(r.startswith(q) for q in ('https://quantummechanics.ucsd', 'https://web2.ph.utexas', 'https://www.physik.uni-leipzig',
                                                     'https://www.numdam', 'https://www.isical'))}):
    print('== chain', host, flush=True)
    out = subprocess.run(f'timeout 30 openssl s_client -connect {host}:443 -servername {host} -showcerts </dev/null 2>&1; echo "exit $?"', shell=True, capture_output=True, text=True).stdout
    print(*[l for l in out.splitlines() if l.startswith((' 0 s:', ' 1 s:', ' 2 s:', ' 3 s:', ' 4 s:', '   i:', 'Verify return', 'verify error', 'exit', 'connect'))], sep='\n')
