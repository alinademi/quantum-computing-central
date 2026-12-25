# probabilistic-bits: adversarial check of the lesson (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited commit fb602b5c64f8c64357ad7214307aceb597b4561d, 2026-12-25. `L` is `src/content/stops/probabilistic-bits.mdx`, `S` is `src/lib/sims/probabilistic-bits.ts`, `T` is `src/components/tools/RandomBit.astro`, all at that commit. Earlier records: [batch-03](../batch-03.md), section A1, and the notes [#591](probabilistic-bits-591.md) and [#595](probabilistic-bits-595.md).

**Scope:** describe a random bit with a probability vector, the classical picture that a qubit extends. **Needs:** probability, binary.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| pb-01 | A random bit is a pair of chances, chance of 0 first, never negative, sum 1 (L:2, 3, 19, 29, 41-47) | Definition | SOURCE-VERIFIED | negative entry, sum not 1, sure bits | Watrous PDF pp. 10-12 |
| pb-02 | Fair coin (1/2, 1/2), trick coin (3/4, 1/4); (0.75, 0.25) = 0.75 ket 0 + 0.25 ket 1 (L:19, 29, 31) | Example | PROVEN | recomputed | proof 1 |
| pb-03 | The vectors fill the segment from ket 0 to ket 1; only the two ends are deterministic (L:47) | Theorem | PROVEN | looked for an inner point with a sure result | proof 1 |
| pb-04 | A look gives a with chance p_a; then the description is ket a; the bit did not change (L:21, 33, 49) | Model: a look that does not disturb the bit (said at L:49) | SOURCE-VERIFIED | a look that resets the bit: excluded by "nondestructive" | Watrous PDF p. 12 |
| pb-05 | In general one outcome does not identify an unknown p (L:49) | Theorem | PROVEN | p promised to be 0 or 1: covered by "in general" | outcome a has a nonzero chance for every p with p_a > 0 |
| pb-06 | Count of 1s in N independent flips: binomial, mean Np₁, standard deviation √(Np₀p₁); share: √(p₀p₁/N), shrinking as 1/√N (L:49) | Theorem, independent flips | PROVEN | N = 0 and sure bits; all 101 settings with N = 0 to 1000 | proof 2 |
| pb-07 | "flip hundreds and watch the counts close in on the dashed lines" (L:63) | Claim about counts | FALSE | exact mean distance of the count from the line at 25%: 3.44 after 100 flips, 7.72 after 500, 10.92 after 1000. It grows | proof 3; finding 2 |
| pb-08 | Pure qubit: complex amplitudes, squared sizes add up to 1, Born rule (L:35, 51-57) | Postulate | SOURCE-VERIFIED | mixed state: excluded by "pure" | Watrous PDF pp. 18-19 (state vectors), 23 (Born rule) |
| pb-09 | Amplitudes can cancel, chances cannot (L:6, 23, 35) | Theorem | PROVEN | sums of nonnegative numbers | a sum of numbers at least 0 is 0 only if each is 0; 1/2 - 1/2 = 0 |
| pb-10 | Memoryless classical steps: stochastic matrices; closed qubit steps: unitary; open steps can be noisy (L:57) | Model | SOURCE-VERIFIED | steps with memory, and noise: both excluded | Watrous PDF pp. 16-17, 24 (unitary matrices), 293 (channels, with noise); de Wolf notes, PDF pp. 18-19 (printed 6-7), for the word "closed" |
| pb-11 | H on ket 0 gives 50/50; a second H gives ket 0 every time (L:59) | Theorem, ideal gates | PROVEN | recomputed with own code | proof 4 |
| pb-12 | A coin-set qubit gives 50/50 after one H or two (L:59) | Theorem | PROVEN | each case computed alone | proof 4 |
| pb-13 | The reason given: "each case alone gives 50/50, so nothing cancels" (L:59) | Reason for pb-12 | FALSE | after two H, start 0 gives 0 with chance 1 and start 1 gives 1 with chance 1. Neither case is 50/50, and inside each case amplitudes do cancel | proof 4; finding 1 |
| pb-14 | Myth: a covered coin has landed; its chances describe what we do not know (L:5, 6) | Counterexample | PROVEN | chances only add, so no coin step can cancel a result the way a second H does | pb-09, pb-11 |
| pb-15 | Lab rows, dashed lines and "give or take" (S:14-49, T:119-133) | Exact calculation and drawn flips | PROVEN | see Lab | Lab; proof 2 |
| pb-16 | Guess: 25% and 100 flips give an expected 25 (S, `guess`) | Example | PROVEN | 100/4 | direct |

## Proofs

1. (1-t)·(1,0) + t·(0,1) = (1-t, t). For t from 0 to 1 these are exactly the pairs with entries at least 0 and sum 1. A sure result needs an entry 1, so t = 0 or 1.
2. X_i is 0 or 1 with E X_i = E X_i² = p₁, so its variance is p₁ - p₁² = p₀p₁. For independent flips variances add: Var K = Np₀p₁. Divide by N² for the share.
3. Let D_N = K - Np₁. The next flip adds Y = X - p₁, independent of D_N, with mean 0. For each value d of D_N, E|d + Y| is at least |d + E Y| = |d|. So the mean distance from the line never goes down. Its mean square is Np₀p₁, which grows without limit for 0 < p₁ < 1. For the share, E|K/N - p₁| is at most √(p₀p₁/N), which goes to 0.
4. H = (1/√2)[[1,1],[1,-1]] and H² = I. H ket 0 = (1,1)/√2: squares 1/2 and 1/2. The entry for 1 after a second H is (1/√2)(1/√2) + (-1/√2)(1/√2) = 1/2 - 1/2 = 0. For a coin-set qubit, one H gives (1/2)(1/2) + (1/2)(1/2) = 1/2. Two H give each case its own start back, so (1/2)·1 + (1/2)·0 = 1/2.

