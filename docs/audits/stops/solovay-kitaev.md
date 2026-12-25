# solovay-kitaev: second audit, trying to refute each claim (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. Lines refer to `src/content/stops/solovay-kitaev.mdx` at that commit unless a file is named. The earlier audit is [batch-07](../batch-07.md); it was opened only after the attacks below were done.

**Scope:** one-qubit unitaries, up to global phase, to operator-norm error ε with polylog(1/ε) gates from a suitable finite inverse-closed alphabet. **Needs:** clifford-t, matrix-norms (built).

**Result:** the theorem, the metric and the lab survive. One P2 finding, fixed: the best exponent for one qubit was out of date, and a preprint was not marked.

## Claim ledger

| ID | Exact claim (line) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| s2-01 | "gives efficient approximation of unitary gates from suitable finite universal gate alphabets" (3); 2, 24 | Theorem, summary | PROVEN | Is a condition dropped? "Suitable" is spelled out at 24 and 32 | batch-07, "conventional Solovay-Kitaev length guarantee" |
| s2-02 | Myth: it does not find the shortest sequence (5, 6, 24) | Counterexample | PROVEN | The algorithm's recursion multiplies length by 5 at each step; the exact shortest words in the lab range are found by search instead | Dawson and Nielsen, equation (2) |
| s2-03 | Clock hand: "no general promise of quickly reaching every mark" (16) | Commuting turns | PROVEN | Tried to find a fast commuting set. None exists | P1 |
| s2-04 | Order matters; turns that almost cancel leave a tiny new turn (18) | Picture of the commutator | PROVEN | Two turns of size δ about x and y leave a turn of size δ² | batch-07, balanced commutator |
| s2-05 | Length "at most as a power of the logarithm of the inverse error, for sufficiently small error" (18, 24) | Theorem | PROVEN | Exponent, constant and smallness of ε are all kept | batch-07 |
| s2-06 | Clifford and T approximate any one-qubit gate up to global phase (24) | Theorem | PROVEN | det H = −1, so H is not in SU(2). "Up to global phase" covers it | batch-07 and the clifford-t lesson |
| s2-07 | "from 3 to 4 ... (4/3)^c, about 3.1 for c = 3.97, rather than tenfold", not real lengths (24) | Calculation | PROVEN | (4/3)^3.97 = 3.1333 | Arithmetic |
| s2-08 | Lab distance: phase aligned, root of the sum of squared entry sizes (26, 34) | Definition | PROVEN | Trace zero and equality checked | P2 |
| s2-09 | Fixed d ≥ 2, finite, inverse-closed, dense in SU(d): error ε with length O(log^c(1/ε)), c ≈ 3.97 (32) | Theorem | PROVEN, SOURCE-VERIFIED | c = ln 5/ln(3/2) = 3.96936, under 3.97, so rounding up is safe. SU(d) keeps the exponent (Section 5) | batch-07; Dawson and Nielsen, Theorem 1 |
| s2-10 | Kuperberg: "improves the exponent to 1.44042… + δ for any fixed positive δ" (32) | Preprint theorem | PROVEN, SOURCE-VERIFIED | ln 2/ln φ = 1.4404200904. I read the batch-07 proof again, looking for a lost factor in the recursion and in the count 4m + 2m, and found none | batch-07, part 4; Kuperberg, Theorem 1.1 |
| s2-11 | The state of the art on line 32 | Currency | **Out of date**, P2 | Search for later work found a lower exponent for one qubit, the case this lesson is about | Yehuda, July 2026. Fixed, s2-20 |
| s2-12 | Line 32 does not say Kuperberg's paper is a preprint | Rule: mark preprints | P2, with s2-11 | The arXiv page on 2026-12-25 names no journal | Fixed, s2-20 |
| s2-13 | "Counting words and small balls in SU(d) gives a worst-case lower bound of order log(1/ε)" (32) | Theorem | PROVEN | Some targets are cheap (the identity). "Worst-case" is said | P3 |
| s2-14 | "refines a coarse exhaustive-search base case using group commutators" (32) | Construction | SOURCE-VERIFIED | none | Dawson and Nielsen, Section 3 |
| s2-15 | Operator and Frobenius norms differ by at most √d (34) | Inequality | PROVEN | Equality at the identity and at rank one | Largest singular value against the root of the sum of squares |
| s2-16 | Squared distance is 4 − 2\|Tr(U†V)\| for 2 by 2 unitaries (34) | Identity | PROVEN | All 56 lab words recomputed with it: largest gap 8.9e-14 | P2 |
| s2-17 | Search: rounded key, first word kept, 1e-12 rule, "not an exact optimality certificate" (26, 34; `ApproximationSearch.astro`) | Method | PROVEN | Tried to catch the rounded key merging two different gates, or missing a better word. It does neither up to 28 gates | P4 |
| s2-18 | Lab errors, words, lengths, figure, Guess (38 to 41; `solovay-kitaev.ts`) | Numerical result | PROVEN | All 56 settings in the page against an exact search | P4, Lab check |
| s2-19 | Learn more: Childs chapter 2, Kuperberg Theorem 1.1, Dawson and Nielsen Sections 3 to 5 | Links | SOURCE-VERIFIED | Opened at the exact place. Childs PDF p. 15 (printed 7) is the start of chapter 2 | Manifest |

