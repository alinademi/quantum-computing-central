# numerical-optimization: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/numerical-optimization.mdx`, S is `src/lib/sims/numerical-optimization.ts`, T is `src/lib/sims/numerical-optimization.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. No finding there is reopened.

Checks ran in Python 3.12 (exact fractions, or double precision with the tolerance named) and in a real browser. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| no-01 | Gradient descent moves against the gradient with a chosen positive step (L:3, 16, 26, 42) | Definition, differentiable real cost | SOURCE-VERIFIED | Compared with the source text | de Wolf 19.4.1, PDF p. 181 |
| no-02 | D = 3x⁴ − 16x³ + 18x²: D(0) = 0, D(3) = −27, D' = 12x(x − 1)(x − 3), strict local minimum at 0 (L:6, 52) | Worked example | PROVEN | Exact fractions on 70 points for D'; grid −1 to 5 for the lowest value | P1 |
| no-03 | On x² from 2: slope 4, step 1/4 gives 1 with cost 1, step 2 gives −6 with cost 36 (L:18, 32, 50) | Worked example | PROVEN | Exact | P1 |
| no-04 | With a nonzero true slope a small enough step lowers the cost (L:18, 32, 42) | Theorem, differentiable at x | PROVEN | Tried a cost that is differentiable at one point only: still true | P2 |
| no-05 | D(x − η∇D) ≤ D(x) − η(1 − Lη/2)‖∇D‖²; 0 < η < 2/L strictly lowers the cost (L:44 to 48) | Theorem, ∇D is L-Lipschitz on all of R^n | PROVEN | 200,000 random steps on a·sin x with L = a: no violation. On an open U that is not all of R^n the segment may leave U; the lesson says U = R^n | P2 |
| no-06 | On x² the step sends x to (1 − 2η)x: converges from x ≠ 0 exactly for 0 < η < 1, swings at 1, grows above (L:48, 50) | Theorem | PROVEN | η = 1/2 lands on 0 at once, and is inside the range | P1 |
| no-07 | Local against global minimum; an interior local minimum has zero gradient, the converse fails for −x² (L:20, 34, 52) | Definition and theorem | PROVEN | Boundary minima are kept out because U is open | P2; OpenStax V3, 4.7 |
| no-08 | A wrong slope of 1 at x = 0 with step 1/4 raises the cost from 0 to 1/16 (L:20, 36) | Worked example | PROVEN | Exact | P1 |
| no-09 | A central difference of noisy costs is the noiseless one plus (ξ(x+h) − ξ(x−h))/(2h); the first part need not be D', the second can grow as h shrinks; the +2 example gives 1 (L:54 to 61) | Identity and example | PROVEN | "can", not "must": equal errors cancel | P3 |
| no-10 | Scope: noisy cost functions as used by VQE and QAOA (curriculum:49) | Scope | FALSE (missing) | The page never said what the cost or the variables are in VQE or QAOA. Both were only linked under the levels | Fixed; de Wolf 19.4.1 |
| no-11 | Lab readouts and Guess 1 (L:69 to 72; S) | Exact calculation | PROVEN for the tested settings | See Lab comparison | P1 |

## Proofs

**P1.** D' = 12x³ − 48x² + 36x = 12x(x² − 4x + 3). D(3) = 243 − 432 + 162. For |x| ≤ 1, 3x² − 16x + 18 ≥ 18 − 16 = 2, so D(x) ≥ 2x² > 0 for x ≠ 0. For x², x − η2x = (1 − 2η)x, and |1 − 2η| < 1 exactly when 0 < η < 1. 0 − 1/4 = −1/4, squared 1/16.

**P2.** With g = ∇D(x) ≠ 0, D(x − ηg) = D(x) − η‖g‖² + o(η), so the drop divided by η tends to ‖g‖² > 0. This also gives a zero gradient at an interior local minimum. If ∇D is L-Lipschitz, f(s) = D(x − sηg) has f'(s) = −η∇D(x − sηg)·g ≤ −η‖g‖² + sLη²‖g‖². Integrate from 0 to 1. The bracket 1 − Lη/2 is positive for η < 2/L.

**P3.** Subtract the two readings and divide by 2h. For D = x³ at 0 the first part is h², not 0. With D(±1) = 1 and an error of 2 on the right, (3 − 1)/2 = 1.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because they do not come with a licence that allows it here; fetch them again from the URL. Title and authors on the page match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems | web text as served, CC BY-NC-SA | 6c7d05674c7140fbdc618e51bba3a6ae7cc71d80fe6568afa9f891ed7d806d71 | 200 | Local and global extrema, critical points, the saddle example |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy, arXiv:1907.09415v6 on its first page | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | 200 | Section 19.4.1, PDF page 181 |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab comparison

