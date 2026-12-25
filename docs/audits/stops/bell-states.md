# bell-states: adversarial audit (#658)

[Issue #658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/bell-states.mdx` at that commit. Earlier audit: [batch-06](../batch-06.md), stop 2, read only after the attack below.

**Verdict:** every formula and lab number held. Four P2, all fixed: the state names were used without a definition at the student level (F1), the kid level said "the two answers always agree" without naming the reading (F2), the engineer level gave no reason for the X-basis behavior that the lab shows (F3), and the student text gave the answer of the Guess word for word (F4).

**Scope (curriculum):** make the four Bell states with H and CNOT, and measure in the Bell basis by running it backwards.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| be-01 | H then CNOT on \|a,b⟩ gives (\|0,b⟩ + (−1)^a\|1,1⊕b⟩)/√2; Φ± for b = 0, Ψ± for b = 1 (3, 24, 32) | Ideal gates, control first | PROVEN; SOURCE-VERIFIED | Signs and order of all four. Watrous gets other labels and −Ψ−, since his H sits on the second factor; that is not our circuit | P1; Watrous PDF pp. 53, 76 (printed 47, 70); Zwiebach p. 10 | F1: names used, never defined, at the student level |
| be-02 | The four states are an orthonormal basis, maximally entangled; each half is I/2 (3, 24, 32, 34) | Pure two-qubit states | PROVEN | All 16 inner products, all partial traces | P1 | none |
| be-03 | CNOT then H returns the label with certainty; this is a Bell-basis measurement (3, 18, 26, 32) | Ideal | PROVEN | 20,000 random complex states: chance of ab is \|⟨β_ab\|ψ⟩\|² | P2 | none |
| be-04 | "In one case the two answers always agree. In another they always disagree" (16) | Reading not named | FALSE | Φ− always disagrees in X. The myth of the page says the same | P3 | F2 |
| be-05 | Φ− agrees in Z and disagrees in X; correlations depend on state and bases (6, 26) | Both qubits in the same basis | PROVEN | All four states in X, Y, Z | P3 | F3: stated, not derived |
| be-06 | Z on both cannot tell the two signs apart (32) | - | PROVEN | - | P3 | none |
| be-07 | Separate readings in one fixed way cannot identify all four (18) | One pair, one basis for each qubit | PROVEN, and more holds | 20,000 random product results: no overlap squared above 1/2. \|00⟩ fits exactly two states | P4 | none |
| be-08 | Each half gives two equal chances in any direction (18) | Ideal | PROVEN | - | P1: ⟨x\|I/2\|x⟩ = 1/2 | none |
| be-09 | Lab: states, amplitudes, chances (38 to 41) | Exact simulation, samples | PROVEN against own numbers | See Lab | Lab | F5 |
| be-10 | Guess: label 10 read in X agrees with chance 0% (`bell-states.ts:10`) | Example | PROVEN | The student text said "Φ− agrees in Z but disagrees in X" above the question | P3 | F4 |

## Proofs

**P1.** H\|a⟩ = (\|0⟩ + (−1)^a\|1⟩)/√2; CNOT sends \|1,b⟩ to \|1,1⊕b⟩. The circuit U is unitary, so U\|ab⟩ is an orthonormal basis. The terms \|0,b⟩ and \|1,1⊕b⟩ differ in both qubits, so tracing out either one leaves (\|0⟩⟨0\| + \|1⟩⟨1\|)/2. A pure pair with both halves I/2 has two equal Schmidt coefficients, the maximum.

**P2.** ⟨ab\|U†ψ⟩ = (U\|ab⟩)†ψ = ⟨β_ab\|ψ⟩.

**P3.** ZZ gives \|0,b⟩ the sign (−1)^b and \|1,1⊕b⟩ the sign (−1)^(1+1+b) = (−1)^b. XX exchanges the two terms: \|1,1⊕b⟩ + (−1)^a\|0,b⟩ = (−1)^a(\|0,b⟩ + (−1)^a\|1,1⊕b⟩). The value of a product of two ±1 results is +1 when they agree. For Ψ−, (V⊗V) keeps the one-dimensional antisymmetric space and multiplies it by det V: the coefficient of \|01⟩ in V\|0⟩V\|1⟩ − V\|1⟩V\|0⟩ is V00V11 − V01V10. So in a common basis V\|0⟩, V\|1⟩ the results of Ψ− always disagree.

**P4.** For a unit product vector \|x,y⟩ let u = x_0 y_b and v = x_1 y_(1⊕b). Then \|⟨β_ab\|x,y⟩\|² = \|u ± v\|²/2 ≤ (\|u\| + \|v\|)²/2. With \|x_0\| = cos s, \|y_0\| = cos t, \|u\| + \|v\| is cos(s−t) for b = 0 and sin(s+t) for b = 1, so the bound is 1/2. The four values add to 1, so at least two are nonzero. This also covers bases for the second qubit chosen after the first result, since each full result is still a product vector.

## Lab

All 16 settings were set in Chromium on the new build: each amplitude and chance of the last step agrees with numbers written in the test script, not taken from the lab. In one setting 10,000 shots were drawn: 0 for both impossible outcomes. The built page was opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no axe finding, no math error.

The change-by-change script made 74 changes; 4 were not seen. Two were names of controls, now tested. The script then ran again on the final files: 74 changes, 2 not seen ('drop left' in the X test, and `2*agree` to `2/agree` at agree = 1). Over the 16 settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step, neither changed a text, a number or a draw.

On the joined build every step of all 16 settings (72 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `bell-states.mdx:24, 26` | Φ− is used at the student level and none of the four states is written with its name | 3706570ef25d90d40fbf1473a4fa5d7ff9be98ab |
| F2 | P2 | `bell-states.mdx:16` | "Always agree" with no reading named is the myth of this page | 3706570ef25d90d40fbf1473a4fa5d7ff9be98ab |
| F3 | P2 | `bell-states.mdx:32` | The lab shows X-basis agreement; the engineer level had no rule for it | 3706570ef25d90d40fbf1473a4fa5d7ff9be98ab |
| F4 | P2 | `bell-states.ts:10`, `bell-states.mdx:26` | The text above the lab gave the answer of the Guess | 3706570ef25d90d40fbf1473a4fa5d7ff9be98ab |
| F5 | P3 | `bell-states.ts:6`, `bell-states.mdx:6, 38` | "P(agree)" and "q0 P(1)" as labels, chances without %, a note for Z that was never shown, a Guess reason that names no control, a myth without a counterexample, no lab words at the kid level | 3706570ef25d90d40fbf1473a4fa5d7ff9be98ab |
| F6 | P3 | `bell-states.mdx`, kid level | The lab prints matrix rows, and the kid level did not say what they are | a6f75537c40f567572e7eadfc736bfd84556cbb9 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed. No erratum or withdrawal is noted on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 53 and 76 (printed 47 and 70) |
| watrous-2025-understanding (reader link) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information | page of 2026-12-25; the bytes change per visit | `c11793c83c736e35aa796ed34672f2198b7b7a32c809013187b43de8ac1c440e` | section bell-states |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf | OCW file | `45ce009e73358d06b6bb3829d758fbda885b47d3fcc6938bab4d4e135ae93b8f` | pp. 9 and 10 (PDF = printed), section 3, Eqs. 3.52 to 3.57 |

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision 05e7b44330ecd9b4deeb01a18e17986ab64f0b8d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| be-01b | The four states with their names and starts (student, engineer) | PROVEN; tested | P1 |
| be-04b | In the 0/1 way two of the four agree and two disagree; an always-agreeing pair can always disagree in the second way (kid, myth) | PROVEN | P3 |
| be-05b | ZZ and XX eigenvalues (−1)^b and (−1)^a; Ψ− disagrees in every common basis (engineer) | PROVEN | P3; 20,000 random bases |
| be-03b | Chance \|⟨β_ab\|ψ⟩\|²; the qubits are left in \|ab⟩ (engineer) | PROVEN | P2 |
| be-07b | Every result of measuring each qubit on its own fits at least two Bell states (kid, student, engineer) | PROVEN | P4 |
| be-10b | Guess: label 01 (Ψ+) agrees in X with chance 100% | PROVEN; tested | P3 with a = 0 |
| be-11 | A matrix row is one row of the table of numbers that describes a gate (kid) | PROVEN | Definition |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 16 settings of the lab again with separate code and found no wrong value. It checked the ZZ and XX signs of the four states and the bound "at least two Bell states" by hand.
