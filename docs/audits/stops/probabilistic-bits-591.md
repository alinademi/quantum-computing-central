# Bits and coins (`probabilistic-bits`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/probabilistic-bits.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<RandomBit />` in the lab. Nothing else in the lesson text changed.
- `src/components/tools/RandomBit.astro`: the four Example coins presets (Always 0, ¾ zeros, Fair coin, Always 1) moved into a closed "More controls" fold. Slider "Chance of 1", "Flip once", "Flip 100" and "Clear" stay visible. Ids, labels and handlers are unchanged. No step, lab intro, Guess or readout names a preset.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/probabilistic-bits.ts src/lib/sims/probabilistic-bits.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks for the expected count of 1s in 100 flips at 25%. No step gives a number. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Press "Flip once". In "Last flip, after you look", one chance is now 1 and the other is 0. | exact | `seen(a)` in `src/lib/sims/probabilistic-bits.ts` (line 27) returns [1, 0] or [0, 1]; the tool prints both with `fmt`. The test presses Flip once by keyboard and reads `[data-a0]` and `[data-a1]`: they are 0 and 1 in some order. Real Chromium with motion: ["0","1"]. |
| 2 | Press "Flip 100" a few times. | action | The test presses it twice after one Flip once and checks the piles add to 201. Real Chromium with motion, three presses: 301 flips in all. |
| 3 | Look at each pile and its dashed line. How close do they get? | question only | No exact claim. The dashed line is `expected(v, N)`, chance times flips (line 30), at the default 25%. Counts are random, so the test asserts none. One real run: 218 zeros and 83 ones against dashed lines at 226 and 75. |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
