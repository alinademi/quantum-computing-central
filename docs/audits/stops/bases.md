# bases: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers refer to `src/content/stops/bases.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** no wrong formula or lab number. One P1 (the myth says one shot cannot tell two states apart; it can) and two P2 (an answer that is too strong, Scope and symbols missing below the engineer level), all fixed on the issue branch.

**Scope (curriculum):** measure in X, Y or any basis; results depend on the basis.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ba-01 | A measurement in another basis is another two-answer question; the result is one of two opposite Bloch points (3, 15, 25, 45) | Ideal projective, two outcomes, one qubit | PROVEN | 20,000 random bases | P1, P2 | none |
| ba-02 | "the same state gives different odds in different bases" (3) | All pairs of bases | FALSE | \|+i⟩ gives 50/50 in Z and in X; I/2 gives 50/50 in all | Direct | F2 |
| ba-03 | \|0⟩ and \|+⟩ can both give 0, "so one shot cannot tell them apart" (6) | Basis not named | FALSE | In Z, \|+⟩ gives 1 half the time and \|0⟩ never does. One shot that gives 1 tells them apart for sure | ⟨1\|0⟩ = 0, \|⟨1\|+⟩\|² = ½ | F1 |
| ba-04 | Arrow picture; ask up or down, left or right; the arrow then points as it said; turn, ask, turn back (15-21) | Ideal | PROVEN | Turn back is needed: without it the qubit is left up or down | P1, P4 | F3 (third basis, any basis and plain words missing) |
| ba-05 | Z, X and Y bases, places on the sphere (25, 37-43) | Definitions | PROVEN | All six Bloch vectors | P2 | F3 (states not written at this level) |
| ba-06 | \|0⟩ = (\|+⟩ + \|−⟩)/√2, chance 1/2 each (27) | Exact | PROVEN; SOURCE-VERIFIED | none broke | Vazirani 0.7 and 0.7.1, p. 5 (PDF p. 5) | none |
| ba-07 | cos²(a/2) at angle a, for a surface state; p₀ = (1 + r·n)/2, also mixed; I/2 gives 1/2 (29, 45-51) | Unit n | PROVEN | 20,000 random states and axes, worst gap 7e-16. For \|r\| < 1 the cos² form fails; the text limits it | P2 | none |
| ba-08 | Chance \|⟨b_k\|ψ⟩\|², qubit left in b_k (35) | Ideal projective, possible outcome | SOURCE-VERIFIED postulate | none broke | de Wolf 1.2.2, p. 5 (PDF p. 17); Watrous p. 81 (PDF p. 87) | none |
| ba-09 | A POVM need not be an axis or have two outcomes (45) | Existence | PROVEN | Effects I/3 three times | Direct | F4 ("instrument" not explained) |
| ba-10 | \|+⟩ and \|−⟩: same in Z, told apart in X; global phase changes no p_k (51) | Exact | PROVEN | none broke | P2: r is ±x; ψψ† has no global phase | none |
| ba-11 | U = \|0⟩⟨b₀\| + \|1⟩⟨b₁\| then Z; H for X, HS† for Y, R_Y(−θ)R_Z(−φ) for an axis; U† after (31, 53) | Up to phases of the rows | PROVEN | Order swapped, or S for S†: fails (S gives \|+i⟩ result 1) | P3 | F3 (S†, R_Y, R_Z not defined) |
| ba-12 | Lab: odds, angle, circuit line, counts, cap, Guess (56-59) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F5 |

## Proofs

**P1.** Projectors b_k b_k† sum to I, so the chances sum to 1. After outcome k the state is ⟨b_k\|ψ⟩ b_k / \|⟨b_k\|ψ⟩\|, a phase times b_k.

**P2.** b₀b₀† = ½(I + n·σ), ρ = ½(I + r·σ), and tr(σ_iσ_j) = 2δ_ij, so tr(ρ b₀b₀†) = ½(1 + r·n). For \|r\| = 1, r·n = cos γ and ½(1 + cos γ) = cos²(γ/2). b₁b₁† = I − b₀b₀† = ½(I − n·σ): the opposite point. Orthogonal means p₀ = 0, so r·n = −1.

