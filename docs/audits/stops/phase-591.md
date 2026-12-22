# Phase (`phase`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/phase.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<PhaseDials />` in the lab. Nothing else in the lesson text changed.
- No change to `src/components/tools/PhaseDials.astro`. No fold: both preset rows are named by the steps and every other control is named by the lab intro or a readout.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/phase.ts src/lib/sims/phase.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks what a Hadamard then Z measurement reads at relative phase 180°. Step 2 presses 180° and step 3 only asks which pile changed. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Under "Global phase: turn both amplitudes", press "180°". The two piles stay the same. | exact | In the tool the "Measure now" odds are fixed at 0.5 and the "Hadamard gate, then measure" odds are `sliderOdds(r)` (`src/lib/sims/phase.ts` line 44): neither reads g. The test records both piles, presses the global 180° and checks all counts are unchanged. At the start the Hadamard pile is 100 and 0. |
| 2 | Under "Relative phase: turn only the amplitude of 1", press "180°". | action | The test presses it in the group "Set the relative phase to". |
| 3 | Look at the two piles, "Measure now" and "Hadamard gate, then measure". Which one changed? | question only | `sliderOdds(180)` is [0, 1], so the Hadamard pile goes from 100 and 0 to 0 and 100, and "Measure now" does not move. The test asserts both. Real run: "Measure now" 47 and 53 throughout. |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