## Lab

A separate JavaScript program, with no lab code for the expected values, compared all 101 settings at every number of flips from 0 to 1000: vector, expected counts and standard deviation agree to 1e-9. Browser (Chromium, page from main and again from the fixed build): settings 0, 1, 25, 50, 99 and 100, "Flip once", "Flip 100" up to the limit of 1,000, "Clear", and all three Guess choices. The last flip, the piles and the words agree. Extra presses at the limit add nothing. No console errors.

Tests: 15 wrong versions of `S` written by hand; two passed the old tests, both in the Guess reason; all 15 fail now. A script that changes each condition, comparison, arithmetic sign, index, real or imaginary part, function call, order of two arguments and text, one at a time, made 92 more on the fixed file; 11 pass the final tests and cannot change what the page shows:

- the text of an error that the slider cannot cause (1);
- parts of the check "is this a probability vector" that the other parts already cover, and its rounding limit (4): an empty list has sum 0, NaN is not at least 0, an infinite entry breaks the sum;
- 10 shown through the other branch, still "10" (1);
- an extra step in the dot grid search with 1,000 columns, and which of two equal grids wins, and the order of two arguments of a minimum (3): layout only, no count changes;
- the Guess condition set to "true", or without rounding: the count is exactly 25, so the answer is the same (2).

Two wrong versions of the page tool (swapped vector after a flip, swapped piles) fail the new browser test.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=10 | arXiv v1 | 200 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | PDF pp. 10-12 (probability vectors, measuring), 16-17 (stochastic matrices), 18-20 (state vectors, plus and minus), 23 (measuring quantum states, Born rule), 24 (unitary matrices), 293 (channels, noise) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file served on 2026-12-25 | 200 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | PDF p. 14 (amplitudes, Born rule) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=18 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF pp. 18-19 (printed 6-7): only linear operations "in a closed system", and they must be unitary |

Retrieved 2026-12-25 without login. The working copy is outside Git; the URL re-fetches it.

## Findings

1. **P1, fixed in 9f1fa151f8598b74f5e13ce4ed40deb538c55f41.** L:59 gave a false reason (pb-13). The same line used the action of a Hadamard gate on ket 1 without showing it (P2), so the reader could not check it. Both are now on the page, and a test checks each case alone.
2. **P1, fixed in a77e9d31ac3b1b08f918ca146d9d5b94d1f4e13c.** L:63 told the reader that counts close in on their expected counts (pb-07). Only the share does. L:33 and L:49 now say it too.
3. **P2, fixed in fe0f0e3e43c43f93424359d162301d2827ca4bee and 2569992c497e9aae3e4d248082f3bf60a82abab2.** The tests did not read the Guess question, choices and reason.
4. P3, fixed in fe0f0e3e43c43f93424359d162301d2827ca4bee and b47de3c58aa970b8e0743141f8e47a921e2ba503: "amplitudes" was not explained at the kid level; the readout could say "1 ones"; the spacing inside two kets.

The earlier record (PB08) has the right result for pb-12. It did not catch the wrong reason in the text.

## Changed claims, 2026-12-25, revision 2569992c497e9aae3e4d248082f3bf60a82abab2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pb-13b | One H gives 50/50 in each case. Two H undo each other, so the qubit is back where the coin put it and the odds are again 50/50; the chances of the two cases add (engineer) | PROVEN | proof 4 |
| pb-13c | H sends ket 1 to (ket 0 - ket 1)/√2; the two parts for 1 are +1/2 and -1/2 (engineer) | PROVEN | proof 4 |
| pb-07b | For 0 < p₁ < 1 the standard deviation of the share shrinks as 1/√N and that of the count grows as √N; the share closes in, the count does not (student, engineer, lab intro) | PROVEN | proofs 2 and 3 |
| pb-08b | What an amplitude is, and that it can be negative (kid) | SOURCE-VERIFIED | Aaronson PDF p. 14; Watrous PDF p. 18 (the entries, without the word amplitude) |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 2adf8b046206305fb8078bfc0e67b7410e8af64d.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | The student level used "complex" and "pure" with no meaning; the kid level did not say that amplitudes set the chances; "stochastic" and "unitary" were only names. |
| P3 | Kid: counting many flips brings you close to the chances, it does not show them. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pb-08c | An amplitude can be a complex number x + yi with i² = -1 and squared size x² + y²; the chance is the size of the amplitude times itself (student); amplitudes set the chances (kid) | SOURCE-VERIFIED | Watrous PDF pp. 18-19, 23 (Born rule); Aaronson PDF p. 14; definition of the size |
| pb-10b | Stochastic matrices keep the entries at least 0 with sum 1; unitary matrices keep the 2-norm (engineer) | PROVEN | each column is a probability vector, so a weighted mean of columns is one too; \|Uv\|² = v†U†Uv = \|v\|² |

Read once more. Fixed in fafb12db0ba634ffe0522be62c2bc939782e04c4.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P3 | "A measurement gives 0 with probability \|α\|²" | FALSE in another basis | For \|+⟩ a measurement in the basis \|+⟩, \|−⟩ gives + every time, while \|α\|² = 1/2. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pb-08d | A measurement in the standard basis gives 0 with probability \|α\|² and 1 with probability \|β\|² (engineer) | SOURCE-VERIFIED | Watrous PDF p. 23 |

The cited page of every source row above was opened again on 2026-12-25. Corrected: pb-08, pb-08b, pb-08c, pb-08d and pb-10. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The formulas were derived again by hand. Errors were planted in the lab code to see if its tests fail.
