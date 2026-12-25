# locc: adversarial audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited 2026-12-25 at commit 45aae724e8f4cc2290464c0245f4e040373f11b5. Line numbers refer to `src/content/stops/locc.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** Nielsen's condition has the right direction and the right limits, and every number holds. Student level left out what LOCC is and what it can never do. Several engineer reasons were missing, the lab answered its own Guess, and it said "not every time" where the answer is "never". All are fixed.

**Scope (curriculum):** local operations and classical messages cannot entangle separable states; for pure inputs the entropy cannot rise on average; count ebits. Present at all three levels after the fix.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| lo-01 | What LOCC is (3, 16, 40) | Definition | SOURCE-VERIFIED | The old engineer text named one exchange only. Many rounds, each depending on earlier results, are allowed | Chitambar et al., p. 5-6 | L4 |
| lo-02 | LOCC never entangles a separable state (3, 6, 20, 48) | Theorem; no extra shared entanglement | PROVEN; SOURCE-VERIFIED | Student level did not say it | P1; Watrous TQI 6.1.2, PDF p. 332 (324) | L1 |
| lo-03 | For pure states the average ebits never rise; one lucky result can end higher (20, 32, 50) | Theorem; every result kept | PROVEN; SOURCE-VERIFIED | 900 random starts, two rounds: largest average gain 3.4e-15 | P2; Chitambar et al., p. 2 | L1, L4 |
| lo-04 | Nielsen: certain conversion exactly when the start is majorized by the target (34, 42-46) | Theorem; one copy, pure, two parties, exact | PROVEN; SOURCE-VERIFIED | Turned the order around: Bell to 90/10 would fail, though the protocol does it. 81 pairs of the lab against exact fractions: no mismatch | P3; Nielsen, Theorem 1 p. 1, proof p. 2; Watrous TQI Theorem 6.33, PDF p. 348 (340) | none |
| lo-05 | One message from Alice is enough (48) | Theorem; pure states | PROVEN | The protocol of P3 uses one | P3 | none |
| lo-06 | E is Schur-concave; product and uniform weights; ebits do not decide: (0.4, 0.4, 0.2) and (0.5, 0.25, 0.25) (22, 34, 48) | Theorem, example | PROVEN | E = 1.52193 and 1.5; sums 0.8 and 0.75, 0.4 and 0.5 | P3 | none |
| lo-07 | 90/10 to a Bell pair: chance 0.2, and no better (32, 50) | Optimum over all LOCC | PROVEN; SOURCE-VERIFIED | Tried to beat it with random protocols: no gain in the average smallest weight | P4; Vidal, theorem p. 1, proof p. 1-2 | L4 |
| lo-08 | Luck cannot raise the number of nonzero weights (50) | Theorem; pure states | PROVEN; SOURCE-VERIFIED | The old reason covered product states only | P4; Watrous TQI Theorem 6.23, PDF p. 337 (329) | L4 |
| lo-09 | Teleportation: one Bell pair and two bits (52) | Protocol | SOURCE-VERIFIED | none found | Chitambar et al., p. 2 | none |
| lo-10 | Many copies: E ebits per copy, both ways, error going to 0 (52) | Asymptotic theorem; pure known states | SOURCE-VERIFIED | Checked that the page does not claim it for one copy or for mixed states | Bennett et al. 1996, p. 4 (concentration), p. 15-16 (dilution) | none |
| lo-11 | The ebit gauge, the weights, the water tank and where it breaks (18, 22, 28, 30) | Values, picture | PROVEN | Ebits 0.4690, 0.8113, 1, 1.5, 1.5219, 1.5850, 1.7219, 2 | P3 | L5 |
| lo-12 | Lab: 81 verdicts, protocol, sampling; Guess (56-59) | Exact calculation, sampled | FALSE in part, PROVEN after the fix | See Lab | Lab | L2, L3 |

The page makes no claim about catalysts, bound entanglement, distillation of mixed states, or separable operations that are not LOCC. The curriculum does not ask for them here.

## Proofs

**P1.** A⊗B sends a product vector to a product vector. A separable state is a mix of product vectors, so every branch, and every mix of branches, is separable.

**P2.** Let Alice measure with ΣMᵢ†Mᵢ = I. Bob's state, averaged over her results, does not change. Entropy is concave, so the average of his entropies is at most the entropy before. For a pure pair his entropy is E, and each branch stays pure when every result is kept. The same holds for Bob's steps and for every round.

**P3.** *Needed.* The sum of the n − k smallest eigenvalues is a smallest value of tr(Pσ) over projectors P, so it is concave. As in P2 its average cannot rise, so the k largest sums cannot fall. *Enough.* If x is majorized by y, a chain of steps, each a mix of doing nothing and swapping two entries, turns y into x, so x = Σ pᵢ Pᵢy with permutations Pᵢ. Take Mᵢ = diag √(pᵢ (Pᵢy)_l / x_l). Then ΣMᵢ†Mᵢ = I, result i has chance pᵢ, and leaves the target with its levels permuted. Alice sends i, and both undo the permutation. *Schur.* x is then an average of permutations of y, and entropy is concave and the same for every order, so H(x) is at least H(y).

