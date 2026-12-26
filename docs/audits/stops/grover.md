# grover: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the lab checks.

L = `src/content/stops/grover.mdx`, S = `src/lib/sims/grover.ts`, C = `src/components/tools/GroverRotation.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| gr-01 | A round turns the state by 2θ; chance sin²((2j+1)θ) (L31) | Theorem, 0 < M < N | PROVEN; no reason was given | Exact fractions, N = 1 to 40, all M, 0 to 9 rounds, 8,600 cases: difference at most 6.6e-15 | Proof 1; F1 |
| gr-02 | Nearest integer to π/(4θ) − 1/2 is a good number of rounds (L31) | Theorem, known M | PROVEN; what "good" means was not said | N up to 299, all M: chance never below 1 − M/N | Proof 2; F1 |
| gr-03 | Eight items, one marked, two rounds: roughly 95%; a third round is worse (L25) | Exact values 121/128 and 169/512 | PROVEN | Exact fractions | Test |
| gr-04 | Ω(√(N/M)) quantum queries, Θ(N/M) classical, bounded error, few marks (L31) | Lower bound, worst case | PROVEN; SOURCE-VERIFIED in Zalka and in Bennett and others | Looked for a way around it with several marks | Proofs 4, 5 |
| gr-05 | "See Grover (1996)" for the lower bound (L31) | Attribution | FALSE. That paper gives the algorithm; it only quotes the lower bound | Read the paper | F2 |
| gr-06 | About √(N/M) calls are enough "with a suitable schedule" (L25) | Upper bound | PROVEN, but known and unknown M were not told apart | M unknown: a fixed number of rounds can end near 0 | Proof 3; F1 |
| gr-07 | M = 0 and M = N (L31) | Endpoints | PROVEN | None found | Proof 1 |
| gr-08 | Hadamard gates give equal amplitudes for three bits (L23) | N a power of two | PROVEN | None found | Definition |
| gr-09 | Lab numbers, 72 settings (S, C) | Exact rounds | PROVEN; rounded values had no "≈" (C34) | See Lab | F4 |
| gr-10 | Guess: one of eight, two rounds, 95% (S8) | Computed answer | PROVEN, but L25 and the first lab status gave the answer | Read the page first | F3 |

## Proofs

1. Two mirrors. In the plane of |B⟩ and |G⟩ the flip of the good part sends the angle α to −α. 2|ψ⟩⟨ψ| − I keeps |ψ⟩, which is at the angle θ, and sends −α to 2θ + α. So each round adds 2θ. The start is θ. The chance is the square of the sine.
2. Rounds. Let x = π/(4θ) and k = ⌊x⌋. Then |k − (x − 1/2)| ≤ 1/2, so |(2k + 1)θ − π/2| = 2θ|k − (x − 1/2)| ≤ θ, and the chance is at least cos²θ. θ ≥ sin θ gives k ≤ π/(4 sin θ).
3. Unknown M. The mean of sin²((2j + 1)θ) over j = 0, ..., m − 1 is 1/2 − sin(4mθ)/(4m sin 2θ), from the sum of cos((4j + 2)θ). For m ≥ m₀ = 1/sin 2θ it is at least 1/4. Let m grow by 6/5 up to √N. For M ≤ 3N/4, m₀ ≤ √(N/M) ≤ √N. A try uses less than m/2 rounds on average. Tries with m < m₀ cost less than m₀/2 · (1 + 5/6 + ...) = 3m₀. Later tries cost less than (m₀/2)(6/5) Σ (6/5 · 3/4)^u = 6m₀. So fewer than 9√(N/M) rounds are expected.
4. One mark, T queries. Zalka, and Dohotaru and Høyer, Theorem 9: T ≥ (Θ_T − Θ)/(2Θ), where sin²Θ = 1/N and sin²Θ_T is the success. So the success is at most sin²((2T + 1)Θ) while (2T + 1)Θ ≤ π/2. By Proof 1 Grover's algorithm has this value.
5. M marks. Take a list of r = ⌊N/M⌋ items with one mark. Copy each item M times and add N − rM unmarked items. One query to the long list is one query to the short one. A marked copy gives the marked item. So Proof 4 holds with r items. For success 2/3 this gives T of order √r.
6. Classical. In a random order the first of M marks has the mean place (N + 1)/(M + 1). For the lower bound put the marks at random: T tests and a guess find a mark with chance at most (T + 1)M/N.
7. D = H^{⊗n}(2|0ⁿ⟩⟨0ⁿ| − I)H^{⊗n} because H^{⊗n}|0ⁿ⟩ = |ψ⟩. The middle part is, up to a sign for the whole state, a phase flip with n − 1 controls: O(n) gates with helper qubits.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. "PDF" is the page number of the file. Where no printed number is given, both are the same.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| grover-1996-search | https://arxiv.org/pdf/quant-ph/9605043v3 | `630528f5297271288797900dffc9ae2a8e14854759b54d87f6bb7b75c5b770db` | Lower bound quoted, pp. 1 and 2; algorithm in section 3, p. 3; Theorem 3, pp. 5 and 6 |
| boyer-1996-bounds | https://arxiv.org/pdf/quant-ph/9605034v1 | `badd64e3db8079ee2428fc9f869e202d584412b0a003be64464437019d252fde` | M = N/4, p. 3; Lemma 2, p. 3; Theorem 3, p. 4; Theorems 7 and 8, p. 7 |
| zalka-1999-optimal | https://arxiv.org/pdf/quant-ph/9711070v2 | `5a65281cdca1eba79185adf9d5833243cba899270fb9a3b8b497dff171e1d169` | Section 3, pp. 6 to 8; section 4 on parallel search, pp. 8 to 10 |
| dohotaru-2008-exact | https://arxiv.org/pdf/0810.3647v1 | `3d6ea65a94ad428b0a80c7ba74218f63bd6b23a57dfe2f7c473d0d2d40fc8904` | Theorem 9, p. 6 |
| bennett-1997-strengths | https://arxiv.org/pdf/quant-ph/9701001v1 | `7ade70e376984bcf3ee1770cd3b7670633d02d24afa680039b9058c2e1f8c76e` | Section 3, Theorem 3.3 to Theorem 3.5, pp. 7 and 8 |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description | `1a8bd0df0bae986810e5fb5415b0b14b5d744b3c8c0ae80a2cf5729375396f4c` | Description of the algorithm; phase query gates; application to search |

One step in the proof of Theorem 3 of Boyer and others, p. 4, is too short. The printed sum for the late tries counts only the rounds of the last try. With all tries it is 6m₀, not 3/2 m₀, so the proof gives 9m₀ and not 9/2 m₀. The order √(N/M) stands. In own sums (N to 199 with all M ≤ 3N/4, and chosen sizes up to 10⁶) the mean was at most 1.422 √(N/M), so no counterexample to 9/2 was found. The lesson states only the order.

## Lab

A separate script drove the pages in Chromium, on the audited site and on the new build. It compared all 72 settings of this lab: both amplitudes, every chance, the arrow and the plotted points with own numbers, not taken from the lab code. 0 differences above 6e-6 (the page shows five digits), no console error.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `grover.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `grover.test.ts`, `batch08-group5.test.ts`. On the code with the refusals (b6d28330): 48 changes, 0 unseen, and 90 changes of numbers, 6 unseen. The script made 86 of these 90; the four of .5 and .25 (last digit up or down) were made by hand. The 6 are all in the Guess: line 9, rounds 2 to 3 and `.at(-1)` to `.at(-0)`; line 10, in the list [1, .5, .25], 1 to 2, 1 to 0, .5 to .6 and .5 to .4.

