# povm: adversarial audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited 2026-12-25 at commit 45aae724e8f4cc2290464c0245f4e040373f11b5. Line numbers refer to `src/content/stops/povm.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** the definition, the trine, Naimark's theorem and every number hold. What a "part" is and why the bounds hold was left out, one student sentence could be read in a false way, and the lab answered its own Guess. All are fixed.

**Scope (curriculum):** finite-outcome measurements by positive effects summing to I; a projective measurement on a larger space (Naimark). Present at all three levels after the fix.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| po-01 | A POVM is a list of positive matrices adding up to I; chance tr(Eₖρ) (2, 3, 29, 41-44) | Definition; finite outcomes | SOURCE-VERIFIED | Student level called the list "parts" and never said that they are matrices, or how a part gives a chance | Watrous 2025, PDF p. 330 (324); de Wolf 15.1, PDF p. 140 (128) | V1 |
| po-02 | A standard measurement of a qubit has at most two outcomes; in dimension d at most d nonzero parts (5, 6, 29, 47) | Theorem; projective | PROVEN | The page gave Eₖ² = Eₖ as the reason, which is not enough by itself | P1 | V2 |
| po-03 | The trine: parts, 2/3, 1/6, 1/6, Bloch form, no outcome certain (31, 49) | Values | PROVEN | 20,000 random complex states: sum and Bloch form to 1.1e-15, largest chance 0.66666 | P2 | none |
| po-04 | The parts give the chances only, not the state after (33, 47, 51) | Fact | PROVEN | X after each √Eₖ gives the same chances and another state | P3; de Wolf, PDF p. 140 | none |
| po-05 | Naimark: a gate on system and helper, then a standard measurement of the helper (3, 6, 21, 33, 51) | Theorem; finite | PROVEN; SOURCE-VERIFIED | 1,500 random POVMs, dimension 2 to 4, 1 to 6 outcomes, complex, with zero and low-rank parts: worst error 1e-13 | P3; Watrous 2025, PDF p. 340 (334), proof p. 342 (336) | V2 |
| po-06 | For the trine a three-level system is enough; amplitudes add to 0; on two qubits the fourth outcome never occurs (21, 33, 51) | Construction | PROVEN | Own code, all 181 angles and complex states | P2, P3 | none |
| po-07 | |0⟩ from |+⟩ with no errors needs a third outcome (35, 53) | Theorem; each state found with a chance above 0 | PROVEN for "each"; FALSE for "either one" | Counterexample for one of the two: measure 0/1, and result 1 means |+⟩ for sure. Two outcomes do that. The student line said "either input" | P4 | V3 |
| po-08 | The trine names one of three trine states with chance 2/3, the best; two outcomes reach at most (1 + √3/2)/3 (53) | Optimum; equal odds, one copy | PROVEN | 20,000 random measurements: best 0.660 with three outcomes, 0.62199 with two (limit 0.62201) | P5 | V2 |
| po-09 | A suitable four-outcome POVM can rebuild a qubit state from many fresh copies (53) | Existence | PROVEN | Four parts that span the 2 by 2 matrices fix ρ | P6 | none |
| po-10 | Arrow, lamps, box and rods, and where the picture breaks (17-23) | Picture | PROVEN | "Real amplitudes" and "Bloch sphere" stood in the first kid lines without a meaning | P2 | V5 |
| po-11 | Lab: chances, texts, sampling; Guess (57-60) | Exact simulation, sampled | PROVEN after the fix | See Lab | Lab | V4 |

The page gives no SIC numbers and no best chance for telling |0⟩ from |+⟩ (that is in the lesson on telling states apart), so none was checked.

## Proofs

**P1.** Let projectors Pₖ add up to I. For a vector v in the range of P₁, 1 = Σ⟨v|Pₖ|v⟩ = 1 + the rest, and each term of the rest is at least 0, so Pₖv = 0 for k > 1. The ranges are at right angles, so their dimensions add up to d and at most d are nonzero.

**P2.** Σcos² = Σsin² = 3/2 and Σ sin cos = 0 over 0°, 120°, 240°, so Σ|s_k⟩⟨s_k| = (3/2) I. |s_k⟩⟨s_k| = (I + n_k·σ)/2 gives (1 + r·n_k)/3. The largest eigenvalue 2/3 bounds every chance. The s_k add up to 0, so the amplitudes do.

