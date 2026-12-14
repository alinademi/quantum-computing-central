# Probabilistic bits (`probabilistic-bits`): Guess why names the lab setting, #595

Scoped note for [issue #595](https://github.com/alinademi/quantum-algos/issues/595). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `7bc1556f4737bf5237552c1110c56ac1d2864e99` (the last code commit; this note is added in the commit after it). Compared with `6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc`, main before #595.

## What changed
- `src/lib/sims/probabilistic-bits.ts`: only the `why` string in `makeGuess`. The question, the choices, the answer and the sim logic are the same.
- `scripts/browser.test.mjs`: one test per width (320, 390, 768 and 1280px) for this stop, named `/learn/probabilistic-bits/ Guess why ... (#595)`, from the `why595` table.
- Nothing else: not the lesson text, the tool, `Guess.astro`, the curriculum, the references or the coverage records.

## Old and new why
```text
old: The expected count is 100 times 0.25, not a guarantee.
new: With "Chance of 1" at 25%, press "Flip 100". The dashed line in the "Gave 1" pile marks the expected count, 100 times 0.25 = 25; your count is random, so it lands near the line but is not promised to touch it.
```

## Only the why line changed
```text
$ git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib/sims/probabilistic-bits.ts
 src/lib/sims/probabilistic-bits.ts | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ for r in 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99; do git show $r:src/lib/sims/probabilistic-bits.ts | sed -E "s/why: ('[^']*'|\"[^\"]*\")\}\);\$/why: X});/" | shasum -a 256 | cut -c1-16; done
22ae0534a4197da4
22ae0534a4197da4
```
The `sed` turns the value of `why` into `X` and changes nothing else. Equal hashes: with the why blanked, the file at the pin is byte-identical to the file at main. This is also true of the seven sims taken together: `git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib src/components src/content docs/curriculum.md docs/references.md docs/audits/coverage.json` lists only the seven sim files, one changed line each.

## The names in the new why
Each name in quotes is a visible control or visible text of the lab. The test takes the quoted names out of the sim's own why, requires them to be the names in its table, and requires each to be visible in the tool: a control by its accessible name (button, slider or radio), text by its start.

| Name | Kind | Where |
|---|---|---|
| `Chance of 1` | slider | The slider label in `RandomBit.astro`. It starts at 25%. |
| `Flip 100` | button | The button in the flip row. |
| `Gave 1` | text | The label of the right pile. |

## What the why says, and what showed
The test opens "Show the answer" and requires the paragraph shown to be the sim's `why`, then does what the why says by keyboard and checks the result.

| Do | What shows | How it was checked |
|---|---|---|
| Leave "Chance of 1" at 25%. | The output next to the slider reads 25%. | Test: exact text. |
| Press "Flip 100" once. | The readout reads "Flipped 100 more. 100 flips so far: ... The vector predicts about 75 zeros and 25 ones, give or take 4.3 each." The two piles hold 100 flips in all. The dashed line of the "Gave 1" pile is drawn at that predicted count, 25. | Test: the readout by regular expression with the sampled part left open, and the two pile counts add to 100. The dashed line is on a canvas, so the test checks the readout figure that comes from the same call (`expected`). One real run with motion on: 77 zeros and 23 ones (sampled, not asserted). |

## Claims in the why
- Expected count: for 100 independent flips with chance 0.25 of 1, the mean count of 1s is 100 x 0.25 = 25 (linearity of expectation). `expected(fromPercent(25), 100)` gives [75, 25] and the Guess answer "25" is computed from it.
- "Not promised to touch it": the count of 1s is binomial with n = 100 and p = 1/4. The chance of exactly 25 is C(100,25) (1/4)^25 (3/4)^75, which is about 0.092 (computed in a scratch script), so the count is off the line about nine times in ten. The standard deviation is sqrt(100 x 0.25 x 0.75), about 4.3, the "give or take" figure in the readout.

## Browser checks
- The 28 tests of the `why595` table (7 stops, 4 widths) were written first and failed on the old whys at the assertion that the quoted names match the table. They pass at the pin. This stop has 4 of them.
- Real Chromium (Playwright) with a fresh build and an `astro preview --ignore-lock` server on a free loopback port that the suite starts and stops. Each test also asserts no console errors, no page error and no horizontal overflow.
- Once more with motion on at 390px (a scratch script, not kept). What showed: Flipped 100 more. 100 flips so far: 77 zeros (77%) and 23 ones (23%). The vector predicts about 75 zeros and 25 ones, give or take 4.3 each.
- A wrong name must fail: a scratch edit that changed "Flip 100" to "Flip 1000" in the why and in the test table failed with `"Flip 1000" is visible in the lab`. It was reverted.
- The lesson browser tests for the seven stops, `--test-name-pattern` on `/learn/(probabilistic-bits|qubit|superposition|quantum-random|bloch|phase|interference)/` and `#595`, pass: 197 of 197. They include the #591 tests with axe (WCAG 2.2 AA tags).
- Also on the pinned commit, all pass: `npm test` (3400 tests), `npm run typecheck` (0 errors), `npx astro build` (348 pages), `python3 scripts/check-ref.py docs/references.md --offline` (0 problems), `python3 -B scripts/check_audit_evidence.py` (exit 0) and its 15 unit tests. `git grep -lI -P '\x1b'` prints nothing.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe, keyboard and real Chromium checks are run.
- Sampled counts (dots, piles, matches of the browser crypto row) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The online reference check is not part of this change: no reference or link changed.
- The full browser suite over every page is not run here: branch CI runs it. Only the tests of these seven stops were run.
