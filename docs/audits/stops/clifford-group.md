# clifford-group: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/clifford-group.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the math held, every sign included. Three P2, all fixed: "stabilizer" words used and not explained (F1), a Guess whose answer stood in the text (F2), tests that did not see wrong lab rows (F3). One P3, fixed.

**Scope (curriculum):** meet H, S and CNOT, the gates that map Pauli strings to Pauli strings. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cg-01 | The Clifford group is the normalizer of the Pauli group with phases ±1, ±i: UPU† is Pauli for every Pauli P (3, 22, 28) | Definition; unitary U | PROVEN; SOURCE-VERIFIED | "Into" against "onto": conjugation is one to one and the group is finite, so into is enough | P1; Gottesman 1998 PDF p. 4 | none |
| cg-02 | For a Hermitian string only a real sign can occur (3, 22, 28) | Theorem | PROVEN | ±i would give a matrix that is not Hermitian | P1; Watrous page | none |
| cg-03 | H: X→Z, Z→X, Y→−Y. S: X→Y, Y→−X, Z→Z (16, 22, 30) | Theorem | PROVEN | All 16 two-qubit strings; S† in place of S flips both signs | P2; Gottesman Table 1, PDF p. 5; de Wolf PDF p. 186 | none |
| cg-04 | CNOT: X on the control → XX, Z on the target → ZZ (22) | Theorem; control first | PROVEN | All 16 strings. XZ → −YY and YY → −XZ carry a sign | P2; Gottesman Table 1 | F4: the two images that stay were not given |
| cg-05 | H, S and CNOT generate the whole group up to global phase (22, 28) | Theorem, all n | PROVEN; SOURCE-VERIFIED | Closure by search: 24 elements for one qubit, 11520 for two, equal to 2^(n²+2n) Π(4^j − 1) | P3; Gottesman PDF p. 4 | none |
| cg-06 | T is outside: TXT† = (X + Y)/√2 (2, 16, 22, 28) | Theorem | PROVEN | ZI, IX and others are kept by T; X or Y on its wire fails, and only those | P2 | none |
| cg-07 | Clifford circuits make Bell states (5, 6, 22) | Example | PROVEN | H and CNOT from 00: concurrence 1 | P2 | none |
| cg-08 | Stabilizer input, Clifford gates, Pauli measurements and efficient feedback can be simulated efficiently (6, 16, 22, 28) | Theorem (Gottesman-Knill); sampling the results | PROVEN; SOURCE-VERIFIED | Dropping the input condition breaks the argument: magic-state inputs give T gates. All three conditions are on the page | P4; de Wolf PDF p. 187, Theorem 6; Aaronson and Gottesman PDF p. 3, section III | F1 |
| cg-09 | Lab rows, all 16 images, notes (34) | Matrix products, gate simulation | PROVEN; tested | See Lab | Lab | F3, F4 |
| cg-10 | Guess: CNOT maps XI to XX | Example | PROVEN | The student text says so | P2 | F2 |

The attack compared all five lab circuits on all 16 strings with own matrices, and counted the group by search. A count for n = 1 and 2 is not a proof for all n; the proofs follow.

## Proofs

**P1.** If UPU† is in the group for each P, conjugation by U is a one-to-one map of a finite set into itself, so it is onto. This is the normalizer condition. If P is Hermitian, so is UPU† = cQ with Q a string, hence c is real, and c² = 1 because the square is I.

**P2.** HXH = Z and HZH = X by direct product; Y = iXZ gives HYH = iZX = −Y. S X S† has entries 0, −i, i, 0, which is Y; S Y S† = −X; S and Z are diagonal. CNOT flips the target when the control is 1: X on the control before it equals X on both after it; Z on the target reads the parity of both bits after it; X on the target and Z on the control commute with it. The rest follows from U(PQ)U† = (UPU†)(UQU†): XZ = (XI)(IZ) → (XX)(ZZ) = (XZ)⊗(XZ) = (−iY)⊗(−iY) = −YY. T X T† has entries 0, e^(−iπ/4), e^(iπ/4), 0, which is (X + Y)/√2: all its nonzero entries are neither real nor imaginary, so it is no Pauli. CNOT after H on q0 sends 00 to the Bell pair.

**P3.** Let U be a Clifford on n qubits, A = U X₁ U†, B = U Z₁ U†. They are signed strings and anticommute. H and S on one wire turn any letter into X, up to sign. CNOTs from one X site to the other X sites remove those X. A swap (three CNOTs) moves the last X to wire 1, and Z = S² there repairs a minus sign. So a circuit V of H, S, CNOT gives VAV† = X₁. Now VBV† anticommutes with X₁, so it is ±(Y or Z)₁⊗R. HSH on wire 1 keeps X and exchanges Y and Z up to sign, so we get ±Z₁⊗R. If R is not I, the same steps on wires 2 to n turn R into Z₂, and CNOT with control 2 and target 1 keeps X₁ and turns Z₁Z₂ into Z₁. X = HS²H on wire 1 repairs the sign and keeps X₁. The total circuit W makes WU commute with X₁ and Z₁, so WU = I⊗U′, with U′ a Clifford on n − 1 qubits. Repeat. For n = 0 only a phase is left. H⁻¹ = H, S⁻¹ = S³ and CNOT⁻¹ = CNOT, so U itself is a circuit of these gates up to a phase.

