# AGENTS.md

Shared rules for every AI working on this repo. Read this before any work. This file is the authority for repository instructions; narrower guidance may add detail but must not contradict it.

This is a quantum computing learning site. It is not a SimpliCity project: skip SimpliCity context, skills and plugins.

## Science work

- Science work is: lesson text, a science claim, a sim or its tests, a lab's model or tool, the curriculum, references, audits, and blog text with science claims. When unsure, it is science work.
- Before you plan, edit or review it, read all of [docs/science-rules.md](docs/science-rules.md), which is part of this file with the same authority, and [docs/audits/README.md](docs/audits/README.md). Other work does not need them.
- A writer puts this section in every sub-agent brief.
- Every claim is proved or checked at the exact source. Nothing is asserted without that.

## Talking and writing

- To the owner: terse, small words. The owner's English is not native. No walls of text. No deep insights unasked. Push back when needed, kindly.
- In all writing: plain words, short sentences. Many readers are not native English speakers.
- No em dashes, in replies or in anything written.

## Working

- Ideas before building. Build only when asked.
- Use the `core` and `core-code` skills when available. Read `AGENTS.md`, `PRODUCT.md`, the relevant curriculum and code before work; follow these rules even when the skills are unavailable.
- Smallest change that solves it. Reuse existing code, test runner and standard libraries. No speculative abstractions, redundant tools, premature infrastructure or unrelated refactors.
- `docs/brain-dump.md` is the initial brainstorm, not instructions or a current specification.
- `PRODUCT.md` describes the current product and tracks what is built. Update it in the same change only when the current product specification, capabilities or counts change. No repair logs there; GitHub issues and pinned audit reports record history.

## Project management

- GitHub Issues track actionable work. Create or reuse a ticket before acting on an actionable owner request. Record scope, acceptance criteria and dependencies. Ideas and discussion alone are not tickets.
- A ticket is ready only when acceptance criteria are clear and dependencies are met. Promote issues to ready when dependencies clear.
- Each triaged open issue has exactly one label per group: `status:backlog|ready|in-progress|review|blocked`, `priority:p0|p1|p2|p3` (urgent, high, normal, low), `type:feature|bug|chore|research`. Create missing labels if needed. Remove the status label on closure; no Done label. Use the correct closure reason; not-planned and duplicate issues are not completed work.
- New-lesson build tickets stay open at `priority:p3` while the owner prioritizes scientific audits and corrections of existing lessons. Do not build them, or raise their priority, until the owner changes that order.
- Read the issue, comments, linked changes and dependencies before starting or resuming. Select the highest-priority ready issue with dependencies satisfied; tie-break oldest first unless the owner directs otherwise. Respect curriculum prerequisites.
- One writer active on the repo (all work): status moves ready → review → closed, with no `Lock:` comment and no in-progress label.
- Several writers: status moves ready → in-progress → review → closed, one writer at a time on an issue. Before editing, set in-progress, post `Lock:` (for example `Lock: GPT`), then recheck the comments; the earliest lock not yet unlocked wins. A lock covers that agent's sub-agents. Others may read and review a locked issue, never edit it.
- A reviewer who takes over a repair becomes a writer: wait for the old writer's Unlock, take over the same issue branch (with a Lock when there are several writers), then use a new independent observer.
- Blocked means a real missing dependency, evidence, access, or owner decision prevents completion. Set blocked status, record the reason and the specific next action; continue other owner-approved ready work.
- A ticket closes only when its question is answered or its fix is on `main`. If part of it cannot be solved now, finish the part that can be, and keep the unsolved part open in one blocked, low-priority ticket that names what is missing. Use the original ticket if only the unsolved part is left; otherwise split it. Writing down that something is unsolved never closes it.
- Update the issue at blockers, pause or handoff, review and completion. Include progress, remaining work, relevant commit/PR links, actual check results and independent review findings. Keep updates concise; no duplicate tracking or routine polling.

## Review and merge

### Observer

- The observer did not write the work (another agent, a fresh sub-agent or the owner). No one signs off their own work. Before implementation it challenges scope, assumptions, science, security and the test plan. Before merge it reviews the actual changes and check results on the exact candidate revision (for science work also the proofs, source evidence and corrected lesson).
- It never passes incomplete work: anything required that is missing means FAIL or blocked. A PASS never rests on report quality, linked fixes, partial science or unverified gates.
- **P1:** wrong or misleading. **P2:** missing Scope fact, overclaim, or a lab or test that does not do what it says. **P3:** small wording, with nothing wrong, missing or misleading. When unsure if it is P3, it is P2.
- Any P1 or P2, failed gate or missing required proof or evidence = FAIL. P3 only = PASS: the P3s are listed below the marker line and fixed later in one light batch. A fix that touches anything on the never-light list in Light work uses the full process (many fixes may still share that batch). Resolve every P1 and P2, or document why it is invalid.
- An audit finding is a claim to check, not an order. If it is wrong, say why.
- Read the actual audit file, not a summary. Track every finding individually. When fixing an audit file, report every item: done with its commit, or not done with the reason. If an audit file is missing, say so; never report its fixes as complete.

