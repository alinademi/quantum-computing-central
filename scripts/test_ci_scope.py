"""Given/When/Then tests for fail-closed CI selection."""
import re
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import ci_scope as ci


class ScopeTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.git('init', '-b', 'main')
        self.git('config', 'user.name', 'Test')
        self.git('config', 'user.email', 'test@example.invalid')
        self.base = self.commit('AGENTS.md', 'base')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.git('checkout', '-b', 'issue-1-test')
        self.green = {self.base: ('main', 12)}

    def git(self, *args):
        return subprocess.check_output(['git', '-C', str(self.root), *args],
                                       text=True, stderr=subprocess.DEVNULL).strip()

    def commit(self, path, text):
        p = self.root / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        self.git('add', '-A')
        self.git('commit', '-m', path)
        return self.git('rev-parse', 'HEAD')

    def event(self, before=None, branch='issue-1-test'):
        return {'before': before or self.base, 'after': self.git('rev-parse', 'HEAD'),
                'ref': 'refs/heads/' + branch, 'repository': {'default_branch': 'main'}}

    def lookup(self, sha, branch, busy=False):
        name, run = self.green.get(sha, ('', None))
        return run if branch == name or branch is None and name != 'main' else None

    def plan(self, event=None, kind='push'):
        return ci.plan(kind, event or self.event(), self.git, self.lookup)

    def test_docs_only(self):
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan().mode, 'docs')
        self.assertEqual(self.plan().baseline, self.base)

    def test_previous_push_does_not_hide_code(self):
        first = self.commit('src/lib/sims/test.ts', 'code')
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan(self.event(first)).mode, 'app')

    def test_runtime_inputs(self):
        for path, expected in [('docs/curriculum.md', 'app'), ('src/content/stops/a.mdx', 'app'),
                               ('docs/references.md', 'full'), ('scripts/check-ref.py', 'full'),
                               ('package-lock.json', 'app'), ('package.json', 'app'),
                               ('.github/workflows/check.yml', 'full'), ('sub/package.json', 'full'),
                               ('unknown.conf', 'full'), ('docs/unknown.md', 'full'),
                               ('docs/deploy.md', 'docs'), ('docs/repo-settings.md', 'docs'),
                               ('docs/blog-strategy.md', 'docs'), ('docs/science-rules.md', 'docs'),
                               ('docs/audits/check.ts', 'full'), ('docs/audits/source.jsonl', 'docs'),
                               ('LICENSE', 'docs'), ('LICENSE-CONTENT.md', 'docs'),
                               ('LICENSES.md', 'docs'), ('CONTRIBUTING.md', 'docs'),
                               ('.github/ISSUE_TEMPLATE/bug.yml', 'docs'),
                               ('.github/pull_request_template.md', 'docs'),
                               ('scripts/ci_scope.py', 'full'), ('scripts/test_ci_scope.py', 'full'),
                               ('.github/CODEOWNERS', 'full'), ('.github/workflows/other.yml', 'full')]:
            with self.subTest(path=path):
                self.git('reset', '--hard', self.base)
                self.commit(path, 'change')
                self.assertEqual(self.plan().mode, expected)

    def test_package_files_with_references_or_a_checker_are_full(self):
        for other in ('docs/references.md', 'scripts/check-ref.py'):
            with self.subTest(other=other):
                self.git('reset', '--hard', self.base)
                self.commit('package.json', 'change')
                self.commit('package-lock.json', 'change')
                self.commit(other, 'change')
                self.assertEqual(self.plan().mode, 'full')

    def test_claim_records_are_site_changes(self):
        # /evidence/ and /audits/ are built from them, so an edit must build and browse the site.
        for path in ('docs/audits/claims.json', 'docs/audits/claims-extra.json', 'docs/audits/log.json'):
            with self.subTest(path=path):
                self.git('reset', '--hard', self.base)
                self.commit(path, 'change')
                self.assertEqual(self.plan().mode, 'app')
                self.assertFalse(ci.leaves_site_alone(path, True))

    def test_every_docs_file_the_site_reads_is_a_site_change(self):
        # Given a page that reads a file under docs/, when only that file changes, then the scope is not docs.
        read = set()
        for path in (Path(__file__).resolve().parents[1] / 'src').rglob('*'):
            if path.suffix in ('.ts', '.astro', '.js', '.mjs') and not path.name.endswith('.test.ts'):
                read |= set(re.findall(r"(?:from |read\w*\(|process\.cwd\(\), )'(?:\.\./)*(docs/[\w./-]+)'",
                                       path.read_text()))
        self.assertLessEqual({'docs/audits/log.json', 'docs/curriculum.md'}, read)  # the search still finds them
        self.assertEqual([path for path in sorted(read) if ci.mode_for_changes([(path, True)]) == 'docs'], [])

    def test_browser_seo_and_repro_tests_are_site_changes(self):
        for path in ('scripts/browser.test.mjs', 'scripts/seo.test.mjs', 'scripts/repro.test.mjs'):
            with self.subTest(path=path):
                self.git('reset', '--hard', self.base)
                self.commit(path, 'change')
                self.assertEqual(self.plan().mode, 'app')

    def test_browser_test_does_not_hide_a_checker_change(self):
        self.commit('scripts/browser.test.mjs', 'change')
        self.commit('scripts/check-ref.py', 'change')
        self.assertEqual(self.plan().mode, 'full')

    def test_other_scripts_are_still_full(self):
        for path in ('scripts/lesson-links.mjs', 'scripts/other.test.mjs', 'scripts/sub/browser.test.mjs'):
            with self.subTest(path=path):
                self.git('reset', '--hard', self.base)
                self.commit(path, 'change')
                self.assertEqual(self.plan().mode, 'full')

    def test_browser_test_symlink_or_mode_change_is_full(self):
        (self.root / 'scripts').mkdir()
        (self.root / 'scripts/browser.test.mjs').symlink_to('../AGENTS.md')
        self.git('add', '-A')
        self.git('commit', '-m', 'symlink')
        self.assertEqual(self.plan().mode, 'full')
        self.git('reset', '--hard', self.base)
        self.commit('scripts/browser.test.mjs', 'change')
        (self.root / 'scripts/browser.test.mjs').chmod(0o755)
        self.git('add', '-A')
        self.git('commit', '-m', 'mode')
        self.assertEqual(self.plan().mode, 'full')

    def test_deleted_code_and_symlink(self):
        self.commit('src/a.ts', 'a')
        self.git('checkout', 'main')
        self.git('merge', '--ff-only', 'issue-1-test')
        self.base = self.git('rev-parse', 'HEAD')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.green[self.base] = ('main', 13)
        self.git('checkout', 'issue-1-test')
        self.git('rm', 'src/a.ts')
        self.git('commit', '-m', 'delete')
        self.assertEqual(self.plan().mode, 'app')
        self.git('reset', '--hard', self.base)
        (self.root / 'docs/audits').mkdir(parents=True, exist_ok=True)
        (self.root / 'docs/audits/report.md').symlink_to('../../AGENTS.md')
        self.git('add', '-A')
        self.git('commit', '-m', 'symlink')
        self.assertEqual(self.plan().mode, 'full')

    def test_rename_code_to_docs_is_not_docs_only(self):
        self.commit('src/a.ts', 'content')
        self.git('checkout', 'main')
        self.git('merge', '--ff-only', 'issue-1-test')
        self.base = self.git('rev-parse', 'HEAD')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.green[self.base] = ('main', 13)
        self.git('checkout', 'issue-1-test')
        (self.root / 'docs/audits').mkdir(parents=True)
        self.git('mv', 'src/a.ts', 'docs/audits/a.md')
        self.git('commit', '-m', 'rename')
        self.assertEqual(self.plan().mode, 'app')

    def test_missing_baseline_and_untrusted_event_run_full(self):
        self.commit('AGENTS.md', 'doc')
        self.green.clear()
        self.assertEqual(self.plan().mode, 'full')
        self.green[self.base] = ('main', 12)
        self.assertEqual(self.plan(kind='schedule').mode, 'full')
        event = self.event()
        event['after'] = self.base
        self.assertEqual(self.plan(event).mode, 'full')
        with patch.object(self, 'lookup', side_effect=RuntimeError('API unavailable')):
            self.assertEqual(self.plan().mode, 'full')

    def test_exact_main_merge_reuse(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        event = self.event(branch='main')
        self.assertEqual(self.plan(event).mode, 'reuse')
        self.assertEqual(self.plan(event).baseline, candidate)
        self.assertEqual(self.plan(event).run_id, 15)
        self.green.pop(candidate)
        self.assertEqual(self.plan(event).mode, 'docs')

    def test_non_first_parent_candidate_is_not_a_main_baseline(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('main', 15)  # Cannot turn a side parent into main history.
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'merge')
        self.git('update-ref', 'refs/remotes/origin/main', 'HEAD')
        self.git('checkout', 'issue-1-test')
        self.commit('docs/audits/extra.md', 'extra')
        self.assertEqual(self.plan().mode, 'full')

    def test_different_tree_does_not_reuse(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', '--no-commit', 'issue-1-test')
        self.commit('src/a.ts', 'extra')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'app')

    def test_policy_change_forces_full_even_with_green_candidate(self):
        candidate = self.commit('.github/workflows/check.yml', 'change')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'full')

    def test_repo_docs_merge_to_main_reuses_not_policy(self):
        candidate = self.commit('CONTRIBUTING.md', 'doc')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'reuse')
        self.git('reset', '--hard', self.base)  # main back to base
        self.git('checkout', 'issue-1-test')
        self.git('reset', '--hard', self.base)
        candidate = self.commit('.github/ISSUE_TEMPLATE/bug.yml', 'tpl')
        self.green[candidate] = ('issue-1-test', 16)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'reuse')

    def test_same_sha_green_on_other_branch_reuses(self):
        head = self.commit('src/a.ts', 'code')  # would be app mode alone
        self.green[head] = ('issue-2-other', 20)
        result = self.plan()
        self.assertEqual((result.mode, result.run_id, result.baseline), ('reuse', 20, head))

    def test_same_sha_without_green_run_uses_normal_scope(self):
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan().mode, 'docs')

    def test_same_sha_lookup_error_uses_normal_scope(self):
        head = self.commit('docs/audits/repair.md', 'report')
        def lookup(sha, branch, busy=False):
            if sha == head:
                raise RuntimeError('API unavailable')
            return self.lookup(sha, branch)
        self.assertEqual(ci.plan('push', self.event(), self.git, lookup).mode, 'docs')

    def test_pr_uses_actual_merge_commit_not_head(self):
        candidate = self.commit('src/a.ts', 'code')
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'synthetic merge')
        event = {'repository': {'default_branch': 'main'}, 'pull_request': {
            'base': {'ref': 'main', 'sha': self.base}, 'head': {'sha': candidate}}}
        self.assertEqual(self.plan(event, 'pull_request').mode, 'app')
        event['pull_request']['head']['sha'] = self.base
        self.assertEqual(self.plan(event, 'pull_request').mode, 'full')


