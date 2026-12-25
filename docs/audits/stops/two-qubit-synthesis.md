# two-qubit-synthesis: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/two-qubit-synthesis.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below; nothing in it was refuted.

**Verdict:** the math held. Four P2, all fixed: a condition was missing at every level (F1), the main theorem was asserted and not shown (F2), the lab gave 3 CNOTs for targets that need fewer (F3), and the page answered the Guess (F4). Tests did not check the lab texts (F5, P2, fixed).

**Scope (curriculum):** show that any two-qubit unitary needs at most three CNOTs plus arbitrary one-qubit gates, up to global phase, without extra qubits; SWAP attains the bound. Present at all three levels after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| tq-01 | Any two-qubit unitary: at most three CNOTs plus arbitrary one-qubit gates, up to global phase, no ancillas (3) | Theorem; exact gates, two wires, CNOT the only two-qubit gate | PROVEN; SOURCE-VERIFIED | Full decomposition of 60 random unitaries by own code; formula on 203 angle triples, worst gap 1.2e-14 | P1, P2; Vatan and Williams, Theorem 5, PDF p. 4 | none |
| tq-02 | The same claim at kid, student and engineer level, without "no extra qubits" (16, 22, 28) | Scope item | FALSE as complete statements | The condition stood only in the answer line and under "Not shown" | Curriculum row | F1 |
| tq-03 | KAK form (u₁⊗u₂)A(v₁⊗v₂), A = e^(−i(aXX+bYY+cZZ)); the products commute (28) | Theorem | PROVEN | Magic basis checked on random local gates: real, determinant 1 | P1 | F2: asserted, not shown |
| tq-04 | A has a circuit of three CNOTs, phase e^(−iπ/4) (22, 28) | Identity, all real a, b, c | PROVEN; tested | See tq-01 | P2 | F2: the circuit was not on the page |
| tq-05 | ZZ with coefficient c: local if c is a multiple of π/2, one CNOT if an odd multiple of π/4, else two (28) | Theorem | PROVEN | 200 angle triples: rule against invariants, no miss | P3 | none |
| tq-06 | SWAP needs three (6, 16, 22, 28) | Theorem; same gate set | PROVEN; SOURCE-VERIFIED | Tried two CNOTs with free local gates: term count forbids it; 500 random two-CNOT circuits all have a real trace invariant, SWAP has −4i | P3, P4; Vatan and Williams, Theorem 6, PDF p. 4 | F2: asserted |
| tq-07 | At (π/4, π/4, π/4) A = e^(−iπ/4) SWAP (28) | Identity | PROVEN | Gap 8e-16 | P2 | none |
| tq-08 | "Local gates need none, CNOT one, and some nonlocal families two or three" (6) | Example | PROVEN | CNOT is not a product; ZZ at 30° has two unequal terms | P3 | none |
| tq-09 | "arbitrary, not just ordinary mechanical rotations" (16) | Picture | FALSE | Up to phase each one-qubit gate is a rotation. The sentence says the opposite | Lesson single-qubit-unitary | F1 |
| tq-10 | Lab: "CNOT count" 3 for each general setting; "need no further CNOTs" (sim line 10) | Lab text | FALSE as a cost | a = 45°, b = c = 0° is one CNOT up to local gates; the page showed 3 and no hint. Only the all-zero case had a note | P3 | F3 |
| tq-11 | Lab matrices, amplitudes and gaps | Matrix products | PROVEN; tested | See Lab | Lab | none |
| tq-12 | Guess: SWAP uses 3 CNOTs (sim line 12) | Example | PROVEN | The answer stood in the text and in the menu label "SWAP (3 CNOTs)" | P4 | F4 |

## Proofs

**P1, the form.** Take det U = 1 and the magic basis |00⟩+|11⟩, i(|00⟩−|11⟩), i(|01⟩+|10⟩), |01⟩−|10⟩ (each over √2). The map J: ψ → −(Y⊗Y)ψ* leaves each of the four vectors unchanged, so in this basis J is complex conjugation. For determinant 1, YuY = u*, so u₁⊗u₂ commutes with J: it is real there. It is unitary and, by connectedness, has determinant 1, so it is in SO(4). The map SU(2)×SU(2) → SO(4) has kernel ±(I, I); both sides have dimension 6 and SO(4) is connected, so it is onto. XX, YY and ZZ are diagonal with the rows (1, −1, 1, −1), (−1, 1, 1, −1), (1, 1, −1, −1), which span all real diagonals of trace 0. M = UᵀU is symmetric and unitary. MM* = I says that Re M and Im M commute, so one O in SO(4) gives M = OᵀD²O; choose the signs in D so that det D = 1. K = UOᵀD⁻¹ is unitary and KᵀK = D⁻¹OMOᵀD⁻¹ = I, so K is real with determinant 1. U = KDO, and D = A because the phases of D can be chosen with sum 0.

