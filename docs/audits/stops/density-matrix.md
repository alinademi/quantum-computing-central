# density-matrix: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/density-matrix.mdx`, S is `src/lib/sims/density-matrix.ts`, T is `src/lib/sims/density-matrix.test.ts`, C is `src/components/tools/DensityBall.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The mathematics holds. The lab showed an exact 99% as "over 99%".

Checks ran in plain Python 3.12 with matrices written out by hand and the exponential summed as a series. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| de-01 | ρ is Hermitian, has no negative eigenvalue and trace 1; pure is rank one (L:38) | Definition | SOURCE-VERIFIED | Both parts needed: diag(2, −1) has trace 1 | Watrous Section 9.1 (p. 263, printed 257; corrected, p. 262 only starts the section); Aaronson Section 6.1.1 (pp. 44, 45) |
| de-02 | Half 0, half plus gives diagonal ¾, ¼ and ¼ beside it (L:18, 30) | Worked example | PROVEN | Needs a fair coin, which the kid level did not say | P1 |
| de-03 | The two other entries "describe coherence" (L:28) | Definition | FALSE as complete | The entries were never written and the word had no meaning | P1; ab* and a*b added; Watrous (p. 265) |
| de-04 | Same ρ, same odds in every measurement on that system; own coin for each copy (L:6, 22, 32, 44) | Theorem | PROVEN | Shared coin: joint state differs, and the page says so | P2; Watrous (pp. 268 to 270) |
| de-05 | Every ρ is a mix of orthogonal pure states (L:44) | Theorem | PROVEN | Equal eigenvalues: the choice is not unique, the claim still holds | P2; Watrous (p. 273) |
| de-06 | ρ = ½(I + xX + yY + zZ), eigenvalues ½(1 ± r), ball for a qubit (L:46 to 52) | Theorem; dimension 2 | PROVEN | 4000 random mixes: 2e-16 | P3 |
| de-07 | Purity ½(1 + r²), from 1 down to ½ at the center (L:52) | Theorem; dimension 2 | PROVEN | Dimension 3: the least is 1/3. The page says ½ only for a qubit | P3 |
| de-08 | Three or more levels: a convex body, not a ball; mixed states also on the boundary (L:54) | Theorem | PROVEN | diag(⅔, ⅔, −⅓) has trace 1 and purity 1 but is no state; diag(½, ½, 0) is mixed and on the boundary | P4 |
| de-09 | "That reaches every point of the ball" (C:88) | Claim about the lab | FALSE | The sliders go in whole degrees and percents | P3; now "with any angles and chances" |
| de-10 | Lab, Guess and its reason (S; C) | Exact calculation, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

## Proofs

**P1, entries.** For a|0⟩ + b|1⟩ the grid is |a|², ab*, a*b, |b|². The mean of (1, 0, 0, 0) and (½, ½, ½, ½) is (¾, ¼, ¼, ¼).

**P2, odds and spectrum.** Σ p_k ⟨ψ_k|E|ψ_k⟩ = tr(Eρ), so ρ fixes all odds. A Hermitian ρ has an orthonormal eigenbasis; its eigenvalues are not negative and add to 1, so they are chances.

**P3, ball.** (r·σ)² = r² I gives the eigenvalues ½(1 ± r), so ρ is a state exactly when r ≤ 1, and tr ρ² = ½(1 + r²). A line through an inside point meets the sphere at two points, so any ρ is a mix of two pure states.

**P4, three levels.** A trace-1 matrix with purity 1 can have a negative eigenvalue, as the example shows, so the set is not the full ball. diag(½, ½, 0) has eigenvalue 0: a small step makes it negative.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Page numbers are PDF pages. Every cited page was opened again for the final check, and each one holds its claim. The printed page is the PDF page, but 6 lower in Watrous.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only one | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Sections 9.1 to 9.4 (pp. 262 to 273, 277 to 284) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 6.1.1 (pp. 44 to 46) |

The arXiv pages were checked for later versions and withdrawal notes on 2026-12-25: none. No separate search for errata of the lecture notes was made; every formula taken from them is also proved above.

## Lab comparison