class HeavyTests(unittest.TestCase):
    """When may a push to main skip the browser and repro suites?"""
    repo = 'owner/repo'
    setUp_repo, git, commit = ScopeTests.setUp, ScopeTests.git, ScopeTests.commit

    def setUp(self):
        self.setUp_repo()
        self.git('checkout', 'main')
        self.runs, self.job_lists, self.next_id = [], {}, 100
        self.proven = self.commit('src/a.ts', 'site')
        self.ran(self.proven)

    def ran(self, sha, browser='success', repro='success', job='', **changes):
        """Record a main Check run whose heavy job ended like this; job None is still running."""
        self.next_id += 1
        self.runs.append(dict({'id': self.next_id, 'event': 'push', 'head_sha': sha, 'head_branch': 'main',
                               'head_repository': {'full_name': self.repo},
                               'path': '.github/workflows/check.yml'}, **changes))
        if job == '':
            job = 'failure' if 'failure' in (browser, repro) else 'success'
        steps = [{'name': name, 'conclusion': result} for name, result in zip(ci.HEAVY_STEPS, (browser, repro))]
        self.job_lists[self.next_id] = [{'name': 'check', 'conclusion': 'success'},
                                        {'name': 'heavy', 'conclusion': job, 'steps': steps}]
        return self.next_id

    def needed(self, kind='push', current=None):
        event = {'repository': {'default_branch': 'main', 'full_name': self.repo}}
        return ci.heavy_needed(kind, event, self.git, lambda repo, branch: self.runs,
                               lambda repo, run_id: self.job_lists[run_id], current)[0]

    def test_docs_and_python_check_scripts_skip(self):
        for paths in (['AGENTS.md'], ['docs/audits/repair.md'], ['scripts/ci_scope.py'],
                      ['scripts/check-ref.py', 'scripts/test_check_ref.py', 'PRODUCT.md']):
            with self.subTest(paths=paths):
                self.git('reset', '--hard', self.proven)
                for path in paths:
                    self.commit(path, 'change')
                self.assertFalse(self.needed())

    def test_everything_else_runs(self):
        for path in ('src/content/stops/a.mdx', 'src/lib/sims/a.ts', 'public/icon.png', 'docs/curriculum.md',
                     'docs/references.md', 'astro.config.mjs', 'package.json', 'package-lock.json',
                     'scripts/browser.test.mjs', 'scripts/seo.test.mjs', 'scripts/repro.test.mjs',
                     'scripts/lesson-links.mjs', 'scripts/sub/tool.py', 'tool.py',
                     '.github/workflows/check.yml', '.github/workflows/weekly-links.yml', 'unknown.conf'):
            with self.subTest(path=path):
                self.git('reset', '--hard', self.proven)
                self.commit(path, 'change')
                self.assertTrue(self.needed())

    def test_python_script_symlink_runs(self):
        (self.root / 'scripts').mkdir()
        (self.root / 'scripts/tool.py').symlink_to('../src/a.ts')
        self.git('add', '-A')
        self.git('commit', '-m', 'symlink')
        self.assertTrue(self.needed())

    def test_failed_or_cancelled_push_before_is_not_hidden(self):
        for browser, repro, job in [('failure', 'skipped', 'failure'), ('success', 'failure', 'failure'),
                                    ('cancelled', 'skipped', 'cancelled'), (None, None, None)]:
            with self.subTest(browser=browser, repro=repro):
                self.git('reset', '--hard', self.proven)
                del self.runs[1:]
                self.ran(self.commit('src/b.ts', 'bad'), browser, repro, job)
                self.commit('docs/audits/later.md', 'docs only')
                self.assertTrue(self.needed())

    def test_push_cancelled_before_its_jobs_existed_is_not_hidden(self):
        self.job_lists[self.ran(self.commit('src/b.ts', 'never ran'))] = []
        self.commit('AGENTS.md', 'docs only')
        self.assertTrue(self.needed())

    def test_skipped_heavy_job_is_not_proof(self):
        bad = self.commit('src/b.ts', 'bad')
        self.ran(bad, 'failure', 'skipped')
        self.ran(self.commit('AGENTS.md', 'green, suites skipped'), 'skipped', 'skipped')
        self.commit('PRODUCT.md', 'next')
        self.assertTrue(self.needed())

    def test_skips_through_several_skipped_pushes(self):
        self.ran(self.commit('AGENTS.md', 'one'), 'skipped', 'skipped')
        self.commit('PRODUCT.md', 'two')
        self.assertFalse(self.needed())

    def test_newer_failure_on_a_commit_cancels_its_earlier_pass(self):
        self.ran(self.proven, 'failure', 'skipped', event='schedule')
        self.commit('AGENTS.md', 'docs')
        self.assertTrue(self.needed())

    def test_later_red_or_running_run_on_a_skipped_commit_is_not_walked_past(self):
        # site passes, docs skips, weekly on the docs commit does not pass, next docs runs.
        for browser, repro, job in [('failure', 'skipped', 'failure'), (None, None, None)]:
            with self.subTest(job=job):
                self.git('reset', '--hard', self.proven)
                del self.runs[1:]
                docs = self.commit('AGENTS.md', 'docs')
                self.ran(docs, 'skipped', 'skipped')
                self.ran(docs, browser, repro, job, event='schedule')
                self.commit('PRODUCT.md', 'next docs')
                self.assertTrue(self.needed())

    def test_weekly_pass_counts_as_proof(self):
        site = self.commit('src/b.ts', 'more')
        self.ran(site, event='schedule')
        self.commit('AGENTS.md', 'docs')
        self.assertFalse(self.needed())

    def test_only_main_runs_of_this_repository_count(self):
        site = self.commit('src/b.ts', 'more')
        for changes in ({'event': 'pull_request'}, {'head_branch': 'issue-1-test'},
                        {'head_repository': {'full_name': 'fork/repo'}}, {'path': 'fake.yml'}):
            self.ran(site, **changes)
        self.commit('AGENTS.md', 'docs')
        self.assertTrue(self.needed())

    def test_the_running_run_is_not_its_own_proof(self):
        self.commit('AGENTS.md', 'docs')
        current = self.ran(self.commit('src/b.ts', 'more'))
        self.assertTrue(self.needed(current=current))

    def test_no_proof_other_event_or_error_runs(self):
        self.commit('AGENTS.md', 'docs')
        self.assertFalse(self.needed())
        self.assertTrue(self.needed('schedule'))
        self.runs.clear()
        self.assertTrue(self.needed())
        self.runs = None  # an unreadable reply
        self.assertTrue(self.needed())

    def test_workflow_uses_this_rule_and_these_step_names(self):
        # A renamed step would never count as proof, so the suites would always run.
        workflow = (Path(__file__).resolve().parents[1] / '.github/workflows/check.yml').read_text()
        for name in ci.HEAVY_STEPS:
            self.assertIn(f'- name: {name}\n', workflow)
        self.assertIn('python3 -B scripts/ci_scope.py heavy', workflow)


