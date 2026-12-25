# topological-model: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers in the table refer to `src/content/stops/topological-model.mdx` at that commit, unless the row says "new text". Earlier audit: [batch-08](../batch-08.md), read only after the attack below.

**Verdict:** the matrices and theorems are right. The myth said the braids "preserve" Pauli operators, but they permute them. The Fibonacci half had no rule and no number, the limits of the protection had no size, and the lab showed rounded entries as exact. All fixed on the issue branch.

**Scope (curriculum):** encode qubits in anyon fusion spaces and braid them; ideal topology suppresses certain local perturbations, not all physical errors. All parts are at every level after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| to-01 | Four Ising σ with total vacuum give one qubit; the first pair gives 1 or ψ (22, 28) | σ×σ = 1+ψ | PROVEN | none broke. For 2n of them the dimension is 2^(n−1) | P1; Nayak et al., eq. 7, PDF p. 5 | F2 |
| to-02 | R = diag(e^(−iπ/8), e^(3iπ/8)), F = H; generators RZ(π/2) and RX(π/2) (28) | One convention, up to a common phase | PROVEN | Hexagon (gap 2·10⁻¹⁶; with the other sign of R for ψσ it is 1) and all 136 pentagon equations (2·10⁻¹⁶; with the wrong sign √2) | own matrices; Nayak et al., PDF pp. 52, 53 | none |
| to-03 | B₁B₂B₁ = B₂B₁B₂ and they do not commute (22, 28) | These matrices | PROVEN | gap 2·10⁻¹⁶ | P2 | none |
| to-04 | Ising braids "preserve encoded Pauli operators" (6) | Each Pauli operator | FALSE | Braid 1–2 sends X to Y. Only the set of signed Paulis is kept | P2 | F1 |
| to-05 | On this qubit the braids give the 24 Clifford gates modulo phase; more σ do not help (22, 28) | Fixed total charge | PROVEN | Own closure found 24. For more anyons: P3 | P2, P3 | none |
| to-06 | Some encodings leak (6, 22) | Qubits of four anyons each | PROVEN | none broke: a swap across two groups anticommutes with the charge of each group | P3 | none |
| to-07 | Fibonacci braids alone are approximately universal (6, 22, 28) | Three or more τ on suitable spaces | PROVEN for one qubit; SOURCE-VERIFIED for more | Hexagon 2.5·10⁻¹⁶, 50 pentagon equations 1.1·10⁻¹⁶ (wrong sign 0.97), braid relation 1.6·10⁻¹⁶ | P4, P5; Freedman, Larsen, Wang, Theorem 4.1, PDF p. 17 (printed 17); Nayak et al., PDF p. 53 (printed 53) | F3, F11 |
| to-08 | Local operators near one anyon act trivially (16, 22, 28) | Ideal, far apart, fixed fusion space | SOURCE-VERIFIED | True only in the ideal limit. The page named the limits but gave no size | Nayak et al., PDF p. 7 (splitting, slow and fast limits), pp. 59-60 (heat) | F4 |
| to-09 | Kid: strings can be bent and the braid stays the same (16) | Picture | PROVEN | none broke; what the swaps do in time was not said | reading | F5 |
| to-10 | Lab: rounded matrix entries and gaps shown with "=" style text (32-35) | Exact values | FALSE | 0.707 is not 1/√2 | Lab | F6 |
| to-11 | New text: two prepared states are enough, with an error below 0.14 for the T state (four anyons) and below 0.38 for the CNOT state (eight anyons) (engineer) | Perfect braids and fusions; four anyons per qubit; error 1 − ⟨a\|ρ\|a⟩; the noise obeys the superselection rule, so the prepared states lie only in the vacuum sector (total charge 1) | SOURCE-VERIFIED | The first new text said "errors up to about 14%" for all of them. These are limits for the prepared states, not for the braids, and they are enough for this method, not shown to be the best | Bravyi, PDF p. 2 (abstract on p. 1) | F8 |
| to-12 | New text: a company says that it has built topological qubits, and whether its devices work that way is disputed, as read on 24 December 2026 (student) | Dated | SOURCE-VERIFIED | It rests only on the lesson about these devices and its record, which name the claims, the objections and their sources | [topological](topological.md), read of 24 December 2026 | F9 |

