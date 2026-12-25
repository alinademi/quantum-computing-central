# controlled-gates: adversarial audit (#658)

[Issue #658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/controlled-gates.mdx` at that commit. Earlier audit: [batch-06](../batch-06.md), stop 3, read only after the attack below.

**Verdict:** every matrix identity and lab number held. One P1 (the kid level said that the rule acts "without recording which setting it was": the target can record it) and three P2, all fixed: reasons for the constructions missing (F2), the lab's U not defined (F3), the Guess answered by the text (F4).

**Scope (curriculum):** build controlled-U gates such as CZ, CY and controlled phase, also controlled on 0, from CNOTs and one-qubit gates.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cg-01 | U acts in one control branch, the other is unchanged; C(U) = \|0⟩⟨0\|⊗I + \|1⟩⟨1\|⊗U; control on 0 by X on the control (3, 24, 26, 32) | One-qubit unitary U | PROVEN, SOURCE-VERIFIED | Random U, both control values | P1; Wilde p. 95, Eq. 3.122; Watrous PDF p. 67 (printed 61) | none |
| cg-02 | "the rule changes the wave for the matching setting without recording which setting it was" (18) | Any rule | FALSE | CX on \|+⟩\|0⟩ gives (\|00⟩ + \|11⟩)/√2: the target is a perfect record of the control | Direct | F1 |
| cg-03 | CZ negates \|11⟩; CY exchanges with factors i and −i; CP(φ) multiplies \|11⟩ by e^(iφ) (18, 24) | Definitions | PROVEN | - | P1 | none |
| cg-04 | CZ = (I⊗H)CX(I⊗H), CY = (I⊗S)CX(I⊗S†) (18, 26, 32) | Rightmost first | PROVEN | S and S† swapped: gives C(−Y), so the order matters and is right | P2 | F2: no reason given |
| cg-05 | CP from P(φ/2) twice, CNOT, P(−φ/2), CNOT; φ = 90° gives i on 11 only (18, 26, 32) | Real φ | PROVEN | 20,000 random φ | P2 | F2 |
| cg-06 | Phase on U becomes relative; CX and C(−X) on \|++⟩, then H: 0 and 1 (3, 5, 6, 26) | - | PROVEN | - | P1, P3 | F4 |
| cg-07 | A, B, C with ABC = I and AXBXC = V, then P(γ) on the control (34 to 42) | V in SU(2) as R_Z R_Y R_Z | PROVEN, SOURCE-VERIFIED | 20,000 random angle sets, also negative and above 2π, both control values | P4; Barenco pp. 9 to 11, Lemmas 4.3, 5.1, 5.2, Corollary 5.3 | F2; F5: Barenco's R_Y and R_Z have the opposite sign of the angle |
| cg-08 | Lab: 5184 settings (46 to 49) | Exact simulation, samples | PROVEN against own numbers | See Lab | Lab | F3 |
| cg-09 | Guess: C(−X) on \|++⟩, then H: 100% (`controlled-gates.ts:74`) | Example | PROVEN | The student text gave this case and its answer above the lab | P3 | F4 |

## Proofs

**P1.** \|0⟩⟨0\| and \|1⟩⟨1\| are orthogonal projectors with sum I, so C(U)†C(U) = \|0⟩⟨0\|⊗I + \|1⟩⟨1\|⊗U†U = I. X on the control exchanges the projectors. C(e^(iγ)V) = \|0⟩⟨0\|⊗I + e^(iγ)\|1⟩⟨1\|⊗V = (P(γ)⊗I)C(V).

**P2.** In the block with control 0 the target gets HH = I and SS† = I; with control 1, HXH = Z and SXS† = (row 0: 0, −i; row 1: i, 0) = Y. For CP on \|a,b⟩ the phases are aφ/2, bφ/2 and −(a⊕b)φ/2, and a + b − (a⊕b) = 2ab.

**P3.** For control \|+⟩ and target t the state after C(U) is (\|0⟩t + \|1⟩Ut)/√2, and after H the part for 1 is (t − Ut)/2. Its squared size is (1 − Re⟨t\|U\|t⟩)/2: 0 for U = X on \|+⟩, 1 for −X on \|+⟩, 1 for Z on \|1⟩. For a control in 0 or 1 it is 1/2. For control on 0 the two terms change places and the size stays.

**P4.** Z rotations add: φ − (φ+λ)/2 + (λ−φ)/2 = 0, and the two Y halves cancel, so ABC = I. XYX = −Y and XZX = −Z give XR_Y(t)X = R_Y(−t) and XR_Z(t)X = R_Z(−t). So AXBXC = R_Z(φ)R_Y(θ/2)R_Y(θ/2)R_Z((φ+λ)/2 + (λ−φ)/2) = R_Z(φ)R_Y(θ)R_Z(λ). The proof uses only these rules, so it holds for both signs of the angle. Every U in U(2) is e^(iγ)V with det V = 1 (γ half the argument of det U), and the angles of V exist: src/content/stops/single-qubit-unitary.mdx, engineer level, proves it. The lab has γ = (φ+λ)/2; e^(iγ)R_Z(φ)R_Y(θ)R_Z(λ) has rows (cos θ/2, −e^(iλ) sin θ/2) and (e^(iφ) sin θ/2, e^(i(φ+λ)) cos θ/2).

## Lab

All 5184 settings were set in Chromium on the new build: every amplitude and the last row agree with numbers written in the test script. The unit tests now also check both printed matrices against closed forms in all settings.

An exact chance of 12.5% shows as 12% in 8 settings and as 13% in 4 others: `pct` in `src/lib/draw.ts` rounds a stored value just below or at the half. These counts are for the last step. The list says "rounded". The file is shared and was not changed here; the rounding has its own ticket, #650. In 261 places over all steps, an exact 100% shows as "≈100%", because the stored value is a last bit below 1. That is in the shared lab display.

On the joined build every step of all 5184 settings (29,376 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

The built page was opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no axe finding, no math error.

The change-by-change script made 279 changes; 26 were not seen. Each was run over all 5184 settings with 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step: none changed a text, a number or a draw. They sit in the guard for the exact zeros (`exactEulerSupport`), in unused angles of the Guess setting, and at limits that no value reaches.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P1 | `controlled-gates.mdx:18` | The target can hold a record of the control; that is how CNOT entangles | 0b8a0b3e295ecf6244b19fbd637215be5ec5a304 |
| F2 | P2 | `controlled-gates.mdx:26, 32, 42` | Recipes with no reason: nothing on the page shows that they give CZ, CY, CP and C(U) | 0b8a0b3e295ecf6244b19fbd637215be5ec5a304 |
| F3 | P2 | `controlled-gates.ts:68`, `controlled-gates.mdx:34` | The three angles of the lab's U and its phase (φ + λ)/2 were nowhere on the page; labels "U phi" beside φ in the text | 0b8a0b3e295ecf6244b19fbd637215be5ec5a304 |
| F4 | P2 | `controlled-gates.mdx:26`, `controlled-gates.ts:74` | The text above the lab gave the Guess and its answer | 0b8a0b3e295ecf6244b19fbd637215be5ec5a304 |
| F5 | P3 | `controlled-gates.mdx:34, 42`, `controlled-gates.ts:69` | Barenco link to the first page and no word on the sign of the angles; Euler link to a page without that proof; a sentence on test tolerances; "matrix gap"; a chance without % | 0b8a0b3e295ecf6244b19fbd637215be5ec5a304 |
| F6 | P3 | `controlled-gates.mdx`, kid level | "Direct matrix" and "built matrix" are lab words that the kid level did not explain | a6f75537c40f567572e7eadfc736bfd84556cbb9 |
| F7 | P3 | `controlled-gates.mdx`, engineer level | Only Lemma 4.3 was cited. The two CNOTs, the phase on the control and the joined result are Lemmas 5.1 and 5.2 and Corollary 5.3 | 6db205bed966af7db00df30fa46dd4b2a397c1dc |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed. No erratum or withdrawal is noted on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 67 (printed 61) |
| watrous-2025-understanding (reader link) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information | page of 2026-12-25; the bytes change per visit | `c11793c83c736e35aa796ed34672f2198b7b7a32c809013187b43de8ac1c440e` | section controlled-unitary-operations |
| wilde-qit | https://arxiv.org/pdf/1106.1445 | v8, the newest on arXiv on 2026-12-25 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | pp. 94 and 95 (PDF = printed), section 3.5.3, Eqs. 3.121 and 3.122 |
| barenco-1995-elementary | https://arxiv.org/pdf/quant-ph/9503016 | v1, the only version | `e329e6e56e234a4c572f8eb2d493b07864e308027fe142985fb76e62229e154d` | pp. 9 to 14 (PDF = printed) |

## Not checked

- Native screen readers (#587).
- The least number of CNOTs for a given U: the page claims only that two are enough.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cg-02b | Nobody reads the control, but the two qubits can become linked (kid) | PROVEN | cg-02 |
| cg-04b | Reasons for CZ, CY and CP at the student and engineer levels; C(−X) is CNOT, then Z on the control; CZ and CP treat both qubits alike | PROVEN; tested | P1, P2; both gates are diagonal and act only on \|11⟩ |
| cg-07b | Two CNOTs are enough for every one-qubit U; steps of ABC = I and AXBXC = V | PROVEN | P4; Barenco p. 11, Corollary 5.3 |
| cg-08b | The lab's U: turns by λ, θ, φ about Z, Y, Z, and phase (φ + λ)/2 | PROVEN; tested | P4 |
| cg-09b | Guess: CZ on \|+⟩\|1⟩, then H on the control: 100% | PROVEN; tested | P3 |
| cg-10 | A matrix is the table of numbers that describes a gate; the direct one is written from the rule, the built one comes from the steps, and they agree (kid) | PROVEN; tested | P2, P4; Lab |
| cg-11 | The construction is Barenco et al., Lemmas 4.3, 5.1 and 5.2 and Corollary 5.3 (engineer) | SOURCE-VERIFIED | PDF pp. 9 to 11 |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 5,184 settings of the lab again with separate code and found no wrong value. It checked the recipe with A, B and C and the phase on the control by hand.