class BusyMainTests(unittest.TestCase):
    """May a branch use a main commit whose `check` job passed while `heavy` still runs?"""
    repo = 'owner/repo'
    setUp_repo, git, commit, event = ScopeTests.setUp, ScopeTests.git, ScopeTests.commit, ScopeTests.event

    def setUp(self):
        self.setUp_repo()
        self.commit('docs/audits/repair.md', 'report')
        self.run = {'id': 7, 'event': 'push', 'head_sha': self.base, 'head_branch': 'main',
                    'head_repository': {'full_name': self.repo}, 'path': ci.WORKFLOW,
                    'status': 'in_progress', 'conclusion': None}
        self.check = {'name': 'check', 'status': 'completed', 'conclusion': 'success'}
        self.heavy = {'name': 'heavy', 'status': 'in_progress', 'conclusion': None}
        self.jobs = {'total_count': 2, 'jobs': [self.check, self.heavy]}

    def api(self, query):
        if '/jobs?' in query:
            if isinstance(self.jobs, Exception):
                raise self.jobs
            return self.jobs
        runs = [self.run] if self.base in query else []
        return {'total_count': len(runs), 'workflow_runs': runs}

    def mode(self, event=None):
        with patch.object(ci, 'gh_api', self.api), patch.dict('os.environ', {'GITHUB_REPOSITORY': self.repo}):
            return ci.plan('push', event or self.event(), self.git, ci.lookup).mode

    def test_passed_check_with_heavy_running_or_waiting_is_a_baseline(self):
        for status in ('in_progress', 'queued'):
            with self.subTest(heavy=status):
                self.heavy['status'] = status
                self.assertEqual(self.mode(), 'docs')

    def test_check_job_not_passed_is_full(self):
        for status, conclusion in [('completed', 'failure'), ('completed', 'cancelled'), ('completed', 'skipped'),
                                   ('in_progress', None), ('queued', None)]:
            with self.subTest(status=status, conclusion=conclusion):
                self.check.update(status=status, conclusion=conclusion)
                self.assertEqual(self.mode(), 'full')

    def test_completed_failed_run_is_full_even_if_check_passed(self):
        for conclusion in ('failure', 'cancelled', 'timed_out', None):
            with self.subTest(conclusion=conclusion):
                self.run.update(status='completed', conclusion=conclusion)
                self.assertEqual(self.mode(), 'full')

    def test_failed_job_in_a_run_still_in_progress_is_full(self):
        self.heavy.update(status='completed', conclusion='failure')
        self.assertEqual(self.mode(), 'full')

    def test_run_not_in_progress_is_full(self):
        for status in ('queued', 'waiting', 'pending', None):
            with self.subTest(status=status):
                self.run['status'] = status
                self.assertEqual(self.mode(), 'full')

    def test_missing_odd_or_unreadable_jobs_are_full(self):
        for reply in ({'total_count': 1, 'jobs': [self.heavy]}, {'total_count': 0, 'jobs': []},
                      {'total_count': 3, 'jobs': [self.check, self.heavy]},
                      {'total_count': 3, 'jobs': [self.check, self.check, self.heavy]},
                      {'jobs': [self.check]}, {'total_count': 1, 'jobs': None}, {'message': 'Not Found'},
                      None, RuntimeError('API unavailable')):
            with self.subTest(reply=reply):
                self.jobs = reply
                self.assertEqual(self.mode(), 'full')

    def test_push_to_main_still_needs_a_completed_baseline(self):
        self.git('checkout', 'main')
        self.commit('docs/audits/other.md', 'report')
        self.assertEqual(self.mode(self.event(branch='main')), 'full')

    def test_issue_branch_run_still_in_progress_is_never_reused(self):
        self.run.update(head_branch='issue-1-test')
        with patch.object(ci, 'gh_api', self.api), patch.dict('os.environ', {'GITHUB_REPOSITORY': self.repo}):
            self.assertIsNone(ci.lookup(self.base, None, busy=True))


