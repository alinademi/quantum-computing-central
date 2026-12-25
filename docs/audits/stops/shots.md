# shots: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers refer to `src/content/stops/shots.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** no wrong formula or number. Six P2: the histogram was missing at every level, the lab answered its own Guess on load, the chance of a 1 was never tied to the angle control, the kid text used terms it did not explain, the text gave the answer of the Guess, and then ruled out one choice of the new one. Five P3. All fixed on the issue branch.

**Scope (curriculum):** read the histogram of independent identical runs; standard error scales as 1/√shots for fixed non-deterministic odds, not each realized error. The error rule was at all levels. The word and the use of a histogram were at none (F1).

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| sh-01 | A shot is one run of preparation and measurement and gives one sample (3, 24) | Definition | PROVEN consistent | none broke | Binomial setup, OpenStax 4.3 | none |
| sh-02 | Ten times the accuracy needs a hundred times the shots (6) | Independent, fixed 0 < p < 1 | PROVEN | p = 0 or 1 breaks it without the condition; the text has it. Ten times the shots gives 3.16 | P1 | none |
| sh-03 | Four draws may not split evenly; a larger batch can be farther away (16) | Fair bag, put back | PROVEN | Even split of four has chance 6/16. A batch of 400 is strictly farther from 1/2 than a batch of 100 with chance 0.281 | exact binomial sums | none |
| sh-04 | Four times the draws halve the error, a hundred times cut it to a tenth (18, 26) | Fixed p, RMS error | PROVEN | none broke; at p = 0 or 1 it is 0 for every N | P1 | F4: "root-mean-square" and "complex amplitudes" at kid level |
| sh-05 | K/N is random, spread √(p(1−p)/N) (24, 32) | Independent, same p | PROVEN | Exact fractions, N = 1 to 12, seven values of p: mean p and variance p(1−p)/N in every case | P1; OpenStax 4.3 (variance npq) | none |
| sh-06 | p = 0.5: 0.05 at 100 shots, 0.025 at 400 (26) | Arithmetic | PROVEN | none broke | √(1/400), √(1/1600) | none |
| sh-07 | "Four times more shots halves the typical error, so the law is 1/√N" (26) | Reason | FALSE as a reason | One pair of values does not prove a law; "four times more" can be read as five times | The formula divides by √N | F5 |
| sh-08 | p = 0 or 1: no sampling spread (26, 32) | True p | PROVEN | True for p, false for the estimate: 0 ones in 100 shots happens with chance 0.98^100 = 0.133 at p = 0.02. The page did not say so | P2 | F6 |
| sh-09 | Hoeffding: Pr(\|p̂−p\| ≥ ε) ≤ 2exp(−2Nε²) (36) | Independent, values in [0,1], ε > 0 | PROVEN (batch-05, H-b); SOURCE-VERIFIED | Exact two-sided tails for 6 values of N, 4 of p, 40 of ε: the largest ratio to the bound is 0.824 | Duchi, Corollary 4.1.10 and the text below it, PDF p. 67 (printed 66) | none |
| sh-10 | N ≥ ⌈ln(2/δ)/(2ε²)⌉ is enough, not always the minimum (38) | 0 < δ < 1 | PROVEN | ε = δ = 0.05 gives 738; at p = 1/2, every N from 401 to 738 already works | Solve 2exp(−2Nε²) ≤ δ | none |
| sh-11 | Correlated shots or drift can break the model; fixed noise stays binomial with another p; more shots do not remove systematic error (40) | As stated | PROVEN | One result copied N times has variance p(1−p) for every N | P3 | none |
| sh-12 | The RMS of 64 batches is itself random (40) | 0 < p < 1 | PROVEN | Its relative spread is about 9% | 64 batches, fourth central moment | none |
| sh-13 | Lab: counts, ideal chance, standard error, table (44-47) | Ideal model, software draws | PROVEN against own numbers | see Lab | Lab | F2, F3, F7 |
| sh-14 | New: the 95% limit after N zeros is 1 − 0.05^(1/N), just below 3/N for large N | Independent, fixed p, one-sided | PROVEN | N = 1000: 0.0029912 against 0.003 | P2 | added for F6 |
| sh-15 | New: each count of a histogram with more outcomes is binomial on its own | Independent, same odds | PROVEN | none broke | "This outcome or not" is one Bernoulli trial per shot; P1 | added for F1 |
| sh-16 | New: the Guess, one quarter of the typical error needs 16 times as many shots | p = 0.5 | PROVEN | 4 times gives only half; at p = 0 or 1 it fails, so the question names the chance | P1; √(1/400) and √(1/6400) | F9 |

## Proofs

**P1.** Let X_j be 0 or 1 with E X_j = p, independent. X_j² = X_j, so Var X_j = p − p². For K = ΣX_j the cross terms vanish, so E(K/N) = p and Var(K/N) = p(1−p)/N. The RMS error about p is its square root. Replacing N by cN divides it by √c; for p = 0 or 1 it is 0.

**P2.** With chance p, all N shots give 0 with probability (1−p)^N, which falls in p. The values of p not rejected at level 0.05 are those with (1−p)^N ≥ 0.05, so the upper limit is 1 − 0.05^(1/N) = 1 − e^(−ln 20/N) < ln 20/N < 3/N, since ln 20 = 2.9957. For large N it is ln 20/N to first order.

**P3.** If X_1 = ... = X_N, then K/N = X_1. If each shot is independent with chance p′, then E(K/N) = p′ and the mean square error about p is p′(1−p′)/N + (p′−p)²: the second term does not depend on N.

