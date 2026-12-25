# circuit-identities: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md), findings F06-CI-01 to F06-CI-04. It was read only after the attack below.

L = `src/content/stops/circuit-identities.mdx`, S = `src/lib/sims/circuit-identities.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ci-01 | HXH = Z, H² = I, CX² = I (L16, L24, L32) | Theorem, exact equality | PROVEN | Looked for a lost sign or phase: none | Proof 1 |
| ci-02 | H on both wires before and after a CNOT turns it around (L16, L24, L32) | Theorem | PROVEN | All 16 entries | Proof 2 |
| ci-03 | CZ is diag(1, 1, 1, −1), the same with its wires exchanged (L16, L24, L34) | Theorem | PROVEN | Entries | Proof 2 |
| ci-04 | Circuits are equivalent if they agree on a complete basis with one common global phase; separate phases are not enough (L6) | Theorem | PROVEN | Z against I agrees on 0 and 1 with separate phases, and is another gate | Proof 3 |
| ci-05 | A global phase counts if the operation is controlled (L6, L32) | Theorem | PROVEN | Controlled −I is Z on the control | Proof 3 |
| ci-06 | Z and I agree exactly on 0, up to a sign on 1, give the same 0/1 odds on every input, and H then measurement tells + from − (L26) | Example | PROVEN | Random complex inputs | Proof 3 |
| ci-07 | Equal measured odds do not establish equality (L18) | Counterexample | PROVEN | ci-06 | Proof 3 |
| ci-08 | Equal matrices act the same on superpositions and entangled inputs (L32) | Linearity | PROVEN | Direct | Direct |
| ci-09 | HXH to Z cuts three gates to one; two CNOTs cancel to none (L32) | Count | PROVEN | Lab rows 3 and 1, 2 and 0 | Lab |
| ci-10 | "sometimes up to a stated global phase" (L3) | Definition | PROVEN | In line with ci-04 | Direct |
| ci-11 | Lab: five identities, both circuits, counts, fidelity, matrix gap (L38 to L41, S) | Exact calculation | PROVEN | See Lab | Lab |
| ci-12 | Guess: Z against I on +0, then H (S) | Guess | FALSE as a question | L26 above it says that Z turns + into − and that H tells them apart | Finding C1 |

## Proofs

1. H swaps 0 with + and 1 with −. X keeps + and gives − the sign −1, so HXH keeps 0 and gives 1 the sign −1: that is Z. H² = I from the 2 by 2 product. CX² adds the control twice, which is 0 modulo 2.
2. CZ gives the sign (−1)^(ab), which does not change if a and b are exchanged. CX with target 1 is (I⊗H)CZ(I⊗H) by Proof 1. So (H⊗H)CX_{0,1}(H⊗H) = (H⊗I)CZ(H⊗I), the CNOT with control 1 and target 0.
3. If U and V agree on a basis with one phase, then U = e^(iα)V by linearity. If the phases differ, a sum of two basis states gets a relative phase, so the operations differ. Controlled e^(iα)I gives the phase e^(iα) to control 1 only, a relative phase unless e^(iα) = 1. Z multiplies one amplitude by −1, so squared sizes stay. HZ|+⟩ = |1⟩ and H|+⟩ = |0⟩. For |+i⟩: HZ gives (1−i, 1+i)/2 and H gives (1+i, 1−i)/2, all four odds 1/2, while the overlap (1 + i²)/2 is 0.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6 | v6 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | PDF p. 23 (printed 11): Chapter 1, Exercises 3 and 4; PDF p. 186 (printed 174): Section 20.2, the old link |
| wilde-qit | https://markwilde.com/qit-notes.pdf | author's notes | 2026-12-25 | `9202b75859436d7dd89a98b95cf413025feb557a6020d65d4697509703a6c1ae` | 200 | PDF p. 80: Section 3.3.4 starts; PDF p. 81: Exercise 3.3.10, HXH = Z and HZH = X |

Title and author on each body match the registry. Not committed: no license to redistribute was checked.

## Lab

A separate Python script recomputed every state, the counts, fidelities, matrix gaps and odds after H for all 80 settings. No difference. Start states include +i.

In Chromium, on the built candidate at 390 px: every step of all 80 settings (480) had the expected title, note, rows and percentages, and each Guess choice gave the right verdict. No console errors. The page check at its set widths found 0 problems.

One-place changes of the lab file: 108 tried, 4 passed the tests: the order of arguments in a fidelity and in two gaps, and the name of the identity in the Guess input. Over the 80 settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step, none changed a text, a number or a draw.

On the joined build every step of all 80 settings (480 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

A rounded difference, 1.41421, has no "≈" on this branch. The display file of #657 (`gate-lab-text.ts`) was run on every row value of this lab: it prints "≈ 1.41421" and leaves 0, 0.5, 1 and 2 as they are.

## Findings

- **C1, P2, S, fixed in `07e2084df2474e1e380bc115e83419f5d5a5ac8e`.** The student text gave away the Guess. It now asks about +i, where the same test sees no difference.
- P3, fixed in `d42b85b005ba49efeabddf89796e34560b7d75d5`: "amplitudes and their phases" at kid level, and a reading link that held only HXH = Z.
- **C2, P2, L24 and L32, fixed in `6253e581d057565e7b6b2ab461d36c509b50ca62`.** The page listed HXH = Z and the turned CNOT with no reason. Both now have one.
- **C3, P2, kid and student level, fixed in the same commit.** The comparison rows of the lab (fidelity, amplitude difference, entry difference, chance after H) were explained at no level.
- **C4, P3, kid level, fixed in `aa24c10b6c3411bfaa0b0bbc768c9dd1897c6e7d`.** The starts +, − and +i and the rows "max amplitude difference" and "Counterexample difference" were not explained.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ci-13 | De Wolf, Chapter 1, Exercises 3 and 4, have HXH = Z and the CNOT turned by Hadamards | SOURCE-VERIFIED | PDF p. 23, printed 11 |
| ci-14 | Guess: on +i both odds are 0.5 and the fidelity is 0 | PROVEN | Proof 3; literal values in the test |
| ci-15 | HXH on 0 goes 0, +, +, 0, and on 1 goes 1, −, −(−), −1; that is Z (student) | PROVEN | Proof 1 |
| ci-16 | A CNOT with H on both wires on both sides is CZ with H on the control wire, which is the CNOT turned around (student, engineer) | PROVEN | Proof 2 |
| ci-17 | Fidelity 1 means equal up to a global phase and 0 means orthogonal; amplitude difference 0 means exactly equal; entry difference 0 means equal for every input, and it is 2 for Z and I (kid, student) | PROVEN; tested | Cauchy-Schwarz; Proof 3; the entries 1 and −1 |
| ci-18 | + is equal parts of 0 and 1, − has the 1 part upside down, +i has it a quarter-turn ahead; the max amplitude difference is the largest gap between the wave numbers; the counterexample difference is not 0 (kid) | PROVEN | Definitions; Proof 3 |

## Not checked

- Screen reader (#587).
- Moving Paulis through a CNOT and the commuting rules of CNOTs are not on this page and not in its Scope.

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 80 settings of the lab again with separate code and found no wrong value. It opened the cited exercises.

Open, small (P3): until the display file of #657 is on main, the rounded row 1.41421 has no "≈".
