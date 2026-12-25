# discrete-fourier: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/discrete-fourier.mdx`, S is `src/lib/sims/discrete-fourier.ts`, T is `src/lib/sims/discrete-fourier.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. The transform, its inverse and the FFT hold. The page never said what frequency an index has, one kid sentence was false, and the lab tests missed most planted errors.

Checks ran in Python 3.12 with integers, exact exponents modulo N, and 50-digit decimals. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| df-01 | F_N with entries e^(2πijk/N)/√N; y_k are the weights of the waves e^(−2πijk/N)/√N (L:25 to 34, 57, 66) | Definition; N ≥ 1, x complex | PROVEN | Tried the wrong sign for the waves: with e^(+2πijk/N) the sum gives x at index −j, not x | P1 |
| df-02 | F†F = I, squared length kept, inverse is the adjoint, for every N and every input (L:3, 20, 50, 57 to 66) | Theorem; N ≥ 1 | PROVEN | N = 1, odd N, zero vector, impulses, 3,080 lists | P1; de Wolf 4.1 |
| df-03 | F_4 matrix and (1,−1,1,−1) to (0,0,2,0); (1,0,0,0) to four times 1/2; unscaled length 4 (L:6, 18, 36 to 50, 68) | Worked examples | PROVEN | Each row redone with powers of i | Exact |
| df-04 | "A slow wave and a fast wave have different coefficients" (L:16) | Kid claim | FALSE | (1,0,0,0) gives four equal coefficients, on this same page (L:68) | Exact; sentence replaced |
| df-05 | Scope: "Turn a list into its frequencies" | Scope fact | FALSE | The body never said which frequency index k has. A reader takes the largest k for the fastest wave; at N = 4, k = 3 is as slow as k = 1 | P2; added at all levels |
| df-06 | FFT split: D_k = E_k + ω^k O_k, D_(k+N/2) = E_k − ω^k O_k; stops at length one (L:72 to 79) | Theorem; N a power of two | PROVEN | Exponents of the recursion compared with jk mod N for every j, k, N to 64: equal | P3; de Wolf 4.2 |
| df-07 | Counts: N² and N(N−1) direct, (N/2)log₂N and N log₂N by radix two, then N scalings (L:52, 81) | Theorem; unit-cost complex arithmetic, root factors given, products with 1 counted | PROVEN | N = 1 and 2 checked; "one product per pair of outputs" fits each level | P3 |
| df-08 | O(N²) against O(N log N); these are arithmetic counts, not times (L:81) | Upper bounds, same model | PROVEN | No claim that N log N is the least possible, so no lower bound is needed | P3; de Wolf 4.2 |
| df-09 | The FFT uses fewer operations (L:3) | Comparison | PROVEN | Compared with nothing named; now "than direct sums on long lists". For powers of two it holds at every length | P3 |
| df-10 | Zero padding changes the transform; other FFTs exist for other lengths (L:81) | Fact | SOURCE-VERIFIED; the change PROVEN | (1) padded to (1,0) gives (1,1)/√2, not (1): this proves that padding changes the transform | de Wolf 4.2, PDF p. 42, names padding and the other FFTs, not the change |
| df-11 | For N = 2^n the same F_N acts on amplitudes; measuring gives no list (L:87) | Physics, ideal | SOURCE-VERIFIED | One measurement returns one index | de Wolf 4.4, PDF pages 43, 44 |
| df-12 | Lab readouts, Guess and its reason (L:89; S) | Numerical, 8 decimals | PROVEN | See below. Before the fix, small values read "-4.83e-8" and a whole number read "133936.9999999999" | Lab comparison |

## Proofs

**P1, unitary.** (F†F)_(jl) is (1/N) times the sum over k of ω^(k(l−j)). For j = l it is 1. Otherwise q = ω^(l−j) is not 1, because 0 < |l−j| < N, and (1−q) times the sum is 1−q^N = 0. A square matrix with F†F = I has inverse F†, and ‖Fx‖² = x†F†Fx = ‖x‖². Row k of F is the conjugate of b_k with entries ω^(−jk)/√N, so y_k = ⟨b_k|x⟩ and x = F†y is the sum of y_k b_k.

**P2, frequency.** b_k at entry j+1 is b_k at entry j times e^(−2πik/N): a clockwise turn by k/N of a circle. Since e^(2πi) = 1, turns that differ by a whole circle agree, so k/N and k/N−1 give the same wave. The slower description is min(k, N−k)/N, largest at k = N/2 when N is even. For N = 4 the turns are 0, 1/4 clockwise, 1/2, and 1/4 the other way.

