# amplitude-estimation: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 09](../batch-09.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/amplitude-estimation.mdx`, S = `src/lib/sims/amplitude-estimation.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ae-01 | One additive error ε at fixed confidence: O(1/ε) coherent queries against Θ(1/ε²) independent samples, worst case (L3, L30) | Theorem; coherent A, A† and the test; ε at most 1/4 for the lower bounds | PROVEN; SOURCE-VERIFIED. No lower bound for the quantum side was given | Looked for a p and a grid that needs more: M = 4/ε is enough for ε = 0.3, 0.1, 0.01, 0.001 | Proofs 2, 4, 5; Corollary 1.12 of Nayak and Wu; F1 |
| ae-02 | The gain is quadratic, not exponential (L6) | Limit of the claim, black box | PROVEN | Same as ae-01 | Proof 5 |
| ae-03 | A ten times smaller error needs a hundred times more trials or ten times more rounds (L16) | Scaling | PROVEN | None found | ae-01 |
| ae-04 | It cannot work from ordinary samples (L16) | Limit | PROVEN for samples alone; the need for A† had no source | Read the 2025 preprint on forward-only access | Proof 5; Theorem 1.5 of Tang and Wright; F1 |
| ae-05 | The positive phase is θ/π; y/M gives sin²(πy/M); the other phase gives the same (L24) | Theorem, Q with the sign of the lesson before | PROVEN, but no reason was given. With −Q the same rule gives 1 − p | Ran −Q: every chance is that of 1 − p | Proof 1; F1 |
| ae-06 | p = 1/2, M = 8: only 2 and 6, both 1/2 (L24) | Example | PROVEN, but it is the answer of the Guess | Read the page before the Guess | F2 |
| ae-07 | Error of order 1/M with constant chance and order M queries (L24) | Theorem | PROVEN | See ae-08 | Proof 2 |
| ae-08 | Error at most 2π√(p(1−p))/M + π²/M² with chance at least 8/π² (L30) | Theorem, M ≥ 1 grid values, M − 1 uses of Q | PROVEN; SOURCE-VERIFIED; the page gave no reason, no case k ≥ 2 and linked the abstract | 467 values of p, 24 sizes M from 1 to 128, k = 1, 2, 3, 4, 6, 9: no failure. Smallest margin for k = 1: 0.00023 | Proof 2; Theorem 12 of Brassard and others, p. 19; F1 |
| ae-09 | p = 0, and p = 1 on an even grid, are exact (L30) | Theorem | PROVEN | p = 1 with M = 3 has mean 2/3, so "even" is needed | Proof 1 |
| ae-10 | M − 1 uses of Q, each with controlled preparation and inversion, and the first preparation (L30) | Count | FALSE for "controlled preparation, inversion": a control on the two reflections is enough. The count M − 1 is PROVEN | With both reflections off, A and A† cancel | Proof 1; F1 |
| ae-11 | Lab numbers, 72 settings (S) | Exact distribution | PROVEN; rounded labels and chances had no mark | See Lab | Lab; F3 |
| ae-12 | Guess: p = 0.5 with 3 bits gives 2 and 6 (S line 13) | Computed answer | PROVEN, but the student text gives it | Read the page first | F2 |
| ae-13 | Averages, versions without a Fourier transform and repeats: not on the page | Scope | FALSE as complete coverage | Asked what a reader needs for "to error e with about 1/e queries" | F1 |

## Proofs

θ is in [0, π/2] with sin²θ = p, and M is the number of grid values.