All 101 chances for all pairs of the six named states and 32,000 random recipes were rebuilt, each in three bases: 106,908 comparisons of matrix, point, purity, eigenvalues, odds and every text. Before the fix an exact 99% or 1% showed as "over 99%" or "under 1%" at 32 settings (for example 0 with chance 2%, else plus, +/− basis), and exact half percents were sometimes rounded down (0 or minus at 17%: 8.5% as 8%). After the fix: 0 differences. On the page, every control and hostile slider values gave the calculated text. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding.

Rounded odds, lengths and purities now say "about". After that change 90,000 readouts (30,000 random recipes in three bases) were compared again with own numbers in Python, 0 differences, and the page gave the same text at 900 of them.

The last run changed S in 349 places, one at a time; `density-matrix.test.ts` ran (only this file). The tests see 314 (262 of 319 before). Each of the other 35 was then run over the 5 recipes with all 101 chances, a grid of angles and 20,000 random recipes, in three bases, with 100 fixed draws each, and 360 turns of the ball. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 35 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a product, `<` against `<=` at a limit that this run did not reach, and terms of the camera that are always 0.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | S:193 to 200, 168 | An exact 1% or 99% shown as "under 1%" or "over 99%"; an exact half rounded two ways. A half is now shown in full, for example 84.5% and 0.845 | [d6980404](https://github.com/alinademi/quantum-computing-central/commit/d698040448df57e6d9325db78c39a8a82124c9af) |
| P2 | T | 57 changes of the lab were seen by no test | [d6980404](https://github.com/alinademi/quantum-computing-central/commit/d698040448df57e6d9325db78c39a8a82124c9af) |
| P2 | L:28 | de-03 | [50d62105](https://github.com/alinademi/quantum-computing-central/commit/50d62105fa013ad68005afef1312d18c687d2b30) |
| P2 | C:88 | de-09 | [08cfad5f](https://github.com/alinademi/quantum-computing-central/commit/08cfad5f1131fbc369ef333e8d1e76d365572deb) |
| P3 | L:16, 20; S:286 | Fair coin; "pure state" at the kid level; the Guess reason could be read as a choice of two | [08cfad5f](https://github.com/alinademi/quantum-computing-central/commit/08cfad5f1131fbc369ef333e8d1e76d365572deb), [d6980404](https://github.com/alinademi/quantum-computing-central/commit/d698040448df57e6d9325db78c39a8a82124c9af) |
| P2 | S:282 | The start of the lab showed 75%, the answer of the Guess. It now asks for 20% of A (60%) | [9cb2b9c8](https://github.com/alinademi/quantum-computing-central/commit/9cb2b9c870c237013e6a8bf250dbdf15b0415331) |
| P2 | L:16 to 32 | Kid level: ρ, θ, φ, Bloch vector, coherence, purity and eigenvalues stand in the lab and were not explained; the student level did not explain the last two | [9cb2b9c8](https://github.com/alinademi/quantum-computing-central/commit/9cb2b9c870c237013e6a8bf250dbdf15b0415331) |
| P2 | S:193 to 215 | Rounded numbers were shown as exact | [9cb2b9c8](https://github.com/alinademi/quantum-computing-central/commit/9cb2b9c870c237013e6a8bf250dbdf15b0415331) |
| P2 | T; C:15, 60, 88 | 4 changes that alter a shown text, a draw or the drawing were seen by no test; the key, the hint and the note were in no test | [9cb2b9c8](https://github.com/alinademi/quantum-computing-central/commit/9cb2b9c870c237013e6a8bf250dbdf15b0415331), [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |
| P3 | L:52 | "Completely mixed" where the other lessons say "fully mixed" | [9cb2b9c8](https://github.com/alinademi/quantum-computing-central/commit/9cb2b9c870c237013e6a8bf250dbdf15b0415331) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The kid level says that the coin is fair and what a pure state is. The student level writes the two other entries and says what coherence is. The lab shows exact 1%, 99% and half percents as they are, and its note says which mixes reach every point of the ball. Kid and student level explain purity and eigenvalues, the kid level also the other words of the lab. The engineer level says "general measurement (POVM)" and "fully mixed". The lab marks rounded numbers, and the Guess asks for 20% of |0⟩.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The audit above compared 90,000 readouts with its own numbers, 0 differences, and the page gave the same text at 900 of them.