A second script ran each of these 6 over all 72 settings of the lab: every step, text and number, the Guess, refused inputs, and 217296 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 72 settings and 217296 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 1 of 4 in `grover.test.ts`.

The same two scripts ran on the text file `grover-rotation-text.ts` with the tests of both labs that use it: 60 changes and 40 changes of numbers. Two of them (the tolerance 1e-12 and the sign of zero) were seen by no test, so a test was added. The 8 that are left changed nothing over the 114 settings of both labs and 20011 other numbers. On `grover-checks.ts`, which only the tests use: 52 and 30 changes, 5 unseen, 1 runs forever. The 5 changed nothing over 152 pairs of N and M.

On the audited S the new Guess test fails and the test of the 72 settings passes. The "≈" was not in the audited C.

## Findings

- F1, P2, L23, L25, L31: the rotation had no reason, no round was worked out, and nothing was said on an unknown M, on M = N/4, N/2 or more, or on the largest number of rounds. Fixed in 8d18e37ac24d5649a03141d8d53c2a779cdd9f5c.
- F2, P2, L31: gr-05. The lower bound now cites Zalka, and Dohotaru and Høyer. Fixed in 8d18e37ac24d5649a03141d8d53c2a779cdd9f5c; registry rows in 5c71279d34a19f0b4dbc64480a3cc6ffcb9296b0.
- F3, P2, L25, S8: gr-10. New Guess: two of eight marked, two rounds. Fixed in 8d18e37ac24d5649a03141d8d53c2a779cdd9f5c.
- F4, P2, C11, C34: rounded amplitudes and chances looked exact, and the words "sector" and "good weight" are not on the page. Fixed in 8d18e37ac24d5649a03141d8d53c2a779cdd9f5c.
- F5, P3, `docs/references.md`: two reader links open at the section now. Fixed in 5c71279d34a19f0b4dbc64480a3cc6ffcb9296b0.
- F6, P2, kid and student: nothing said that no quantum method needs a smaller order of looks. Added. Fixed in 9a8abc4d71256b872166891c82818a9ecd530b5d.
- F7, P3, S: the lab ran values that are not in the menus. Now refused, with a test. Fixed in b6d283304a4724cd3e773330908fce12b71a24e1.