**P3.** V = Σ|k⟩⊗√Eₖ has V†V = ΣEₖ = I, so it keeps lengths and can be completed to a unitary. |k⟩⟨k|⊗I after V has chance ⟨ψ|Eₖ|ψ⟩. Uₖ√Eₖ for any unitary Uₖ gives the same chances and another state. For the trine, W has rows √(2/3)⟨s_k|, and W†W = I.

**P4.** With two outcomes, one for each state and no errors, ⟨+|E₀|+⟩ = 0 and ⟨0|E₁|0⟩ = 0. Then E₀|+⟩ = 0 and E₀|0⟩ = |0⟩, so ⟨+|0⟩ = ⟨+|E₀|0⟩ = 0, which is false. If one outcome means "not sure", only one of the two is ever named.

**P5.** (1/3)Σ⟨s_k|Eₖ|s_k⟩ ≤ (1/3)Σ tr Eₖ = 2/3, reached by the trine. Two outcomes name two states a and b: (1/3)(⟨a|E₀|a⟩ + ⟨b|E₁|b⟩) ≤ (1/3)(1 + √(1 − |⟨a|b⟩|²)) with |⟨a|b⟩| = 1/2. A random guess on top is an average of such rules.

**P6.** The four numbers tr(Eₖρ) are linear in ρ. If the Eₖ span the 2 by 2 matrices, they fix ρ.

## Lab

All 181 angles in all three modes were compared with separate code: chances, amplitudes and the projections, largest difference 6e-16. The test now holds all 543 readouts, the slider texts and the lines on the parts word for word. The old Guess asked for the 50% shown on the start screen. The new one asks how often B comes up for |1⟩ in the trine, and the note that gave the rule 2/3 on the start screen now shows only when the trine is picked. In the browser every control was used by keyboard at 320 and 1280 px, with no error and no overflow.

`mutall` made 416 one-place changes; 109 go unseen (147 of 402 before). Each was run over all angles and modes, the texts, the draws and the dot grid: none changes anything.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| V1 | P2 | lines 3, 29, 31 | Student level did not say that a part is a matrix or how it gives a chance; "positive" had no link. | f24367213ae029d395bbb056d892e81159ea5026 |
| V2 | P2 | lines 47, 51, 53 | No reason for "at most d" and for the bounds 2/3 and 62%; the page did not say that measuring the helper is a projective measurement on the larger space, which the curriculum asks for. | f24367213ae029d395bbb056d892e81159ea5026 |
| V3 | P2 | line 35 | "Either input" can mean one of the two, and then two outcomes are enough (po-07). | 9ccdf2da2801e5801213ea5accf437789b217a10 |
| V4 | P2 | `povm.ts:262`, `TrineMeter.astro` | The Guess was answered on the start screen. Rounded percents and amplitudes stood without ≈. | f24367213ae029d395bbb056d892e81159ea5026 and 31e71b27676322e53559eb6a566df08461971774 |
| V5 | P3 | line 17 | Kid level opened with "real amplitudes" and "Bloch sphere" without a meaning. | f24367213ae029d395bbb056d892e81159ea5026 |
| V6 | P3 | references | The reader link opened one page before the definition. | f24367213ae029d395bbb056d892e81159ea5026 |
| V7 | P2 | `povm.test.ts` | The dot grid and the Guess texts could change unseen. | e0e828f333093a661c9e5ced0ce1cf0ceda8c820 |
| V8 | P2 | Guess | The student text gives the 2/3 for \|0⟩ that the second Guess asked for. | 2bd7d69ba0c19a34bfc0e620c0ba5a6b9f346fba |
| V9 | P2 | lines 51, 53, `TrineMeter.astro` | "Isometry", "informationally complete" and the lab word "projector" had no meaning there. | 854c44a05b592e1fac4c1db5bc9e4cbe8612fbf4 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. PDF page first, printed page in brackets where it differs. The cited page of every row was opened.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=330 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 330 (324) definition; p. 340 (334) Naimark; p. 342 (336) proof |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=140 | as served 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 139-140 (127-128), section 15.1 |

## Changed claims, 2026-12-25, revision d53f747f35692b8432b41b7c0daf78dfa0d39ef5

New: a part is a matrix and gives the chance ⟨ψ|E|ψ⟩; projectors that add up to I are at right angles (P1); the helper measurement as projectors |k⟩⟨k|⊗I (P3); two sure outcomes would need a right angle, and "each of them" (P4); the short proofs of 2/3 and 62% (P5); the Guess: for |1⟩ the trine gives A 0, B and C 1/2, since (2/3) sin²120° = 1/2 (P2).

## Not checked

Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at all 181 angles in its three measurements, with 0 wrong. The two bounds, 2/3 and about 62.2%, were derived again.