## Proofs

**P1.** Each of the n pairs gives 1 or ψ. The total charge is the parity of the number of ψ. Fixed parity leaves n−1 free choices.

**P2.** B₁ = (I−iZ)/√2 and B₂ = (I−iX)/√2. B₁B₂B₁ = B₂B₁B₂ = −i(X+Z)/√2 = −iH. B₁B₂ − B₂B₁ = −iY. B₁: X→Y, Y→−X, Z→Z. B₂: X→X, Y→Z, Z→−Y. Two quarter turns about two axes give all signed permutations of the axes that keep the orientation: 3!·2³/2 = 24.

**P3.** Give each σ an operator γ with γ² = 1; different ones anticommute. A swap of neighbours sends γa to −γb and γb to γa, and leaves the others. So a product of γ goes to a signed product: signed Paulis stay signed Paulis for any number of anyons. The charge of a group of four is the product of its four γ. A swap of one of them with an anyon of another group anticommutes with it, so it mixes the two charges. Both were checked with explicit matrices for eight γ.

**P4.** F² = I because φ⁻² + φ⁻¹ = 1. Let A = R and B = FRF. The word AB⁻¹ has determinant 1 and trace (3−√5)/2 ≈ 0.381966. If its angle were a rational part of a turn, the trace and its conjugate (3+√5)/2 ≈ 2.618 would both be at most 2. So the powers fill a whole circle of turns. Conjugation by A gives a second circle about another axis, and two different axes give every one-qubit gate up to phase. Counting fusion paths gives F(n−1) and F(n) for total charge 1 and τ, checked for n = 1 to 10.

**P5.** Theorem 4.1 is about the Jones representation of B₆ at q = e^(2πi/5), which belongs to spin 1/2 in SU(2)₃. Spin 3/2 has quantum dimension 1, and 3/2 × 1 = 1/2, so a spin 1/2 is a τ (spin 1) joined to an anyon with one-dimensional fusion spaces. That anyon gives each swap a number, the same for all swaps because they are conjugate. So both representations agree up to one phase per swap. Commutators do not see this phase, so the closure still contains SU(5) × SU(8). Check with own matrices for both, dimensions 5 and 8: the traces of 300 random words each agree within 10⁻¹⁴ with the phase −e^(−4πi/5) per swap; without it they differ by up to 7.7 and 9.5.

## Lab

Own matrices were compared with the lab for all 5 words and 4 start states and every step. The page was driven in Chromium at every setting.

A script changed each condition, comparison, + - * /, index, call and text of `topological-model.ts`, one at a time: 111 changes, 9 not seen by a test. These 9 were run again over all 20 settings, the Guess and 7 other matrices: none changed a text or a number. They are equal by symmetry, sit on a limit that no setting reaches, or belong to the answer "No" and "Not Pauli" that Ising braids never reach. Random draws belong to the shared gate lab, not to this file.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no automated accessibility violation.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git; fetch them again from the URL. PDF pages first; "printed" only where the paper prints another number.

| Key | URL and version | SHA-256 | PDF pages opened |
|---|---|---|---|
| nayak-2008-anyons | https://arxiv.org/pdf/0707.1889v2 | 9e912c51f931a98715965333b1cb3b064cbde521dc2d921da2814cbba55e00ff | 5, 7, 11, 19, 52, 53, 55, 56, 57, 59, 60 |
| freedman-2002-universal | https://arxiv.org/pdf/quant-ph/0001108v2 | 81da2bc2c9c7a99f9449493854ab1a6114ad2d4d8594e0ab1fcd95b54d94311e | 17 |
| bravyi-2006-ising | https://arxiv.org/pdf/quant-ph/0511178v1 | dcd5581dd3aca0e8868fe0a1846d78c874ac8fc55bad78f078fac6534485cb65 | 1, 2 |
| Kitaev 2003 (not linked) | https://arxiv.org/pdf/quant-ph/9707021v1 | 095171071c8735471da47b929da4d2623d847dff9873d40930cdc169b96cb514 | 1, 2 |

