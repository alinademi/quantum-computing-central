# statistics: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/statistics.mdx`, S is `src/lib/sims/statistics.ts`, T is `src/lib/sims/statistics.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. No finding there is reopened.

Checks ran in Python 3.12 (exact fractions, or double precision with the tolerance named) and in a real browser. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| st-01 | For n independent 0 or 1 trials with one fixed p, the observed fraction has mean p and standard error √(p(1−p)/n) (L:3, 16, 26, 46) | Theorem | PROVEN | p = 0 and 1 give 0; copied shots break it, and the page says so | P1 |
| st-02 | For independent, identically distributed real X_j with finite variance, the mean has standard error σ/√n; no normal approximation (L:38) | Theorem | PROVEN | Exact for every n ≥ 1 | P1; OpenStax 7.1 |
| st-03 | The plug-in estimate is not the true standard error and is biased in general; with one shot it is always 0 (L:26, 28, 46) | Counterexample | PROVEN | n = 1, p = 1/2: true value 1/2 | Direct |
| st-04 | Ten ones from a fair coin: 1/1024; ten heads or ten tails: 1/512 (L:6, 20, 28, 32) | Worked example | PROVEN | Exact fractions | Direct |
| st-05 | Binomial law, with the point masses at p = 0 and 1 (L:42 to 46) | Theorem | PROVEN | The ends are stated apart, so 0⁰ is not needed | P1 |
| st-06 | Clopper-Pearson end points from the two tail equations, L(0) = 0, U(n) = 1, each with one solution (L:48 to 56) | Definition and theorem, 0 < α < 1 | PROVEN | Tails strictly monotone on 51 points for every k, n ≤ 8 | P2; Brown et al. 4.2.1, PDF p. 13 |
| st-07 | Coverage at least 1 − α for every fixed p in [0,1], in general more (L:3, 18, 30, 56 to 62) | Theorem | PROVEN | n ≤ 10, 61 values of p, 4 levels, exact: no coverage below 1 − α | P2 |
| st-08 | Equal-tailed p-value, reject if v < α, error rate at most α, same accepted p as the interval (L:32, 64 to 70) | Definition and theorem; α chosen in advance | PROVEN | Same grid: no mismatch, no rate above α. Picking α after seeing v breaks the bound (any α between v and 1 rejects), so α must be fixed first; the page did not say it. Picking p₀ late does not: only the true p can be rejected wrongly, and that has chance at most α | P2 |
| st-09 | p₀ = 0: v = 0 after one success, v = 1 for k = 0 (L:70) | Edge case | PROVEN | Exact | Direct |
| st-10 | n = k = 10: interval [(1/40)^(1/10), 1], about 0.6915; plug-in 0; 1/√40; p-value 1/512 (L:30, 32, 72) | Worked example | PROVEN | 691502/10⁶ is the exact floor | (1/40)^0.1 = 0.6915029 |
| st-11 | One fair bit copied ten times: mean unbiased, standard error 1/2, the interval always misses 1/2 (L:20, 32, 72) | Counterexample | PROVEN | Intervals [0.6915, 1] and [0, 0.3085] | Direct |
| st-12 | A p-value is not the chance that the claim is true; a large one is not proof (L:32) | Definition | PROVEN | Follows from the definition: v is computed under the claim | Direct |
| st-13 | Scope: read benchmark results (curriculum:50; L:78) | Scope | FALSE (missing) | The page gave a formula only for 0 or 1 shots and sent the reader to XEB, whose score per shot is 2^n p(s) − 1. √(p(1−p)/n) is wrong there | Fixed; P1 |
| st-14 | Lab readouts, outward rounding below 10⁻⁶, Guess 1/512 (L:74, 80 to 83; S) | Exact calculation | PROVEN for the tested settings | See Lab comparison | P2 |

## Proofs

**P1.** E of the mean is μ by linearity. Its variance is n⁻² times the sum of all covariances; independence leaves the n terms σ². A 0 or 1 variable has X² = X, so σ² = p − p². A string with j ones has chance p^j(1−p)^(n−j), and there are C(n,j) of them.

**P2.** Put A_k(p) = P_p(K ≥ k) for k ≥ 1 and B_k(p) = P_p(K ≤ k) for k < n. The derivative of A_k telescopes to n C(n−1,k−1) p^(k−1)(1−p)^(n−k) > 0 on (0,1), and A_k runs from 0 to 1. B_k = 1 − A_(k+1) runs down from 1 to 0. So each equation has one solution. For a true p, p < L(K) means A_K(p) < α/2. As A_k falls when k grows, this is an event K ≥ k₀, whose chance A_(k₀)(p) is below α/2, or it never happens. The same holds above U. The two chances add to at most α. For α < 1, v < α means that one inclusive tail is below α/2, the same two events with p₀ for p, so the test has the same bound and accepts exactly L ≤ p₀ ≤ U. The bound needs α fixed before K is seen: for n = 10 and p = p₀ = 1/2, picking α just above the v that came out rejects a true claim whenever v < 1, that is unless K = 5, with chance 1 − 252/1024.

