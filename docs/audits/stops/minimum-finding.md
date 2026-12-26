# minimum-finding: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 09](../batch-09.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/minimum-finding.mdx`, S = `src/lib/sims/minimum-finding.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| mf-01 | Repeated search for values below the threshold finds the minimum with bounded error in O(√N) lookups (L3, L23, L31) | Theorem; coherent lookup and compare; unsorted list | PROVEN; SOURCE-VERIFIED. No reason was given | Lists with many equal values, to break the count: 300 random lists, exact fractions | Proofs 1 to 3; Theorem 1 of Dürr and Høyer; F1 |
| mf-02 | Grover alone does not mark an unknown minimum (L5, L6) | Limit | PROVEN | A mark needs a test for each item; "is the minimum" is not one that looks at one item | Definition of the oracle |
| mf-03 | The target changes with every better answer; fewer lower values make the search harder (L17) | Picture | PROVEN | √(N/t) grows when t falls | Proof 2 |
| mf-04 | At a minimum no index is marked; both 3 and 6 are minima (L17, L25) | Example | PROVEN, but "3 and 6" is the answer of the Guess | Read the page first | Lab; F2 |
| mf-05 | The best round count is unknown, so a random schedule is needed (L25) | Method | PROVEN as a sufficient method | In the lab the best of 0 to 4 rounds is 4, 3, 0, 1 and 2 for the thresholds 9, 4, 8, 3 and 7 | Lab; Theorem 3 of Boyer and others |
| mf-06 | A failed trial does not prove that no better value exists (L25) | Limit | PROVEN | Index 1, 2 rounds: a lower value is found in only 3/128 | Lab |
| mf-07 | j rounds succeed with sin²((2j + 1) arcsin √(m/N)); all lower items are equally likely (L31) | Theorem | PROVEN | All 40 settings with exact fractions | Lab |
| mf-08 | Unknown m > 0: O(√(N/m)) on average (L31) | Theorem | PROVEN; SOURCE-VERIFIED | Own recursion for N up to 4096: at most 1.28 √(N/m) rounds, below the 4.5 of the source | Theorem 3 of Boyer and others, p. 4 |
| mf-09 | Success at least 1/2 with the cap; c runs give 1 − 2^(−c) (L31) | Theorem | PROVEN; SOURCE-VERIFIED. The page did not say what the cap is or what it counts | Runs with N = 16 to 1024 and the cap 22.5√N: 400 of 400 right each time | Proof 3; Theorem 1 and p. 2; F1 |
| mf-10 | Classically N − 1 comparisons or N reads for certainty, Ω(N) for bounded error (L33) | Theorem, unsorted list | PROVEN | None found | Proof 4 |
| mf-11 | Data access and number precision are not included (L33) | Limit | PROVEN, but the memory for a stored list was not named | None found | F1 |
| mf-12 | Lab numbers, 40 settings (S) | Exact | PROVEN | See Lab | Lab |
| mf-13 | Grover adaptive search and the quantum lower bound: not on the page | Scope | FALSE as complete coverage | The Scope names it | F1 |
| mf-14 | How an outcome such as \|011⟩ belongs to index 3, and that "Oracle queries" are rounds: not on the page | Lab text | FALSE as complete coverage | A reader sees indices 3 and 6 marked and no outcome with that name | F3 |

## Proofs

1. Let B be the items not higher than item i, r of them. The threshold only goes down and ends at a minimum, so it enters B. At its first step into B it is a uniformly random member of B: the first pick is uniform, and a later pick is uniform over all lower items, which contain B. So it is i with chance 1/r. If it is another item of B, that item is not higher than i. Then i is not strictly lower than it or than any later threshold, so i is never picked. Exact fractions agree on 300 random lists with 1 to 14 items and many equal values.
2. A search with t lower values takes at most C√(N/t) rounds on average. For different values the total is at most the sum of (1/r)C√(N/(r − 1)) for r = 2 to N. Since 2(1/√s − 1/√(s + 1)) = 2/(√s √(s + 1)(√s + √(s + 1))) ≥ 1/((s + 1)√s), the sum is below 2C√N. For a value held by e items with b > 0 lower items, the term is e/(b + e) · C√(N/b). It is never larger than the e terms of different values in its place: for e = 1 they agree, and the step from e to e + 1 adds (√(b + e) − √b)/((b + e + 1)(b + e)) ≥ 0 to the difference.
3. From a fixed threshold with b lower items, the average is at most C√(N/b) plus the terms for ranks up to b, which is at most C√N(1/√b + 2(1 − 1/√b)) ≤ 2C√N. So each run of twice this length fails with chance at most 1/2 by Markov's inequality, whatever happened before, and c runs fail with at most 2^(−c).
4. A list with 0 at one unknown index and 1 elsewhere: its minimum is the searched item, so the search bound Ω(√N) holds. Classically, after k lookups that show only 1, the 0 is equally likely at each of the N − k other places. So the chance is at most k/N + (1 − k/N)/(N − k) = (k + 1)/N. For certainty, an index that was not read can hold a still lower value.
5. The average number of thresholds after the first is the sum of 1/r for r = 2 to N, about ln N − 0.42. A search tests O(log N) indices on average: the range grows by a constant factor up to order √(N/t), and from there each test succeeds with chance at least 1/4.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| durr-1996-minimum | https://arxiv.org/pdf/quant-ph/9607014v2 | `ff5c2ff71415e22f0ddf799b31e9b82d1990db9c1fc9d62ea2aabea5907e06cf` | PDF = printed: algorithm, Theorem 1 and Lemma 1, p. 1; Lemma 2 and equal values, p. 2 |
| boyer-1996-bounds | https://arxiv.org/pdf/quant-ph/9605034v1 | `badd64e3db8079ee2428fc9f869e202d584412b0a003be64464437019d252fde` | Lemma 2 and Theorem 3, p. 4 |
| gilliam-2021-adaptive | https://arxiv.org/pdf/1912.04088v3 | `6e42d337238ab168153c7d873318fe3fb9f91dd160fc61eff4d362f3d24ee426` | Section 2 and Algorithm 1, p. 2 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | Section 4.1, PDF p. 75 |

