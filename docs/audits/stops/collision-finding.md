# collision-finding: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 09](../batch-09.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/collision-finding.mdx`, S = `src/lib/sims/collision-finding.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| cf-01 | BHT: O(N^(1/3)) lookups for a two-to-one function (L3, L17, L25, L31) | Theorem; two inputs for each label that occurs; coherent lookup and table | PROVEN; SOURCE-VERIFIED | Counted every lookup for N = 10⁶ and all k from 1 to 1000: smallest total 256 | Proof 1; Theorem 1 of Brassard and others, p. 5 |
| cf-02 | This order is optimal with at least N possible labels (L3, L17, L25, L31) | Theorem, bounded error, worst case | PROVEN from the theorem; SOURCE-VERIFIED. The step from telling the cases apart to finding a pair was not said for the lower bound | A function with fewer than N labels is never one-to-one, so the argument needs N labels | Proof 2; Kutin, Theorem 1.1; Shi, Theorem 1.1; F1 |
| cf-03 | A list with one equal pair needs order N^(2/3) (L6, L25) | Theorem, worst case, large enough range | SOURCE-VERIFIED | None found | Ambainis, small range, Theorem 2; the element-distinctness lesson |
| cf-04 | A million drawers: on the scale of a hundred (L17) | Scale | PROVEN as an order; the real count is about 256 | Counted it | Proof 1; F2 |
| cf-05 | With no equal labels in the table, k of the N inputs are marked (L25, L31) | Count | PROVEN | r inputs per label give (r − 1)k | Proof 1 |
| cf-06 | k + √(N/k) is balanced at k of order N^(1/3) (L25, L31) | Calculus | PROVEN | Exact best k is (π/4)^(2/3) N^(1/3) | Proof 1 |
| cf-07 | 16 inputs and 2 stored labels: 2 marked (L25) | Example | PROVEN | None | Lab |
| cf-08 | Two lookups for each marking step and one to check (L33) | Count | PROVEN. The source counts one | Look up, compare, undo | Proof 1; p. 5 of the source |
| cf-09 | Classically Θ(√N) (L33) | Theorem, bounded error | PROVEN | 1178 random lookups for a chance of 1/2 at N = 10⁶ | Proof 3 |
| cf-10 | The table needs storage and coherent lookup, so the exponent is not a runtime (L33) | Limit | PROVEN, but the page did not say that the gain is disputed, or name a method without such a memory | Read the cost papers | F1 |
| cf-11 | Links: Shi to the abstract, Kutin to p. 4 for a theorem on p. 2 (L31) | Link | FALSE for the place | Opened the pages | F3 |
| cf-12 | Lab numbers, 20 settings (S) | Exact | PROVEN | See Lab | Lab |
| cf-13 | Guess: 8 stored outputs and one round give 1/2 (S line 13) | Computed answer | PROVEN; not stated on the page above it. The reason did not name the controls as they are labelled | Worked it out from the text | F3 |
| cf-14 | "Too many rounds can undo amplification" (L37) | Limit | PROVEN | 4 stored outputs: 1 after one round, 1/4 after two | Lab |
| cf-15 | More inputs per label, random functions, hash lengths: not on the page | What a reader needs | FALSE as complete coverage; hash-signatures and grover-symmetric send readers here for it | Followed the links | F1 |

## Proofs

