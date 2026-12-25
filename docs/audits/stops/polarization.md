# polarization: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers refer to `src/content/stops/polarization.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** no wrong formula, number or experiment. Two P2 (symbols used but not explained, no test of the lab text) and five P3, all fixed on the issue branch.

**Scope (curriculum):** polarizing filters as a measurement in a basis, with the three-filter surprise. Both are present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| po-01 | For a fixed spatial mode and direction, one photon's two transverse polarizations form a qubit; not a definite classical field (2, 3, 28, 40) | Model | SOURCE-VERIFIED for one direction and the qubit; PROVEN for the mode and the field | Two directions or two modes would add dimensions; the text fixes them | Vazirani 0.7. Two modes give 2 × 2 = 4 dimensions. For one photon in a mode, with E = a + a† in units, ⟨1\|E\|1⟩ = 0 but ⟨1\|E²\|1⟩ = 3, so the field has no definite value | none |
| po-02 | Amplitudes cos θ for H and sin θ for V; pass probability cos² of the angle to the axis; it leaves along the axis (3, 28, 30, 40-52) | Ideal filter, linear polarization, Born rule | PROVEN; SOURCE-VERIFIED | 20,000 random angle pairs; half and double angle tried: 45° would give 0.85 or 0 | P1; Vazirani 0.7 | none |
| po-03 | A photon passes whole or not at all; a fence lets part of a rope wave through (20, 34) | One photon, ideal absorbing filter | PROVEN from the model | Two outcomes only | P1 | none |
| po-04 | "The slits stand for the filter's pass direction; real filters are not slits" (18) | Real film | Loose | The real film is a row of long molecules, but the light that passes swings across them, not along: the fence works the other way | OpenStax 1.7, Figure 1.39 | F3 |
| po-05 | Crossed ideal filters stop all light; a third at 45° between them passes 1 in 8 lamp photons, 1 in 4 of those past the first (6, 22, 32) | Ideal, unpolarized light | PROVEN; SOURCE-VERIFIED | Other order (0°, 90°, 45°) gives 0: the text says between | P2; Vazirani 0.7 (1/4) | none |
| po-06 | Unpolarized light passes a filter at any angle with probability 1/2 (32, 56) | ρ = I/2 | PROVEN | "No direction is favored, so half" is enough: chances at an axis and at 90° from it are equal and add to 1 | P2 | none |
| po-07 | tr(\|φ⟩⟨φ\|ρ) = 1/2 (56) | As above | PROVEN | tr and I are explained nowhere in Needs | P2 | F1 |
| po-08 | Malus's law, for light and photon by photon (34, 52) | Polarized light, average over many photons | PROVEN; SOURCE-VERIFIED | The student level named the law without stating it | P1; OpenStax 1.7, eq. 1.6 | F4 |
| po-09 | \|θ⟩ = R_Y(2θ)\|0⟩, Bloch vector (sin 2θ, 0, cos 2θ), \|45°⟩ = \|+⟩; orthogonal ones are opposite points (54) | Linear polarization | PROVEN | Angle against half angle: R_Y(θ) would put V at 90°, not at the pole. R_Y is defined nowhere on the page or in Needs | P3 | F1 |
| po-10 | Circular states sit at ±y, 90° from the circle of linear states; ellipses between (54) | Pure states | PROVEN | none broke | P3 | none |
| po-11 | A half turn of the filter changes nothing; \|θ+180°⟩ = −\|θ⟩ (54) | Global phase | PROVEN | none broke | P3 | none |
| po-12 | (\|H⟩ + i\|V⟩)/√2 passes 45° with 1/2, \|+⟩ always (54) | Ideal | PROVEN | "Relative phase i": the phase is 90°, the factor is i | \|(1+i)/2\|² = 1/2 | F5 |
| po-13 | P = ½cos²φ sin²φ = ⅛sin²2φ, largest 1/8 at 45° and 135°, 0 without the middle filter (56-62) | Filters at 0°, φ, 90° | PROVEN | 20,000 random φ; endpoints 0°, 90°, 180° give 0 | P2 | none |
| po-14 | n equal steps to 90°: cos^(2n)(90°/n), which goes to 1 (62) | n ≥ 1 | PROVEN | n = 1 gives 0, n = 2 gives 1/4, n = 10000 gives 0.99975 | P4 | none |
| po-15 | Myth: another filter can only block more light (5, 6) | Counterexample | PROVEN | It would be true for filters that only sort | po-05 | none |
| po-16 | Lab counts, prediction, formula, labels (66-69) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F2 |
| po-17 | Guess: 1 in 8; with "Add filter B" ticked and "Angle of filter B" at 45° the readout predicts about 12.5%; each of the three filters passes half of the photons that reach it (67) | 0°, 45°, 90° | PROVEN; tested | the reason named no control | P2; 1/2 × 1/2 × 1/2 = 12.5% | see Changed claims |