**P3, how conservative.** n = 10, p = 1/2, α = 1/20: v is 22/1024 for k = 1 and 112/1024 for k = 2, so only K in 0, 1, 9, 10 rejects, with chance (1 + 10 + 10 + 1)/1024. Coverage 1002/1024 = 97.85%.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because they do not come with a licence that allows it here; fetch them again from the URL. Title and authors on the page match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| illowsky-2023-stats | https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages | web text as served, CC BY-NC-SA | a8b3efdfe4e9a2b9eb76362b1957a5ff3392128f9f92437b706fbc2fcc64cdef | 200 | Standard error of the mean |
| illowsky-2023-stats | https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion | web text as served, CC BY-NC-SA | c788c7fc1bce98713fca150cc9cce238aec0bbf4fa3a4e6e6102f3b2f1fbc068 | 200 | Normal approximation for a proportion, plug-in use of p' |
| brown-2001-binomial | https://repository.upenn.edu/server/api/core/bitstreams/c3690c8b-efaf-485b-a984-39cfc22aae13/content | Statistical Science 16(2), 2001, university copy | 626d61d966ec920bb54e825399383cd0759450cae310c980298fac9beb0b76e0 | 200 | Section 4.2.1, PDF page 13 |

No row of this ledger has the status SOURCE-VERIFIED, so the check of cited pages on 2026-12-25 opened none.

## Lab comparison