class RunTests(unittest.TestCase):
    repo = 'owner/repo'
    sha = 'a' * 40
    def run_record(self, **changes):
        return dict({'id': 7, 'event': 'push', 'head_sha': self.sha,
                     'head_repository': {'full_name': self.repo}, 'head_branch': 'main',
                     'path': '.github/workflows/check.yml', 'status': 'completed',
                     'conclusion': 'success'}, **changes)

    def choose(self, *records, branch='main'):
        return ci.successful_run({'total_count': len(records), 'workflow_runs': list(records)},
                                 self.repo, self.sha, branch)

    def test_actual_green_push(self):
        self.assertEqual(self.choose(self.run_record()), 7)

    def test_documented_workflow_ref_paths(self):
        self.assertEqual(self.choose(self.run_record(path=ci.WORKFLOW + '@main')), 7)
        self.assertEqual(self.choose(self.run_record(path=ci.WORKFLOW + '@refs/heads/issue-1-test',
                                                    head_branch='issue-1-test'), branch=None), 7)
        self.assertIsNone(self.choose(self.run_record(path=ci.WORKFLOW + '@other')))

    def test_wrong_event_repo_branch_or_workflow(self):
        for changes in [{'event': 'pull_request'}, {'head_sha': 'b' * 40},
                        {'head_repository': {'full_name': 'fork/repo'}},
                        {'head_branch': 'other'}, {'path': 'fake.yml'}, {'status': 'in_progress'},
                        {'conclusion': 'failure'}]:
            with self.subTest(changes=changes):
                self.assertIsNone(self.choose(self.run_record(**changes)))

    def test_current_run_is_skipped(self):
        current = self.run_record(id=9, status='in_progress', conclusion=None,
                                  head_branch='issue-1-a')
        older = self.run_record(id=5, head_branch='issue-2-b')
        payload = {'total_count': 2, 'workflow_runs': [current, older]}
        self.assertIsNone(ci.successful_run(payload, self.repo, self.sha, None))
        self.assertEqual(ci.successful_run(payload, self.repo, self.sha, None, skip_run=9), 5)

    def test_latest_failed_or_pending_run_not_masked_by_older_success(self):
        for changes in [{'status': 'in_progress', 'conclusion': None}, {'conclusion': 'failure'}]:
            self.assertIsNone(self.choose(self.run_record(), self.run_record(id=8, **changes)))

    def test_issue_candidate_and_incomplete_response(self):
        self.assertEqual(self.choose(self.run_record(head_branch='issue-1-test'), branch=None), 7)
        self.assertIsNone(self.choose(self.run_record(), branch=None))
        self.assertIsNone(self.choose(self.run_record(head_repository='malformed')))
        self.assertIsNone(ci.successful_run({'total_count': 2, 'workflow_runs': [self.run_record()]},
                                            self.repo, self.sha, 'main'))


if __name__ == '__main__':
    unittest.main()
