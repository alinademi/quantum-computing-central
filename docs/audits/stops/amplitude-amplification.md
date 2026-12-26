# amplitude-amplification: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 09](../batch-09.md). Its text was read only after the attack on the math and the lab checks.

L = `src/content/stops/amplitude-amplification.mdx`, S = `src/lib/sims/amplitude-amplification.ts`, C = `src/components/tools/GroverRotation.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| aa-01 | Q = A(2\|0⟩⟨0\| − I)A†(I − 2Π) turns by 2θ (L30) | Theorem, A unitary, 0 < p < 1 | PROVEN; no reason was given | Random complex A, dimension 2 to 7, Π of any rank, 693 cases: difference at most 2.8e-14. Same operator as −A S₀ A⁻¹ S_χ in Brassard and others | Proof 1 |
| aa-02 | p = 0 stays 0, p = 1 stays 1 (L30) | Endpoints | PROVEN | None found | Proof 3 |
| aa-03 | Known p ≤ 1/2: chance at least 1 − p; p > 1/2: no round needed (L32) | Theorem | PROVEN; SOURCE-VERIFIED | p from 0 to 1 | Proof 2; Theorem 2 |
| aa-04 | Expected O(1/√p) also for unknown p > 0 (L3, L32) | Theorem, results can be checked | PROVEN in its order; SOURCE-VERIFIED | Boyer schedule, own sums | Theorem 3; Proof 3 in `grover.md` |
| aa-05 | "not ... an arbitrary classical algorithm speedup" (L32) | Limit of the claim | FALSE as it reads. A classical random method with a check can be made reversible and used as A | Took a random guess as A: this is Grover's search | F1 |
| aa-06 | p = 1/2 stays at 1/2 (L16, L24) | Exact | PROVEN | sin²((2j+1)·45°) = 1/2 | Proof 1 |
| aa-07 | Needs A, its inverse and a coherent test (L30) | Condition | PROVEN as used; that the gain needs the inverse was not said | Looked for a way without the inverse | F1 |
| aa-08 | Lab numbers, 42 settings (S, C) | Exact rounds | PROVEN; rounded values had no "≈" | See Lab | Fixed with `grover` F4 |
| aa-09 | Guess: p = 1/4, one round, 100% (S20) | Computed answer | PROVEN, but L24 gave the answer | Read the page first | F2 |

## Proofs

1. Two mirrors. In the plane of |B⟩ and |G⟩ the flip of the good part sends the angle α to −α. 2|ψ⟩⟨ψ| − I keeps |ψ⟩, which is at the angle θ, and sends −α to 2θ + α. So each round adds 2θ. The start is θ. The chance is the square of the sine.
2. Rounds. Let x = π/(4θ) and k = ⌊x⌋. Then |k − (x − 1/2)| ≤ 1/2, so |(2k + 1)θ − π/2| = 2θ|k − (x − 1/2)| ≤ θ, and the chance is at least cos²θ. θ ≥ sin θ gives k ≤ π/(4 sin θ).
   Here |B⟩ and |G⟩ are the normalized parts of A|0⟩, and |ψ⟩ = A|0⟩. A(2|0⟩⟨0| − I)A† = 2|ψ⟩⟨ψ| − I. The good part keeps its direction |G⟩, so ratios inside it stay.
3. p = 0: Π|ψ⟩ = 0, both mirrors keep |ψ⟩. p = 1: the first mirror gives −|ψ⟩, the second keeps it.
4. One try costs 2k + 1 uses and works with chance at least max(p, 1 − p) ≥ 1/2. So r tries fail with chance at most 2^(−r), and the mean number of tries is at most 2.
5. Certainty. k = ⌈π/(4θ) − 1/2⌉ gives (2k + 1)θ ≥ π/2, so θ' = π/(4k + 2) ≤ θ. The extra qubit makes the good chance sin²θ', and (2k + 1)θ' = π/2.
6. π/3 rule. With e^{iπ/3} on both marks, the bad chance ε becomes ε³ (direct 2 × 2 product). i steps inside each other use 3^i runs and give ε^(3^i). For ε = 1 − p, a fixed small failure needs a number of runs of order 1/p.
7. Oblivious. For each |φ⟩ the state moves in the plane of |0⟩V|φ⟩ and |Φ⊥⟩. The second mirror acts on the helper only. That it is a mirror at the start state in this plane uses that V is unitary and θ is the same for all |φ⟩ (Lemmas 3.6 and 3.7).

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. "PDF" is the page number of the file. Where no printed number is given, both are the same.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| brassard-2002-amplification | https://arxiv.org/pdf/quant-ph/0005055v1 | `badedce80b0fe53e6cd93f915ce79c9680e375bb6565f83d2f572bc4114b0278` | Eqs. (4) to (8), pp. 6 and 7; Theorem 2, p. 7; Theorem 3, p. 8; Theorem 4 and its method, pp. 10 and 11 |
| grover-2005-fixed | https://arxiv.org/pdf/quant-ph/0503205v1 | `2ec4612be55f2cdad57f5bbc77cd2d32503943c9044bf60001b6f4751a299b0c` | ε to ε³, pp. 3 and 4; repeated use, p. 5 |
| yoder-2014-fixed | https://arxiv.org/pdf/1409.3305v2 | `82e0a88496d56ab79338abb202e99b678210ed367d6e7c99ab719a8c87055c50` | Eqs. (1) to (3), pp. 1 and 2 |
| berry-2013-sparse | https://arxiv.org/pdf/1312.1414v2 | `da0ac5da54a59315d2a00a7172063c0a260378a65963fbc9229f49a7ab7ce3a7` | Lemmas 3.6 and 3.7, p. 9 |
| tang-2025-inverses | https://arxiv.org/pdf/2507.23787v2 | `133db0a05e1dc62cf0399a604303eb62eee51a5f8c7e0992bcf49ac96c9b3014` | Preprint. Problem 1.1, p. 1; Theorems 1.4 and 1.5, p. 3. Its a is an amplitude, so a² is our p |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Section 7.3, PDF p. 68 |
| lin-2022-notes | https://arxiv.org/pdf/2201.08309v1 | `34e28d251c2e1104d4c733deac4beeb1a6aeac656c3520484eaeff6b49162564` | Section 2.3, PDF p. 33 |

A slip in Brassard and others, Eq. (9), p. 9: the bound ½(1 − 1/(2M√a)) fails for M = 1 and a near 3/4, where the chance is near 0. The direct sum gives ½(1 − 1/(M√a)). Theorem 3 is not affected, and the lesson does not use this bound.

## Lab

A separate script drove the pages in Chromium, on the audited site and on the new build. It compared all 42 settings of this lab: both amplitudes, every chance, the arrow and the plotted points with own numbers, not taken from the lab code. 0 differences above 6e-6 (the page shows five digits), no console error.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `amplitude-amplification.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `amplitude-amplification.test.ts`, `amplitude-audit.test.ts`, `algorithms-round3-b1.test.ts`. 79 changes and 120 changes of numbers: 7 were seen by no test. The script made 114 of these 120; the six of .06, .8 and .01 (last digit up or down) were made by hand, and three of them are unseen, all in the Guess: .06 to .07, .06 to .05 and .01 to .02.

