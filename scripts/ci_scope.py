"""Choose CI gates from an authenticated green baseline, never the last branch push."""
import json
import os
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import PurePosixPath

SHA = re.compile(r'[0-9a-f]{40}')
WORKFLOW = '.github/workflows/check.yml'
DOCS = {'AGENTS.md', 'CLAUDE.md', 'PRODUCT.md', 'docs/brain-dump.md',
        'docs/browser-checks.md', 'docs/independent-proof-audit.md',
        'docs/deploy.md', 'docs/repo-settings.md', 'docs/blog-strategy.md',
        'docs/adversarial-science-audit-2026-11-30.md', 'docs/science-rules.md',
        'LICENSE', 'LICENSE-CONTENT.md', 'LICENSES.md', 'CONTRIBUTING.md',
        '.github/pull_request_template.md'}
DOCS_PREFIXES = ('.github/ISSUE_TEMPLATE/',)
# Suite files run only by the heavy job (seo.test is imported by browser.test),
# so a change to one is a site change. Every other script stays full.
SITE_TESTS = {'scripts/browser.test.mjs', 'scripts/seo.test.mjs', 'scripts/repro.test.mjs'}
# Audit data the site is built from (/evidence/, /audits/): a change to it is a site change, not docs.
SITE_DATA = {'docs/audits/claims.json', 'docs/audits/claims-extra.json', 'docs/audits/log.json'}
# Dependency files: every local check still runs; only the online reference lookup is skipped.
PACKAGES = {'package.json', 'package-lock.json'}
# Only these change how CI itself runs.
POLICY = ('scripts/ci_scope.py', 'scripts/test_ci_scope.py')


@dataclass(frozen=True)
class Plan:
    mode: str
    reason: str
    baseline: str = ''
    run_id: int | None = None


def git(*args):
    return subprocess.check_output(['git', *args], text=True, timeout=60).strip()


def check_passed(reply):
    """True when a run's `check` job passed and none of its jobs has failed."""
    jobs = reply['jobs']
    check = [job for job in jobs if job['name'] == 'check']
    return (reply['total_count'] == len(jobs) and len(check) == 1
            and check[0]['status'] == 'completed' and check[0]['conclusion'] == 'success'
            and all(job['conclusion'] in (None, 'success', 'skipped') for job in jobs))


def successful_run(payload, repo, sha, branch, skip_run=None, jobs=None):
    """Only exact, same-repository Check push runs; do not hide a newer failure.

    With `jobs`, a named branch may also use a run still in progress whose `check` job passed."""
    if not isinstance(payload, dict) or not isinstance(payload.get('workflow_runs'), list):
        return None
    runs = payload['workflow_runs']
    if payload.get('total_count') != len(runs):
        return None
    candidates = []
    for run in runs:
        if skip_run is not None and isinstance(run, dict) and run.get('id') == skip_run:
            continue  # The running job itself is never its own proof.
        if (not isinstance(run, dict) or run.get('head_sha') != sha
                or run.get('event') != 'push'
                or not isinstance(run.get('head_repository'), dict)
                or run['head_repository'].get('full_name') != repo
                or type(run.get('id')) is not int or run['id'] <= 0):
            return None
        name = run.get('head_branch')
        # GitHub returns either the workflow path or the path qualified by
        # its branch. Never accept a different workflow or unrelated ref.
        if not isinstance(name, str) or run.get('path') not in (
                WORKFLOW, f'{WORKFLOW}@{name}', f'{WORKFLOW}@refs/heads/{name}'):
            return None
        if (name == branch if branch is not None else name.startswith(('issue-', 'audit/', 'fix/'))):
            candidates.append(run)
    if not candidates:
        return None
    latest = max(candidates, key=lambda run: run['id'])
    if latest.get('status') == 'completed' and latest.get('conclusion') == 'success':
        return latest['id']
    if (jobs and branch is not None and latest.get('status') == 'in_progress'
            and latest.get('conclusion') is None and check_passed(jobs(latest['id']))):
        return latest['id']
    return None


def lookup(sha, branch, busy=False):
    repo = os.environ['GITHUB_REPOSITORY']
    query = f'repos/{repo}/actions/workflows/check.yml/runs?head_sha={sha}&event=push&per_page=100'
    payload = gh_api(query)
    skip = os.environ.get('GITHUB_RUN_ID', '')
    jobs = (lambda run_id: gh_api(f'repos/{repo}/actions/runs/{run_id}/jobs?per_page=100')) if busy else None
    return successful_run(payload, repo, sha, branch, int(skip) if skip.isdigit() else None, jobs)