## Changed claims, 2026-12-25, revision 94b100b31caf0fdb137e7172712d47968f5258f1

| ID | New claim (32) | Status | Evidence |
|---|---|---|---|
| s2-20 | "In a preprint, Kuperberg ... improves the exponent to 1.44042…+δ for any fixed d and any fixed positive δ. For one qubit, a July 2026 preprint by Yehuda (Corollary 7.1) lowers it to 1.13746…+δ. These bounds hold for every such alphabet." | PROVEN, SOURCE-VERIFIED | P5. Yehuda v1, Corollary 7.1, p. 11: A = A⁻¹ in SU(2), finite, dense; exponent above log 2/log x0 = 1.137466951…, x0³ = x0² + x0 + 1. Bouland, Shyaka and Zhang (2 October 2026), PDF p. 2 (printed 1), name the same two results as the best for sets with inverses |
| s2-21 | "for Clifford and T, number-theoretic methods find sequences of length O(log(1/ε)), with running times that rest on unproven number-theory assumptions" | SOURCE-VERIFIED | Kuperberg v2, Section 2.2, p. 3: "For certain special gate sets and G = SU(2)", length O(n) for n bits, "randomized polynomial time modulo heuristic hypotheses in number theory". Its references there include Ross and Selinger, Clifford+T. Agrees with gate-synthesis, row gs-16 |

Registry row added: `yehuda-2026-almost-laws`.

## Proofs

**P1. Clock hands are slow.** Take k fixed turns of one hand, with their inverses. They commute, so a word of length L is fixed by k counts, each from −L to L. That is at most (2L+1)^k angles. Coming within angle ε of every mark needs at least π/ε of them. So L ≥ ((π/ε)^{1/k} − 1)/2: a power of 1/ε, not of its logarithm.

**P2. Metric.** ‖U − e^{iα}V‖_F² = 2 + 2 − 2Re(e^{iα}Tr(U†V)). The best α makes the last term 2|Tr(U†V)|. If the trace is 0, every α gives 4. In SU(2) with unit quaternions p and q, |Tr| = 2|p·q|, so the distance is √2 ‖p − s q‖ with s the sign of p·q. That is `rotorDistance`.

**P3. Counting.** With M letters there are at most (L+1)M^L words of length at most L (M ≥ 2). A ball of radius ε in SU(d) has volume at most Cε^{d²−1} for small ε, and d²−1 ≥ 3. To cover the group, (L+1)M^L Cε^{d²−1} ≥ 1, so L ≥ c log(1/ε) for small ε.

**P4. The lab search is exact up to 28 gates.** I listed all products of H, T and T† of length at most 28 in exact integers: entries in Z[e^{iπ/4}] over powers of √2, two matrices being equal when they differ by a power of e^{iπ/4}. That loses nothing. A phase between two such products lies in that ring and has size 1 in every conjugate. Only one prime lies over 2, so by the product formula it is an algebraic integer, and by Kronecker's theorem a root of unity. The field has only the 8 powers of e^{iπ/4}. There are 441,292 different gates. By length 0, 1, 2, ...: 1, 3, 6, 12, 23, 38, 67, 96, 132, ..., 130,048 at 28. The smallest error for each of the 8 targets and 7 budgets agrees with the lab within 5e-16. So the numbers on the page are the true minimum, though the page only claims "best found". Largest budget:

