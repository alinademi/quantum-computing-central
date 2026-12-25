# rotations: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/rotations.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** the math held. Four P2 findings, all fixed: two missing "why" steps (F1, F2) and a readout that gave ">99.9%" for an exact 100% (F3). The text also gave the answer of the Guess (F7).

**Scope (curriculum):** turn the Bloch vector by any angle about the x, y or z axis with RX, RY and RZ. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ro-01 | RX, RY, RZ turn the Bloch vector about X, Y, Z by the chosen angle; the reverse turn undoes it (2, 3, 16, 24, 26, 32) | Theorem; real θ | PROVEN | Random states and angles; turn sense | P1, P2 | none |
| ro-02 | A full turn gives −I, two turns give I; the sign is not seen when the gate acts alone (5, 6, 18, 26, 32) | Theorem | PROVEN | 360°, −360°, 720°; under a control the sign does show, and the page says so | P1, P4 | F1 at student level |
| ro-03 | A turn about the vertical line leaves an arrow on it; a quarter turn about a horizontal line moves it (18) | Example | PROVEN | none broke | P2 | none |
| ro-04 | Right-hand rule for positive angles (24, 32) | Convention | PROVEN | Opposite sign of the exponent turns the other way; the lesson uses the minus sign throughout | P2; Cross et al. PDF p. 12 | F4: rule named, not told |
| ro-05 | 180° has the Bloch effect of the Pauli gate; R_P(π) = −iP (24, 32) | Theorem | PROVEN, SOURCE-VERIFIED | The factor −i | P1; Aaronson p. 54 has the half turns; the factor −i is proved here only | none |
| ro-06 | From 0, 90° about X gives (0 − i 1)/√2, about Y (0 + 1)/√2, equal odds; Z changes only a global phase (26) | Example | PROVEN | Sign of i | P3 | none |
| ro-07 | R_P(θ) = e^(−iθP/2) = cos(θ/2) I − i sin(θ/2) P (32) | Theorem; P² = I | PROVEN, SOURCE-VERIFIED for Y, Z | Power series with 80 terms against the closed form | P1; Cross et al. PDF p. 12 | none |
| ro-08 | R_Y(θ) on 0 is cos(θ/2) 0 + sin(θ/2) 1; chance of 1 is sin²(θ/2) (34) | Theorem | PROVEN | θ against θ/2 | P3 | none |
| ro-09 | r' = cos θ r + sin θ (n × r) + (1 − cos θ) n (n · r) (34 to 37) | Theorem; n a unit vector | PROVEN | Order of the cross product; random r | P2 | F2: the product to expand and its symbols were missing |
| ro-10 | 0 about Y by π/2 gives +X, about X gives −Y (38) | Example | PROVEN | Signs | P2 | none |
| ro-11 | The lab varies whole degrees from −720 to 720 (38) and shows state, Bloch coordinates and odds (42) | Gate simulation, samples | FALSE for the odds in 1,048 settings | See Lab | Lab | F3, F5 |
| ro-12 | Guess: from 0, 120° about Y gives 1 with a chance of 75% | Example | PROVEN | 87% is the amplitude, 67% is 120/180 | sin² 60° = 3/4 | F4, F7 |

Random search: 20,000 random inputs with uneven complex amplitudes and angles from −720° to 720° (own Python code, no lesson code). Largest error of any formula: 2·10⁻¹⁵ (2·10⁻¹⁴ for the power series of the exponential). A search is not a proof; the proofs follow.

## Proofs

**P1.** P² = I splits the series of e^(−iθP/2) into even terms cos(θ/2) I and odd terms −i sin(θ/2) P. The two factors for θ and −θ multiply to (cos² + sin²) I = I. At θ = π, 2π, 4π the pair (cos, sin) of θ/2 is (0, 1), (−1, 0), (1, 0): −iP, −I, I.

**P2.** Let c = cos(θ/2), s = sin(θ/2), B = r·σ, P = n·σ. From σ_j σ_k = δ I + i ε σ: PB + BP = 2(n·r) I and BP − PB = −2i (n × r)·σ. So PBP = 2(n·r)P − B. Then (cI − isP) B (cI + isP) = c²B + s²PBP + ics(BP − PB) = (c² − s²)B + 2s²(n·r)P + 2cs (n × r)·σ, and c² − s² = cos θ, 2s² = 1 − cos θ, 2cs = sin θ. With n = y, r = z: n × r = x, so 90° gives +x. With n = x, r = z: n × r = −y.

**P3.** RX(θ), RY(θ), RZ(θ) on (1, 0) are (c, −is), (c, s), (e^(−iθ/2), 0). At 90°, c = s = 1/√2.

**P4.** Controlled −I takes (plus, 0) to (minus, 0); controlled I leaves it. An H on the control tells the two apart. Alone, −1 is a factor on the whole state and leaves every chance.

## Lab

All 51,876 settings (6 starts, 3 axes, 1,441 angles, 2 steps) were set in Chromium, before and after the fixes, and amplitudes, coordinates, odds and counts compared with the own numbers. Before: amplitudes and coordinates right, but 1,048 settings gave "Ideal Z odds of 1 (rounded): >99.9%" where the chance is exactly 100%: 786 of them after the inverse turn from 1, and 262 with RZ on 1. After: no mismatch.

