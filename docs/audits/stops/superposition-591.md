# Superposition (`superposition`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/superposition.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<FourWays />` in the lab. Nothing else in the lesson text changed.
- `src/components/tools/FourWays.astro`: the three named-state presets (|0⟩, |+⟩, |1⟩) moved into a closed "More controls" fold. The slider "Rotate the qubit" and the four views stay visible. Ids, labels and handlers are unchanged. The second lab on the page, Guess, then run (`GuessRun`), gets no steps: it has no Guess and its intro already says what to do.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/superposition.ts src/lib/sims/superposition.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks the chance of 0 after a 90° rotation. Step 3 goes to the middle but states no chance. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Move "Rotate the qubit" all the way to the right (180°). "Words" now says Always 1. | exact | The slider max is 180. `rotated(180)` is \|1⟩ with dust cleaned (`src/lib/sims/superposition.ts` line 20), `words(0)` is "Always 1." (line 35), and `gaveZero(us, 0)` is false for every draw. The test presses End: Words "Always 1.", 0 of 100 gave 0, 100 gave 1, output "180°". |
| 2 | Move it all the way to the left (0°). "Words" now says Always 0. | exact | Home gives 0°: p0 = 1, `u < 1` for every draw in [0, 1). The test: Words "Always 0.", 100 and 0, output "0°". |
| 3 | Move it to the middle. Do "Words", "Ket", "Vector" and "Circuit" tell the same story? | question only | The test goes to 90° by 90 ArrowRight presses and checks the four views agree: Words "50% chance of 0, 50% chance of 1.", Ket "\|ψ⟩ ≈ 0.71\|0⟩ + 0.71\|1⟩", Vector 0.71 and 0.71, Circuit "RY 90°". The dots are random, so no count is asserted (real runs: 47 and 53, 50 and 50). |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
