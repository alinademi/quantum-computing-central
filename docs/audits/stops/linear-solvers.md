# linear-solvers: adversarial math audit (#644)

Ticket: [#644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit: `24b414a78cde33798e5032f390fc77b11a477d98`. Date: 2026-12-25. Earlier audit: [batch-10](../batch-10.md) (kept). Verdict: FIX, two P2, both fixed.

Method: every claim was listed and attacked before the earlier audit was opened. Line numbers are for `src/content/stops/linear-solvers.mdx` at the audited commit, unless a file is named. κ = 1/a.

## Claim ledger

| ID | Claim and place | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| L1 | Description, answer, HHL and its successors (2, 3, 16, 22) | Summary; output is a state | SOURCE-VERIFIED | Looked for a missing "state, not vector": it is there. "Exponentially improving precision" is about the 1/ε dependence of state output; for estimated averages sampling error stays (S1 p. 2) | S1 pp. 1 to 4, S2 p. 3 |
| L2 | Myth and truth (5, 6) | Counterexample | PROVEN | Writing N numbers takes at least N steps, whatever the state costs | Proof 1 |
| L3 | p_d(x) = x Σ_{k<d} (1−x²)^k = (1 − (1−x²)^d)/x; relative error (1−x²)^d (32 to 36) | Identity; 0 < a ≤ x ≤ 1 | PROVEN | x = 1, d = 1, negative x (odd), x → 0 | Proof 1 |
| L4 | x = 1: one term exact; x = 1/2: 75% for one term, about 32% for four (24) | Worked numbers | PROVEN | (3/4)¹, (3/4)⁴ = 0.3164 | Proof 1 |
| L5 | κ = 1/a for eigenvalues in [a, 1] with both ends reached; small a is harder (24) | Definition | PROVEN | Would fail for signed or non-normal A; the page says smallest eigenvalue a and largest 1 | Proof 1 |
| L6 | Geometric: relative error ε on [a, 1] with d = O(κ² log(1/ε)) (38) | Upper bound; 0 < ε < 1/2 | PROVEN | Also tight: d must be at least about κ² ln(1/ε) for large κ, so the lab's comparison is fair | Proof 1 |
| L7 | CKS Lemmas 17 to 19: longer series, odd Chebyshev, degree O(κ log(κ/ε)) for absolute error ε on the scaled unit interval (38) | Theorem; κ ≥ 2, ε < 1/2 | PROVEN | Log factors, tail bound, relative versus absolute error; coefficients checked against exact fractions for b = 5, 9, 22, 96 | Proof 2; S1 pp. 19 to 21 |
| L8 | Lab source b = ⌈a⁻² ln(1/(0.01a))⌉, keeps up to d odd terms (38) | Lab text | PROVEN | b = 96, 22, 9, 5 for a = 0.25, 0.5, 0.75, 1 with 80-digit logs | Lab table |
| L9 | Kid: Chebyshev is "a faster approximation"; student: add terms and compare errors (16, 24) | Lab claim | **FALSE, P2** | Counterexample on the page's own lab: a = 1/2, d = 32. Geometric error 0.00010, Chebyshev error 0.00178. From d = 22 on, all source terms are used and the Chebyshev error never falls again. Also a = 3/4, d = 2: 0.19 against 0.32. The page gave no reason | Finding F1 |
| L10 | Corrected: "often needs fewer terms"; the error stops falling; about 0.01% against 0.18% | Lab claim | PROVEN | Largest error over [a, 1]: Chebyshev is lower in 7 of 7 term choices at a = 1/4, 4 of 7 at a = 1/2. (3/4)³² = 0.0001005 and (3/4)²² = 0.001784 | Lab table |
| L11 | HHL "O(κ²/ε)" (38) | Reported cost | **FALSE as written, P2** | The sources carry log factors: CKS Theorem 2 has O((sκ²/ε) polylog(sκ/ε)); Bravo-Prieto et al. p. 2 write Õ(κ²/ε); this site's HHL page writes Õ. The same sentence compares log factors, so dropping them misleads | Finding F2 |
| L12 | CKS O(κ polylog(κ/ε)) with variable-time amplification, factor s, coherent in-place location and value oracles and inverses; unordered lists need not give this (38) | Reported theorem | SOURCE-VERIFIED | Theorem 5: O(sκ polylog(sκ/ε)). S1 p. 3: unordered entries may cost an extra O(√s) | S1 pp. 2 to 4; derivation in [batch-10](../batch-10.md) |
| L13 | Costa et al.: O(κ log(1/ε)) expected queries, block encoding of a unit-norm matrix, b preparation, inverses, controlled uses, normalized-state error (38) | Reported theorem | SOURCE-VERIFIED | Theorem 19 (v1 p. 27) says oracle calls; its proof repeats 2 times on average, so "expected" is right. The proof names "forward, reverse, and controlled uses" | S2 pp. 2, 3, 27; proof in [batch-10](../batch-10.md) (which numbers it Theorem 20) |
| L14 | Lower bound Ω(κ log(1/ε)), worst case, large κ and small ε (38) | Reported theorem | SOURCE-VERIFIED | Costa et al. cite an unpublished note. Proofs now exist: S3 Theorem 10, S4 Theorem 1, and S5 Theorem 6.1 for block-encoding queries. κ = 1 or constant ε would break a claim for all inputs; the page excludes that | S3 p. 10, S4 p. 5, S5 p. 3 (Theorem 1.2, the informal version of Theorem 6.1) |
| L15 | Bravo-Prieto, Harrow, Kothari: Θ(κ√s log(1/ε)) matrix queries, sparse oracles for A and A†, efficient b, heralded bounded success, large κ, s, 1/ε (38) | Reported preprint theorem | SOURCE-VERIFIED | Problem statement p. 1, Theorem 1 p. 2, Theorem 4 p. 4, Theorem 10 p. 10: every condition is on the page. The upper bound was rebuilt | Proof 3; S3 |
| L16 | CG on positive definite explicit sparse A: O(Ns√κ log(1/ε)) work, relative A-norm error, full vector, not a lower bound for other outputs (38) | Theorem | PROVEN | Non-definite A breaks it; the page restricts to positive definite | Proof 4 |
| L17 | Rescaling, access, success cost and dequantization caveats (24, 36, 38, 42) | Limits | PROVEN / linked | p_d and its Chebyshev cut exceed 1 on [−1, 1] for small a, so scaling is needed (4.35 at a = 1/4, d = 4). Low-rank dequantization: [ledger](dequantization.md) | Lab table |
| L18 | Lab readouts, curves, badge, notShown, Guess (42 to 45; `src/lib/sims/linear-solvers.ts`; `src/components/tools/InverseCurve.astro`) | Numerical | PROVEN | 112 settings against exact fractions, no difference | Lab table |

Scope: successors of HHL, optimal scaling under block-encoding and sparse oracles, CKS, adiabatic and QSVT are present. Needs `hhl` and `qsvt` are linked.

## Proofs

**Proof 1.** Put y = 1 − x². For x ≠ 0, x Σ_{k<d} y^k = x(1 − y^d)/(1 − y) = (1 − y^d)/x. So 1 − x p_d(x) = y^d. On [a, 1] this is largest at x = a, where (1 − a²)^d ≤ e^(−da²) ≤ ε once d ≥ κ² ln(1/ε). For the other direction, (1 − a²)^d ≤ ε forces d ≥ ln(1/ε)/(−ln(1 − a²)), which is κ² ln(1/ε)(1 − O(κ⁻²)). For a positive definite matrix the condition number is the ratio of the largest to the smallest eigenvalue, 1/a. A full vector has N entries, so printing it takes N steps.

**Proof 2.** *Source.* For b ≥ κ² ln(2κ/ε), |p_b(x) − 1/x| = (1 − x²)^b/x ≤ κ e^(−b/κ²) ≤ ε/2 on [a, 1]. *Expansion.* With x = cos θ, 1 − x p_b(x) = sin^(2b) θ = 4^(−b)[C(2b, b) + 2 Σ_{r≥1} (−1)^r C(2b, b+r) cos 2rθ]. Let t_j = Pr[Bin(2b, ½) > b + j]. The sum 4 Σ_{j<b} (−1)^j t_j cos((2j+1)θ) cos θ equals 2 Σ_{j<b} (−1)^j t_j [cos((2j+2)θ) + cos(2jθ)]. The coefficient of cos 2rθ for r ≥ 1 is 2(−1)^r(t_r − t_(r−1)) = −2(−1)^r C(2b, b+r)/4^b, and the constant is 2t_0 = 1 − C(2b, b)/4^b. Both match 1 − sin^(2b) θ. *Cut.* Hoeffding's bound gives t_j ≤ e^(−j²/b), and |T_n| ≤ 1, so dropping all j > J costs at most 4b e^(−J²/b) ≤ ε/2 for J = √(b ln(8b/ε)). *Degree.* Take b = ⌈κ² ln(2κ/ε)⌉. Then ln(8b/ε) = O(log(κ/ε)), so 2J + 1 = O(κ log(κ/ε)). Example, ε = 0.01: at κ = 32 the geometric series needs 4714 terms, this recipe 378.

**Proof 3 (upper bound of L15, given L13).** For Hermitian A with ‖A‖ ≤ 1, let T|j⟩ spread j evenly over its s listed rows, and let F|i⟩ load the conjugated row i. T is an isometry and F†T = A/√s. The enlarged matrix L = [[I/√2, −T/√2], [F†, 0]] with right side (0, b) has the solution (Tu, u), u = √s A⁻¹b. Its inverse has norm O(κ√s), because each block is a product of contractions with √s A⁻¹ or a constant. Dividing the first block of columns by q_ij = √(1 + s|A_ij|²) gives a matrix M with an exact block encoding from O(1) queries and ‖M⁻¹‖ ≤ 5κ√s. The lower component of its solution is still u and is found with probability at least 1/(1 + 2) = 1/3, since ‖QT‖² ≤ 1 + max_j Σ_i |A_ij|² ≤ 2. The block-encoding solver of L13 on M then costs O(κ√s log(1/ε)). A general A uses its Hermitian dilation. The lower bound is reported from S3, not proved here.

**Proof 4.** After k steps the CG error is the smallest A-norm error over x₀ plus the Krylov space, so ‖e_k‖_A ≤ min_q max_λ |q(λ)| ‖e_0‖_A over degree-k q with q(0) = 1 and λ in the spectrum. The scaled Chebyshev polynomial gives 2((√κ − 1)/(√κ + 1))^k ≤ 2e^(−2k/√κ). So k = ⌈½√κ ln(2/ε)⌉ steps are enough. One step is one product with at most Ns nonzeros plus O(N) vector work.

## Lab comparison

All 112 settings: errors, degrees, source terms, fidelity, infidelity and amplitudes (with the phase of the +i input) were compared with exact fractions: binomial tails as integers, Chebyshev values by the three-term recurrence. No difference beyond the shown digits. In a real browser all 112 settings showed the same rows, the Guess worked, and there was no console error. The drawn curves were looked at for one setting only (a = 0.25, d = 4), where they agree with the table. The lab has only menus; the exported functions reject zero gap, NaN, |x| > 1 and non-integer terms.

Relative error at the smaller eigenvalue, geometric / Chebyshev:

| a (source terms) | d = 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| 0.25 (96) | 0.94 / 0.88 | 0.88 / 0.60 | 0.77 / 0.046 | 0.60 / 0.21 | 0.36 / 0.0092 | 0.13 / 0.0020 | 0.016 / 0.0020 |
| 0.5 (22) | 0.75 / 0.56 | 0.56 / 0.092 | 0.32 / 0.17 | 0.10 / 0.0034 | 0.010 / 0.0018 | 0.00010 / 0.0018 | 1.0e-8 / 0.0018 |
| 0.75 (9) | 0.44 / 0.084 | 0.19 / 0.32 | 0.037 / 0.045 | 0.0013 / 0.00060 | 1.8e-6 / 0.00059 | 3.2e-12 / 0.00059 | 1.1e-23 / 0.00059 |

At a = 1 the geometric error is 0 for every d, and the Chebyshev error is 0.51, 0.18, 0.0039, then 0.

## Findings

- **F1, P2, fixed in `908347944c0dfc0876143a39ff6eecee68241c06`, `eabb6d6d31c2b574729cde18b9e6e453c8019b49` and `c3a625ea19520c3a47c30ba25d60137cee9810c4`.** The page promised a faster approximation, and the lab shows the opposite at several settings, with no reason given in the text.
- **F2, P2, fixed in `4785a000236f667b5005a2ddd1e2ddd1be49e969`.** HHL's log factors were dropped without a mark.
- P3, fixed in `e0dbec31bebfc56fdab5a5630e4f225e6f07e8ca`: Patel's preprint (S4, v1 of 18 September 2026) proved the joint lower bound Ω(κ√s log(1/ε)) ten days before S3. The page does not say S3 was first, but it names only S3. The Ω(κ log(1/ε)) sentence has no link of its own. The error in the S3 sentence is trace distance, and the page says only ε.

What the earlier audit accepted and this one refutes: batch-10 corrected a "universal faster claim" but the kid level still said "a faster approximation"; it passed O(κ²/ε) without the log factors.

## Source manifest

Copies are outside Git (no redistribution license checked). Fetch again from the URL. All were HTTP 200 on 2026-12-25, logged out.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| S1 childs-2017-linear | https://arxiv.org/pdf/1511.02306 | v2, 29 September 2017 | `3b184d2cf07b46e85fdc905aca12acae44b0ab9a6bfaec7565b3393ffd26de69` | pp. 1 to 5, 19 to 21 |
| S2 costa-2022-linear | https://arxiv.org/pdf/2111.08152 | v1, 16 November 2021 | `e5837678c1edb2a45328aff275b18cfc7ef8c5c55d6248d5fe9346182e8f9af1` | pp. 1 to 3, 27, 28 |
| S3 bravo-prieto-2026-optimal | https://arxiv.org/pdf/2609.35660 | v1, 28 September 2026 | `82b1de042691486cb046682596d61a6d657f0a7498494a6653b217d5088ce38d` | pp. 1 to 11 |
| S4 patel-2026-joint | https://arxiv.org/pdf/2609.22445 | v2, 16 November 2026 | `aa4d3f3475ca4b7b0911a1a9112b48116d808332149729b7c5081bc384618dc3` | pp. 1, 2, Theorem 1 |
| S5 Gao, Ji, Liu (ledger only) | https://arxiv.org/pdf/2609.33686 | v1, 27 September 2026 | `d7901132d1adde073356de849b6bfd9ecba47119f8603f5fe7a540fa696e5be6` | pp. 1 to 3 |

Searched on 2026-12-25 for errata of S1 and S2 and for later optimal solvers: no erratum found; S4 and S5 found. Neither changes a statement on the page.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Not checked

- The proofs of the lower bounds (S3 §3, S4, S5) were read only at the statement level here. Batch-10 rebuilt the first.
- The discrete adiabatic theorem and variable-time amplification were not proved again; see batch-10.
- The journal texts, the Harrow and Kothari note (unpublished), and screen readers (#587).

## Changed claims, 2026-12-25, revision c3a625ea19520c3a47c30ba25d60137cee9810c4

L10 replaces L9 on lines 16 and 24. Line 38 now has Õ(κ²/ε) for HHL (L11) and says what Õ hides. No source was added to the registry.

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- Line 38 names Patel's lower bound Ω(κ√s log(1/ε)) before the matching pair of S3. SOURCE-VERIFIED: S4 Theorem 1, p. 5 (κ ≥ 31, s ≥ 5, 0 < ε ≤ 1/64; error in Euclidean norm). S4 p. 2 and S3 p. 4 call each other concurrent. The text read is S4 v2 (16 November 2026, new title). That v1 of 18 September 2026 already had the bound rests on the v1 abstract (https://arxiv.org/abs/2609.22445v1, title "A Near-Optimal Joint Lower Bound for Sparse Quantum Linear System Solvers") and on S3 p. 4; the v1 text was not read. S3 v1 is of 28 September 2026.
- The Ω(κ log(1/ε)) bound links S3 Section 3.2.2, p. 13, which proves it for constant sparsity and large κ. Trace distance is at most the Euclidean distance (S4 eq. 63), so it covers normalized-state error too. It counts sparse-oracle queries, and it covers block-encoding queries because a matrix of constant sparsity has a block encoding that costs O(1) sparse-oracle queries (S4 p. 2).
- "ε as trace distance" is S3's own definition, p. 1.

Registry row added: `patel-2026-joint`.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). Both polynomials were compared with a separate exact-fraction table, and the two lower-bound papers were read at the cited places; their proofs were not replayed in full. Small open points are listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `linear-solvers.test.ts` and, because they use the same code, `algorithms-audit10-linear.test.ts`, `algorithms-round3-b4.test.ts`, `algorithms-round4.test.ts`, `algorithms-variational.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 223 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 94 changes passed (this lab had no test file of its own, so only the others ran), now 40 do. Of those left, 16 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 4 swap two arguments whose order does not matter; 20 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