The text of this readout is now made in `src/lib/sims/bloch-gate-text.ts`, with its own tests. The pauli page uses the same component: its 72 settings were read and compared too, with no mismatch. All Guess choices were clicked on both pages. The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

Planted changes by script in `rotations.ts`: 44 with the old Guess, 19 of them not seen before. With the new Guess: 39, of which 3 are not seen. The 3 were run again over the 180 menu settings and three steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: they changed only the control labels of the lab file, which the page does not use. In `bloch-gate-text.ts`, after F8: 28 changes, 4 not seen. The 4 were run again over 51,948 readouts (every whole degree from −720° to 720°, all starts and axes, both steps, and the 72 pauli settings): none changed a text. After F8 828 settings (23 angles) were read from the page at 320 and at 1280 px and compared with own numbers: each value fits and "≈" stands before the rounded ones only.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `rotations.mdx:26` | The student level gave −I for 360° with no reason. The half angle was only at engineer level | 7024d492462eb95115e19bf632985fee9fb68bea |
| F2 | P2 | `rotations.mdx:34` | "Multiplication yields" did not say what is multiplied. ρ, σ, δ and ε had no meaning on the page | 7024d492462eb95115e19bf632985fee9fb68bea |
| F3 | P2 | `BlochGateStudy.astro:58` | ">99.9%" for an exact 100%. Also: "-1.000" for an exact −1, "1.000" for cos 1° = 0.99985, and no word on which amplitude belongs to 0 and which to 1 | 7573bdee6bb62e465eb960e96518a2178a212f61 |
| F4 | P3 | `rotations.mdx:16, 18, 24`, `rotations.ts:10` | Kid level did not link the lines to the lab's X, Y, Z; right-hand rule only named; Guess reason named no control | 7024d492462eb95115e19bf632985fee9fb68bea |
| F6 | P3 | `rotations.mdx:18`, readout | Kid level did not say which level line is X and which is Y; the readout said "Z odds", not explained at that level | a4e50d70cae7659336fc52e36c2d1a719b25233a |
| F5 | P3 | `src/lib/sims/rotations.test.ts` | Bloch rows and Guess text not tested | 7024d492462eb95115e19bf632985fee9fb68bea |
| F7 | P2 | `rotations.ts` | The student and engineer texts say that 90° about Y takes 0 to the +X arrow, which was the answer of the Guess | 83247d588ddc2a8a5c2073ce9364816ceaa449c1 |
| F8 | P3 | `bloch-gate-text.ts` | The readout showed rounded amplitudes and coordinates such as 0.707107 and 0.866 with no sign for rounding, and an exact half as 0.500; only the note said that numbers with decimals may be rounded | f8f343ed0a0a03ec3f8ae6ec4f2dd0e401357d2d |
| F9 | P3 | `rotations.mdx:18` | Kid level did not name RX, RY and RZ, which the lab prints | 2b47b6e6b9fbc2c692e2fd38576c12af04dc37ba |

The earlier audit called the readout fixed (R09). F3 is new evidence: its test looked at the numbers, not at the text on the page.

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the PDF or page text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 54, printed p. 54, section 7.1.1 and Figure 7.3: gates as turns of the sphere; X, Y, Z half turns; S a quarter turn, T an eighth turn |
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722v2 | v2, 16 March 2022, 60 pages | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | PDF p. 12, printed p. 12, section 4.1, eqs. 1 and 2: U, R_z(α) = exp(−iαZ/2), R_y(β) = exp(−iβY/2). PDF p. 13: a global phase becomes relative under a control |

## Not checked

- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ro-02b | RY(θ) takes 0 to cos(θ/2) 0 + sin(θ/2) 1. A 360° turn multiplies both amplitudes by cos 180° = −1, so the matrix is −I; 720° gives I (student) | PROVEN | P1: sin 180° = 0, so R_P(2π) = cos 180° I for each axis |
| ro-03b | A quarter turn is 90° and a half turn 180°; in the lab Z is the vertical line, X the front-back line, Y the left-right line (kid) | PROVEN | The drawing puts +z up, +x to the front and +y to the right |
| ro-04b | Right thumb along the axis, curled fingers show the way a positive angle turns the arrow (student) | PROVEN | P2: about z, x goes to y; about y, z goes to x; about x, y goes to z |
| ro-09b | ρ = ψψ† = (I + r·σ)/2, P = n·σ, the gate sends ρ to RρR†, and the meaning of δ and ε (engineer) | PROVEN | P2; Uψ(Uψ)† = Uψψ†U† |
| ro-11b | Readout: amplitude for 0, amplitude for 1, Bloch arrow, ideal chance of 1. "≈" stands before a rounded amplitude or coordinate, once per number; all others are exact | PROVEN; tested at every whole degree | A sine or cosine at a whole or half degree is 0, 1/2 or 1 in size, or irrational (Niven) |
| ro-12b | Guess: from 0, 120° about Y gives 1 with a chance of 75% | PROVEN; tested | sin² 60° = 3/4; also (1 − cos 120°)/2 |
| ro-01b | RX, RY and RZ are the turns around X, Y and Z; RX(90°) is a quarter turn around X (kid) | PROVEN | Definition; 90° is a quarter of 360° |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found that the source of ro-05 holds only a part of the claim and that the kid level did not name RX, RY and RZ (F9); both are repaired.
