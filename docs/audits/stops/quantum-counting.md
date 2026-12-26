# quantum-counting: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 09](../batch-09.md). Its text was read only after the attack on the math and the lab checks.

L = `src/content/stops/quantum-counting.mdx`, S = `src/lib/sims/quantum-counting.ts`, P = `src/components/tools/PhaseGrid.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| qc-01 | Two eigenphases θ/π and −θ/π, equal weights (L24, L30) | Theorem, 0 < M < N, uniform start | PROVEN; no reason was given | Sums over all N items, N up to 33, grids that are not powers of two too: difference to the equal mixture at most 1.0e-14 | Proof 1; F1 |
| qc-02 | N sin²(πy/B) is the same for both signs (L24) | Identity | PROVEN | sin²(π − x) = sin² x | Proof 1 |
| qc-03 | M = 0 and M = N: one phase, 0 or 1/2 (L30) | Endpoints, even grid | PROVEN | None found | Proof 2 |
| qc-04 | Error at most 2π√(M(N−M))/K + π²N/K² with chance at least 8/π² and K − 1 controlled rounds (L32) | Theorem | PROVEN; SOURCE-VERIFIED; no reason was given | N = 2, 5, 7, 16, 33, all M, K = 2 to 64: never violated | Proofs 3, 4; Theorem 13 |
| qc-05 | O(1/ε) against Θ(1/ε²) samples (L32) | Worst case, fixed confidence | PROVEN | None found | Proof 5 |
| qc-06 | "Exact count and rare-mark regimes have different costs" (L32) | Statement without content | PROVEN but empty: no cost is named | Read it as a learner | F1 |
| qc-07 | Example with all items marked (L24) | Exact | PROVEN, but it is the special case with one phase, so the reader never sees two peaks or a rounded count | Worked it out | F1 |
| qc-08 | Lab numbers, 18 settings (S) | Exact distribution | PROVEN; nothing on the page said that the counts are rounded | See Lab | F3 |
| qc-09 | Guess: all marked, 8 bins, y = 4 (S10) | Computed answer | PROVEN, but L24 gave the answer | Read the page first | F2 |

## Proofs

1. Q turns the plane by 2θ. Q(|B⟩ ∓ i|G⟩) = e^{±2iθ}(|B⟩ ∓ i|G⟩). The overlaps with cos θ|B⟩ + sin θ|G⟩ are e^{±iθ}/√2. The two eigenstates are orthogonal and stay in the target, so the chances add with weights 1/2.
2. M = 0: Q|ψ⟩ = |ψ⟩. M = N: Q|ψ⟩ = −|ψ⟩, and Kφ = K/2 is on the grid. For −Q both phases move by 1/2, and N sin²(πy/K + π/2) = N − N sin²(πy/K).
3. Two nearest values. Let u in (0, 1) be the distance from Kφ to the value below it. Their chances add to f(u) = (sin²(πu)/K²)(1/sin²(πu/K) + 1/sin²(π(1−u)/K)) ≥ (sin²(πu)/π²)(1/u² + 1/(1−u)²). Put v = (2u − 1)². The right side is (8/π²) · cos²(π√v/2)(1 + v)/(1 − v)². The product formula cos(πw/2) = Π(1 − w²/(2n−1)²) with w² = v gives cos²/(1 − v)² = Π over n ≥ 2 of (1 − v/(2n−1)²)² ≥ 1 − 2v(π²/8 − 1) ≥ 1 − 0.4675v. And (1 + v)(1 − 0.4675v) ≥ 1 for 0 ≤ v ≤ 1. So f ≥ 8/π².
4. Error. The angle from y, folded to [0, π/2], is off by Δ ≤ π/K. sin²a − sin²b = sin(a − b) sin(a + b) gives at most Δ(sin 2θ + Δ). Multiply by N and use sin 2θ = 2√(M(N − M))/N.
5. √(M(N−M)) ≤ N/2, so the bound is at most N(π/K + π²/K²). K of order 1/ε is enough. For samples: the variance p(1 − p)/s gives O(1/ε²), and telling p = 1/2 from 1/2 + 2ε needs order 1/ε² samples.
6. Median. Each run is in the interval with chance above 0.81. By Chernoff's bound more than half of O(log(1/δ)) runs are, with chance at least 1 − δ. Then the median is too.
7. Relative error, classical: sample until O(1/ε²) marks are seen. This takes O(N/(ε²M)) samples on average. Exact, classical: with one untested item both values are possible, and a random hidden place gives order N tests for chance 2/3.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. "PDF" is the page number of the file. Where no printed number is given, both are the same.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| brassard-2002-amplification | https://arxiv.org/pdf/quant-ph/0005055v1 | `badedce80b0fe53e6cd93f915ce79c9680e375bb6565f83d2f572bc4114b0278` | Theorem 13, p. 21; Theorem 15, p. 22; Theorem 17, p. 24; optimal, p. 25 |
| brassard-1998-counting | https://arxiv.org/pdf/quant-ph/9805082v1 | `6ca1efb0f5801d323e604248a3f9c13b6ed3a632f12b9e0eb659366aa6941057` | Section 4, pp. 7 and 8; Theorem 5, p. 8 |
| nayak-1998-counting | https://arxiv.org/pdf/quant-ph/9804066v2 | `4c7f5b6ba43f42eeb7699c501f4e4e68824c4e5e603d8c0b86802f95f350d587` | Theorems 1.10 and 1.11, p. 5 |
| aaronson-2020-counting | https://arxiv.org/pdf/1908.10846v3 | `de8366eb47bb7d4b1f6f946ce423cfb6ce34197fcd4be87c8156123661de6b11` | Classical cost, p. 1; Theorem 1, p. 4 |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | Section 19.3, PDF p. 96, printed 88 |

## Lab

A separate script drove the pages in Chromium, on the audited site and on the new build. It compared all 18 settings: every chance, label and bar height, and one fresh measurement each with own numbers, not taken from the lab code. 0 differences above 1e-6 for chances (six digits shown) and 0.00051 for counts (three digits shown), no console error.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `quantum-counting.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `quantum-counting.test.ts`, `amplitude-audit.test.ts`. 54 changes and 98 changes of numbers: 6 were seen by no test.