## Proofs

**P1.** ⟨φ\|θ⟩ = cos φ cos θ + sin φ sin θ = cos(θ − φ). Its square is the Born probability for the outcome φ; the outcome φ + 90° has sin²(θ − φ), and the two add to 1. The state after passing is \|φ⟩ up to sign. The mean share of many independent photons is the same cos², which is I/I₀ in Malus's law.

**P2.** ⟨φ\|I/2\|φ⟩ = ½⟨φ\|φ⟩ = ½. After the filter at 0° the photon is \|H⟩. It passes φ with cos²φ, then 90° with cos²(90° − φ) = sin²φ. With sin 2φ = 2 sin φ cos φ the product is ⅛sin²2φ, at most ⅛, with equality for sin 2φ = ±1, so φ = 45° or 135° in one half turn. Without the middle filter: ½cos²90° = 0.

**P3.** R_Y(t)\|0⟩ = cos(t/2)\|0⟩ + sin(t/2)\|1⟩; put t = 2θ. For real amplitudes (a, b) the Bloch vector is (2ab, 0, a² − b²) = (sin 2θ, 0, cos 2θ), a full circle in the xz plane as θ goes from 0° to 180°. θ + 90° negates it, θ + 180° negates only the ket. (1, ±i)/√2 has Bloch vector (0, ±1, 0), at right angles to that plane.

**P4.** Let x = π/(2n) ≤ π/4 for n ≥ 2. Then 1 ≥ cos^(2n) x = (1 − sin²x)ⁿ ≥ 1 − n sin²x ≥ 1 − nx² = 1 − π²/(4n), which goes to 1.

## Lab

In Chromium: B out, and B at all 181 angles with 1,000 photons each. For every angle the shown prediction, both angles in the formula and the spoken text agree with ⅛sin²2φ computed apart, and all four counts are within five standard deviations. No photon ever passed crossed filters. The 3,000 limit stops the button and says so. One run was made with motion on. No console error. The new build gave the same.

Fourteen wrong sims were planted (cos for cos², half angle, sine for cosine, lamp passing 1, state not updated, and so on); the old tests caught all. The text under the lab and its percents had no test, neither unit nor browser.

A script then changed each condition, comparison, + - * / and text of the sim, one at a time, and ran the unit tests. After the first repair 16 of 85 changes passed; the exact quarter turns, the edge 0.1% and the size of the dot grid were not checked. New tests are in b5410d534fd1e0d81350aa9aeed04f2495f06819, with values worked out by hand. The Guess texts have tests since 3a9cec6c2054f8bc51f93b9326360b1315e9911c. In the final run of the wider script (also index, function call, order of two arguments) 15 of 114 changes pass, and none changes a number, a verdict or an answer: eight swaps where the order cannot matter (a minimum, a maximum, the size of an inner product, the angle between two axes); three branches for 0° and 90° where the general formula gives the same number; three comparisons in the dot grid, which only sets the size of the dots; and the unused branch of the Guess key.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 54, 56 | R_Y and tr are used and explained nowhere in the page or its Needs. | ef7fc7a2e63a5b3b6c3b7af8e9d913b5e3a7ad8e: R_Y(t)\|0⟩ is written out, with a link; the trace is replaced by ⟨φ\|ρ\|φ⟩, and I is named. |
| F2 | P2 | `ThreeFilters.astro` | A wrong prediction, formula or count in the text would pass every test. | a1b384c1d87c3d519a8916609f7fb24160ba5ce8: the text moved to the sim, word for word; tests with hand values. Nine planted wrong versions fail. b5410d534fd1e0d81350aa9aeed04f2495f06819: the gaps a script found, see Lab. |
| F3 | P3 | line 18 | po-04. | ef7fc7a2e63a5b3b6c3b7af8e9d913b5e3a7ad8e: "a real filter does not work like a fence". |
| F4 | P3 | line 34 | po-08. | Same commit: "a share cos²θ of the light passes on average: Malus's law". |
| F5 | P3 | line 54 | po-12. | Same commit: "relative phase factor i". |
| F6 | P3 | line 30 | θ was first the angle from horizontal, then the angle to the axis, with no word about it. | Same commit. |
| F7 | P3 | line 20 | "Tilted linear polarization state" is hard at the kid level. | Same commit: "polarized along a tilted line". |

