# pauli-strings: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/pauli-strings.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the math held. Three P2, all fixed: undefined jargon at kid level (F1), a Guess whose answer stood in the text (F2), tests that did not see wrong lab rows (F3). Two P3, fixed.

**Scope (curriculum):** write many-qubit operators as products like X⊗Z⊗I, and check if two of them commute. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ps-01 | A Pauli string is a tensor product of I, X, Y, Z, one letter per qubit; XZI is X first, Z second, I third (3, 22) | Definition; n ≥ 1; q0 leftmost | PROVEN | Reversed wire order: the lab matrix of XZI is X⊗Z⊗I, not I⊗Z⊗X | P1; Watrous page, "Pauli operations on multiple qubits" (no phases there either) | none |
| ps-02 | Two strings commute if the number of sites with different nonidentity letters is even, anticommute if odd; PQ = (−1)^k QP (2, 6, 16, 22, 28) | Theorem | PROVEN | All 4368 ordered pairs for n = 1, 2, 3 in exact integers. Counting I against X as a sign fails at once (XI, IX) | P2 | F5: "only when" said one direction, and no counterexample to the myth |
| ps-03 | XZ and ZX commute; XZ and ZZ anticommute (22) | Example | PROVEN | k = 2 and k = 1 | P2 | none |
| ps-04 | 4^n strings, Tr(PQ) = 2^n δ, span the complex matrices; coefficients Tr(PA)/2^n, real for Hermitian A (3, 28) | Theorem; strings without phases; complex coefficients in general | PROVEN | Random complex and random Hermitian 4×4 matrices rebuilt; a general matrix has complex coefficients, a Hermitian one real ones. The page says which is which | P3 | none |
| ps-05 | Each string is Hermitian, unitary, squares to I; strings describe observables (3, 28) | Theorem | PROVEN | A phase i breaks it (iX); the page counts strings without phases | P1 | F4: not said at student level |
| ps-06 | If PQ = −QP, the two orders give states that differ by a global phase, which no measurement alone shows; it matters under a control and in commutators (16, 22, 28) | Theorem; pure input | PROVEN | Control in plus: the sign moves to the control and is visible | P4 | none |
| ps-07 | A half turn about an axis is the Pauli matrix up to a global phase (16) | Theorem | PROVEN | R_X(180°) = −iX | P1 | F1 |
| ps-08 | Lab: rows, matrices, relation, overlap (32) | Matrix products and gate simulation | PROVEN; tested | See Lab | Lab | F3, F5 |
| ps-09 | Guess: XZI and ZXI give 2 minus signs | Example | PROVEN | The student text gives this pair and says that both sites change the sign | P2 | F2 |

Exact integer search over all pairs up to three qubits found no exception. A search is not a proof; the proofs follow.

## Proofs

**P1.** I, X, Y, Z are Hermitian and square to I. (A⊗B)† = A†⊗B† and (A⊗B)² = A²⊗B², so every string is Hermitian and squares to I, hence is unitary with eigenvalues in {+1, −1}. Tr of a string is the product of the letter traces, 2 for I and 0 otherwise. So a string other than all-I has trace 0 and both eigenvalues, equally often. R_X(π) = cos(π/2) I − i sin(π/2) X = −iX; the same for Y and Z.

**P2.** (A⊗B)(C⊗D) = AC⊗BD. At a site, two letters commute if they are equal or one is I, and anticommute otherwise (XY = iZ = −YX, and cyclic). Swapping P and Q so gives (−1)^k. PQ is invertible, so PQ = QP and PQ = −QP cannot both hold: even means commute, odd means anticommute, and nothing else happens.

**P3.** At one site Tr(ab) = 2 for equal letters and 0 otherwise. The product over sites gives 2^n δ. So the 4^n strings are linearly independent in the 4^n-dimensional complex space of matrices, and a basis. Taking the trace of P with A = Σ c_Q Q gives c_P = Tr(PA)/2^n. If A = A†, then c_P* = Tr((PA)†)/2^n = Tr(AP)/2^n = c_P.