414 settings in a real browser: n = 1, 3, 10 with every k, n = 100 with k = 0, 40, 59, 60, 61, 100, six claimed chances (0, 1, 1/2, 1/3, 0.6, 0.12345678) and all three confidence levels. All 3,726 values agree with sums over binomial coefficients in exact fractions. Each interval end was tested as the exact last grid point. For k = 0, n = 100, p₀ = 0.12345678 the comparison script overflowed on the p-value (3 settings); by hand 2 × 0.87654322^100 = 0.0000038, shown as 0.000004. Empty, letters, percent signs, commas, 1/0, 2, −1/2, 501 and 1000 are refused with a fitting message. In the browser the lab gave the same results on the candidate and on the audited build, no console error was seen, and each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. 26 wrong labs were planted one at a time: 10 passed the tests at the audited commit, among them a confidence level stuck at 95%, a plug-in error of always 0 and doubled rounded p-values. The final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:78 | Reading a benchmark result was in the Scope but missing, and the only formula given to lower levels is wrong for XEB | [b7445cc5](https://github.com/alinademi/quantum-computing-central/commit/b7445cc5b5e12cc8c55eba8a1b784c7f9c9f1b43) |
| P3 | L:32, 48 | The page did not say that the level is fixed before the data; without that the error rate is not bounded by α | [b7445cc5](https://github.com/alinademi/quantum-computing-central/commit/b7445cc5b5e12cc8c55eba8a1b784c7f9c9f1b43) |
| P2 | T | The tests missed 10 of 26 wrong labs | [845c7b24](https://github.com/alinademi/quantum-computing-central/commit/845c7b2493d90b3e7b1718e22d7c8709f8d630dc) |
| P3 | L:30, 62 | 0.6915 came with no reason; how conservative the interval is had no number, and the advice of the cited source was left out | [b7445cc5](https://github.com/alinademi/quantum-computing-central/commit/b7445cc5b5e12cc8c55eba8a1b784c7f9c9f1b43), [4310dde9](https://github.com/alinademi/quantum-computing-central/commit/4310dde9534ae0679af629b0acc0efa46ef1c235) |
| P3 | S:88 to 120 | Unreadable long fractions and no decimal value for the standard error; 1000 shots gave "at most 3 digits", not the limit of 500 | [845c7b24](https://github.com/alinademi/quantum-computing-central/commit/845c7b2493d90b3e7b1718e22d7c8709f8d630dc) |

Left as it is: no reading link covers hypothesis tests. OpenStax, *Introductory Statistics 2e*, has them in chapter 9 (free, HTTP 200). The page defines and proves its test by itself, so this is an extra, not a gap.

## Changed claims, 2026-12-25, revision 0ddd307a9df410330fb9bfc4aa012e5f4493f8ea

An average over independent shots under the same conditions has standard error σ/√n with σ the standard deviation of one shot's score, whatever the score is; √(p(1−p)/n) is the 0 or 1 case (P1). XEB averages 2^n p(s) − 1, as the site's XEB lesson defines it. If the chance were (1/40)^(1/10), ten ones would have chance 1/40 = 2.5%. The level is fixed before the data (P2). Coverage 1002/1024 in the example (P3). The advice on the interval is from Brown, Cai and DasGupta, Section 4.2.1: they call it not a good choice for practical use unless the coverage guarantee is demanded, and say that better exact methods exist even then.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [8f092a1e](https://github.com/alinademi/quantum-computing-central/commit/8f092a1e8be9f9021d74783ea93fb482c643bca3).

P2: the 95% rule and the averages of quantum runs did not say "fresh tosses, one fixed chance" next to the claim (lines 18, 20). P2: the engineer level used P_p, the binomial coefficient, "unbiased", "cross-covariance" and "degenerate nulls" without a meaning (lines 40, 42, 48, 66, 72, 74). P3: what a 5% level promises, and that σ is usually estimated (lines 32, 34).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| st-L1 | With this p-value a true claim is rejected at the 5% level at most 5% of the time (line 32) | PROVEN | Rejecting means one tail below α/2; each side has chance below α/2 or never happens (P2) |
| st-L2 | For independent shots the mean of (X_i − μ)(X_j − μ) is zero for i ≠ j (line 40) | PROVEN | The mean of a product of independent variables is the product of the means, 0·0 |
| st-L3 | One fair bit copied ten times gives an observed fraction with mean 1/2 and standard error 1/2 (line 74) | PROVEN | The fraction is 0 or 1 with chance 1/2 each |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [343b77b3](https://github.com/alinademi/quantum-computing-central/commit/343b77b3f24dad970b347f85e08a5024ed7a7927), [f46a9115](https://github.com/alinademi/quantum-computing-central/commit/f46a91158ce1ab315ac2ac831e56f5cc99847636).

P2: "binomial" (lines 30, 48), "point mass" (line 48) and "posterior probability" (line 64) had no meaning. P2: no test read a decision in full or the 0.000001 cut-off. P2: refused shot counts, counts of ones and long fractions were not told the real limits. P3: "only" for scores of 0 and 1 (line 34), "identically distributed" (line 40), and why the interval equations have a solution (line 58).

The final run changed the lab file in 228 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 214. Of these, 4 make the lab run without end, so the test never finishes. The 14 that no test sees change nothing a reader can get: one swapped gcd; two fallbacks for an empty digit string, which counts as 0 anyway; a shortcut for p = 0 that the general sum repeats; two changes that only add a last update of a weight that is not used again; four forms of the k > 0 and k < n checks, because a tail that is always 1 leaves the ends at 0 and 1; and four `<=` for `<`: two at ties, where both branches give the same value, and two at a value of exactly 0.000001, where both forms name the same number or a short fraction is shown exactly. The run does not cover faults of other kinds, such as two changes at once.

Second repair, [0246b62b](https://github.com/alinademi/quantum-computing-central/commit/0246b62baa42faf9191bc34d90554b4288dda6e0). P2: probabilities written as `01`, `1.`, `0.`, `00.5` or `+0.5` were refused without the reason. They are now read, and `12` gets "The probability must be between 0 and 1." The old and the new reader were compared on 2,000,000 random texts: all 209,204 that the old one read give the same value. The tests now also read the plug-in standard error for no ones, which is 0. The final run was done again on this code, with the same counts and the same changes left.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| st-M1 | The formula with p(1−p) also gives the standard deviation for other pairs, such as scores 1 and 2, so "only" was wrong; the standard deviation of the scores is always right (line 34) | PROVEN | Adding 1 to every score does not change its spread |
| st-M2 | For k > 0 the upper tail rises continuously and strictly from 0 to 1 as p goes from 0 to 1, for k < n the lower tail falls from 1 to 0, so each equation has exactly one solution (line 58) | PROVEN | Both tails are polynomials in p; values at 0 and 1 by the point masses; strictness is P2 |
| st-M3 | At p = 0 the count is always 0 and at p = 1 always n (line 48) | PROVEN | Every shot is then the same with certainty |
| st-M4 | A chance for p after seeing data is a posterior probability and needs a starting distribution for p (line 64) | PROVEN | Bayes' rule multiplies the likelihood by that distribution |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 182 settings: no accepted input changed its result. 250 random settings were recomputed with exact fractions. Errors were planted in the lab code to see if its tests fail.