**P4.** *Bound.* Bob's smallest eigenvalue is concave, so its average cannot rise above 0.1. A Bell pair has 0.5, so p · 0.5 ≤ 0.1. *Reached.* M₀ = diag(1/3, 1), M₁ = diag(√8/3, 0): M₀²+M₁² = I, chance 0.9/9 + 0.1 = 0.2, and the weights left are equal. *Rank.* A⊗B changes the amplitude matrix C to A C Bᵀ, and its rank cannot be higher. *Lucky tries.* If the target y has no more nonzero weights than x, then c² = min x_i/y_i over nonzero y_i is above 0, and M = c · diag √(y_i/x_i) gives the target with chance c². So "never" is right exactly when the target has more nonzero weights.

## Lab

All 81 pairs were worked out with exact fractions apart from the lab: 9 same, 33 that work every time, 29 that never work, and 10 that only luck can do. The test holds all 81 texts word for word and all 33 lists of chances. Every protocol adds up to the identity and ends in the target.

Before the fix the text for a certain change always ended with "LOCC cannot take it back every time", also where the way back needs more nonzero weights and can never work. Losses were taken from rounded numbers (1.11 instead of 1.12 ebits). The Guess asked about the pair already on the start screen, with the verdict beside it. The new one asks about 40/40/10/10 to 50/25/25, a pair that the start screen and the lesson do not work out.

`mutall` made 366 one-place changes; 84 go unseen (122 of 335 before). Each was run over all 81 pairs. One changes the output: a sign in the step size of the chain (`locc.ts:138`) gives another valid protocol with the same target; from 40/40/20 to 90/10 one printed chance changes at a rounding tie (0.125 as ≈12% or ≈13%). The others change nothing.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| L1 | P2 | lines 26-36 | Student level did not say what LOCC is, that it makes nothing from nothing, or that the average cannot rise. All three are in the curriculum. | b4c3e32cf0b15979be14f18abed7c2c603158b3d |
| L2 | P2 | `locc.ts:308` | The Guess was answered on the start screen ("Yes, every time"). | b4c3e32cf0b15979be14f18abed7c2c603158b3d and 31e71b27676322e53559eb6a566df08461971774 |
| L3 | P2 | `locc.ts`, verdict texts | "LOCC cannot raise it" without "on average", and "cannot take it back every time" where it is never possible. Rounded numbers stood without ≈, and one loss was rounded twice. | b4c3e32cf0b15979be14f18abed7c2c603158b3d |
| L4 | P2 | lines 40, 50 | Rounds were missing from the definition. The average, the 0.2 bound and the rank had no reason, or one for product states only. | b4c3e32cf0b15979be14f18abed7c2c603158b3d |
| L5 | P3 | lines 18, 20 | "Pure" was used at kid level without a meaning. | b4c3e32cf0b15979be14f18abed7c2c603158b3d |
| L6 | P2 | `locc.test.ts` | The chances of most changes, the dot grid and the Guess texts could change unseen. | e0e828f333093a661c9e5ced0ce1cf0ceda8c820 |
| L7 | P2 | line 48, `PairConverter.astro` | "Schur-concave" and the lab word "level" had no meaning; "ordinary" and "classical" messages were not tied together. | 854c44a05b592e1fac4c1db5bc9e4cbe8612fbf4 |
| L8 | P3 | line 52, new text; this record | The argument with the smallest eigenvalue did not say that it is for a qubit pair. Two entries of this record were wrong: the pages on dilution and the words on the second protocol. | ea9e4090968c55da04a1350d6f787a31b0beea1f |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. PDF page first, printed page in brackets where it differs. The cited page of every row was opened.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=332 | as served 2026-12-25 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | PDF p. 332 (324) section 6.1.2; p. 337 (329) Theorem 6.23; p. 338 (330) LOCC; p. 348 (340) Theorem 6.33 |
| chitambar-2014-locc | https://arxiv.org/abs/1210.4583v2 | v2 | `e01407be6a176d4c02ce711737a79413f5f10d60e3d1e2cace7e48fccff9a670` | p. 2 teleportation and the average; p. 5-6 rounds; p. 7 classes |
| nielsen-1999-conversion | https://arxiv.org/abs/quant-ph/9811053v2 | v2 | `1988b7495a4454eabba68dc012793693db50f0793913aab50f2e2f999546f21d` | p. 1 Theorem 1; p. 2 proof |
| Vidal 1999 (evidence only) | https://arxiv.org/abs/quant-ph/9902033v2 | v2 | `ef104f644da018a687b4b26fbef5bd50e89e2662d8f3ca7d2a4531e94f98e473` | p. 1-2, best chance |
| Bennett et al. 1996 (evidence only) | https://arxiv.org/abs/quant-ph/9511030v1 | v1 | `38e44b76c092507786e21ea312e53295109e844e7c8417a1369ddc7d5f0190c0` | p. 4 concentration; p. 15-16 dilution |

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

New: the student lines on LOCC, on nothing from nothing (P1) and on the average (P2); the smallest-eigenvalue argument is now said for a qubit pair (P4); the lucky try with 0.2 (P4); both directions of Nielsen's theorem in words (P3); the reasons for the average, the 0.2 bound and the rank (P2, P4); in the lab "never, not even by luck" and "a lucky try can" (P4); the Guess (0.8 against 0.75, four weights to three); Schur-concave as "never rises when the list is replaced by one that majorizes it" (P3).

## Not checked

The many-copy rate was read in the paper, not proved here. The journal texts of the papers. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). All 81 pairs of the lab were worked out again with separate code, with 0 wrong. The best chance of 0.2 from 90/10 to a Bell pair was checked in two ways.