1. Let each label that occurs have r inputs. k stored inputs with different labels have t = (r − 1)k partners outside the table. For r = 2, t = k is known, and sin²θ = k/N with k ≤ N/2, so θ ≤ π/4. The angles (2j + 1)θ are 2θ apart, so one is within θ of π/2, and the search fails with chance at most sin²θ = k/N. Each marking step looks up, compares and undoes, two lookups. The total is k + 2j + 1, about k + (π/2)√(N/k). Its derivative is 0 at k^(3/2) = (π/4)√N, and there (π/2)√(N/k) = 2k, so the total is 3k = 3(π/4)^(2/3) N^(1/3) ≈ 2.55 N^(1/3). With k = S fixed and small, √(N/S) dominates. For general r, k + √(N/((r − 1)k)) with k near (N/r)^(1/3) is O((N/r)^(1/3)), because (r − 1) ≥ r/2.
2. A finder with T lookups and success at least 2/3 on two-to-one functions tells them from one-to-one functions with T + 2 lookups: accept only if the returned x ≠ y have equal labels. It never accepts a one-to-one function. So the bound for telling them apart holds for T too.
3. Give the inputs a random order. Two given inputs have equal labels with chance (r − 1)/(N − 1). By the union bound q lookups see an equal pair with chance at most q(q − 1)(r − 1)/(2(N − 1)). A pair that was not looked up can be checked with two more. So a fixed chance of success needs Ω(√(N/r)) lookups. For r = 2, q random lookups miss with chance Π(1 − i/(N − i)) for i below q, which is at most exp(−q(q − 1)/(2N)), so q = O(√N) is enough; it is 1/2 near q = √(2 ln 2 · N) ≈ 1.18√N. For general r the number of equal pairs among q random inputs has mean about q²r/(2N) and a variance of the order of its mean plus q³r²/N², so by Chebyshev's bound q of order √(N/r) is enough; for r of order N a constant q is.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| brassard-1997-collision | https://arxiv.org/pdf/quant-ph/9705002v1 | `1560d4fe06fba805102e91fa8748448df789c8a7d215681074b86b618cb05310` | PDF = printed: classical method and 1.18 p. 3; algorithm p. 4; Theorems 1 and 2 p. 5; Corollary 3 p. 6; quantum access to the table p. 7 |
| shi-2001-collision | https://arxiv.org/pdf/quant-ph/0112086v1 | `fbeb54e968b2d752c81cdeb8090b5df4b8dc92542f2fe113be0d082b2a6c9701` | Theorems 1.1 and 1.2, pp. 2 and 3; Section 4, p. 7 |
| kutin-2005-collision | https://theoryofcomputing.org/articles/v001a002/v001a002.pdf | `e62b616df11fff92dbd30459dae6d705ec0103e51706ff726a3be36cad5bd78d` | Theorem 1.1, PDF p. 2, printed 30; Section 3, PDF p. 5 |
| Aaronson 2001 (first bound, no lesson link) | https://arxiv.org/pdf/quant-ph/0111102v1 | `64c84bbc2b2b1cb8b1f3400265eafc0b92f72ecb32c04f77f8e5dfc748dd266c` | Ω((n/r)^(1/5)), p. 1 |
| Ambainis, small range (no lesson link) | https://arxiv.org/pdf/quant-ph/0305179v3 | `2043d28470d03c9e053208ecc8263bc364df693888f59819a7febd4d09b50598` | Theorem 2, PDF p. 4 |
| ambainis-2007-distinctness | https://arxiv.org/pdf/quant-ph/0311001v9 | `27843aaf666163866907c342004eee1c0f03e71721f029eb947d3574afe4abde` | upper bound N^(2/3) |
| zhandry-2013-collision | https://arxiv.org/pdf/1312.1027v3 | `d13581a3ded93a8e2e6cd16637f0a28b8e91a35e25acb90b6975d2281fac2633` | Theorem 1.1 p. 3; Theorem 3.1 p. 4 |
| bernstein-2009-collision | https://cr.yp.to/hash/collisioncost-20090823.pdf | `85d052bc26d6b6961f2bc1a2f4c28b791ad97c0d936120286f337a3fb6e6e8e3` | abstract p. 1; p. 3 |
| Bernstein, blog of 17 October 2017 (no lesson link) | https://blog.cr.yp.to/20171017-collisions.html | `84e76eefa0fa7241feb1fcebe083e13c5c55e66835b504fe658dec67eeae6af5` | the 2017 algorithm in his cost model |
| bonnetain-2022-reusable (preprint) | https://arxiv.org/pdf/2205.14023v1 | `2a08325f465a5cbf2850f6a2ac5f7c4f9a2b62fc9d6950dacb5fa68839204b3e` | p. 6, "Collision Finding without qRAM" |
| magniez-2026-collision (preprint) | https://arxiv.org/pdf/2609.10808v2 | `71b3da978ddadfa9133f7ee8f9428a07fefaa8ca0953d24a81cf88bdf8d87a7e` | pp. 1 to 4, PDF pp. 3 to 6 |

Chailloux, Naya-Plasencia and Schrottenloher 2017 was not read: the copy in HAL gave 404, another archive 403, and no other lawful free copy was used. The lesson links the paper in which its cost was read. A search of arXiv on 2026-12-25 for newer work on collision finding found nothing against these claims.

## Lab