A second script ran each of these 6 over all 18 settings of the lab: every step, text and number, the Guess, refused inputs, and 9054 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 18 settings and 9054 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 1 of 4 in `quantum-counting.test.ts`, 1 of 4 in `amplitude-audit.test.ts`.

On the audited S the new Guess test fails, and the test of the 18 settings passes.

## Findings

- F1, P2, L24, L30, L32: no reason for the two phases and for the error bound, qc-06, qc-07, two letters (B and K) for the grid, nothing on repeats, rounding, the sign of Q under a control, the lower bound, or methods without the Fourier transform. Fixed in 6c1bd735412f2a21759b2fb0a30765414b437b1f; a wide table became a list in b8daffed8d6e141461643a47f8061cdfe13f7b2c.
- F2, P2, L24, S10: qc-09. New Guess: four of 16 marked, four phase bits. Fixed in 6c1bd735412f2a21759b2fb0a30765414b437b1f.
- F3, P2, S: nothing said that the counts are rounded. First a "≈" went into each label (6c1bd735412f2a21759b2fb0a30765414b437b1f). The labels are plain numbers again since 32e6f945, and the note in the lab says that they are rounded to three decimal places. `algorithms-round3-b5.test.ts` is unchanged against main. `amplitude-audit.test.ts` keeps its tolerances and now also checks that each count has exactly three decimals.
- F4, P3, `docs/references.md`: the 1998 link opens at the theorem, and the 2002 paper is a reader link too. Fixed in 5c71279d34a19f0b4dbc64480a3cc6ffcb9296b0.
- F5, P3, P (shared by six lessons): rounded chances had no "≈", and the note spoke of Monte Carlo means and option values on this page too. Fixed in P by ticket #662. Its note now says the rounding, so the paragraph above the lab no longer says it too (129ca7dd2c5aed4bcd1f66b43c5704438e88f3e9). Checked again in Chromium, all 18 settings, 336 chances: "≈" stands exactly where the shown chance differs from the exact one, and each count is right to three decimals.
- F6, P2, engineer: Brassard, Høyer and Tapp (1998) stood under "Without the Fourier transform", but their method uses it. Moved to the paragraph on the error. Fixed in ac9219ce02fe2f3b0beb69450c26b0584d493007.
- F7, P3, engineer: the angle bound was false as written when the reading passes 0. Example: the phase 1 − θ/π just below 1 and y = 0 gave the angle π. The angle is now taken up to sign and multiples of π. The final bound is the same. Fixed in ac9219ce02fe2f3b0beb69450c26b0584d493007.
- F8, P3, student: 16 × 0.080 is 1.28, not 1.29. Now 16 × 0.0804 ≈ 1.29. Fixed in ac9219ce02fe2f3b0beb69450c26b0584d493007.

