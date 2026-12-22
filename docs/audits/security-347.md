# Website, dependency and CI security audit (#347)

**Pin:** `c93452b387a4e657e5f469da622b9c4bbd4de7fa`, 2026-12-05. [Issue #347](https://github.com/alinademi/quantum-algos/issues/347). This is a scoped source/build audit, not a production penetration test or a declaration of security. Repository metadata reports public visibility; actual hosted Actions permission defaults, branch protection, secret inventory and deployment settings were not exposed by the available repository connector. The managed security-scan runner and its required supporting resources were not available; independent observer and local offline/synthetic verification were used instead. No live issue mutation for attack testing, malicious URL visits, secret extraction or external target testing.

## Boundary inventory

| Path | Reviewed trust boundary and result |
|---|---|
| `astro.config.mjs`, `src/pages/**`, `src/layouts/Layout.astro` | Static Astro routes (home, map, words, blog and lesson); collection data, Markdown/MDX, curriculum and sources are Git-tracked build inputs. No account, auth endpoint, runtime API or server-side request handler found. Release host headers are separate. Repository write/merge is a trusted execution boundary: MDX and build scripts can run code. |
| `Finder.astro:25–35`, `DepthDial.astro:23–26` | Map search uses substring filtering and text output; localStorage key qce-depth remembers only matching fixed radio values. No user data persistence beyond this preference was found. Query/hash and malformed storage smoke probes did not inject content. |
| `MathLab.astro:48–106`, `math-lab.ts:84–99`, `binary.ts:5–17`, `CircuitCode.astro:53–58`, `circuit-languages.ts:20–40` | Static import map, validated choices/typed inputs, result/error textContent; restricted circuit parser, no general language execution. Invalid HTML-like input, out-of-range wires, length and gate-count tests rejected. Very large client-local strings could still cost local browser work; no cross-user persistence or shared backend shown. Three UI paths sampled, not exhaustive fuzzing. |
| `Glyph.astro:37`, `algorithm-ui.ts`, `curriculum.ts:53–56`, `LearnMore.astro:14` | Sole identified application raw-HTML sink is a seeded static SVG generator, called with hard-coded glyph names; ordinary readouts use text/DOM creation. Build-time reference hrefs come from the tracked registry; no runtime reader-controlled link path found. Reference rules require HTTPS/no credentials; see finding S2 for fetch enforcement. |
| `check.yml`, `review-gate.yml` | Push, regular PR and weekly schedule CI execute lockfile install, tests and build; review gate closed-issue job has issues:write, quotes its API args and does not checkout PR code. No pull_request_target or deployment workflow found. Check workflow has inherited token permissions and checkout credential defaults, see S4. |
| Lockfile / credentials | 528 locked dependency positions, each with registry.npmjs.org resolved URL and integrity hash; one declared hasInstallScript flag (optional fsevents 2.3.3). No tracked env, PEM/key or npmrc config found by filename checks; current-tree text scan for common private-key/API/GitHub/AWS token formats found no match. This is a narrow pattern scan, not proof of absence, full history scan, binary inspection or live Actions secret audit. |

## Verified findings and repair queue

Severity concerns the actual path and impact, not generic package scores. Fixes belong on separate branches, not in this read-only audit.

| ID and disposition | Evidence, prerequisites and impact | Focused repair |
|---|---|---|
| S1 Medium integrity flaw | `.github/workflows/review-gate.yml:24–25` selects comment body and tests its text, but not trusted reviewer identity, independent writer or exact reviewed SHA. Independent local fixture using current jq and predicate accepted a synthetic marker with no author association after an Unlock, with review label true. An authorized actor must still close the issue; no ability to close without permission or execute code is demonstrated. Accepting spoofed review text defeats the review-integrity control. | [#531](https://github.com/alinademi/quantum-algos/issues/531): authorize reviewer identity, bind to last authorized unlock and exact reviewed SHA; reject malformed or untrusted markers. |
| S2 Low fetch enforcement | `scripts/check-ref.py:274–285,313–320` reports disallowed external pick, then hands all picks to the fetch loop. Mocked get recorded the rejected synthetic file URL. No sensitive file opened or contents leaked. `get:30–38` also accepts arbitrary Retry-After delay and reads/decompresses whole response; mocked 86400-second header accepted without sleeping. Private HTTPS destinations are not rejected by current URL validator. Inline lesson path filters rejected links before fetch (counterevidence). Only Git-tracked inputs and local/weekly trusted checker are involved, not public website SSRF; repo contributors can already change code. | [#532](https://github.com/alinademi/quantum-algos/issues/532): enforce validation at fetch boundary, bounded request/retry/body/decompression and redirect/private-destination policy; mock regression. |
| S3 Low dependency, conditional reachability | npm audit on exact lockfile reports four low entries corresponding to **one** advisory: direct affected transitive package `katex@0.16.47`, via `rehype-katex@7.0.1` and `remark-math@6.0.0 → micromark-extension-math@3.1.0`. [Maintainer advisory GHSA-238p-pmpm-9mq7](https://github.com/KaTeX/KaTeX/security/advisories/GHSA-238p-pmpm-9mq7) / CVE-2026-103923 covers >=0.11.0 and <0.18.2, fixed 0.18.2. It requires a separately polluted prototype or attacker control of renderer-option prototype plus untrusted TeX and rendered output. Synthetic inherited trust permitted a benign href in MathML; clean options did not. No client or build input path meeting pollution and untrusted-TeX conditions was found. Static trusted MDX, build-time rendering, default trust false (`katex-options.mjs`); no public-site XSS claim. | [#533](https://github.com/alinademi/quantum-algos/issues/533): compatible patched resolution (no blind npm audit fix --force), verify affected math build/tests. |
| S4 Hardening, effective access unknown | `.github/workflows/check.yml:5–20` lacks explicit permissions and uses checkout defaults plus mutable major action references. Untrusted PR code can execute during its CI as designed. GitHub regular fork PR defaults restrict token/withhold secrets, unlike pull_request_target; effective repository setting not inspected. No actual write token or credential leak claim. The review gate uses explicit issue-write scope without checkout. | [#534](https://github.com/alinademi/quantum-algos/issues/534): explicit least privilege, disable persisted checkout credentials, pin actions/approved lockfile, inspect effective repo settings if available. |

Official sources reviewed 2026-12-05: [KaTeX maintainer advisory](https://github.com/KaTeX/KaTeX/security/advisories/GHSA-238p-pmpm-9mq7) (affected versions, exploit preconditions, fix); [GitHub regular PR vs pull_request_target](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target), [workflow token permissions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions), [secure use and SHA pinning](https://docs.github.com/en/actions/reference/security/secure-use), [checkout documentation](https://github.com/actions/checkout) (v4, credential persistence). No dependency safety claim beyond the advisory database response.

## Actual reproducible checks

- `npm audit --json --ignore-scripts`: exit 1, 4 low, zero moderate/high/critical; only one distinct advisory. Verified installed KaTeX tree with `npm ls katex --all`. No dependency changed. Lockfile supplied 528 positions, 0 missing integrity/resolved URLs.
- `python3 -B docs/audits/security-347-local.py`: exit 0, reproduced S1 and S2 predicates using synthetic comment data, mock fetch and mock rate-limit wait. No outbound API/network or target-file reads by the synthetic fetch. Passing probe asserts the observed **failures**, not a fix.
- `npm run build`: exit 0, 345 pages.
- `python3 -B docs/audits/security-347-html.py`: exit 0 on all 345 generated HTML pages. 13,373 anchor links (10,358 local; 3,015 external HTTPS), 1,707 script tags; zero nonmatching scheme/resource/inline-event/embedded tag findings under scan rules. Static inventory only, not executed full site or a proof of safe dynamic JS.
- `QCE_BROWSER_EXECUTABLE=... node docs/audits/security-347-browser.mjs`: exit 0, Chromium 158.0.8127.0. Local loopback preview; routed/blocked any nonlocal request. Map search/query/hash marker, stored invalid depth choice, binary HTML-like/oversized/non-bit inputs and circuit malformed wire/too many statements tested and recovered to valid input. No marker element/execution, external requests or page errors. Synthetic KaTeX trust behavior observed using benign URL, no click or request.
- Pinned main baseline: 3277/3277 unit tests, 29/29 reference and audit-guard tests, typecheck exit 0 (0 errors, 0 warnings, 181 hints). No full site-wide reference replay or manual/native accessibility audit for this process-only security review.

## Gaps and disposition

Live configured GITHUB_TOKEN policy, branch protections, secrets inventory, deployment host security headers (CSP/HSTS/framing), CDN/TLS, runtime traffic, every lab input path, historical secret exposure, full supply-chain provenance and exhaustive dynamic analysis not verified. No production URL was probed. Parent issue reports the audit scope and actionable follow-ups, not repaired vulnerabilities or a deployment security PASS. Existing science/reference/native-accessibility gates remain separate; no new source lesson/runtime or dependency changes. Independent observer must check the report and exact evidence before issue review; closure is subject to repository review/CI rules.

## Follow-up, 2026-12-22, revision 119a75b040b784ae7dd02be45960e7f21eb65535

The text above is the audit of 2026-12-05 at `c93452b`. It is left as written. Its scripts are kept at its commit and are not copied here: [local probes](https://github.com/alinademi/quantum-computing-central/blob/52c971bb843dbcecbc1315db8ea6a569e974d735/docs/audits/security-347-local.py), [HTML inventory](https://github.com/alinademi/quantum-computing-central/blob/52c971bb843dbcecbc1315db8ea6a569e974d735/docs/audits/security-347-html.py), [browser probes](https://github.com/alinademi/quantum-computing-central/blob/52c971bb843dbcecbc1315db8ea6a569e974d735/docs/audits/security-347-browser.mjs). The local probes assert the old failures, so they are history and were not run again.

This follow-up is a source, build, settings and local browser check. It is not a penetration test and not a statement that the site is secure.

### Old findings

| ID | State at this revision | Evidence |
|---|---|---|
| S1 review gate | Fixed (#531, closed) | `scripts/check_review_gate.py:36-37` reads markers only from the repository owner with OWNER association. Lines 49-55 need an exact Unlock then PASS, two different agent names and one full SHA. Line 109 needs the candidate as second parent of the closing merge. `test_check_review_gate.py`: 27 tests, OK. |
| S2 reference fetch | Fixed (#532, closed) | `scripts/check-ref.py:731-737` drops a disallowed link before it joins the fetch groups. `safe_url` (line 51) allows only https, port 443, public DNS names and no credentials. `public_addresses` (line 75) rejects non-public addresses. Lines 37-42 bound requests, redirects, tries, retry wait and response size. `get` (line 191) has a process deadline. `test_check_ref.py`: 43 tests, OK. |
| S3 KaTeX advisory | Fixed (#533, closed) | `package.json:36` overrides `katex` to 0.19.1; the advisory is fixed from 0.18.2. `npm ls katex --all` shows only 0.19.1. KaTeX is not in today's `npm audit`. |
| S4 CI hardening | Fixed (#534, closed) | `check.yml:24-26` and `weekly-links.yml:11-12` are read only. `review-gate.yml:9-11` has `contents: read` and `issues: write`. All 4 checkout steps set `persist-credentials: false`. All 7 `uses:` lines are pinned by full SHA. |
| Headers (#571, closed) | Present on the live site | See Live headers. |

Both test files were run with `python3.12 -B -m unittest discover -s scripts -p <file>`.

Action pins, checked with `gh api repos/<action>/git/ref/tags/<tag>`: `actions/checkout@11d5960a326750d5838078e36cf38b85af677262` is the commit of tag `v4.4.0`. `actions/setup-node@49933ea5288caeca8642d1e84afbd3f7d6820020` is the commit of tag `v4.4.0`.

### Repository settings (read only, 2026-12-22)

These match [docs/repo-settings.md](../repo-settings.md): pull request creation `collaborators_only`; ruleset 29334379 "Protect main and deploy", active, no bypass, rules `deletion` and `non_fast_forward` on `main` and `deploy`; fork approval `all_external_contributors`; default workflow token `read`.

Also seen:

- Actions secrets: 0. Actions variables: 0. Environments: 0. Deploy keys: 0. Collaborators: 1.
- The token cannot approve pull requests.
- Secret scanning and push protection are enabled. The secret scanning alert list is empty.
- Dependabot alerts and security updates are disabled. There is no code scanning analysis.
- `allowed_actions` is `all` and `sha_pinning_required` is false. SHA pins are a rule in the files, not enforced by GitHub.
- The ruleset does not require a review or a passing check before a push to `main`. A writer with push access can push there. The review gate acts when an issue is closed, not on push.

The last four points are observations for the owner, not verified defects.

### Dependencies: new finding S5

`npm audit --json` exit 1: 14 packages, 10 high, 4 moderate, 0 low, 0 critical. These are not the old S3. They come from advisories in three parsing libraries and the packages that depend on them.

| Package in tree | Advisory | Published | Fixed in |
|---|---|---|---|
| `domutils` 3.2.2 | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) (high); [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) (moderate) | 2026-12-22 | 4.1.0 |
| `parse5` 7.3.0 (under `cheerio`) | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84) (high) | 2026-11-19 | 8.1.1 |
| `css-what` 6.2.2 and 7.0.0 | [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4), [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942), [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) (moderate) | 2026-12-10 | 8.1.0 |

The `parse5` 8.1.1 copies used by the Markdown processor are not affected.

Paths (`npm ls`): `markmap-lib@0.18.13` to `markmap-html-parser` to `cheerio@1.0.0`; and `astro@7.4.13` to `svgo@4.1.0`.

Reachability in this static site: low.

- There is no server. Visitors send no input to these libraries.
- `markmap-lib` is imported by `src/lib/mindmap.ts`. Besides its test, only the frontmatter of `src/pages/mindmap.astro` imports that file. It runs at build time on text made from the tracked curriculum, with names escaped. The page's client script imports `markmap-view`, whose tree does not hold these packages.
- The project configures no SVG optimization. No `svgo` setting is in `astro.config.mjs` or `src/`.
- To reach them, someone must first change tracked files. That person can already change the build code.

This is a reading of the import graph and `npm ls`. It is not a proof that no code path calls them.

No fix was tried. The fixed versions are a new major for the ranges that `cheerio`, `css-select` and `svgo` ask for. `npm audit` offers only major downgrades of `astro` or `markmap-lib`. No ticket existed when this was written. The reviewer decides on one; see the comments on #347.

### Lockfile and secret patterns

- `package-lock.json`: 604 positions, all with a `registry.npmjs.org` URL and an integrity hash. One has an install script (`fsevents`, macOS only).
- `git grep` over the tracked files for private key headers, AWS, GitHub, OpenAI or Anthropic, Google, Slack and npm token shapes, and passwords in URLs: one hit, a made-up URL in `scripts/test_check_ref.py:56` that the test expects to be rejected. No tracked `.env`, key, certificate, `.npmrc` or `.dev.vars` file.
- This is a narrow pattern scan of current files. It does not cover history.

### Static build

- `npx astro build`: exit 0, 349 pages.
- The old HTML inventory script, on this build: 17,444 links (14,368 local, 3,076 external https), 3,793 script tags. It now stops on 349 entries. All are `<link href>` to the site's own `https://quantumcomputingcentral.com/` address (canonical tags added after the first audit). A scratch copy that lists what is left after those shows nothing: no other scheme, inline event, embed or outside script or resource.
- Raw HTML sinks in `src/`: the glyph SVG (fixed names), JSON-LD and the mindmap data (both escape `<`). Reader-controlled URL input is in `Finder.astro` only: `?line=` is matched against the option names and `#id` against tile ids.

### Live headers

`curl` of `https://quantumcomputingcentral.com/`, 2026-12-22, HTTP 200. The five headers of `public/_headers` are present: `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy` (all listed features empty), `content-security-policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`. The page also has the CSP meta tag with hashed scripts and styles; style attributes allow `'unsafe-inline'`. A missing page returns 404 with the same headers. Plain `http` redirects to `https` with 301.

`Strict-Transport-Security` is absent. This is the owner's open choice, #575.

The live response is not tied to a commit here. `origin/deploy` was at `6d31dffd`, behind `main`.

### Malformed input in a real browser

Local preview of the build of this revision on port 4347; the served home page matched `dist/index.html`. Chromium 159.0.8154.6. Requests outside that origin were blocked and listed. Results: [security-347-followup.jsonl](security-347-followup.jsonl).

| Lab or field | Inputs | Result |
|---|---|---|
| `/learn/binary/` | HTML-like text, 200,000 digits, `1e309`, `-1`, empty | Each gives the range message and no result rows. Reset restores them. |
| `/learn/modular-arithmetic/`, field N | HTML-like text, 200,000 digits, `1e309`, 40-digit number, `0`, `-5`, `2.5`, empty | Each gives a message and no result rows. Reset restores them. |
| `/learn/circuit-languages/` | HTML-like text, wire `q[9]`, 13 statements, 200,000 characters, 20,000 statements, empty, valid again | Bad input gives a message and keeps the last valid circuit. Empty text is a valid program with 0 gates. Valid input works again. |
| `/map/` and `/words/` search | HTML-like text in the URL and the field, 200,000 characters | No element made and no script run. |
| `qce-depth` in local storage | HTML-like text | Ignored; the depth stays `student`. |

No injected element or script, no request to another origin, no page error and no console error or warning.

Values over 1,000 characters in the circuit editor were set by script. Typing 20,000 lines timed out after 30 s. A bare textarea with no page script took 0.2 s for 500 lines, 3.2 s for 2,000 and 13.7 s for 4,000 lines, so the cost is in the browser's text editing. The lab answered the 20,000-line value in 158 ms.

Extra probe on `/map/`: HTML-like text and 5,000 characters in `?line=` and HTML-like text in the `#` part left the list unfiltered, ran nothing and logged no error.

### Old gaps and what is still not tested

Closed by this follow-up: token policy, branch rules, secret count and response headers. HSTS stays open as #575.

Not tested: any attack on outside systems; Cloudflare account, DNS, TLS setup and runtime traffic; GitHub account security; secrets in history; full supply-chain provenance; every lab's inputs (three labs and two search fields were sampled); exhaustive fuzzing; other browsers. `npm test` and the type check were not run for this docs-only change; the Check run on `main` at this revision is green (run 51128436815).