**P3, FFT.** Put j = 2r and j = 2r+1 in the sum. ω² is the root for N/2, so the parts are E_k and ω^k O_k. E and O repeat after N/2, and ω^(k+N/2) = −ω^k. Each of the log₂N levels has N/2 pairs, each with one product and two sums. Direct sums take N products and N−1 sums for each of N outputs. In total 2N²−N against (3/2)N log₂N. The first is larger for every power of two: for N = 2^p it needs 2·2^p − 1 > 1.5p, which holds at p = 0 and stays true because the left side grows by at least 2 per step.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy, stamped arXiv 1907.09415v6, 27 Aug 2026 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | Sections 4.1, 4.2 (PDF pages 41, 42), start of 4.4 (PDF pages 43, 44) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | author copy, served with date 23 September 2020 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 20.1 (PDF pages 159, 160), same sign and scale |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: df-10 and df-11. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Lab comparison

A script rebuilt every readout with 50-digit arithmetic for 3,080 lists: for each length 1 to 16, all impulses, zero, the corner values 100+100i and −100+100i, the alternating list, and 180 random lists. After the fix the largest difference is 5e-9, the rounding of the last printed digit. Counts, lengths and rows for lengths that are not powers of two agree exactly. In a real browser at 320 and 1280px, 16 lists, hostile input included, gave the calculator's text, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all levels. Of 25 changes planted in the lab, the old tests missed 15. The first repair did not read the length and normalization rows nor the full "Not used" text for a 3-entry list; the final run is below.

The list −79,78,32,−41 followed by twelve zeros has a coefficient with real part −0.0000000483; it is now a test.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:16, 27 to 34, 66 | No level said what frequency an index has (df-05), and the kid sentence on slow and fast waves was false (df-04) | [1cc8ac5c](https://github.com/alinademi/quantum-computing-central/commit/1cc8ac5cecc793e23cf8f2b00ea558ac191e17a0) |
| P2 | T | The tests missed 14 of 24 visible wrong readouts, among them the inverse transform and a dropped sign | [bf2d8f42](https://github.com/alinademi/quantum-computing-central/commit/bf2d8f42236963fa11f782d19e6d93c5d77a440b) |
| P3 | S:58, 80 | Small values in the form 4.83e-8, more digits than the stated tolerance, and an error text that allowed 9 digits when the limit is 100 | [1bc7ec98](https://github.com/alinademi/quantum-computing-central/commit/1bc7ec98b676a0a968f108c318b4b9f7477a2675) |
| P3 | L:3, 18, 50 | "Fewer operations" than what; "index" at kid level; "This holds" could be read as length 4 for every input | [1bc7ec98](https://github.com/alinademi/quantum-computing-central/commit/1bc7ec98b676a0a968f108c318b4b9f7477a2675) |

The earlier audit accepted the tests as adequate (DF7). The planted errors show that they checked the transform functions but not the readouts.

## Changed claims, 2026-12-25, revision bf2d8f42236963fa11f782d19e6d93c5d77a440b

All levels now name frequency (P2). The student level gives the turns for N = 4. The answer compares the FFT with direct sums on long lists (P3). The lab prints 8 decimals.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [14d3e5db](https://github.com/alinademi/quantum-computing-central/commit/14d3e5db387c35ab2c3c6d843f5da475c289827d), [3cd95583](https://github.com/alinademi/quantum-computing-central/commit/3cd95583d91253026dd65e3f49b58e8f24db461d).

P2: the student level called the index the frequency while the engineer level gave −k/N, so a learner saw two rules (lines 36, 68). P3: O was used without a meaning or link (line 83), and "root factors" were not named (line 54).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| df-L1 | Wave k turns clockwise by k/N of a circle per entry; counted counterclockwise this is −k/N; whole turns change nothing (lines 36, 68) | PROVEN | The ratio of neighbouring entries of b_k is e^(−2πik/N), and e^(2πim) = 1 for integer m |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

No lesson text changed; the lab or its tests did.

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [7a9d0191](https://github.com/alinademi/quantum-computing-central/commit/7a9d0191ea0d28c51e94ddfa6f250b2fed9777b8), [8be8a117](https://github.com/alinademi/quantum-computing-central/commit/8be8a117f9d0f6e95dceb83ee3eecebfdc04dd2d).

P2: no test read the length, normalization and full "Not used" rows for a length that is not a power of two. The tests also hold that rounding noise never prints as −0.

The final run changed the lab file in 142 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 133. The 9 that no test sees change nothing a reader can get: eight swapped arguments of a sum, product or distance, and `<=` for `<` where the imaginary part is 0, which prints + 0i both ways. The run does not cover faults of other kinds, such as two changes at once.

Second repair, [428de3e0](https://github.com/alinademi/quantum-computing-central/commit/428de3e09f17947015ddf02e276ab8ba1d6b170c). P3: no test read the exact squared length for a list of five or more; `1,1,1,1,1` gives 5. The lab did not change.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay; no source row or reader link changed. The 1e-8 tolerance is tested, not proven for every browser, as the lab says.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 75 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