**P3.** ⟨k\|U = ⟨b_k\|, so \|⟨k\|Uψ⟩\|² = \|⟨b_k\|ψ⟩\|². H = \|0⟩⟨+\| + \|1⟩⟨−\|. The rows of HS† are (1, −i)/√2 = ⟨+i\| and (1, i)/√2 = ⟨−i\|. b₀ = R_Z(φ)R_Y(θ)\|0⟩ up to a phase and b₁ = R_Z(φ)R_Y(θ)\|1⟩ up to a phase, so the inverse R_Y(−θ)R_Z(−φ) sends b_k to \|k⟩ up to a phase. U†\|k⟩ = b_k.

**P4.** A rotation of the sphere takes the pair ±n to ±z (P3), the Z question is asked, and the inverse turns the answer back to ±n.

## Lab

The page was driven in Chromium with all six start states on 19 axes (the three named ones, both poles, near misses such as tilt 89° turn 1°, and uneven ones such as tilt 37° turn 211°): both odds, the angle and 100 counts agree with own numbers. The cap of 500 holds and the buttons stop. The circuit line was checked by P3 on random axes. No console error.

A script then changed each condition, comparison, + - * /, index, real or imaginary part, order of two arguments and text of the sim, one at a time, and ran the unit tests (this lab, and batch-03-regressions in the second run). 238 changes: 40 were seen by no test at first, 24 at the end. One was a false answer on the page: a single copy that gave the first outcome could be named as the second. The 24 left cannot change what is shown: order of two arguments of min, max or a dot product, edges at 10⁻¹², +180° for −180°, a chance that is 1/2 for both outcomes, and the fixed key of the Guess.  The page check in Chromium (320, 390, 768 and 1280px, light and dark, text at 100% and 200%, all three levels, axe WCAG 2.2 AA tags) found no problem on the build of the fixes.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P1 | line 6 | ba-03. The myth teaches a false reason. | cd2c4ec3144c42b32837c59b38a3a4d8fc585d34: "Measured the usual way, ... a 0 does not tell you which one you had." |
| F2 | P2 | line 3 | ba-02. | cd2c4ec3144c42b32837c59b38a3a4d8fc585d34: "can give". |
| F3 | P2 | lines 15, 25, 31, 53 | Scope: Y and any basis were missing for kids, any basis and the Y recipe for students. \|±⟩ and \|±i⟩ were not written out for students; S†, R_Y and R_Z were not defined for engineers. | cd2c4ec3144c42b32837c59b38a3a4d8fc585d34 |
| F4 | P3 | lines 17, 29, 45 | "Ideal projective measurement" for kids; "ideal" missing for students; "instrument" unexplained. | cd2c4ec3144c42b32837c59b38a3a4d8fc585d34 |
| F5 | P3 | `bases.test.ts` | See Lab. | a963df5e35f35ef9d5bcf89b545f70bf003fdfe1 |
| F6 | P2 | `bases.ts`, Guess; `BasisMeter.astro` | The Guess reason said "The squared overlap with \|+⟩ is one half." It is true, but names no lab setting. The spoken text of the sliders was built in the component, where no unit test saw it. | 8bd71ac01feef9d307bb3d62bfda3e16ee2bb5f0: both, with tests. bb84 uses `bases.ts` too; its record has a scoped refresh. |

## Changed claims, 2026-12-25, revision a963df5e35f35ef9d5bcf89b545f70bf003fdfe1

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ba-02b | The same state can give different odds in different bases (3) | PROVEN | \|0⟩ in Z and X |
| ba-03b | Measured the usual way, \|0⟩ and \|+⟩ can both give 0, so a 0 does not tell you which one you had (6) | PROVEN | Chances 1 and ½, both above 0 |
| ba-04b | Front or back is a third question, and any slanted line will do (15) | PROVEN | P2: every unit n is a basis |
| ba-05b | \|±⟩ and \|±i⟩ written out; any pair of opposite points is a basis (25) | PROVEN | P2 |
| ba-11b | Y: turn the amplitude of 1 by −90° (S† = diag(1, −i)), then H; 0 means \|+i⟩ (31, 53). R_P(α) = e^(−iαP/2) turns the sphere by α about P (53) | PROVEN | P3; −i = e^(−iπ/2); project convention |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Title and authors were read in each body. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 16, 17, section 1.2.2: measuring in basis B, collapse |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 87: projective measurements |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | `7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8` | PDF p. 5 to 7, sections 0.7.1 and 0.9: X basis, general basis |