**P2, three CNOTs.** Let C₁₀C₀₁C₁₀ = SWAP. Move each rotation of the displayed circuit to the left end. A rotation e^(−iθP/2) moved past a gate C becomes e^(−iθCPC†/2). Together with the fixed quarter turns, the three free rotations become rotations about XX, YY and ZZ by 2a − π/2, 2b − π/2 and 2c − π/2, times SWAP. SWAP = e^(iπ/4)A(π/4, π/4, π/4) cancels the offsets, and e^(−iπ/4) is left. SWAP = (I + XX + YY + ZZ)/2 is +1 on three Bell states and −1 on the singlet, where XX + YY + ZZ is 1 and −3: this gives tq-07. The formula was also checked as a matrix for 203 triples.

**P3, fewer.** e^(−iπXX/2) = −iXX is local, so each angle counts modulo π/2. None left: local. CNOT is A(0, 0, π/4) between local gates, and local gates exchange XX, YY and ZZ. For two angles, C₀₁ sends X on the control to XX and leaves Z on the control; Z on the target becomes ZZ: C₀₁(R_X(2a)⊗R_Z(2c))C₀₁ = e^(−i(aXX+cZZ)). One is not enough for these: A(0, 0, c) = cos c II − i sin c ZZ has two terms of unequal weight unless c is an odd multiple of π/4, while CNOT has equal weights; with two angles left the product (cos a − i sin a XX)(cos c − i sin c ZZ) has four product terms, all nonzero. For three angles: the number tr²(M) with M = UᵀU in the magic basis does not change under local gates. A two-CNOT circuit is, between local gates, C₀₁(v⊗w)C₀₁; Z-turns of v and X-turns of w commute through C₀₁, so only one X-turn of v and one Z-turn of w remain, which is A with one angle 0. Reduce the angles by local gates to |c| ≤ b ≤ a ≤ π/4. This reduced form is unique apart from edge cases with a = π/4, which keep |c|. So c = 0 is needed (Vidal and Dawson, Theorem 2).

**P4, SWAP.** Write a gate as the shortest sum of product terms p⊗q. Local gates do not change the length. CNOT has length 2. SWAP C₀₁ is the sum over a, b of |a⊕b⟩⟨a| ⊗ |a⟩⟨b|, four terms that are linearly independent on each wire, so its length is 4. If SWAP = L₁C L₂C′L₃ with local L, then SWAP times L₃⁻¹C′ is L₁CL₂. SWAP moves a local gate through itself, so SWAP C₀₁ would be one CNOT between local gates, length 2. Contradiction. SWAP itself has length 4, so one CNOT and none are not enough either.

## Lab

