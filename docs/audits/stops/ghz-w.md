# ghz-w: adversarial audit (#653)

[Issue #653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited 2026-12-25 at commit 8408b96ce9343b4fce96b9fb42055488754c00fa. Line numbers refer to `src/content/stops/ghz-w.mdx` at that commit. Earlier audit: [batch-04](../batch-04.md), read only after the attack below.

**Verdict:** the theorem and every number hold. One kid sentence left out the message that makes it true, one engineer sentence was false for product states, and words and measures were used without a meaning. All are fixed.

**Scope (curriculum):** two kinds of genuine pure three-qubit entanglement, not convertible by single-copy SLOCC. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| gw-01 | GHZ and W, as given and as prepared (3, 29, 31, 39-49) | Definition, circuit | PROVEN | Rebuilt by hand | P1 | none |
| gw-02 | Both are entangled across every one-against-two cut (15, 33) | Theorem | PROVEN | Looked for a cut of rank 1: none | P1 | none |
| gw-03 | Local steps and talk, without extra shared entanglement, never turn one copy of GHZ into W or back, not even by luck (3, 6, 21, 35, 51) | Theorem; single copy, exact target | PROVEN; SOURCE-VERIFIED | 20,000 steps of hill climbing over local 2 by 2 matrices. GHZ to W reached fidelity 0.9998, so "as close as you like" is true and only the exact target is out of reach. W to GHZ stopped at 0.75 | P2-P4, P8; Dür et al., p. 4 (fewest product terms), p. 6 (Sec. III.C, inequivalent even with lucky local steps), App. A p. 9-10 | F6 |
| gw-04 | "Same kind" holds exactly when the states are related by invertible A, B, C (51) | Theorem, pure states | PROVEN; SOURCE-VERIFIED | Both directions, and states with a separate qubit | P2; Dür et al., result on p. 3, theorem on p. 9, proof to p. 10 | none |
| gw-05 | One kind for two entangled qubits; six classes for three (51) | Theorem, labeled qubits | PROVEN; SOURCE-VERIFIED | Went through every rank pattern and every shape of the range | P5; Dür et al., Sec. II.B p. 3 (two qubits), Sec. III p. 3-6 (six classes) | none |
| gw-06 | Fewest product terms: 2 for GHZ, 3 for W; local steps never raise the number (35, 53) | Theorem | PROVEN | Tried to write W with 2 terms: its range holds one product vector only | P3 | F3 |
| gw-07 | 3-tangle: 1 for GHZ, 0 for the W class, nonzero on the GHZ class, no growth on average over local measurement branches (53) | Theorem; pure states | PROVEN; the match with the residual tangle SOURCE-VERIFIED | 4,000 random measurements of 1 to 5 outcomes on random states, GHZ and W: largest average gain 9e-15 | P6, P7; Dür et al., (22) p. 6, App. B p. 10; Coffman et al., (16)-(22) p. 8-9 | F4 |
| gw-08 | "Nonzero rank-deficient local steps ... can only move to lower classes" (53) | Theorem as stated for any state | FALSE | Counterexample: project A on 0 in the state 0 tensor Bell pair. The class stays the same | P4 | F5 |
| gw-09 | Loss of C: the two density matrices; the first separable, the second entangled with concurrence 2/3 (17, 19, 55-65) | Theorem | PROVEN | 2,000 random ways to mix the second: each has average concurrence 2/3 | P9 | F4 |
| gw-10 | C measures 0/1: GHZ leaves 00 or 11; W leaves a Bell pair with chance 2/3 (33, 65) | Born rule | PROVEN | By hand | P1 | none |
| gw-11 | C measures in X: GHZ leaves a Bell pair every time, with Z on A after the minus result (65) | Protocol; A learns the result | PROVEN | See gw-12 | P1 | none |
| gw-12 | Kid: Carol can measure so that Alice and Bob are left fully entangled (23) | Same protocol, without the message | FALSE as written | Without her result the pair is the separable mix of gw-09, whatever Carol measures. The page itself says so for a lost qubit | P9 | F1 |
| gw-13 | A Haar-random pure state is in the GHZ class with probability 1 (65) | Theorem | PROVEN; SOURCE-VERIFIED | The zero set could have had positive measure only if the polynomial were 0 everywhere | P6; Dür et al., p. 5: W class of zero measure | none |
| gw-14 | The rings and hand-holding pictures and where they break (17-23) | Picture | PROVEN | Loss in both states | P9; Aaronson 10.1.2 uses the rings | F2 |
| gw-15 | Lab: odds, pairs, matches, "perfect agreement or opposition in both bases identifies a Bell state" (68); Guess 2 in 3 | Exact simulation, sampled | PROVEN and tested | See Lab | P10 | F7 |

## Proofs

**P1.** H then two CNOTs send 000 to (000 + 111)/√2. ρ_A is I/2 for GHZ and diag(2/3, 1/3) for W. Both have rank 2, and both states are symmetric, so no cut has rank 1. The amplitudes with C = 0 in W are 1/√3 on 01 and 10: chance 2/3, state Ψ+. For GHZ, ⟨±|_C gives (00 ± 11)/2: chance 1/2 each, and Z on A removes the sign.

**P2.** In a successful run each party has applied a product of Kraus operators; refine them until no information is dropped. The final state is pure, so every refined branch gives it: (A⊗B⊗C)ψ = cφ with c ≠ 0. Back: given such invertible matrices, scale each so that A†A is at most I; then A and √(I − A†A) form a measurement, and all three succeed with a positive chance. If both directions work, the ranks of the three one-qubit states are equal in ψ and φ (a local map never raises them). Where a rank is 2 the matrix must be invertible; where it is 1 the qubit is separate, and the matrix can be replaced by an invertible one with the same effect on that one vector.

**P3.** A⊗B⊗C sends a product term to a product term or to 0, so the smallest number never rises, and it is unchanged when all three can be undone. GHZ is not a product, so its number is 2. Suppose W = a₁b₁c₁ + a₂b₂c₂. The range of ρ_BC is two-dimensional and lies in the span of b₁c₁ and b₂c₂, so it holds two independent product vectors. But it is the span of 00 and Ψ+, and x 00 + y Ψ+ has determinant −y²/2, which is 0 only for y = 0. So W needs 3.

**P4.** GHZ to W is out by P3, since 2 cannot rise to 3. W to GHZ: with three invertible matrices the number stays 3, and GHZ has 2. A 2 by 2 matrix without an inverse is |u⟩⟨v|, so the output has u on that qubit as a separate factor, and GHZ has no such cut (P1). For a state whose qubit is already separate, the same step need not lower the class.

**P5.** All ranks 1: product. One qubit of rank 1: the other two have a Schmidt form with two terms, which an invertible diagonal matrix turns into the Bell pair; this also gives the two-qubit claim. All ranks 2: the range of ρ_BC is a plane, and the determinant on it is a quadratic form in two variables. If the form is 0 everywhere, the plane is b⊗C² or C²⊗c and a rank is 1, against the assumption. If it has two zero directions, ψ = a₁b₁c₁ + a₂b₂c₂ with each pair independent (rank 2), and invertible matrices give GHZ. If it has one zero direction, take it as 00; the other basis vector M has M₁₁ = 0 and M₀₁M₁₀ ≠ 0, and ψ = α'00 + β(M₀₁01 + M₁₀10) with α', β independent, so invertible matrices give W. The three choices of a separate qubit differ in their ranks. That is 1 + 3 + 2 = 6.

**P6.** Write the amplitudes as two 2 by 2 matrices T₀, T₁ (C = 0, 1) and let D be the discriminant of det(xT₀ + yT₁). A and B multiply the determinant by det A det B, and C changes (x, y) linearly, so D gets the factor (det A det B det C)². With τ = 4|D|: GHZ has det = xy/2, D = 1/4, τ = 1; W has det = −x²/3, D = 0. So τ is nonzero on the whole GHZ class and 0 on the W class. D is a polynomial that is not 0 everywhere, so its zero set has measure 0. Coffman, Kundu and Wootters (22) show that 4|D| = 4 det ρ_A − C_AB² − C_AC²; it held on 3,000 random states, and by hand 1 − 0 − 0 for GHZ and 8/9 − 4/9 − 4/9 for W.

**P7.** One party measures with Kᵢ, ΣKᵢ†Kᵢ = I, and pᵢ = tr(ρEᵢ), Eᵢ = Kᵢ†Kᵢ. Since D has degree 4, pᵢτᵢ = τ det(Eᵢ)/pᵢ. In the eigenbasis of ρ (eigenvalues r, 1 − r), tr(ρE) tr((I − ρ)E) = r(1 − r)(e₁₁² + e₂₂²) + (r² + (1 − r)²)e₁₁e₂₂, which is at least e₁₁e₂₂ and so at least det E. Hence det(Eᵢ)/pᵢ ≤ tr((I − ρ)Eᵢ), and the sum over i is tr(I − ρ) = 1. The average does not grow; this holds for any number of outcomes and rounds.

**P8.** (0 + ε1)⊗(0 + ε1)⊗(0 + ε1) − 000 = ε√3 W + O(ε²). It is a sum of 2 product terms, all ranks are 2 for small ε, so it is in the GHZ class, and its fidelity with W goes to 1 (0.915, 0.990, 0.9999 at ε = 0.3, 0.1, 0.01). The chance must go to 0. A protocol gives ρ → Σᵢ pᵢ|φᵢ⟩⟨φᵢ|, a sum over its branches, one for each list of results, and each branch acts as Aᵢ⊗Bᵢ⊗Cᵢ on GHZ. Say that for each n the branches with fidelity at least 1 − 1/n with W have total chance at least p > 0. Put those branches together into one map Λₙ(ρ) = Σᵢ KᵢρKᵢ†, with every Kᵢ a product and ΣKᵢ†Kᵢ ≤ I. Such maps on three qubits need only a bounded number of terms, so they form a compact set and a subsequence has a limit Λ of the same form. Then Λ(GHZ) has trace at least p and fidelity 1 with W, so each of its branches gives W or 0, and at least one gives W with a chance above 0. That is an exact step from GHZ to W, against P4.

**P9.** Tracing out C gives the two matrices on the page. The first is a mix of product states. Every pure state in the range of the second is x 00 + y Ψ+, with 2|ad − bc| = |y|². In any mix the average of |y|² is ⟨Ψ+|ρ|Ψ+⟩ = 2/3, so the smallest average, the concurrence, is 2/3, and the state is entangled. A mixture has concurrence 0 exactly when it is a mix of product states, because the minimum is reached (Wootters: with at most four states). What C does to a lost or unread qubit cannot change these matrices.

**P10.** Perfect agreement or opposition in 0/1 and in +/− means ZZ = ±1 and XX = ±1 with certainty. The four sign pairs have one common eigenvector each: the four Bell states.

## Lab

All 4 settings were run in the browser at 200 runs each against a table made by hand: chances, pairs, the words for the link, and the match chances (1, 1/2), (1, 1/2); (1, 1), (1, 0); (0, 1), (1, 1/2); (1/3, 5/6) twice. All agree, "always" and "never" rows had no exception, and the box holds 200. The lab has no text input.

`mutall` made 208 one-place changes. Before the last tests 49 went unseen; now 28 do. They are: the same sum or product in another order, `<` against `<=` at a value never reached, a guard for chance 0 that no branch needs, `Math.abs` around a difference of equal numbers, and one operator in the Guess. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. None changes a number, a text, a verdict, the picture or a draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 23 | Without Carol's result Alice and Bob hold a separable mix. The needed message was left out. | 4e7131977b48f7a03f3822e034a3134b305c5e7a |
| F2 | P2 | lines 15, 23 | Kid level used "pure states" and "amplitudes" without a meaning. | f6cf8fffb85a4d852f544452c11cc1239a6bab59 |
| F3 | P2 | line 35 | Student level used "linear map", "invertible" and "rank at most one". No lesson in the path before this one teaches them. | 8f146067d26738e54d56a6ec47f35e45ce84cfde |
| F4 | P2 | lines 53, 65 | The 3-tangle and the concurrence had values but no formula, so a reader could check neither. | 5e87ac31c1a4ccdd4f7d7d0472bc058b123464c6 |
| F5 | P2 | line 53 | False for a state whose qubit is already separate (gw-08). | d8663b1dac5527c8827abb3ae2421c7726c1b463 |
| F6 | P2 | line 51 | The page never said that the theorem is about exact conversion, though GHZ comes as close to W as you like. | 270e2964b0388043b2115196d447026c73ad5a5a |
| F7 | P2 | `GhzW.astro`, `ghz-w.test.ts` | Lines built in the page file were seen by no test, and wrong words in the readout passed. | ca5477b9c0d6ef291ac8f944eea31e45c2018864 |
| F8 | P3 | kid, engineer | "Pure state" was not in the words of the earlier lessons; "this holds" pointed at the wrong sentence; "Haar-uniform" had no meaning. | 4d4ad844a51ff989786c27f671d16adb6eb60fa5 |
| F9 | P3 | sim | The Guess reason did not use the labels on the page. | df013c1608689061726ec02c85f4fc1b68cad037 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. No withdrawal or erratum note is on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dur-2000-three | https://arxiv.org/abs/quant-ph/0005115 | v2, 8 June 2000, the newest | `98bdc1f9c3d9b87652d46b54229e7791cd940e0a861d825bc8da4004604a9cd3` | Sec. II.B (p. 3): one kind for two qubits; Sec. III (p. 3-6): six classes, minimal product terms, range argument, (15), (20), (22); W class of zero measure; App. A Theorem (p. 9); App. B (p. 10); Table I (p. 12) |
| coffman-2000-distributed | https://arxiv.org/abs/quant-ph/9907047v2 | v2, 24 July 1999, the newest | `5baa5c51c776fea5f13857d5fdfe77d795082c17b07906dbdc02fd86a27e885e` | (16)-(22), p. 8-9: residual tangle and its polynomial |
| wootters-1998-formation | https://arxiv.org/abs/quant-ph/9709029 | v2, 13 September 1997, the newest | `2e26284a8da19bbb3ecca9f2e139dab01ba4f22fafa538a3c3e07bef9a90dead` | (6), (7) and (10) on p. 4: the concurrence; p. 9: no decomposition has a smaller average concurrence |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=54 | v1, the only version | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 54 (48): both states |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=73 | file as served on 2026-12-25 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | 10.1.2, p. 73-74: loss of one qubit, the rings, W |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. Corrected: the one kind for two entangled qubits is in Section II.B, not in Section III, and Wootters defines the concurrence in (6), (7) and (10), not in (3) and (5). Dür et al. write out the average proof in App. B only for the square root of the 3-tangle and leave the other powers to the reader; P7 covers it.

## Changed claims, 2026-12-25, revision df013c1608689061726ec02c85f4fc1b68cad037

The new sentences are the kid sentence with Carol's message, the plain student argument (P3, P4), the formula of the 3-tangle with the definition of the concurrence (P6, P9), the rank-one sentence limited to GHZ and W (P4), and "as close to W as you like, with a chance that goes to 0" (P8). The site gives P8 as its own small result, not as a claim from a paper.

In the second pass over the ten lessons: the wording of a pure state, "two states are the same kind exactly when" (P2), "all directions equally likely" for Haar-uniform, and the Guess reason (2/3 and |00⟩, P1).

## Not checked

The journal texts of the three papers (the arXiv versions were read). Whether 3/4 is the exact limit from W to GHZ: the page does not say it. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The reduced states, the three-qubit classes and the proofs in this ledger were worked out again.