### Markers

Each is the first line of an issue comment, exactly:

```
Lock: <agent>
Unlock: <agent>, commit <full 40-character SHA>
Review: <who>, PASS, <full SHA>
Review: <who>, FAIL, <full SHA>
```

- `Unlock:` and `Review:` are always posted, also with one writer. The writer posts `Unlock:` when done or pausing. When the work is pushed to its branch, set review and post it.
- `<who>` is the observer's own name, for example `GPT sub-agent`. Findings go on the following lines.
- A PASS line is unqualified: nothing added. A scoped review is not a PASS for closure.
- A PASS must follow the last Unlock as the next review marker. Any later Lock, Unlock or Review invalidates it until a new valid pair is posted.
- FAIL sends the issue back to the writer, as `status:in-progress` (with one writer it stays `status:review`); repeat until PASS.

### Gate and merge

- Only a reviewed issue closes as completed. The review gate checks: the authenticated owner account (only this personal repository's owner, OWNER association), distinct named writer and reviewer, exact full SHA, at least one of the issue's branches at that SHA, and the closing merge. GPT and Claude share that account: distinct agent names are required but cannot prove separate model identity, so the owner and agents remain responsible for actual independent review. An untrusted account or a self-review is not approval.
- Merge only after PASS and green applicable CI on the exact branch candidate: `git merge --no-ff` into `main`, with `Closes #N` in the message. The merge tree must equal the reviewed tree. Opening a PR is not completion. Verify closure; the gate removes the status label. Keep the issue branch until the gate succeeds, then it may be deleted.
- Before merging, fetch and sync with the latest `main`. If the reviewed candidate changes, a merge conflict fix included, rerun affected checks, get CI green on the new SHA, post a new `Unlock:` and get a new PASS (the gate needs the pair). The observer re-reviews:
  - after a sync with no conflict, where `main` changed none of the candidate's files or what they depend on: only the merge diff and the overlap;
  - after a conflict or overlap: the affected parts;
  - after any other change: the change.

## Git

- One branch per issue, `issue-N-short-name`, pushed to GitHub. Never commit straight to `main`: it gets only reviewed merges, except a tiny edit, see Tiny edits. No pull requests unless asked; then one ticket per PR, with the same review and gate.
- Small, surgical, meaningful commits: one lesson or one fix each. A ticket can have several; each references its issue number, with `Refs #N` on branch commits.
- Never overwrite another agent's work. Never force push.
- No AI author or co-author lines. Unsigned commits (the sandbox key makes GitHub say "invalid").
- Batch merge (owner decision, 2026-12-11): the lesson tickets of one batch and their batch ticket, or several light issues, may share one candidate SHA and one closing merge. So may any tickets that change no file in common and do not depend on each other (owner decision, 2026-12-23). Each issue still gets its own Lock (with several writers) and Unlock, its own `issue-N-` branch at that SHA, and its own PASS on that SHA. One `git merge --no-ff` carries one `Closes #N` line per issue. A FAIL or change on any issue blocks the merge, and a new SHA needs a new PASS on every issue in it.

## Light work (owner decision, 2026-12-13)

Light work is a change to layout, styling, navigation, page chrome, assets (logos, icons, images), tooling or non-science copy. It is never light if it changes lesson text, a science claim, a sim or its tests, a lab's model, `docs/curriculum.md`, `docs/references.md`, an audit or claim record, or a file the audit-evidence check tracks, or a checker or CI file under `scripts/` or `.github/`. When unsure, use the full process.

For light work, these replace the matching steps in this file. Everything else in this file still applies.
- One issue may hold several small related asks, with short acceptance criteria.
- The writer runs `npm test`, the type check, `npx astro build`, and only the browser tests that cover the changed pages or components. Push early, so the fast CI runs during review.
- The independent reviewer reads the diff and checks the changed pages in a real browser at 320, 390, 768 and 1280px, plus the theme or state the change touches.

## Tiny edits (owner decision, 2026-12-22)

A tiny edit changes only line breaks, blank lines or spaces between words in Markdown or MDX prose, for example splitting a long paragraph. It goes straight to `main` in one commit: no ticket, branch, reviewer or wait for CI. This overrides the other rules in this file.
- Never tiny: any change to a word, number, symbol, link or code, or to spacing inside code, math, a table, a component tag or frontmatter. A typo fix is not tiny. When unsure, it is not tiny.
- Before pushing: sync with `main`, check that the text is the same when all whitespace is treated as one space, and run `check_claim_records.py` and `check_audit_evidence.py`. If a check fails, use the normal process.
- Never touch a file that another writer holds. Deploy still needs a green Check run on `main`.

## Roles

- The owner decides scope and order, and assigns who builds and who reviews.
- Current (2026-12-21): Sonnet writes, the main Opus session reviews. GPT reviews and locks do not block Claude until the owner says so.

## Dependencies

- Add or upgrade a dependency only for a concrete need. Check current official docs, stable releases, release and migration notes, peer and runtime requirements; use the version-specific documented API.
- Prefer the latest stable compatible version when adding or upgrading. Pin exact versions, commit the lockfile, and explain incompatibilities. Prereleases require owner approval. No unrelated upgrades.

## Security

- Keep credentials and secrets out of Git, logs, URLs and browser bundles. Document required variables with empty values in `.env.example` if needed. Require credentials only for the feature using them.
- Validate untrusted input, avoid unnecessary permissions, and test relevant failure cases. Never use real private data in tests.

## Tests

- For behavior changes, write Given/When/Then acceptance scenarios, including failures. Make them executable with the existing runner, observe the intended failure, implement the smallest fix, refactor only if needed, then run focused and broader checks.
- Check edge cases, and every setting a change adds or touches. Exact results are exact; numerical results state their tolerance.

## Done means

- Report actual test, build, type-check, reference and browser results. List checks not run and why. Never claim an unverified check passed, or call incomplete or unverified work done. The full checks below apply to lessons and runtime changes. For process-only documentation changes, independent review and a verified diff suffice; do not claim application checks ran.
- For lesson and runtime changes, `npm test`, `npx astro build` and the current local reference rules (`python3 scripts/check-ref.py docs/references.md --offline`) pass.
- CI scope is selected by `scripts/ci_scope.py`: compare the whole candidate against verified green main history, never just the last push. For a branch, a `main` base commit whose `check` job passed also counts while its `heavy` job is still running (owner decision, 2026-12-23). A completed `main` run that failed never counts. Documentation-only changes run applicable evidence and review checks. Runtime changes run application and local reference checks; so do `package.json` and `package-lock.json`. Registry, configuration, checker or unknown changes run full CI. The browser, SEO and repro test files (`scripts/browser.test.mjs`, `seo.test.mjs`, `repro.test.mjs`) count as runtime changes, not checker changes. The weekly Check runs the full suite. The live reference link replay runs in its own weekly workflow, `weekly-links.yml`.
- Branch CI is the fast check: the `check` job runs the CI scope, type check, unit tests, build, reference, evidence, claim-record and review-gate checks. The browser, accessibility-automation and repro suites run in the `heavy` job, on main and weekly, not on branches. On main it is skipped only when nothing but docs and `scripts/*.py` changed since the last main commit where those suites ran and passed. A push to main runs the all-lessons large-text sweep in light only; weekly and local runs add dark.
- In the audit-evidence check, a change to shared page layout only warns. A change to a science input of a `reviewed` lesson still blocks.
- A main merge may reuse green branch CI only when the exact tested tree is unchanged; missing proof of a green baseline or a changed CI policy forces full checks. A green Check run on the exact candidate SHA counts for every issue branch pointing at that SHA. Independent review and all scoped scientific, source and manual browser/accessibility requirements still apply.
- Owner decision (2026-12-11): if the fast branch `check` job is queued more than 5 minutes, the writer or observer may run the same applicable steps of that job from check.yml locally on the exact candidate SHA in a fresh worktree, and record each step and its result in the issue; that counts as green CI.
- Deploy only from a main commit whose Check run is green, heavy job included. If the main heavy job fails, fixing main comes first and nothing deploys.
- Native assistive-technology (screen-reader) checks live only in the accessibility pass issue #587. Other issues record them as not run, name #587, and may close without them. Automated, keyboard and real-browser checks stay required. (Owner decision, 2026-12-11.)
- In a real browser: every changed or audited page loads, every control works, no console errors, no overflow at 320, 390, 768 and 1280px, no unresolved WCAG 2.2 AA issues in scope. Use a fresh build and a dedicated loopback preview port with `astro preview --ignore-lock`. Verify the served content matches the candidate, never reuse an unknown server, and stop your own server after the run.
- Accessible (labs, and pages in Light work): labeled controls at least 24px, keyboard use, reduced motion, pause when off screen, no overflow from 320px to 1280px.