The earlier audit's repairs (exact endpoints, photon wording) hold; none was reopened.

## Changed claims, 2026-12-25, revision f805e53ba684c4ebff2dbcc8da94234f87cc1941

| ID | New claim | Status | Evidence |
|---|---|---|---|
| po-04b | The slits stand for the pass direction; a real filter does not work like a fence (18) | SOURCE-VERIFIED | OpenStax 1.7: "long molecules aligned perpendicular to the axis" |
| po-07b | ρ is half the identity matrix; ⟨φ\|ρ\|φ⟩ = ½⟨φ\|φ⟩ = ½ (56) | PROVEN | P2 |
| po-08b | With many photons at angle θ, a share cos²θ passes on average: Malus's law (34) | PROVEN; SOURCE-VERIFIED | P1; OpenStax eq. 1.6 |
| po-09b | R_Y(t) takes \|0⟩ to cos(t/2)\|0⟩ + sin(t/2)\|1⟩, so \|θ⟩ = R_Y(2θ)\|0⟩ (54) | PROVEN | P3; R_Y(t) = e^(−itY/2) = cos(t/2) I − i sin(t/2) Y, and −iY\|0⟩ = \|1⟩ |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | `7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8` | PDF p. 5, section 0.7: photon as a qubit, pass probability, crossed sheets, 1/4 with the third sheet |
| ling-2016-up3 | https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization | `8f6fe658be408545b0d67492e91bc28519480ea25c4cee27958c7d010888c627` | Malus's law, eq. 1.6; unpolarized light; Figure 1.39 and the text on long molecules |

The two Learn more links open at these places. No separate errata search: the facts are textbook facts and are proved above.

## Not checked

- Native screen readers (#587).
- Feynman Lectures III 11-4, named in the curriculum: the site refuses scripts (403). The lesson does not link it, and no claim rests on it.
- Real filters: loss, leakage and colour. The page says "ideal" for every number.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 363f327ac51b28aa611df14e20ca4b31658e5631.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Scope says "measurement in a basis". The kid level never said that a filter is a measurement or what a basis is; the student level did not name the basis of the filter. |
| P3 | "Fixed spatial mode", "transverse" and "Bloch sphere" had no meaning where used; the kid level said that a filter works like a fence and then that it does not. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| po-02b | An ideal filter asks: along my axis, or across it? The pair of answers is a basis, and a filter turned a little measures in another basis (kid, student) | PROVEN | P1: the two outcomes are the states at φ and φ + 90°, which are orthogonal. A turn by 90° or 180° gives the same pair of lines; at 90° the two answers change places |
| po-01b | One fixed direction and beam shape (spatial mode); two basis states across the direction of travel (answer, student) | as po-01 | Vazirani 0.7 for one direction and the two basis states; the mode as in po-01 |

Read once more. Fixed in 161aea62c52165ce643577e901d3e0f879973627.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P2 | Guess: "Each of the three filters passes half of its incident photons." | Incomplete | A reason must name the setting where the reader can see the answer. |
| P3 | "Turn the filter, and you measure in another basis." | FALSE as written | A turn by 90° or 180° gives the same pair of lines (po-02b). |

The cited page of every source row above was opened again on 2026-12-25. Corrected: po-01 and po-01b. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The lab output with filter B at every degree from 0° to 180°, and with B out, was computed again with separate formulas, with no mismatch. Errors were planted in the lab code to see if its tests fail.