**P4.** A stabilizer state is fixed by n independent commuting signed strings, 2n + 1 bits each. A gate updates each string by P2, on one or two letters. To measure a string M: if M commutes with all n strings, plus or minus M is a product of them, linear algebra over bits finds the sign, and the result is certain. Otherwise the result is a fair coin, because a string g that anticommutes with M maps one projector to the other. Replace g by ±M and multiply the other anticommuting strings by g. Each step takes time polynomial in n, and a later gate that depends on earlier results costs only the time of its rule.

## Lab

All 150 settings, 630 screens (every step), were read from the page in Chromium before and after the fixes. A script compared title, amplitudes, chances and every row with own numbers (own Python matrices; the exponential from its power series). No wrong value, before or after. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script: 92; before the fixes 34 were not seen, among them all notes and the pairs in the 16-string table. After: 10 not seen. They swap factors or the sides of a gap, change the comparison at the tolerance 10⁻⁹, change the menu sort where the order stays the same, or change a wrong choice inside the search for the right index. These were run again over all 150 settings, with shots at the draws 0, 1/2 and 1 - 2^-53: none changed a text, a number, a draw, a menu or the Guess.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `clifford-group.mdx:16, 22, 28` | "Stabilizer states", "stabilizer inputs", "stabilizers" and "Pauli operators" (kid level too) were used and explained neither here nor in the Needs | 59241a9289c3c19562910280f3e8effc2034f029 |
| F2 | P2 | `clifford-group.ts:19`, `clifford-group.mdx:22` | The student text says that CNOT spreads X on the control to XX. New Guess: ZI under the Bell preparation, two rules in a row | 59241a9289c3c19562910280f3e8effc2034f029 |
| F3 | P2 | `clifford-group.test.ts` | Tests did not see wrong notes, labels, or a start menu that no longer reaches the lab | 59241a9289c3c19562910280f3e8effc2034f029, 3366578d82cc8889f809e4ee31fbd07fd3acce2e |
| F4 | P3 | `clifford-group.mdx:22, 30`, `clifford-group.ts:15` | Two of the four CNOT rules were missing; the lab note did not say what U and P are | 59241a9289c3c19562910280f3e8effc2034f029 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| gottesman-1998-heisenberg | https://arxiv.org/pdf/quant-ph/9807006 | v1, 20 pages | `4c5f0b3c818cb85f8dd0290e697d96370981720a6283ee4fd7db002b7e3baad8` | PDF p. 3-4 (printed the same), sections 2 and 3: N → UNU†, the normalizer, H, P (= S) and CNOT generate the group. PDF p. 5, Table 1: the images |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 186, printed p. 174, section 20.2 and Figures 20.1, 20.2 (phases left out in 20.2). PDF p. 187, printed p. 175, Theorem 6: sampling a measurement-controlled Clifford circuit from a basis state |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | web page | `f5ed533c8089c0e1bdcd747b063b35bef5ef2dac4b1a1cc9497ff0caa35f9147` | Section "Clifford operations": UPU† = ±Q if and only if U is a circuit of H, S, CNOT up to phase; the images under H and S; finitely many for each n. The web address opens the section |
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196 | v5, 18 June 2008, 15 pages | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | PDF p. 3, Theorem 1 (states made from all zeros by CNOT, H and phase gates) and section III |

## Not checked

- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 3366578d82cc8889f809e4ee31fbd07fd3acce2e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cg-08b | Student: a stabilizer state is a state that H, S and CNOT can make from 0 on every qubit | SOURCE-VERIFIED; PROVEN with P3 | Aaronson and Gottesman, Theorem 1 (i) and (iii) |
| cg-08c | Engineer: it is the only state, up to global phase, that n signed strings leave unchanged; after U the strings Ug_jU† fix Uψ | PROVEN | The strings commute and never multiply to −I, or no common state would exist; r independent ones leave 2^(n−r) dimensions, so r = n. (UgU†)Uψ = Ugψ = Uψ |
| cg-04b | X on the target and Z on the control stay; XZ maps to −YY | PROVEN; tested | P2 |
| cg-09b | Lab note: U is the circuit chosen in "Conjugate by", P the "Pauli input" | PROVEN; tested | Code and page |
| cg-10b | Guess: the Bell preparation maps ZI to XX | PROVEN; tested | H: ZI → XI; CNOT: XI → XX |

## Changed claims, 2026-12-25, revision 61e60a56eff7742fea3442a85f5aa0157a0f78f1

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| Student: concurrence 0 means no entanglement, 1 a Bell state or one just as entangled | PROVEN | Pure two-qubit state: C = 2\|ad − bc\| = 2 s₁s₂ with s₁² + s₂² = 1 for the Schmidt numbers. C = 0 exactly if one is 0; C = 1 exactly if both are 1/√2, a Bell state up to one-qubit gates |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: all sign rules of H, S and CNOT.