All 1620 settings, 7128 screens (every step), were read from the page in Chromium before and after the fixes. A script compared them with own numbers (own Python matrices and Pauli rules, no code shared with the site). Amplitudes, chances, gate matrices, CNOT counts, the target matrix and the new row were all checked. No wrong number, before or after; before, the count 3 stood alone for angles that need fewer (F3). All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script, after the fixes: 155; 13 not seen by the tests. They swap factors that commute or the two sides of a gap, or change an internal name of a target or a wrong choice inside the search for the right index. The unseen changes were run again over all 1620 settings, with shots at the draws 0, 1/2 and 1 − 2^-53: over these settings and draws none changed a text, a number, a draw, a menu or the Guess. The old lab and old tests, in a scratch copy: 145 changes, 56 not seen. The new tests on the old lab file: 7 run, 1 fails, 6 pass. The one that fails is the one that reads every text, menu and Guess word; the others test numbers that were already right.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `two-qubit-synthesis.mdx:16, 22, 28` | "No extra qubits" was missing at all three levels; the kid text said that one-qubit gates are more than rotations | 824f30211cbb00980c639c0c51a0fc4a3366a7b2 |
| F2 | P2 | `two-qubit-synthesis.mdx:28` | The Scope says "show": the form, the circuit and the SWAP bound were asserted. "Weyl chamber", "canonical" and "Cartan factor" were not explained | 824f30211cbb00980c639c0c51a0fc4a3366a7b2 |
| F3 | P2 | `two-qubit-synthesis.ts:10` | For a = 45°, b = c = 0° the lab said 3 CNOTs and nothing about 1. New row "Fewest CNOTs possible for this target" | 824f30211cbb00980c639c0c51a0fc4a3366a7b2 |
| F4 | P2 | `two-qubit-synthesis.ts:12` | The page above the lab and the menu label gave the answer. New Guess: a = 25°, b = 15°, c = 0° | 824f30211cbb00980c639c0c51a0fc4a3366a7b2 |
| F5 | P2 | `two-qubit-synthesis.test.ts` | No own test read a note or a row label | 824f30211cbb00980c639c0c51a0fc4a3366a7b2 |
| F6 | P3 | `two-qubit-synthesis.ts:15` (new) | The new reason left out angles of 90° | fb4bdb9e08a52bdb8cbda33731672a8ae51ba7bc |
| F7 | P3 | `docs/references.md` | Reader links opened the abstract, not the theorem | c77c022705125fd88acc1c17a7466e82ac57fad8 |
| F8 | P3 | answer, student and engineer level, note under the lab | "Ancillas" and "helper qubits" for one thing; "fixed native alphabet", XX and ⊕ not explained; "magic basis" can be mixed up with magic states; long paragraphs | 52f34b2c3319247e0b1807a0a93964f2bd243abe |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| vidal-2004-universal | https://arxiv.org/pdf/quant-ph/0307177v2 | v2, 3 pages | `5c4608a3c0f3be8df5206f45572a03485a35605881de23b99e90732e91c798f7` | Theorem 1, PDF p. 1 and 2, with circuits (6) to (10); Theorem 2, PDF p. 2: two CNOTs if and only if h_z = 0; proof on p. 3. The form is credited to Khaneja et al. and to Kraus and Cirac |
| vatan-2004-optimal | https://arxiv.org/pdf/quant-ph/0308006v3 | v3, 6 pages | `992b768ef08773ceac91383d1904a469a340934d68248f637310031bc9c90ade` | PDF p. 4: Theorem 5 (three CNOTs), Figs. 6 and 7, Theorem 6 (SWAP needs three) |
| shende-2004-recognizing | https://arxiv.org/pdf/quant-ph/0308045v3 | v3, 4 pages | `5d6d229a020777edc274948efe3891e569f07ef89f1dfc9a0d8cfa5d67c2d4ab` | PDF p. 2, Propositions III.1 to III.3: tests for 0, 1 and 2 CNOTs. Second check of P3; not linked on the page |

## Not checked

- Uniqueness of the reduced angles was taken from the source, not proved again. The rule on the page was also checked on 200 triples against the invariants.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision f00ca10921d7a795867f92e4d267625767c6db29

| ID | New claim | Status | Evidence |
|---|---|---|---|
| tq-02b | Kid: "no extra pieces". Student: no extra qubits, one-qubit gates free to turn by any angle. Kid: the pieces share one wave | PROVEN | P1, P2 |
| tq-03b | Engineer: why every U has the form (magic basis, M = UᵀU) | PROVEN | P1; 60 random unitaries |
| tq-04b | Engineer: the three-CNOT circuit as one formula | PROVEN; tested | P2; 203 triples |
| tq-05b | None, one odd multiple of π/4, one other or two, all three angles: 0, 1, 2, 3 CNOTs | PROVEN; SOURCE-VERIFIED for "three needed" | P3; Vidal and Dawson, Theorem 2 |
| tq-06b | Why SWAP needs three | PROVEN | P4 |
| tq-07b | Student: SWAP on 10 goes 11, 01, 01 | PROVEN | Each CNOT by hand |
| tq-10b | Lab row "Fewest CNOTs possible for this target" and the two notes | PROVEN; tested | P3; own numbers on all settings |
| tq-12b | Guess: a = 25°, b = 15°, c = 0° needs 2 | PROVEN; tested | P3 |
| wording | "Helper qubits" as in the other circuit lessons, with "ancillas" named once; XX and ⊕ explained; paragraphs split at sentence ends | none new | reading |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: the steps of the proof that every two-qubit gate has the KAK form, the three-CNOT formula with its phase on 200 random angle triples, and the rule for 0, 1, 2 or 3 CNOTs on 15,625 angle triples. The proof that SWAP needs three was checked too.