960 settings in a real browser: both costs, 12 starting points from −1000 to 1000, 8 step sizes from 1/1000 to 1000, 5 slope errors. All 5,760 values agree with exact fractions (rounded ones within their 7 digits). Empty, letters, decimals, 1/0, 1001, 5000, −1001/2 and steps of zero or below are refused with a fitting message. In the browser the lab gave the same results on the candidate and on the audited build, no console error was seen, and each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. 21 wrong labs were planted one at a time: 9 passed the tests at the audited commit, among them the sign of the slope, the sign of the slope error and a lab that always used x². The final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:20, 36, 54, 67 | What VQE and QAOA minimize, and why its readings are noisy, was missing at every level (Scope) | [b1bbc2c4](https://github.com/alinademi/quantum-computing-central/commit/b1bbc2c459374e454473608f0be6b6d416357fcc) |
| P2 | T | The tests missed 9 of 21 wrong labs | [5ac34280](https://github.com/alinademi/quantum-computing-central/commit/5ac34280f4d4fbe75178616a270eeeae22df7e24) |
| P3 | S:48 to 54 | Allowed inputs gave fractions with over 100 digits. Long results are now rounded and marked | [5ac34280](https://github.com/alinademi/quantum-computing-central/commit/5ac34280f4d4fbe75178616a270eeeae22df7e24) |
| P3 | S:10 | 10000 was refused with "enter a whole number", not with the size limit; the hints did not say that decimals are refused | [5ac34280](https://github.com/alinademi/quantum-computing-central/commit/5ac34280f4d4fbe75178616a270eeeae22df7e24) |
| P3 | L:32 | "x next = 1" was plain text | [b1bbc2c4](https://github.com/alinademi/quantum-computing-central/commit/b1bbc2c459374e454473608f0be6b6d416357fcc) |

## Changed claims, 2026-12-25, revision 0ddd307a9df410330fb9bfc4aa012e5f4493f8ea

In VQE and QAOA the variables are gate angles and the cost is D(θ) = ⟨ψ(θ)|M|ψ(θ)⟩, estimated by repeated preparation and measurement (de Wolf 19.4.1: f(θ) can be computed approximately by repeatedly preparing the state and measuring M; the energy for VQE; QAOA as a structured version). M is minus the score when QAOA maximizes a score: the smallest D is then the largest average score, because ⟨−C⟩ = −⟨C⟩. A finite number of measurements gives an average that differs from ⟨M⟩ in general, which is the error ξ.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [44bad79f](https://github.com/alinademi/quantum-computing-central/commit/44bad79ff94f6c015dcaabfcc8860e6c3d59d395).

P2: the kid claim that a short step lowers the cost had no smoothness condition (line 18). P2: the student level did not say what VQE and QAOA look for, and the engineer formula was not said to be an average result (lines 36, 63). P3: "noisy" at kid level (line 20).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| no-L1 | On a smooth path a short enough downhill step lowers the cost when the slope is not zero (line 18) | PROVEN | D(x − ηD'(x)) = D(x) − ηD'(x)² + o(η). Without smoothness it can fail to have a slope at all |
| no-L2 | ⟨ψ|M|ψ⟩ is the average result of measuring a Hermitian M on the state (line 63) | PROVEN | Σ m‖P_mψ‖² = ⟨ψ|Σ mP_m|ψ⟩; same rule as the expectation-values lesson |
| no-L3 | VQE looks for a low energy, QAOA for a good answer to a problem with many choices (line 36) | SOURCE-VERIFIED | de Wolf 19.4.1 |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [b85ea6e2](https://github.com/alinademi/quantum-computing-central/commit/b85ea6e249513e41d0cf11ba2eed44e1018f373e), [28072cf3](https://github.com/alinademi/quantum-computing-central/commit/28072cf35525a59ab22b6d9dfe403f451ae13b83), [8be8a117](https://github.com/alinademi/quantum-computing-central/commit/8be8a117f9d0f6e95dceb83ee3eecebfdc04dd2d), [4ac31034](https://github.com/alinademi/quantum-computing-central/commit/4ac3103432cc45fc5baa5f479189e36e0835399e).

P2: a whole number of 10 or more digits was told to "enter a whole number"; it now gets the size limit. P2: no test had fractions in every place, so one wrong form of the sum and one of the cost verdict went unseen. P3: "quantum circuit" and "gate angles" at kid level (line 20).

The final run changed the lab file in 140 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 136. The 4 that no test sees change nothing a reader can get: three swapped sums or products, and the plus sign of a power of ten, which is dropped in a second place too. The run does not cover faults of other kinds, such as two changes at once.

Second repair, [8a3d6793](https://github.com/alinademi/quantum-computing-central/commit/8a3d67930ba625f9823661da5af65d82711f6ab2). P3: a text of 20,000 zeros that ends in a letter kept the reader busy for over 4 seconds; it is now refused at once. The old and the new reader agree on 2,000,000 random texts. The tests now also read a number with a plus sign. The final run was done again on this code, with the same counts and the same changes left.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| no-M1 | A quantum circuit is a list of small steps called gates, and some gates have an angle that people can set (line 20) | PROVEN consistent | Wording of the site's circuit lessons; de Wolf 19.4.1 |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 360 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
