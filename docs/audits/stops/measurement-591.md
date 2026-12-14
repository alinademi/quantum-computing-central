# Measurement (`measurement`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/measurement.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<MeasureAgain />` in the lab. Nothing else in the lesson text changed.
- No change to `src/components/tools/MeasureAgain.astro`. No fold: the Guess why names the |1⟩ preset and the fresh-copies choice, and every other control is named by a step or a readout.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/measurement.ts src/lib/sims/measurement.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess is about |1⟩ with fresh copies. The steps use |+⟩ and ask a question, so they do not give that answer. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Press "\|+⟩". Both results now have a 50% chance. | exact (ideal odds) | The \|+⟩ preset sets b = √½; `prepare(b)` (`src/lib/sims/measurement.ts` line 17) and `born` give [0.5, 0.5]. The test reads the state box: "Chance of 0: \|0.707\|² ≈ 50%. Chance of 1: \|0.707\|² ≈ 50%." |
| 2 | Keep "the same qubit twice more" chosen and press "Run 10 times". "Repeats that matched" shows 20 of 20. | exact | `matchChance(s, "same")` is 1 (line 51): the repeats measure the collapsed state. 10 runs make 20 repeats. The test reads `[data-m]`: "20 of 20". Real Chromium with motion: "20 of 20". |
| 3 | Choose "two fresh copies" and press "Run 10 times". Look at "Repeats that matched". Does every repeat still match? | question only | For fresh copies the match chance is p0² + p1² = 0.5, so all 20 matching has chance about 1e-6. The test checks only that there are 20 repeats and the text "expected about 50%". Real runs: "8 of 20" and "11 of 20". |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