The strongest attack that failed: a search over N up to 299 and all M for a number of rounds from the rule whose chance is below 1 − M/N or below M/N.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Journal versions. The free copies above were read.
- Costs for a real cipher. The lesson links to `grover-symmetric` and gives no key-length numbers.
- Zalka's section 4 was read, not proved again.

## Changed claims, 2026-12-25, revision de750cc6ed95c9ab1c8696a65bd186678a86f7ea

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| gr-11 | k = ⌊π/(4θ)⌋: P_k ≥ 1 − M/N and k ≤ (π/4)√(N/M), for 0 < M < N | PROVEN | Proof 2 |
| gr-12 | 25/32, 121/128, 169/512; amplitudes 5/2, 1/2, 11/4, −1/4 in units of 1/√8 | PROVEN | Test |
| gr-13 | M = N/4: certain after one round. M = N/2: always 1/2. N/2 < M < N: one round lowers the chance | PROVEN | \|3 − 4sin²θ\| < 1 for 1/2 < sin²θ < 1 |
| gr-14 | Unknown M: mean chance at least 1/4 for m ≥ 1/sin 2θ; O(√(N/M)) rounds on average for 1 ≤ M ≤ 3N/4 | PROVEN; SOURCE-VERIFIED | Proof 3; Theorem 3 |
| gr-15 | One mark: success at most sin²((2T+1)θ) while (2T+1)θ ≤ π/2 | SOURCE-VERIFIED | Proof 4 |
| gr-16 | Ω(√(N/M)) for M marks | PROVEN from gr-15 | Proof 5 |
| gr-17 | (N+1)/(M+1) classical tests on average | PROVEN | Proof 6; exact sums, N up to 8 |
| gr-18 | S machines save only a factor √S in time | SOURCE-VERIFIED | Zalka, section 4 |
| gr-19 | O(n) gates for D with enough helper qubits | PROVEN | Proof 7 |
| gr-20 | A million items: 785 rounds are enough | PROVEN | Chance 0.99999996 |
| gr-21 | Guess: 25% | PROVEN | sin² 150° = 1/4; test |
| gr-22 | Lab paragraph: the bad amplitude is the part on the items without a mark | PROVEN | `grover-rotation-text.ts`; test |
| gr-11, gr-14 | Second check with other code: full lists for all 0 < M < N ≤ 64 (2016 pairs) | PROVEN | P_k is never below 1 − M/N (gap 1e-16). The formula of the mean holds, and the least mean over 40 values of m from 1/sin 2θ up is 0.278 |
| gr-23 | Kid: four times as many prizes need half the rounds; no quantum method needs far fewer looks | PROVEN; SOURCE-VERIFIED | 785 and 392 rounds for 1 and 4 of a million; the lower bound of the engineer level |
| gr-24 | Student: no quantum method that uses only the oracle needs a smaller order of rounds | SOURCE-VERIFIED | Same bound; Scope line of the curriculum against each level |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the bound at the best number of rounds for every M and N up to 400, and the random number of rounds. All 72 settings of the lab were computed again.
