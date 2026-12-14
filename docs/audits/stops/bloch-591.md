# Bloch sphere (`bloch`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/bloch.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<BlochSphere />` in the lab. Nothing else in the lesson text changed.
- `src/components/tools/BlochSphere.astro`: the "Tilt" slider moved into a closed "More controls" fold, inside "The view". "Turn" (the keyboard way to turn the sphere), "Named states", the two state sliders and "Measure 100 new copies" stay visible. Ids, labels and handlers are unchanged.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/bloch.ts src/lib/sims/bloch.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks the chance of 0 on the equator. Step 1 puts the point on the equator but states no chance. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Press "\|+⟩" under "Named states". The point goes halfway down the sphere. | exact | The \|+⟩ preset is θ = 90°, φ = 0°. The readout (`place`, `src/lib/sims/bloch.ts` line 113) says "on the equator: the state \|+⟩". The test asserts the readout ends "the state \|+⟩." The preset glides only when motion is on and the lab is on screen. |
| 2 | Move "φ, around from \|+⟩ toward \|+i⟩". The point goes around the sphere, but the dots below it stay the same. | exact | At θ = 90° `odds` is computed from the amplitude of 0, cos 45°, which has no φ in it (line 33), and the dots come from fixed draws (`results`, line 71). The test presses End on φ (359°) and the sentence "Of 100 fresh copies, each measured once, N gave 0 and M gave 1." is the same. Real run: 54 and 46 before and after. |
| 3 | Move "θ, down from \|0⟩". What happens to the dots? | question only | The test checks the two ends: θ = 0° reads "all 100 gave 0" and θ = 180° reads "all 100 gave 1". The poles are special-cased in `stateAt` (line 20), so these are exact. |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
