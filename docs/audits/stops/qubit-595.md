# Qubit (`qubit`): Guess why names the lab setting, #595

Scoped note for [issue #595](https://github.com/alinademi/quantum-algos/issues/595). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `7bc1556f4737bf5237552c1110c56ac1d2864e99` (the last code commit; this note is added in the commit after it). Compared with `6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc`, main before #595.

## What changed
- `src/lib/sims/qubit.ts`: only the `why` string in `makeGuess`. The question, the choices, the answer and the sim logic are the same.
- `scripts/browser.test.mjs`: one test per width (320, 390, 768 and 1280px) for this stop, named `/learn/qubit/ Guess why ... (#595)`, from the `why595` table.
- Nothing else: not the lesson text, the tool, `Guess.astro`, the curriculum, the references or the coverage records.

## Old and new why
```text
old: The square of the half flip is NOT.
new: Press "Half flip" twice. The Qubit "Odds" read 0% for 0 and 100% for 1, because two half flips make one full flip, while the Bit "Odds" stay 50% for 0 and 50% for 1.
```

## Only the why line changed
```text
$ git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib/sims/qubit.ts
 src/lib/sims/qubit.ts | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ for r in 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99; do git show $r:src/lib/sims/qubit.ts | sed -E "s/why: ('[^']*'|\"[^\"]*\")\}\);\$/why: X});/" | shasum -a 256 | cut -c1-16; done
401969ee9fa62eea
401969ee9fa62eea
```
The `sed` turns the value of `why` into `X` and changes nothing else. Equal hashes: with the why blanked, the file at the pin is byte-identical to the file at main. This is also true of the seven sims taken together: `git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib src/components src/content docs/curriculum.md docs/references.md docs/audits/coverage.json` lists only the seven sim files, one changed line each.

## The names in the new why
Each name in quotes is a visible control or visible text of the lab. The test takes the quoted names out of the sim's own why, requires them to be the names in its table, and requires each to be visible in the tool: a control by its accessible name (button, slider or radio), text by its start.

| Name | Kind | Where |
|---|---|---|
| `Half flip` | button | The first button in "Do the same step to both". The other button there is "Flip", which the test excludes by exact name. |
| `Odds` | text | The "Odds:" line under each of the Bit and the Qubit. |

## What the why says, and what showed
The test opens "Show the answer" and requires the paragraph shown to be the sim's `why`, then does what the why says by keyboard and checks the result.

| Do | What shows | How it was checked |
|---|---|---|
| Press "Half flip" twice. | The Qubit "Odds" read "0% for 0, 100% for 1". The Bit "Odds" read "50% for 0, 50% for 1". | Test: exact text of both lines. Real run with motion on: the same two lines. |

## Claims in the why
- Two half flips make one full flip: R = H S H, so R^2 = H S (H H) S H = H S^2 H = H Z H = X, because S^2 = Z and H Z H = X. X sends |0> to |1>, so the Qubit gives 0 with chance 0 and 1 with chance 1. `qubitOdds(["half","half"])` is [0, 1.0000000000000009]: float dust that shows as 100%.
- The Bit stays 50/50: the coin toss matrix [[1/2, 1/2], [1/2, 1/2]] sends (1, 0) to (1/2, 1/2), and sends (1/2, 1/2) to (1/2, 1/2) again. `bitOdds(["half","half"])` is exactly [0.5, 0.5].

## Browser checks
- The 28 tests of the `why595` table (7 stops, 4 widths) were written first and failed on the old whys at the assertion that the quoted names match the table. They pass at the pin. This stop has 4 of them.
- Real Chromium (Playwright) with a fresh build and an `astro preview --ignore-lock` server on a free loopback port that the suite starts and stops. Each test also asserts no console errors, no page error and no horizontal overflow.
- Once more with motion on at 390px (a scratch script, not kept). What showed: Qubit Odds: 0% for 0, 100% for 1. Bit Odds: 50% for 0, 50% for 1.
- The lesson browser tests for the seven stops, `--test-name-pattern` on `/learn/(probabilistic-bits|qubit|superposition|quantum-random|bloch|phase|interference)/` and `#595`, pass: 197 of 197. They include the #591 tests with axe (WCAG 2.2 AA tags).
- Also on the pinned commit, all pass: `npm test` (3400 tests), `npm run typecheck` (0 errors), `npx astro build` (348 pages), `python3 scripts/check-ref.py docs/references.md --offline` (0 problems), `python3 -B scripts/check_audit_evidence.py` (exit 0) and its 15 unit tests. `git grep -lI -P '\x1b'` prints nothing.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe, keyboard and real Chromium checks are run.
- Sampled counts (dots, piles, matches of the browser crypto row) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The online reference check is not part of this change: no reference or link changed.
- The full browser suite over every page is not run here: branch CI runs it. Only the tests of these seven stops were run.