**P4.** PQψ = −QPψ: the same state. With a control, (|0⟩|ψ⟩ + |1⟩PQ|ψ⟩)/√2 and (|0⟩|ψ⟩ + |1⟩QP|ψ⟩)/√2 differ by Z on the control, which is a relative phase.

## Lab

All 64 settings, 192 screens (every step), were read from the page in Chromium before and after the fixes. A script compared title, amplitudes, chances and every row with own numbers (own Python matrices; the exponential from its power series). No wrong value, before or after. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script: 101; before the fixes 46 were not seen, among them the relation and the list of sites. After: 8 not seen. They swap the two sides of a gap or an overlap, set a gap that is always 0 to 0, or change a wrong choice inside the search for the right index. These were run again over all 64 settings, with shots at the draws 0, 1/2 and 1 - 2^-53: none changed a text, a number, a draw, a menu or the Guess.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `pauli-strings.mdx:16` | The kid level used "matrices", "global phase", "commute" and "operators" without a picture | ed0bf2029e5636d06c9f00f2a3c471226afc29c2 |
| F2 | P2 | `pauli-strings.ts:18`, `pauli-strings.mdx:22` | The student text explains the very pair of the Guess. New Guess: XYZ and YYI, where counting every place with different marks gives the wrong answer 2 | ed0bf2029e5636d06c9f00f2a3c471226afc29c2 |
| F3 | P2 | `pauli-strings.test.ts` | Tests did not see a wrong relation, a wrong list of sites, or PQ and QP matrices swapped | ed0bf2029e5636d06c9f00f2a3c471226afc29c2 |
| F4 | P3 | `pauli-strings.mdx:22` | The answer says that strings are observables and a basis; the student level did not | ed0bf2029e5636d06c9f00f2a3c471226afc29c2 |
| F5 | P3 | `pauli-strings.mdx:6`, `pauli-strings.ts:12` | No counterexample to the myth; "only when" for "exactly when"; the row names "difference before phase correction" and "Gap PQ vs ±QP" did not say what is compared | ed0bf2029e5636d06c9f00f2a3c471226afc29c2 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/pauli-operations-and-observables | web page | `8202258cfa8706ac70b59e4130536c08e09f6bc79a6111a6e905bf7b1e9ae11d` | Section "Pauli operations on multiple qubits": tensor products of Pauli matrices, phase factor left out on purpose, weight. The web address opens the section |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 185, printed p. 173, section 20.1: the Paulis are unitary and Hermitian with eigenvalues ±1, nonidentity ones anticommute, the group with phases has 4^(n+1) elements |

## Not checked

- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 3366578d82cc8889f809e4ee31fbd07fd3acce2e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ps-02b | Myth: XZ and ZX differ at both sites, yet commute | PROVEN | P2, k = 2 |
| ps-05b | Student: all-I always gives +1, every other string has results +1 and −1; every matrix on the same qubits is a weighted sum of strings | PROVEN | P1, P3 |
| ps-07b | Kid: for plain arrows two half turns about different axes give the same result in either order | PROVEN | X and Y half turns are diag(1, −1, −1) and diag(−1, 1, −1); diagonal matrices commute |
| ps-09b | Guess: swapping XYZ and YYI gives one minus sign | PROVEN; tested | X against Y counts, Y against Y and Z against I do not |

## Changed claims, 2026-12-25, revision 61e60a56eff7742fea3442a85f5aa0157a0f78f1

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| Kid: the lab marks are I (leave alone), X, Y and Z | Definition | Lab controls |
| An output overlap of 1 means equal up to global phase (student) | PROVEN | For unit vectors \|⟨ψ\|φ⟩\| = 1 holds exactly if φ is a phase times ψ (equality in Cauchy-Schwarz). The row is 1 in all 64 settings |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: the sign rule and the orthogonality of the strings, for all pairs of three-qubit strings.