## Not checked

Native screen readers (#587). No errata search: textbook facts, the same in three sources.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the answer used "projective" and "orthonormal", explained only for engineers (P2); the kid text said "in the ideal case" with no meaning (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ba-01b | An ideal measurement in another basis asks another two-answer question; the result is one of two opposite points on the Bloch sphere (answer) | PROVEN | P1, P2 |
| ba-04c | After an ideal measurement, one with no errors, it points the way it said (kid) | PROVEN | P1, P4 |
| ba-12b | Guess reason: \|0⟩ = (\|+⟩ + \|−⟩)/√2, so the amplitude of \|+⟩ is 1/√2 and its chance is 1/2 | PROVEN | ba-06 |

Lab: the spoken text of both sliders was checked in Chromium at 7 axes. Script, with `batch-03-regressions.test.ts`: 241 changes, 24 not seen, for the reasons above. A second script put a mark at the end of every text piece of the sim, one at a time. 63 pieces, all seen.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ba-20 | Lab names: Z is up or down, with \|0⟩ up; X is front or back, with \|+⟩ in front; Y is left or right, with \|−i⟩ on the left; any other axis has b₀ and b₁; H, S†, RY and RZ turn the qubit first (kid) | PROVEN | P1, and the view of the lab: +x points to the viewer, +y to the right |

Lab unchanged. `mutall.mjs`, with `batch-03-regressions.test.ts`: 241 changes, 24 not seen. A new script then ran each unseen change for all 6 start states at all 65,160 axes of the sliders, and compared all chances, texts, draws and dot places with those of the real lab. None differed. So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: ba-06 and ba-08 named a section and no page. Printed pages: de Wolf, PDF page minus 12; Watrous, PDF page minus 6; Vazirani, the same.

## Changed claims, 2026-12-25, revision 9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf

Found: an exact 62.5% read "63% and 37%" on most axes and "62% and 38%" on a few, and rounded odds had no "about" (P3). Fixed in `a30188359b10da69fcb077cc42ba9a097537c187`. "Any other setting of the line" was not right (P3). Fixed in `9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ba-21 | Lab: rounded odds say "about", exact ones do not; an exact half rounds up for the first answer; the two still add to 100 | PROVEN | Tested at 15 axes with 1/8, 3/8, 5/8 and 7/8, and for all p = k/10,000. At all 65,160 axes and 6 starts, each of the 192 exact halves reads one way |
| ba-20b | With any other setting of the line the answers are b₀ and b₁ (kid) | FALSE | Tilt 180° is the same line as tilt 0°, and its ends are called b₀ and b₁ |
| ba-20c | With any other setting of the sliders the answers are b₀ and b₁ (kid) | PROVEN | The lab names only tilt 0°, and tilt 90° with turn 0° or 90° |

BB84 tracks this sim. Its lab output did not change: see [bb84](bb84.md).

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). Small errors were planted in the lab code, one at a time, to see if its tests fail.

## Changed claims, 2026-12-25, revision d65c2229ed485b14a4228ded42fa30e44a44fae2

P3 of the review of #651, fixed in this commit (#655): the picture gave a rounded angle as if it were exact, while the text beside it said "about".

| ID | New text | Status | Evidence |
|---|---|---|---|
| ba-22 | Lab picture: a rounded angle has "≈", a whole one has not | PROVEN | The picture and the text use the same function. Browser test: 37° from \|0⟩ reads "37°"; from \|+⟩ to tilt 37°, turn 211° reads "≈ 121°" (cos⁻¹(sin 37° cos 211°) = 121.05…°). It failed before the fix |
