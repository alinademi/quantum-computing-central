# pauli-rotations: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/pauli-rotations.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the circuit and every number held. Four P2, all fixed: the truth of the myth dropped a condition (F1), purity and S† were not explained (F2), the text gave the answer to the Guess (F3), tests did not see wrong lab rows (F4). Two P3, fixed.

**Scope (curriculum):** build e^(−iθP) for a nonidentity Hermitian Pauli string with local basis changes, a CNOT ladder and RZ(2θ); the identity string adds only global phase. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| pr-01 | e^(−iθP) = cos θ I − i sin θ P (28) | Theorem; P² = I, real θ | PROVEN | Against the power series, all 63 strings, three angles | P1 | none |
| pr-02 | H maps X to Z; S† then H maps Y to Z, sign + (22) | Theorem | PROVEN | S in place of S† gives −Z: the angle would change sign | P2 | F2: S† not defined |
| pr-03 | Basis change, CNOTs into one active wire, RZ(2θ), undo = e^(−iθP), exactly, not only up to phase (2, 3, 22, 28) | Theorem; at least one active site | PROVEN; SOURCE-VERIFIED for the pattern | All 63 strings: largest gap 4·10⁻¹⁶. RZ(θ) in place of RZ(2θ) misses by 0.18 at θ = 0.37 | P2; Whitfield et al. PDF p. 7-8, section 4.2 | F6: "ladder" was named and not explained; the derivation skipped a step |
| pr-04 | 2(k−1) CNOTs and one RZ for k ≥ 1 active sites, direct connections, no helper wires, not claimed minimal (22, 28) | Count for this construction | PROVEN | k = 0 gives −2, and the page says k ≥ 1 | P2 | none |
| pr-05 | ZZZ at 45° on plus plus plus gives (plus plus plus − i minus minus minus)/√2, purity 1/2 for each qubit, entangled (22, 28) | Example | PROVEN | Direct product: gap 0 | P3 | F2: purity not explained for students |
| pr-06 | "Separate single-qubit rotations cannot reproduce it" (6) | Theorem as written, without a condition | FALSE | θ = 90°: e^(−iπZZZ/2) = −iZZZ, a product of three RZ(180°) up to phase. Also θ = 0, and strings with one active site | P4 | F1 |
| pr-07 | All-identity string: only a global phase; a controlled version must keep it (16, 22, 28) | Theorem | PROVEN | Control in plus: P(−θ) on the control, visible | P1 | none |
| pr-08 | Lab rows and texts (32) | Gate simulation | PROVEN; tested | See Lab | Lab | F4 |
| pr-09 | Guess: purity 0.5 for ZZZ at 45° | Example | PROVEN | The engineer text states this number | P3 | F3 |

Random product inputs (12 for each string and angle): with two or more active sites and θ not a multiple of 90° some input always became entangled; in all other cases every purity stayed 1.

## Proofs

**P1.** P² = I splits the power series into even and odd terms: cos θ I − i sin θ P. For P = I this is e^(−iθ) I. With a control, the factor stays on the control-1 part only, so it is a relative phase.

**P2.** HXH = Z. S X S† = Y gives S†YS = X, so (HS†) Y (HS†)† = Z. Let B collect these gates: BPB† is Z on every active wire. CNOT is its own inverse and CNOT Z_t CNOT = Z_c Z_t; the other controls are not touched. So C† Z_t C = Z on every active wire, and with V = CB, V† Z_t V = P. The power series gives V† e^(−iθZ_t) V = e^(−iθP), and R_Z(2θ) = e^(−iθZ). C has one CNOT for each active wire except t: k − 1, and as many again to undo it. For the ladder, CNOTs from wire to wire put Z_t onto the wire before, then the one before that: the same product and the same count.

**P3.** ZZZ sends plus to minus on every wire. cos 45° = sin 45° = 1/√2 gives the state. Plus and minus are orthogonal, so the state of any one qubit is (|+⟩⟨+| + |−⟩⟨−|)/2 = I/2, with purity 1/2. For a pure joint state a qubit has purity 1 exactly when it factors out; for one qubit the purity (1 + r²)/2 is at least 1/2.