**P4.** R_Y(θ)\|0⟩ = cos(θ/2)\|0⟩ + sin(θ/2)\|1⟩, so p = sin²(θ/2): 0, (2−√3)/4, 1/4, 1/2, 3/4, 1 at 0, 30, 60, 90, 120, 180 degrees.

## Lab

All 24 settings (six angles, four sizes) were driven in Chromium on the old and the new build: counts, fraction, ideal chance and the four predicted errors agree with numbers from P1 and P4. Old page: the start screen printed "predicted 0.0500" and "predicted 0.0250" for 100 and 400 shots, which is the Guess (F2). It printed the same number 0.00625 as 0.0063 at 90° and as 0.0062 at 30°, with no sign for rounding (F7). The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

A script changed each condition, comparison, + - * /, index, call and text of `shots.ts`, one at a time. Before: 35 of 99 changes passed the tests. After: 8 of 116. A run over all angles, 20 seeds and six angles outside the list found another result for some of them: one shot was refused, and −180° gave a global minus sign. The tests added for both leave 5. With the new Guess: 6 of 113. The 6 were run again over 12 angles (the six of the menu and ±360°, ±540°, −180°, 720°), four sizes and 64 batches, with every draw 0, every draw 1/2, every draw 1 − 2^-53 and one seeded stream: none of them changed a text, a number, a count or the Guess there.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility violation. Size change before the first run keeps "No shots yet".

The export `lab` in `shots.ts` is not on the page (the page uses `ShotNoiseStudy.astro`); shared tests load it, so it stays.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git, because the licenses do not clearly allow a copy here; fetch them again from the URL.

| Key | URL and version | SHA-256 | Pages opened (PDF; printed) |
|---|---|---|---|
| illowsky-2023-stats | https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution, page of 10 December 2026 | abc2f55aaafd2ed3a95ae966fd59d7c550362368f58124a64aa25e716ddcfe4c | Section 4.3: fixed trials, two outcomes, independent; μ = np, σ² = npq |
| duchi-2023-information | https://web.stanford.edu/class/stats311/lecture-notes.pdf, file of 9 December 2023 | ac8faa15edfd6732436788fe0da1036ef22e8ffa36c10e9c295a9e9c53fab68b | PDF 67; printed 66 |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | all levels | The Scope says "read the histogram"; the page never named or explained it. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43; the lab names its picture in 91bd7e1dabe6018f194f4af9a6fa4b2ecb3fc906 |
| F2 | P2 | `ShotNoiseStudy.astro` | The start screen showed the answer to the Guess. | 91bd7e1dabe6018f194f4af9a6fa4b2ecb3fc906: nothing is shown before the first run |
| F3 | P2 | lines 40, 44 | The control is an RY angle; no level said how it sets p. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43: three values in the lab intro, the formula at the engineer level |
| F4 | P2 | line 18; lab note | "Root-mean-square error" and "complex amplitudes" at the kid level, RMS explained nowhere. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43 |
| F5 | P3 | line 26 | sh-07. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43 |
| F6 | P3 | lines 26, 32 | sh-08: a reader who puts K/N for p gets error 0. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43 |
| F7 | P3 | lab readouts | Rounded numbers not marked, two roundings of one value; Guess reason named no control. | 91bd7e1dabe6018f194f4af9a6fa4b2ecb3fc906 |
| F8 | P3 | line 2 | The description called the page an experiment. | 1eedff70589a7ddf50c8477fcf1bc3c3692cfb43 |
| F9 | P2 | `shots.ts` | The student text gives 0.05 and 0.025 and says that four times as many shots halve the typical error, which was the answer of the Guess | 2d872e65247085038fd187208133dc13c889eb67, 6ddb8cd12857aa57a466797469698ce6fca4c1b8 |
| F10 | P2 | `shots.ts` | The Guess choice "4 times" was ruled out by the text: four times as many shots only halve the error | 84327a88707ddf3e0708d246ac7915beb33c71ad: 8, 16 and 64 times |
| F11 | P3 | `shots.ts`, `shots.mdx:18` | The Guess reason did not use the label of the control; "p" stood in the question; the kid level did not explain "predicted standard error" and "RMS error" of the lab | 84327a88707ddf3e0708d246ac7915beb33c71ad |

## Not checked

- Screen readers by hand: tracked in #587.
- Shared files (`gate-lab.ts`, `quantum.ts`, `draw.ts`) only through this lab, not line by line. They were not changed.
- Hoeffding's 1963 paper itself: no lawful free copy was reached. The bound is proved and read in Duchi.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| Claim | New wording, in short | Evidence |
|---|---|---|
| sh-15 | Histogram: one pile per result, the share of a pile estimates its chance; each count alone is binomial | P1 |
| sh-05 | RMS defined: square, average over many batches, root | P1 |
| sh-08, sh-14 | 0 ones in 100 shots is no proof of p = 0; about 13% of runs at p = 0.02; the 95% limit | P2 |
| sh-13 | p = sin²(θ/2); 0% at 0°, 50% at 90°, 100% at 180° | P4 |
| sh-16 | Guess: at p = 0.5, one quarter of the typical error needs 16 times as many shots | P1; √(1/400) = 0.05, √(1/6400) = 0.0125 |
| sh-04b | The lab calls the typical miss that the rule gives the predicted standard error, and the typical miss of the 64 batches it draws the RMS error (kid) | P1; the table of the lab |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found a Guess choice that the page rules out (F10), now repaired, and confirmed that 16 is the only right choice.