A limit of the first source: Theorem 1 is stated for different values, and p. 2 extends it to equal ones with p ≤ 1/r. Proof 1 gives the exact value. A search of arXiv on 2026-12-25 for newer work on minimum finding found nothing against these claims.

## Lab

A separate script drove the page in Chromium: all 40 settings, 200 steps, 1600 outcomes, every amplitude, chance, row and 100 shots at each step. The expected values are exact fractions in Python. 0 differences and no console error, on the audited page and on the new one. "≈" stands before every rounded detail value and before no exact one.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `minimum-finding.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `minimum-finding.test.ts`, `amplitude-audit.test.ts`. On the code with the refusals (b6d28330): 44 changes, 2 unseen, and 88 changes of numbers, 4 unseen, all in the list for the Guess.

A second script ran each of these 6 over all 40 settings of the lab: every step, text and number, the Guess, refused inputs, and 100600 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 40 settings and 100600 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 1 of 3 in `minimum-finding.test.ts`, 1 of 4 in `amplitude-audit.test.ts`.

## Findings

- F1, P2, L17, L23, L25, L31, L33: mf-13, and no reason for √N, what the time limit is and counts, equal values, the lower bound, and what a stored list needs. Fixed in ceed44ce961083032ee9e67a695c718ba21e3426.
- F2, P2, L25 and S lines 10 and 11: the student text gave the answer of the Guess. New Guess: the number of rounds that makes a lower value certain. Fixed in ceed44ce961083032ee9e67a695c718ba21e3426.
- F3, P2, L37: mf-14. A paragraph above the lab explains the labels and rows. Fixed in ceed44ce961083032ee9e67a695c718ba21e3426.
- F4, P3, `docs/references.md`: two links open at the page. Fixed in e230218876961950c1101f4b4589e0cb40815243.
- F5, P2, kid and student: Grover adaptive search was only at engineer level. Added at both. Fixed in ad235cb35e9e550a435fa95721631e43f32f6665.
- F6, P3, S: an index such as "01" ran. Now only the menu values run, with a test. Fixed in b6d283304a4724cd3e773330908fce12b71a24e1.

The strongest attack that failed: lists with many equal values, to make the total cost larger than 2C√N or a chance different from 1/r.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The proof of the constant 9/2 in Boyer and others was not redone; own numbers stay below it.

## Changed claims, 2026-12-25, revision b6d283304a4724cd3e773330908fce12b71a24e1

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| mf-15 | An item with r items not higher than itself is ever the threshold with chance 1/r | PROVEN; SOURCE-VERIFIED for different values | Proof 1; Lemma 1 |
| mf-16 | Fewer than 2C√N rounds on average; equal values never make the sum larger | PROVEN | Proof 2 |
| mf-17 | Cap 22.5√N + 1.4 log₂²N, and what it counts | SOURCE-VERIFIED | Dürr and Høyer, p. 1 and Lemma 2 |
| mf-18 | c runs, each from the best value so far, fail with at most 2^(−c) | PROVEN | Proof 3 |
| mf-19 | Ω(√N) lookups; classically chance at most (k + 1)/N after k lookups | PROVEN from the search bound | Proof 4 |
| mf-20 | About ln N changes of the threshold, O(log² N) tests | PROVEN | Proof 5 |
| mf-21 | Grover adaptive search: same loop, stop rule chosen by the user, no promise far below √(2^n) rounds | SOURCE-VERIFIED; the last part PROVEN | Gilliam and others, Algorithm 1, p. 2; Proof 4 with N = 2^n for a cost function used as a black box |
| mf-22 | Index 1: 3/8, and 27/32 after one round | PROVEN | Test |
| mf-23 | Guess: one round | PROVEN | sin²(3 · 30°) = 1, sin²(150°) = sin²(210°) = 1/4; test |
| mf-24 | Kid and student: the same loop for the best value of a cost function is Grover adaptive search | SOURCE-VERIFIED | Gilliam and others, p. 1 and Algorithm 1 on p. 2; Scope line of the curriculum against each level |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the chance 1/r with equal values, and the sum below 2C√N. All 40 settings of the lab were computed again.
