# Quantum random (`quantum-random`): Guess why names the lab setting, #595

Scoped note for [issue #595](https://github.com/alinademi/quantum-algos/issues/595). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `7bc1556f4737bf5237552c1110c56ac1d2864e99` (the last code commit; this note is added in the commit after it). Compared with `6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc`, main before #595.

## What changed
- `src/lib/sims/quantum-random.ts`: only the `why` string in `makeGuess`. The question, the choices, the answer and the sim logic are the same.
- `scripts/browser.test.mjs`: one test per width (320, 390, 768 and 1280px) for this stop, named `/learn/quantum-random/ Guess why ... (#595)`, from the `why595` table.
- Nothing else: not the lesson text, the tool, `Guess.astro`, the curriculum, the references or the coverage records.

## Old and new why
```text
old: The teaching generator is deterministic.
new: Press "Generate again": the readout says all 32 bits of the weak LCG match last time, because the seed in "Exposed LCG seed" fixes them. The browser crypto bits have no exposed seed, so only about half match.
```

## Only the why line changed
```text
$ git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib/sims/quantum-random.ts
 src/lib/sims/quantum-random.ts | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ for r in 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99; do git show $r:src/lib/sims/quantum-random.ts | sed -E "s/why: ('[^']*'|\"[^\"]*\")\}\);\$/why: X});/" | shasum -a 256 | cut -c1-16; done
d269443f3ab38435
d269443f3ab38435
```
The `sed` turns the value of `why` into `X` and changes nothing else. Equal hashes: with the why blanked, the file at the pin is byte-identical to the file at main. This is also true of the seven sims taken together: `git diff --stat 6f83c48096ca4ec2ad1dae35a8092fa1c8a49abc 7bc1556f4737bf5237552c1110c56ac1d2864e99 -- src/lib src/components src/content docs/curriculum.md docs/references.md docs/audits/coverage.json` lists only the seven sim files, one changed line each.

## The names in the new why
Each name in quotes is a visible control or visible text of the lab. The test takes the quoted names out of the sim's own why, requires them to be the names in its table, and requires each to be visible in the tool: a control by its accessible name (button, slider or radio), text by its start.

| Name | Kind | Where |
|---|---|---|
| `Generate again` | button | The second button in the control row. |
| `Exposed LCG seed` | slider | The slider label. It starts at 42. |

## What the why says, and what showed
The test opens "Show the answer" and requires the paragraph shown to be the sim's `why`, then does what the why says by keyboard and checks the result.

| Do | What shows | How it was checked |
|---|---|---|
| Press "Generate again". | The readout reads "Generate again, 32 bits. Weak LCG, seed 42: all 32 bits are the same as last time, because the seed fixes them. Browser crypto: N of 32 match last time." The browser crypto count N is sampled. | Test: the readout by regular expression, with N left open (`\d+`). The seed slider is checked at 42. Real run with motion on: N was 14 (sampled, not asserted). The readout also names the usual range, 11 to 21. |

## Claims in the why
- The weak LCG is deterministic: `lcgBits(seed, n)` has no random input, so two runs with the same seed give the same 32 bits and `matches` is 32. The sim test already checks it, and the Guess answer "All 32" is computed from it.
- "About half match" for browser crypto: two independent fair bit strings agree in each place with chance 1/2, so the mean number of agreements in 32 places is 16 (the readout gives the usual range 11 to 21, mean plus or minus sqrt(32)). It is a mean, not a promise for one run.

## Browser checks
- The 28 tests of the `why595` table (7 stops, 4 widths) were written first and failed on the old whys at the assertion that the quoted names match the table. They pass at the pin. This stop has 4 of them.
- Real Chromium (Playwright) with a fresh build and an `astro preview --ignore-lock` server on a free loopback port that the suite starts and stops. Each test also asserts no console errors, no page error and no horizontal overflow.
- Once more with motion on at 390px (a scratch script, not kept). What showed: Generate again, 32 bits. Weak LCG, seed 42: all 32 bits are the same as last time, because the seed fixes them. Browser crypto: 14 of 32 match last time. Its hidden state was not reset. Independent fair bits typically match 11 to 21 times.
- The lesson browser tests for the seven stops, `--test-name-pattern` on `/learn/(probabilistic-bits|qubit|superposition|quantum-random|bloch|phase|interference)/` and `#595`, pass: 197 of 197. They include the #591 tests with axe (WCAG 2.2 AA tags).
- Also on the pinned commit, all pass: `npm test` (3400 tests), `npm run typecheck` (0 errors), `npx astro build` (348 pages), `python3 scripts/check-ref.py docs/references.md --offline` (0 problems), `python3 -B scripts/check_audit_evidence.py` (exit 0) and its 15 unit tests. `git grep -lI -P '\x1b'` prints nothing.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe, keyboard and real Chromium checks are run.
- Sampled counts (dots, piles, matches of the browser crypto row) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The online reference check is not part of this change: no reference or link changed.
- The full browser suite over every page is not run here: branch CI runs it. Only the tests of these seven stops were run.