A second script ran each of these 7 over all 42 settings of the lab: every step, text and number, the Guess, refused inputs, and 90540 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 42 settings and 90540 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 1 of 3 in `amplitude-amplification.test.ts`, 1 of 4 in `amplitude-audit.test.ts`.

On the audited S the new Guess test fails and the test of the 42 settings passes.

## Findings

- F1, P2, L24, L30, L32: the rotation had no reason; the exact version, the fixed-point versions, the oblivious version and the need for the inverse were missing; aa-05. Fixed in 4938dc8ff3fd29e79f2fcfd786e3fbe00daaa578.
- F2, P2, L24, S20: aa-09. New Guess: chance 0.01, five rounds. Fixed in 4938dc8ff3fd29e79f2fcfd786e3fbe00daaa578.
- F3, P3, `docs/references.md`: two reader links open at the section now. Fixed in 5c71279d34a19f0b4dbc64480a3cc6ffcb9296b0.
- F4, P2, kid: one example, but not how the number of rounds grows. Added. Fixed in fd5e4f81fe4e23898466482976621f80dd5def75.

The strongest attack that failed: random A with complex numbers and a good space of more than one dimension, to find a chance that is not sin²((2j+1)θ).

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Journal versions. The free copies above were read.
- The proof of Theorem 1.4 of Tang and Wright was not checked step by step. The lesson calls it a preprint.
- The optimal phases of Yoder, Low and Chuang were checked by numbers against their formula (difference at most 1.1e-14), not proved again.

## Changed claims, 2026-12-25, revision b6d283304a4724cd3e773330908fce12b71a24e1

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| aa-10 | P_k ≥ max(p, 1 − p) with 2k + 1 ≤ π/(2√p) + 1 uses | PROVEN; SOURCE-VERIFIED | Proof 2; Theorem 2 |
| aa-11 | r checked tries fail with chance at most 2^(−r); expected O(1/√p) uses | PROVEN | Proof 4 |
| aa-12 | No smaller order than 1/√p for all such problems | PROVEN | Search is a case, `grover.md`, Proof 5 |
| aa-13 | Certainty for known p | PROVEN; SOURCE-VERIFIED | Proof 5; Theorem 4 |
| aa-14 | Unknown p: expected Θ(1/√p); forever for p = 0 | SOURCE-VERIFIED | Theorem 3 |
| aa-15 | π/3 phases: ε to ε³ with three uses, ε^q with q uses; the square root is lost | PROVEN; SOURCE-VERIFIED | Proof 6; pp. 3 to 5 |
| aa-16 | p ≥ w: failure at most δ² after O(log(2/δ)/√w) uses | SOURCE-VERIFIED | Eq. (3), p. 2 |
| aa-17 | Oblivious version and its condition | PROVEN; SOURCE-VERIFIED | Proof 7; Lemma 3.6 |
| aa-18 | Without A†: Ω(min(d, 1/p)) uses for some A | SOURCE-VERIFIED in a preprint | Theorem 1.4 |
| aa-19 | p = 1/10: two rounds, about 92° and 99.9%. p = 1/100: seven rounds, 15 runs | PROVEN | 0.99856 and 0.99534; test |
| aa-20 | Guess: about 80% | PROVEN | 0.7957; test |
| aa-21 | Student: bad part to the right, good part up, sin²θ = p | PROVEN | Definition of θ |
| aa-13, aa-15, aa-17 | Second check with other code | PROVEN | Extra qubit: 36 random circuits, chance 1 up to 5.2e-15. Phases of π/3: ε, ε³, ε⁹ on the same circuits. Oblivious version: 9 random cases, 1 to 4 rounds, gap 7.6e-15 |
| aa-22 | Kid: parts a hundred times rarer need about ten times more rounds | PROVEN | Best rounds: 7 for p = 0.01, 78 for p = 0.0001; Scope line of the curriculum against each level |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the rotation and the exact version. All 42 settings of the lab were computed again.