def changes(git, base, head):
    # Raw NUL records preserve arbitrary paths, deletion and type/mode changes.
    records = git('diff', '--raw', '-z', '--no-renames', base, head).split('\0')
    if records[-1] != '' or len(records) % 2 != 1:
        raise ValueError('unexpected diff')
    result = []
    for header, path in zip(records[0:-1:2], records[1::2]):
        old, new, _, _, status = header.removeprefix(':').split()
        if not header.startswith(':') or not path:
            raise ValueError('invalid diff record')
        regular = status in ('A', 'M', 'D') and {old, new} <= {'000000', '100644'}
        result.append((path, regular))
    return result


def is_docs(path):
    if path in SITE_DATA:
        return False
    return path in DOCS or path.startswith(DOCS_PREFIXES) or (
        path.startswith(('docs/audits/', 'docs/research/'))
        and PurePosixPath(path).suffix in ('.md', '.json', '.jsonl', '.txt', '.pdf', '.log'))


def mode_for_changes(files):
    mode = 'docs'
    for path, regular in files:
        if not regular:
            return 'full'
        if is_docs(path):
            continue
        if path == 'docs/curriculum.md' or path in SITE_DATA or path in SITE_TESTS or path in PACKAGES or path.startswith(('src/', 'public/')):
            mode = 'app'
        else:
            # Registry, configuration, tool changes, and unknown paths.
            return 'full'
    return mode


# The heavy job's suite steps in check.yml. A run proves the suites only when both really ran.
HEAVY_STEPS = ('Browser and automated accessibility checks', 'Reproducible build and unique ids')


def leaves_site_alone(path, regular):
    """True for a change that cannot reach the built site or its browser and repro suites."""
    file = PurePosixPath(path)
    return regular and (is_docs(path) or (str(file.parent) == 'scripts' and file.suffix == '.py'))


def gh_api(query):
    return json.loads(subprocess.check_output(['gh', 'api', query], text=True, timeout=30))


def main_runs(repo, branch):
    # The newest 100 runs: proof older than that is not looked for, the suites just run.
    return gh_api(f'repos/{repo}/actions/workflows/check.yml/runs?branch={branch}&per_page=100')['workflow_runs']


def run_jobs(repo, run_id):
    return gh_api(f'repos/{repo}/actions/runs/{run_id}/jobs?per_page=100')['jobs']


def heavy_suites(jobs):
    """What one Check run shows about the heavy suites: 'passed', 'failed' or 'not run'."""
    job = next((job for job in jobs if job['name'] == 'heavy'), None)
    if job is None or job['conclusion'] == 'skipped':
        return 'not run'
    steps = {step['name']: step['conclusion'] for step in job.get('steps', [])}
    suites = {steps.get(name) for name in HEAVY_STEPS}
    if job['conclusion'] == 'success' and suites == {'success'}:
        return 'passed'
    if job['conclusion'] == 'success' and suites == {'skipped'}:
        return 'not run'  # A green job that skipped its suites proves nothing.
    return 'failed'


def heavy_needed(kind, event, git=git, runs=main_runs, jobs=run_jobs, current=None):
    """(run the heavy suites?, why). A push to main may skip them only when they passed where
    they last ran (or started) on main, and nothing that reaches the site differs from there."""
    if kind != 'push':
        return True, 'not a push'
    try:
        repo, main = event['repository']['full_name'], event['repository']['default_branch']
        paths = (WORKFLOW, f'{WORKFLOW}@{main}', f'{WORKFLOW}@refs/heads/{main}')
        by_commit = {}
        for run in runs(repo, main):
            if (run['event'] in ('push', 'schedule') and run['head_branch'] == main and run['path'] in paths
                    and run['head_repository']['full_name'] == repo and run['id'] != current):
                by_commit.setdefault(run['head_sha'], []).append(run['id'])
        history = git('rev-list', '--first-parent', 'HEAD').splitlines()
        for sha in history:
            # The newest commit where the suites ran (its newest such run) decides, pass or not.
            states = (heavy_suites(jobs(repo, run_id)) for run_id in sorted(by_commit.get(sha, ()), reverse=True))
            state = next((state for state in states if state != 'not run'), None)
            if state is None:
                continue
            if state != 'passed':
                return True, f'the suites failed or are still running on {sha}'
            if all(leaves_site_alone(*change) for change in changes(git, sha, history[0])):
                return False, f'only docs and check scripts changed since {sha}, where the suites passed'
            return True, f'the site may differ from {sha}, where the suites last passed'
        return True, 'no main commit with passed suites found'
    except Exception as error:
        # Missing history, API errors and odd replies must increase work.
        return True, f'could not classify: {error}'