Misprint in a source: Nayak et al. v2, PDF p. 55, has R for two τ fusing to τ as −e^(2πi/5) in one line. This breaks the hexagon (gap 1.18). The value −e^(−2πi/5) in eq. 132 on the same page is right, and it is the one on our page.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 6 | to-04 | 5132d9954cebc63fbb055f79a210877e0c501eab |
| F2 | P2 | line 22 | The student level did not say what fusion is, nor what \|0⟩ and \|1⟩ are | 5132d9954cebc63fbb055f79a210877e0c501eab |
| F3 | P2 | line 28 | Fibonacci anyons were only named: no fusion rule, dimension or matrix | 5132d9954cebc63fbb055f79a210877e0c501eab |
| F4 | P2 | lines 22, 28 | "Practical errors remain possible" without the splitting, the speed limits or heat | 5132d9954cebc63fbb055f79a210877e0c501eab |
| F5 | P2 | line 16 | Kid level: "joint" information and "extra resource" not explained | 5132d9954cebc63fbb055f79a210877e0c501eab |
| F6 | P2 | `topological-model.ts:17` | Rounded entries without a mark; three digits; gap labels did not say what they compare | f69c23567dabb6ff19ba2a4850ee4a3d70c007cc |
| F7 | P3 | `topological-model.ts:21`, references | The Guess reason did not name its control; both reading links opened page 1 | f69c23567dabb6ff19ba2a4850ee4a3d70c007cc, 5132d9954cebc63fbb055f79a210877e0c501eab |
| F8 | P2 | engineer and student level | The 14% stood for both prepared states and without a definition of the error; the link opened the abstract; the student level named only the T gate as missing | 9543377877f82fd94406249e6bdcb131136e44a9, f00ca10921d7a795867f92e4d267625767c6db29 |
| F9 | P3 | student level, last sentence; lab label | The sentence on devices spoke of all devices and gave no read date; "vacuum" stood in the lab menu and on no level | 9543377877f82fd94406249e6bdcb131136e44a9 |
| F10 | P2 | engineer level | to-11: the condition on the total charge was missing | 1cd933df370a94946b2dfe8227101d6a38a0c8bb |
| F11 | P3 | engineer level | Theorem 4.1 is about the Jones representation of six strands, and the page did not say why it holds for Fibonacci anyons | 1cd933df370a94946b2dfe8227101d6a38a0c8bb |

## Changed claims, 2026-12-25, revision 1cd933df370a94946b2dfe8227101d6a38a0c8bb

- to-04 corrected. to-07 and to-08 now carry their formulas and limits.
- to-11 and to-12 are new.
- to-11 now gives both limits with their conditions; to-12 rests on the lesson about devices.
- Long paragraphs split at sentence ends; R and F stand on two lines.
- to-11: the prepared states must keep total charge 1. to-07: the step from the theorem to Fibonacci anyons is on the page (P5).

## Against the earlier audit

It agrees on the matrices, the 24 gates and the density. It accepted the word "preserve" in the myth (to-04) and the unmarked rounded entries (to-10).

## Not checked

- Screen readers by hand: not run, tracked in #587.
- The journal texts behind a paywall. The arXiv versions in the manifest were read.
- The density proof for more than one qubit was read, not rebuilt here. The earlier audit has its own proof.
- Preskill's chapter 9, named in the curriculum: the host did not answer. No claim rests on it.

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: both braid relations, the 24 gates and the fusion dimensions. The two error limits and their conditions were read at the source.