| Target | Z30 | Z60 | Z17 | Z100 | Y30 | Y60 | Y17 | Y100 |
|---|---|---|---|---|---|---|---|---|
| Error at 28 | 0.03188 | 0.04227 | 0.06203 | 0.04428 | 0.04227 | 0.04227 | 0.05559 | 0.03406 |

**P5. The one-qubit exponent.** Batch-07, part 4, proves length O(log^α(1/ε)), α = log_q ℓ > 1, from any fixed word w(a,b) of length ℓ such that, for a = exp(rX) and b = UaU⁻¹: (i) w − I vanishes below order r^q for every U; (ii) the r^q coefficient is not 0 for some U; (iii) w = I when U = I. Its §§3 to 5 use nothing else about the word. Yehuda's words have these three properties.

Let p = a and q' = bab⁻¹, with imaginary parts P and Q. They are conjugate, so |P| = |Q| and S = (P+Q)/2 is orthogonal to T = (P−Q)/2. In axes i along S and j along T, p = c + si + tj and q' = c + si − tj, with s = O(r) and t = O(r²). Count s as weight 1 and t as weight 2.

Swapping p and q' (call it τ) is the half-turn about i. Sending p to q'⁻¹ and q' to p⁻¹ (call it ρ) is the half-turn about j. For u = r0 + (X,Y,Z), the product rule gives Im uτ(u) = (2r0X, 2XZ, −2XY) and Im uρ(u) = (−2YZ, 2r0Y, 2XY).

Start with u0 = p²q'⁻¹p⁻¹. Its leading terms are 8st², 2t and 6st, of weights 5, 2, 3. Apply τ, ρ, τ, ... in turn, u → uτ(u) or uρ(u). The lowest weight d_n then runs 2, 5, 8, 15, 28, with d_{n+3} = d_{n+2} + d_{n+1} + d_n. All leading terms stay single monomials, since products of monomials are monomials and r0 starts at 1. So they never cancel.

This gives (i) with q = d_n. It gives (ii) whenever U moves the axis of X, since then s/r and t/r² have nonzero limits. And (iii) holds because p = q' makes u0, τ(u0) and ρ(u0) equal to 1. The length is at most 12·2^n, which is more than d_n, and d_n grows like x0^n. So α tends to log 2/log x0 = 1.1374669…. ∎

Check with 4000-digit decimals at s = h, t = h², h = 1e-6 and 1e-8: measured orders 2, 5, 8, 15, 28, 51, 94, 173 for n = 0 to 7.

## Lab check

- Sim: 56 settings against P4. Each displayed word was multiplied out again, left to right in time. Error, order and length agree.
- Page: 8 targets × 7 budgets set through the menus, on the shared build of main and again on this branch. All seven table rows, the readout and the budget were compared each time. No mismatch.
- Guess: each choice clicked. Only "28 gates" is marked right (0.03188 against 0.18499).
- Hostile input: the page has menus only. `search` rejects −1, 1.5, 29 and NaN. Existing tests cover bad matrices.

Scripts are kept outside Git. The exact search is plain Python on integer 4-tuples, as P4 describes, and runs in 16 seconds.

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, all HTTP 200, kept outside Git. No license to copy was checked. Fetch the same URL to repeat.