def plan(kind, event, git=git, lookup=lookup):
    try:
        if kind not in ('push', 'pull_request'):
            return Plan('full', 'scheduled or other event')
        head = git('rev-parse', 'HEAD')
        main = event['repository']['default_branch']
        remote = 'refs/remotes/origin/' + main
        parents = git('rev-list', '--parents', '-n', '1', head).split()[1:]
        if kind == 'push':
            if (event.get('after') != head or event.get('forced') or event.get('deleted')
                    or not event['ref'].startswith('refs/heads/')):
                return Plan('full', 'unverified push')
            if event['ref'] == 'refs/heads/' + main:
                base = event['before']
                ref = head
                if not SHA.fullmatch(base) or base not in git('rev-list', '--first-parent', ref).splitlines():
                    return Plan('full', 'unverified main ancestry')
                files = changes(git, base, head)
                policy_changed = any(path.startswith('.github/workflows/') or path in POLICY
                                     for path, _ in files)
                if (len(parents) == 2 and parents[0] == base and all(regular for _, regular in files)
                        and not policy_changed
                        and git('merge-base', base, parents[1]) == base
                        and git('rev-parse', head + '^{tree}') == git('rev-parse', parents[1] + '^{tree}')):
                    if run := lookup(parents[1], None):
                        return Plan('reuse', 'identical tree to green issue branch', parents[1], run)
            else:
                try:
                    # Same SHA already green on another issue branch: reuse it.
                    # An API error or no green run falls through to normal scope.
                    run = lookup(head, None)
                except Exception:
                    run = None
                if run:
                    return Plan('reuse', 'green Check on the same commit', head, run)
                ref = remote
                base = git('merge-base', head, ref)
                files = changes(git, base, head)
        else:
            pr = event['pull_request']
            base = pr['base']['sha']
            ref = remote
            if pr['base']['ref'] != main or parents != [base, pr['head']['sha']]:
                return Plan('full', 'unverified PR merge tree')
            files = changes(git, base, head)
        if not SHA.fullmatch(base) or base not in git('rev-list', '--first-parent', ref).splitlines():
            return Plan('full', 'no verified first-parent main baseline')
        # A branch does not wait for main's heavy job; it never runs those suites itself.
        # A push to main still needs a completed green run.
        busy = kind != 'push' or event['ref'] != 'refs/heads/' + main
        if not (run := lookup(base, main, busy=busy)):
            return Plan('full', 'no successful baseline Check')
        return Plan(mode_for_changes(files), 'whole candidate diff against the main baseline', base, run)
    except Exception:
        # Missing refs, malformed API replies, permission errors and timeouts must
        # increase work, not silently suppress gates.
        return Plan('full', 'could not verify baseline or diff')


def heavy_main():
    try:
        with open(os.environ['GITHUB_EVENT_PATH'], encoding='utf-8') as stream:
            event = json.load(stream)
    except (OSError, ValueError, KeyError):
        event = {}  # A push then cannot be classified, so the suites run.
    run_id = os.environ.get('GITHUB_RUN_ID', '')
    needed, reason = heavy_needed(os.environ.get('GITHUB_EVENT_NAME'), event,
                                  current=int(run_id) if run_id.isdigit() else None)
    print(f'Heavy suites run: {needed}; {reason}')
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as stream:
        stream.write(f'run={str(needed).lower()}\n')


if __name__ == '__main__':
    if sys.argv[1:] == ['heavy']:
        heavy_main()
        sys.exit(0)
    with open(os.environ['GITHUB_EVENT_PATH'], encoding='utf-8') as stream:
        result = plan(os.environ['GITHUB_EVENT_NAME'], json.load(stream))
    scopes = {
        'full': 'Application, reference metadata, evidence and review checks.',
        'app': 'Application, local reference, evidence and review checks; reuse unchanged metadata.',
        'docs': 'Evidence and review checks; reuse unchanged application and reference inputs.',
        'reuse': 'Reuse exact-tree branch checks; run CI scope regressions.',
    }
    summary = (f'CI scope: {result.mode}; {result.reason}\n'
               f'{scopes[result.mode]}\n'
               f'Candidate: {git("rev-parse", "HEAD")} tree {git("rev-parse", "HEAD^{tree}")}\n'
               f'Baseline: {result.baseline or "none"}; Check run: {result.run_id or "none"}\n')
    print(summary)
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as stream:
        stream.write(summary)
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as stream:
        stream.write(f'mode={result.mode}\n')