1. In the plane of |B⟩ and |G⟩, Q = A(2|0⟩⟨0| − I)A†(I − 2Π) is a product of two reflections, a rotation by 2θ. A rotation by α has the eigenstates (|B⟩ ∓ i|G⟩)/√2 with eigenvalues e^(±iα). A|0⟩ = cos θ|B⟩ + sin θ|G⟩ has the amplitudes e^(±iθ)/√2 on them. They are orthogonal, so the chances of the two phases add with weight 1/2. sin²(π(M − y)/M) = sin²(πy/M). For p = 0 the phase is 0; for p = 1 it is 1/2, which is on the grid if M is even. −Q adds 1/2 to the phase, and sin²(x + π/2) = 1 − sin²x. If the controls of the two reflections are off, A A† = I is left. So the control on A itself is not needed.
2. Let x in (0, 1) be the distance to the grid value below, in steps. M sin(πx/M) ≤ πx, so the two neighbours have a chance of at least sin²(πx)/π² · (1/x² + 1/(1 − x)²). With v = 2x − 1 this is at least 8/π² if (1 + v²)cos²(πv/2) ≥ (1 − v²)². The product for the cosine gives cos(πv/2) = (1 − v²)Π(1 − v²/(2j − 1)²), j ≥ 2, which is at least (1 − v²)(1 − v²(π²/8 − 1)). So it is enough that (1 + w)(1 − cw)² ≥ 1 for w = v² in [0, 1] and c = π²/8 − 1 ≈ 0.2337. The left side is at least (1 + w)(1 − 2cw) = 1 + w(1 − 2c − 2cw) ≥ 1 + w(1 − 4c) ≥ 1. If M = 1 or 2, all outcomes are neighbours. For k ≥ 2 the tail bound of the phase-estimation lesson gives a chance above 1 − 1/(2k − 1). If the angle is off by Δ ≤ kπ/M, then |sin²(θ + Δ) − sin²θ| = |sin Δ sin(2θ + Δ)| ≤ Δ(sin 2θ + Δ), and sin 2θ = 2√(p(1 − p)). With M ≥ 4/ε and k = 1 the bound is at most πε/4 + π²ε²/16, which is at most ε if ε ≤ 16(1 − π/4)/π² ≈ 0.348.
3. If more than half of the values lie in an interval, the median does too. One run is good with chance at least 0.81, so by Chernoff's bound the chance that half of n runs fail falls exponentially in n.
4. With M of order 1/(ε√p₀) both terms of the bound are of order εp for p ≥ p₀. For n independent runs, Chebyshev's bound gives failure at most (1 − p)/(nε²p), so n of order 1/(ε²p₀) is enough; for error ε, n = 3/(4ε²) gives failure at most 1/3.
5. Classical lower bound: p = 1/2 ± ε. A method with error below ε tells them apart. The relative entropy between the two coins is at most 9ε² per run for ε ≤ 1/4, so by Pinsker's bound the number of runs is Ω(1/ε²). Quantum: a list of n bits with mean p is the case A = uniform superposition and one lookup. Corollary 1.12 of Nayak and Wu gives Ω(1/ε) lookups for n large enough, and A, A† and the test use a constant number of lookups each.
6. The state Σ√q_x|x⟩(√(1 − v(x))|0⟩ + √v(x)|1⟩) gives 1 with chance Σq_x v(x).
7. A run is always right only if both possible readings stand for p. If Mθ/π is not a whole number, at least two values with different estimates have a positive chance. θ = π/4 is on every grid with M a multiple of 4. For p = 1/4, θ/π = 1/6. For p = 0.8, cos 2θ = −3/5, so 2θ is no rational part of a turn (Niven's theorem).

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| brassard-2002-amplification | https://arxiv.org/pdf/quant-ph/0005055v1 | `badedce80b0fe53e6cd93f915ce79c9680e375bb6565f83d2f572bc4114b0278` | PDF = printed: Theorem 11 p. 17; algorithm p. 18; Theorem 12 p. 19 |
| nayak-1998-counting | https://arxiv.org/pdf/quant-ph/9804066v2 | `4c7f5b6ba43f42eeb7699c501f4e4e68824c4e5e603d8c0b86802f95f350d587` | Theorem 1.11 and Corollary 1.12, p. 5 and p. 12 |
| montanaro-2015-montecarlo | https://arxiv.org/pdf/1504.06987v3 | `361ac540aeba94c89ad19bbd1c122c3a46e43b073522e155653dfb055e76c616` | Theorems 2 and 3 p. 8; Algorithm 3 p. 11 and 12; Theorem 5 p. 12 |
| suzuki-2020-amplitude | https://arxiv.org/pdf/1904.10246v2 | `5a08604d78edc92b2ac1e4989dcdd91a61e988f75501ef86d5e79ed3381eeea0` | pp. 11 and 12: a rigorous proof is left for later work |
| aaronson-2020-counting | https://arxiv.org/pdf/1908.10846v3 | `de8366eb47bb7d4b1f6f946ce423cfb6ce34197fcd4be87c8156123661de6b11` | Theorem 3, p. 11 |
| grinko-2021-iterative | https://arxiv.org/pdf/1912.05559v3 | `6974b27a44a38e1223ebaabc86a8be723e7f04d5494d40d73859b12f759ba6a1` | Theorem 1, pp. 3 and 4, Eq. (9) |
| giurgica-tiron-2020-lowdepth | https://arxiv.org/pdf/2012.03348v1 | `0d1e8883afe3b0a60c59d639dfced201a179d4fb76f5a3aab594c9cf81d4f088` | pp. 3 to 5 |
| tang-2025-inverses (preprint) | https://arxiv.org/pdf/2507.23787v2 | `133db0a05e1dc62cf0399a604303eb62eee51a5f8c7e0992bcf49ac96c9b3014` | Theorem 1.5, p. 3 |
| lin-2022-notes | https://arxiv.org/pdf/2201.08309v1 | `34e28d251c2e1104d4c733deac4beeb1a6aeac656c3520484eaeff6b49162564` | Section 4.2, PDF p. 57 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | Section 14.2, PDF p. 256 |

A search of arXiv on 2026-12-25 for newer work on amplitude estimation found nothing against these claims.

## Lab

A separate script drove the page in Chromium: all 72 settings with 2160 chances, bar heights, labels, the status text and one fresh measurement each. The expected values are direct Fourier sums of a 2 by 2 rotation in Python. 0 differences above 1e-6 and no console error, on the audited page and on the new one.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `amplitude-estimation.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `amplitude-estimation.test.ts`, `amplitude-audit.test.ts`. 80 changes and 114 changes of numbers: 9 were seen by no test.

A second script ran each of these 9 over all 72 settings of the lab: every step, text and number, the Guess, refused inputs, and 36216 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 72 settings and 36216 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 2 of 4 in `amplitude-estimation.test.ts`, 1 of 4 in `amplitude-audit.test.ts`.

## Findings

- F1, P2, L16, L22, L24, L30: Scope items without what a reader needs: the reason for the phases and the bound, larger k, repeats and the median, a count of uses, the lower bound, relative error, means, methods without a Fourier transform and which of them have a proof, the need for A† and depth. "Controlled preparation, inversion" was wrong. The kid text used "coherent circuit" with no picture. Fixed in 38452f5920082ebfb6e0cb3d615e2c02f4faa9bb.
- F2, P2, L24 and S lines 11 to 13: ae-06, ae-12. New Guess: which true probability is always estimated exactly. Fixed in 38452f5920082ebfb6e0cb3d615e2c02f4faa9bb.
- F3, P3, S line 9: a rounded chance in the status line now carries "≈", and in the list too since ticket #662 changed the shared phase grid. The labels stay plain numbers, and the note in the lab says that they are rounded to four decimal places. The text above the lab no longer says it too. Fixed in 38452f5920082ebfb6e0cb3d615e2c02f4faa9bb and 129ca7dd2c5aed4bcd1f66b43c5704438e88f3e9. Checked again in Chromium, all 72 settings, 2160 chances: "≈" stands exactly where the shown chance differs from the exact one.
- F4, P3, `docs/references.md`: three links open at the page. Fixed in 2899a6db8f746cf0748d34a458f41bb1ccf4a7c3.
- F5, P3, engineer: the angle bound was false as written when a reading passes 0. The angle is now taken up to sign and multiples of π. The final bound is the same. Fixed in 0abbbd76549c20b3c10ff157924963e6250bca8c.

The strongest attack that failed: values of p from 1e-9 to 1 − 1e-9 and M from 1 to 128, to find an error above the bound more often than Theorem 12 allows.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The proof of the lower bounds of Nayak and Wu and of Tang and Wright, and the proofs of the QFT-free methods, were not redone; the statements were read at the source.

## Changed claims, 2026-12-25, revision b6d283304a4724cd3e773330908fce12b71a24e1

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ae-14 | Eigenstates, phases θ/π and 1 − θ/π, weights 1/2, reading odds as the mean of two kernels | PROVEN | Proof 1 |
| ae-15 | k ≥ 2: chance more than 1 − 1/(2k − 1); the source has 1 − 1/(2(k − 1)) | PROVEN; SOURCE-VERIFIED | Proof 2; Theorem 12 |
| ae-16 | Median of O(log(1/δ)) runs; it fails only if at least half of the runs fail | PROVEN | Proof 3 |
| ae-17 | 2M − 1 uses of A and A†; M ≥ 4/ε is enough for ε ≤ 1/3 | PROVEN | Proofs 1 and 2 |
| ae-18 | Relative error: O(1/(ε√p₀)) uses and O(1/(ε²p₀)) runs | PROVEN | Proof 4 |
| ae-19 | Mean of v in [0, 1]; bounded variance: order σ/ε for ε < 4σ, up to logarithms | PROVEN; SOURCE-VERIFIED | Proof 6; Montanaro, Theorem 5 and Algorithm 3, pp. 11 and 12 |
| ae-20 | Suzuki and others: numerical evidence, no proof. Aaronson and Rall, Theorem 3, and Grinko and others, Theorem 1: proofs, with the counts on the page | SOURCE-VERIFIED | Manifest |
| ae-21 | Forward A only: Ω(min(d, 1/ε²)), preprint | SOURCE-VERIFIED | Tang and Wright, Theorem 1.5, p. 3 |
| ae-22 | At most D rounds in a row: known methods need order 1/(Dε²) | SOURCE-VERIFIED | Giurgica-Tiron and others, p. 4 |
| ae-23 | p = 0.1: θ ≈ 18.4°, M = 8 gives 1 or 7 in about 91% and sin²(22.5°) ≈ 0.146; M = 64: about 0.113 | PROVEN | Test |
| ae-24 | Guess: only 0.5 is always right on the four grids | PROVEN | Proof 7; test |
| ae-25 | θ̃ = ±πy/M plus a multiple of π is off by at most kπ/M | PROVEN | sin² is even and has period π. Own check: M = 4, 8, 16, 32, 64, p = 1/400 to 399/400, both phases, every y: 98952 readings, 0 outside this bound or the bound on p; the old wording fails for 24733 of them |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the error bounds for k = 1 to 5 against exact sums. All 72 settings of the lab were computed again.