**P4.** Let k ≥ 2 and split P = A⊗B with A the letter at one active site; B is not a multiple of I. The operator cos θ I⊗I − i sin θ A⊗B has operator Schmidt rank 2 unless sin θ cos θ = 0, because I, A are independent and I, B are independent. A product of one-qubit gates has rank 1. If sin θ = 0 it is ±I, if cos θ = 0 it is ±iP; both are products. For k ≤ 1 it always is a product. Products of one-qubit gates send product states to product states.

## Lab

All 210 settings, 1320 screens (every step), were read from the page in Chromium before and after the fixes. A script compared title, amplitudes, chances and every row with own numbers (own Python matrices; the exponential from its power series). No wrong value, before or after. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script: 116; before the fixes 33 were not seen, among them the note for III and a purity test that always says "entangled". After: 8 not seen. They swap factors, set the matrix gap (always below 10⁻¹², shown as 0) to 0, or change a wrong choice inside the search for the right index. These were run again over all 210 settings, with shots at the draws 0, 1/2 and 1 - 2^-53: none changed a text, a number, a draw, a menu or the Guess.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `pauli-rotations.mdx:6` | "cannot reproduce it" has no condition and is false at θ = 90°. Now a named example at 45°, and the engineer level says exactly when the exponential splits | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |
| F2 | P2 | `pauli-rotations.mdx:22`, lab rows | "Purity" stands in the lab and its intro and was explained nowhere; S† was used and not defined | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |
| F3 | P2 | `pauli-rotations.ts:31`, `pauli-rotations.mdx:28` | The engineer text gives the purity asked in the Guess. New Guess: the CNOT count for XIX | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |
| F4 | P2 | `pauli-rotations.test.ts` | Tests did not see wrong notes, labels or a wrong "Entangled?" row | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |
| F5 | P3 | `pauli-rotations.mdx:16` | Kid level used "identity" and "common phase" | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |
| F6 | P3 | `pauli-rotations.mdx:22, 28`, `pauli-rotations.ts:27` | The ladder was not explained (the lab sends every CNOT into one wire); no worked count; the derivation did not say how the CNOTs act on Z; the row "Full matrix vs exp(−iθP)" did not say what the number is | c22d0e23f4a6681b31bcca7f82d9151a5c694822 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| whitfield-2011-simulation | https://arxiv.org/pdf/1001.3855 | v3, 19 December 2010, 22 pages | `b302d0d23483d4a6de196da43f74b86dabadfdc6c160ce7103d21f53755a98a7` | PDF p. 7-8 (printed the same), section 4.2: exp(−i(θ/2) Z⊗Z) from CNOT, Rz, CNOT; three qubits; section 4.2.1: H for X, Rx(−π/2) for Y. There θ is the gate angle, here the exponent angle, so 2θ |

## Not checked

- Whether 2(k−1) CNOTs is the least possible number. The page does not claim it.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 3366578d82cc8889f809e4ee31fbd07fd3acce2e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pr-06b | Myth: ZZZ at 45° entangles plus plus plus; separate one-qubit rotations never entangle qubits that start separate | PROVEN | P3, P4 |
| pr-06c | Engineer: for k ≥ 2 the exponential is a product of one-qubit gates only when θ is a multiple of π/2, where it is I or P up to a phase | PROVEN | P4 |
| pr-03b | Student: the ladder from wire to wire gives the same result with the same number of CNOTs; XYZ at 45° uses RZ(90°) and four CNOTs | PROVEN; tested | P2; all 63 strings built both ways |
| pr-05b | Student: purity 1 means a pure state of its own; lower, down to 0.5, means entangled with the others | PROVEN | P3; the joint state in the lab is pure |
| pr-09b | Guess: XIX uses 2 CNOTs | PROVEN; tested | P2 with k = 2 |

## Changed claims, 2026-12-25, revision 61e60a56eff7742fea3442a85f5aa0157a0f78f1

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| "No helper qubits" for "no added helper wires"; kid: "extra steps", not "helper steps" | Wording | Helper now means a helper qubit in all ten lessons |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: the circuit against the exponential for all 64 three-letter strings at six angles. For strings with two or more active letters, the exponential was a product of one-qubit gates exactly when θ is a multiple of 90°.
