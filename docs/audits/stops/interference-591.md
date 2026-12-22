# Interference (`interference`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/interference.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<TwoWays />` in the lab. Nothing else in the lesson text changed.
- No change to `src/components/tools/TwoWays.astro`. No fold: the phase slider, the presets and "Run 200 new shots" are all in the steps, the lab intro or a readout.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/interference.ts src/lib/sims/interference.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks which result is certain at phase 180°. Step 2 presses 180° and asks a question without naming the result. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Press "90°". Each result has a 50% chance, so each pile is near the dashed line. | exact (ideal odds), then near | `chance(90, x)` is \|(1 ± i)/2\|² = 0.5 (`src/lib/sims/interference.ts` line 37; the sim gives 0.5000000000000002, float dust that shows as 50%). The test reads the two "chance" cells: "50%" and "50%". The dashed line is 100 of 200 shots; the pile is sampled, so the step says near and the test asserts no count. Real runs: 95 and 105, 91 and 109. |
| 2 | Press "180°". Compare the thick arrow of each result with its shots. Do the shots follow the arrows? | exact | At 180° the two ways to result 0 cancel: `chance(180, 0)` is 0 and `chance(180, 1)` is 1 (dust cleaned). The test waits for the batch and asserts the chances "0%" and "100%" and the shots "0" and "200". |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