A separate script drove the page in Chromium: all 20 settings, 100 steps, 1600 outcomes, every amplitude, chance, row and 100 shots at each step. The expected values are exact fractions in Python. 0 differences and no console error, on the audited page and on the new one.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `collision-finding.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `collision-finding.test.ts`, `audit09-walks.test.ts`, `algorithms-round3-b2.test.ts`. On the code with the refusals (b6d28330): 61 changes, 2 unseen, and 90 changes of numbers, 9 unseen, all in the line of the Guess. The script made 88 of these 90; the two of .5 (to .6 and to .4) were made by hand, and a test sees both.

A second script ran each of these 11 over all 20 settings of the lab: every step, text and number, the Guess, refused inputs, and 50300 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 20 settings and 50300 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 1 of 3 in `collision-finding.test.ts`.

## Findings

- F1, P2, L25, L31, L33: cf-02, cf-10, cf-15. The page now has the exact cost, the step from telling apart to finding, more inputs per label, hash lengths, and the cost of the memory with both sides. Fixed in c3b470194e9b45afc453046b06d20135d6df049d.
- F2, P3, L17: the kid text gives numbers for a million drawers, classical and quantum. Fixed in c3b470194e9b45afc453046b06d20135d6df049d.
- F3, P3, L31, L37, S line 13, `docs/references.md`: links open at the page; a paragraph above the lab explains the rows; the reason of the Guess names the controls. Fixed in c3b470194e9b45afc453046b06d20135d6df049d and 6ac4e9a8af141b8febc5d244984c5aa0279c26ed.
- F4, P2, kid and student: nothing said that the bound allows a small chance of failure and is for the worst function. Added. Fixed in fb339a729b8b5563cb7b3d04fb4d2b47e8cca16f.
- F5, P3, S: the lab ran values that are not in the menus. Now refused, with a test. Fixed in b6d283304a4724cd3e773330908fce12b71a24e1.

The strongest attack that failed: the lower bound with a small label set. It fails there, and the lesson states the condition of at least N labels.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The proofs of the quantum lower bounds of Kutin, Shi and Zhandry were not redone; the statements were read at the source.
- Whether BHT or the 2017 algorithm wins at equal total cost: UNRESOLVED. It depends on the price of quantum-readable memory and of quantum steps. The lesson says that it is disputed.

## Changed claims, 2026-12-25, revision b6d283304a4724cd3e773330908fce12b71a24e1

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| cf-16 | Search fails with chance at most k/N for the best j | PROVEN | Proof 1; test for k = 1 to 1000 |
| cf-17 | Cost k + 2j + 1, smallest about 2.55 N^(1/3); 78 rounds and 257 lookups for N = 10⁶ and k = 100 | PROVEN | Proof 1; test |
| cf-18 | A random table holds a pair with chance at most k(k − 1)/(2(N − 1)) | PROVEN | Proof 3 |
| cf-19 | Lower bound for one-to-one against r-to-one, N labels; at least 3N/2 in the first proof | SOURCE-VERIFIED | Kutin p. 2; Shi p. 2 |
| cf-20 | r inputs per label: O((N/r)^(1/3)), classically Θ(√(N/r)) | PROVEN; SOURCE-VERIFIED | Proofs 1 and 3; Theorem 2 of Brassard and others |
| cf-21 | Random functions: order 2^(h/3) against 2^(h/2); 2^85 and 2^128 for h = 256; 384 bits for 2^128 | SOURCE-VERIFIED; the numbers PROVEN | Zhandry, Theorem 1.1, p. 3; 256/3 = 85.3, 384/3 = 128 |
| cf-22 | A table of S entries: order √(N/S) lookups | PROVEN; SOURCE-VERIFIED | Proof 1; Corollary 3, p. 6 |
| cf-23 | Bernstein: worse price for its speed than classical parallel search | SOURCE-VERIFIED as his argument, not as a theorem | p. 1 |
| cf-24 | 2017 algorithm without quantum-readable memory: 2^(2h/5), with a large classical memory | SOURCE-VERIFIED in two later papers; the 2017 paper itself was not read | Bonnetain and others, p. 6; Magniez and Zur, p. 2 |
| cf-25 | Memory needed for one collision: open in general | SOURCE-VERIFIED | Magniez and Zur, preprint v2 of 2026, p. 3 (PDF p. 5) |
| cf-26 | Guess: 1/2 | PROVEN | sin²(135°) = 1/2; test |
| cf-27 | Kid and student: the order is optimal in the worst case, with a small chance of failure allowed; check, and repeat if needed | SOURCE-VERIFIED | Lower bound of the engineer level (bounded error, worst case); Scope line of the curriculum against each level |

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the numbers 257, 78 and 1178, and the best table size. The conditions of the lower bound were read again at the source. All 20 settings of the lab were computed again.
