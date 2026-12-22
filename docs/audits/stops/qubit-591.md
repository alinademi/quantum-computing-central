# Qubit (`qubit`): Try this steps and folds, #591

Scoped note for [issue #591](https://github.com/alinademi/quantum-algos/issues/591). The record in [batch-03.md](../batch-03.md) and `docs/audits/coverage.json` stay as they are (kind historical): this note is not a refresh, a promotion or a new review of the science.

Pinned code commit: `fece6ab2de16c2f4fdd51f140c8959029ca7b680` (the last code commit; this note is added in the commit after it). Compared with `a8124481fa5f54d35d2b77d705488c5b36558702`, main before #591.

## What changed
- `src/content/stops/qubit.mdx`: imports `TrySteps` and puts one `<TrySteps>` list between `<Guess>` and `<QubitVsBit />` in the lab. Nothing else in the lesson text changed.
- No change to `src/components/tools/QubitVsBit.astro`. No fold: every control (Half flip, Flip, Read 100 new copies, Start over) is named by a step, the lab intro or a readout.
- `src/components/stop/TrySteps.astro` (new, shared): an ordered list under a small "Try this" label, not a heading, so the page outline is unchanged. `src/components/stop/MoreControls.astro` (new, shared): a native `details` with the summary "More controls", closed by default.
- `scripts/browser.test.mjs`: tests for this lab (see the issue comment and the `#591` test names).

## The sim and its tests are byte-identical
```text
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib/sims/qubit.ts src/lib/sims/qubit.test.ts
$ git diff --stat a8124481fa5f54d35d2b77d705488c5b36558702 fece6ab2de16c2f4fdd51f140c8959029ca7b680 -- src/lib src/components/stop/Lab.astro src/components/stop/Guess.astro docs/curriculum.md docs/references.md docs/audits/coverage.json
```
Both commands print nothing (empty diff, exit 0). So the sim, its tests, the Guess text, `Lab.astro`, `Guess.astro`, the curriculum, the references and the coverage records are unchanged, and so is every model badge and readout wording.

## The steps, and how each was checked
The Guess asks what two half flips from 0 give on the qubit. The step asks whether the two lanes still match and names no result. The steps never say measured, observed or sampled, use no dashes, and name each control by its visible label in quotes.

| # | Step text | Kind | Check |
|---|---|---|---|
| 1 | Press "Half flip". The Bit and the Qubit show the same odds. | exact (ideal odds) | `bitOdds` uses COIN_BIT (`src/lib/sims/qubit.ts` line 17) and `qubitOdds` uses HALF = H S H (line 11): the bit gives exactly [0.5, 0.5] and the qubit [0.5000000000000002, 0.5000000000000002], float dust that shows as 50%. The test reads both "Odds:" lines: "50% for 0, 50% for 1" each. |
| 2 | Press "Half flip" again. Are the Bit and the Qubit still the same? Look at "Odds" and the dots. | question only | The step states no result. The test checks what the lab shows: the Bit "Odds" stay "50% for 0, 50% for 1", the readout says "Qubit: all 100 read 1, odds of 1 are 100%." and the Qubit counts are 0 and 100. HALF squared is NOT: `qubitOdds(["half","half"])` is [0, 1.0000000000000009], so P(0) is exactly 0. Real Chromium with motion: Bit 52 and 48, Qubit 0 and 100. |

All checks above were run by keyboard in real Chromium (Playwright) at 320, 390, 768 and 1280px, in light and dark, with reduced motion (the test suite), and once more with motion on (a scratch script, not kept). No console errors.

## Not shown or not run
- Native screen-reader checks are not run here. They are in the batch accessibility issues (#8, #10 to #19 and later). Automated axe (WCAG 2.2 AA tags), keyboard and real Chromium checks are run.
- Sampled counts (dots, piles) are never asserted. Only a chance of 0 or 1, an ideal figure, or a count that cannot change is.
- The seven Guess why texts that name no lab setting are an older gap, recorded in the issue and not fixed here. No Guess text changed.
- The built HTML of every page except these eight, and every other file in `dist`, is byte-identical to a build of `a8124481`: `diff -rq` between the two `dist` folders lists only the eight lesson pages and the two new CSS files.