| Key | URL and version | SHA-256 | Places read |
|---|---|---|---|
| dawson-2005-solovay | https://arxiv.org/pdf/quant-ph/0505030 (v2, 23 August 2005) | `4cd7033be2dd4265b228ff0a834d07715558b398b8fa16d8365392638fd4ea7e` | Definition 1, Theorem 1 (pp. 2 to 4); Sections 3 to 6 (pp. 4 to 14) |
| kuperberg-2023-solovay | https://arxiv.org/pdf/2306.13158 (v2, 8 October 2025) | `29fee6b50a28ca27f4a7204fbad9bb5a98d2dbdf8cc50fcb0339bfa26bf2cee1` | Theorems 1.1, 1.2 and 1.4, Sections 1.1, 2.1 and 2.2 (pp. 1 to 4) |
| yehuda-2026-almost-laws | https://arxiv.org/pdf/2607.15811 (v1, 17 July 2026) | `b2414a7652b3254735059321ff59a91512e2abeb5b9db8050e6977b0eaf38e04` | All 11 pages |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | Chapter 2, PDF pp. 15 to 17 |
| not in the registry | https://arxiv.org/pdf/2610.03655 (v1, 2 October 2026; Bouland, Shyaka, Zhang) | `f6dc8a67db27b29d5f3a4eb9f34f5b43375e44282d489bf0f297555b47056d7b` | PDF pp. 1 to 3 (cover, printed 1 and 2) |

Currency search, 2026-12-25: two web searches for later exponents, plus the paper of October 2026 above. Nothing lower than Yehuda's was found for a general one-qubit alphabet with inverses. This does not show that none exists.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: s2-20. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Findings

| Severity | Where | What was wrong | Fix |
|---|---|---|---|
| P2 | line 32 | Gave 1.44042… as the current improvement in a lesson about one-qubit gates. A July 2026 preprint has 1.13746…, and Clifford+T, the lab's own gate set, does better still. The preprint was not marked | `94b100b31caf0fdb137e7172712d47968f5258f1` |
| P3 | line 18 | "a power of the logarithm of the inverse error" is jargon for the kid level | Fixed in `7ce2f6edb86d0047fb69d475dc82d41452695088`; that sentence was wrong and was replaced (s2-22, s2-23) |

Outside this ticket: `gate-synthesis.mdx`, line 54, gives Kuperberg's exponent for SU(d). That is still right. It could also name the one-qubit result.

## Not checked

- Screen readers (#587).
- Kuperberg's compressed length and bit-time bounds. The page does not claim them.
- Whether any exponent is the best possible. The page does not claim it.
- The proofs of the number-theoretic Clifford+T methods. They are reported.

## Changed claims, 2026-12-25, revision 54310c9107bed03fa2ba28c192bc879dd0aabefc

| ID | Claim (18, kid) | Status | Evidence |
|---|---|---|---|
| s2-22 | "the list only has to grow slowly. Once the error is tiny, making it ten times smaller raises the limit on the length only a little." | FALSE, replaced | For error 10⁻ᵏ the limit is a constant times kᶜ. With c = 3.97, going from k = 10 to 11 multiplies it by 1.1^3.97 = 1.46. The added length per step grows without end, since c > 1 |
| s2-23 | "there is a limit on how long the list has to be. Each time the error gets ten times smaller, the limit on the length grows by a smaller share than before." | PROVEN | The limit grows by the factor (1 + 1/k)ᶜ, which falls as k grows, for every k > 0 and c > 0 |

- Engineer (32), replaces s2-21: the Clifford+T sentence is now about turns about Z and cites Ross and Selinger (https://arxiv.org/pdf/1403.2975, v3, 15 June 2016, SHA-256 `4792f897a1326cb5e039e167d13620d5d7d8c0ef82a3de6ce891a9ab4ed74a70`), p. 1. SOURCE-VERIFIED: typical T count 3 log₂(1/ε) + O(log log(1/ε)), expected time O(polylog(1/ε)) "under the above-mentioned number-theoretic hypothesis".

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The proof of the exponent 1.13746, which is in a preprint, was checked by hand and with a 600-digit run (orders 2, 5, 8, 15, 28, 51); the lesson was sent back once for a kid sentence, then passed. Small open points are listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `solovay-kitaev.test.ts` and, because they use the same code, `gate-lab-models.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 209 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 79 changes passed, now 75 do. 2 more make the lab run without end (the word search), so the test run hangs. Of those left, 12 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 12 swap two arguments whose order does not matter; 51 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over all 56 targets and budgets: the numbers, verdicts and texts stayed the same, but for one tie: for RY(17°) at 12 gates one change shows another word with the same length and the same error, which is also right. The targets have determinant 1 and no X part, so the changes to those parts give the same numbers. Expected values come from a separate calculation: an exact search in whole numbers over all 441,292 different gates of up to 28 letters gives the best error and the fewest letters for each of the 56 points. |