The strongest attack that failed: the bounds of Theorem 13 with its k = 1, 2, 3 against exact sums. The smallest margin over the promised chance was 0.00099, at N = 7, M = 5, K = 64.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Journal versions. The free copies above were read.
- The proofs of the lower bound of Nayak and Wu and of Theorem 1 of Aaronson and Rall were not checked step by step.

## Changed claims, 2026-12-25, revision b6d283304a4724cd3e773330908fce12b71a24e1

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| qc-10 | \|g±⟩ = (\|B⟩ ∓ i\|G⟩)/√2 and the start state in them | PROVEN | Proof 1 |
| qc-11 | −Q under a control gives N − M | PROVEN | Proof 2 |
| qc-12 | N = 16, M = 1, K = 16: 1.29, 0.61, about 77% | PROVEN | 0.7705; test |
| qc-13 | Median of O(log(1/δ)) runs | PROVEN | Proof 6 |
| qc-14 | No smaller order than 1/ε for ε ≥ 1/(2N) | SOURCE-VERIFIED | Nayak and Wu, Theorem 1.11 |
| qc-15 | Error εM: O(√(N/M)/ε) on average; classical O(N/(ε²M)) samples | SOURCE-VERIFIED; PROVEN for the samples | Theorem 15; Proof 7 |
| qc-16 | Exact M: Θ(√((M+1)(N−M+1))) on average; classical Θ(N) | SOURCE-VERIFIED; PROVEN for the classical part | Theorem 17 and p. 25; Proof 7 |
| qc-17 | The order of qc-15 without the Fourier transform and without controlled Q | SOURCE-VERIFIED | Aaronson and Rall, Theorem 1 |
| qc-18 | Guess: about 4.9 | PROVEN | Bins 3 and 13 are the two most likely; test |
| qc-19 | Labels are plain numbers with three decimals, and the note in the lab says so | PROVEN | Test, all labels |
| qc-20 | K here is the M of the phase estimation lesson | Notation | Both pages define it as 2^t |
| qc-11 and the error bound | Second check with other code: N = 3, 6, 10, 16, 21, 64, all M, K = 3, 4, 8, 12, 16, 32 | PROVEN | Least chance inside the bound 0.8140, above 8/π² = 0.8106. −Q gives the chances of N − M marked items for every even K |
| qc-21 | The method with a Fourier transform is from Brassard, Høyer and Tapp (1998) | SOURCE-VERIFIED | PDF p. 8: algorithm Count, step 4 applies F_P, and Theorem 5 gives the bound for M ≤ N/2 |
| qc-22 | θ̃ = ±πy/K plus a multiple of π is off by at most π/K for the two next values on the circle | PROVEN | sin² is even and has period π. Own check with ae-25: 98952 readings, 0 outside; the old wording fails for 24733 of them |
| qc-23 | 16 × 0.0804 ≈ 1.29 | PROVEN | 1.2864; exact 1.28689 |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the error bounds for k = 1 to 5 against exact sums. All 18 settings of the lab were computed again.
