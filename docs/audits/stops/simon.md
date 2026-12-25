# simon: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md), was read only after the attack on the math and the lab runs. Nothing that it accepted as math is refuted here.

L = `src/content/stops/simon.mdx`, S = `src/lib/sims/simon.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| si-01 | Each run gives y with y·s = 0, uniform on that space (L3, L25, L31, L33) | Theorem; f(x) = f(y) exactly for y = x, x ⊕ s; s ≠ 0 | PROVEN | All s for n ≤ 5, exact fractions | Proof 1 |
| si-02 | n − 1 independent y fix s (L25, L33) | Theorem | PROVEN | Dependent rows and the zero row add no rank | Proof 2 |
| si-03 | Fewer than n + 1 queries on average (L25, L33) | Theorem | PROVEN | n = 2, 3, 4, 5, 10, 20, 40: 2, 10/3, 4.476, 5.543, 10.605, 20.607, 40.607 | Proof 2 |
| si-04 | n − 1 + ⌈log₂(1/δ)⌉ samples fail with chance at most δ (L33) | Theorem, 0 < δ < 1 | PROVEN | Exact rank chances | Proof 2 |
| si-05 | Classical bounded error needs Θ(2^(n/2)) (L25, L33) | Theorem, worst case | PROVEN; the page gave no reason | Best play for n = 2, 3 meets the bound of Proof 3 with equality | Proofs 3 and 4; F2 |
| si-06 | "Simon (1997) proved it", for Θ(2^(n/2)) (L33) | History | FALSE as written | Brassard and Høyer say that Simon proved a bound for fewer than 2^(n/4) queries; de Wolf credits Simon with the first exponential gap | BH p. 8; de Wolf p. 37; F1 |
| si-07 | A step on the way to Shor (L17, L25, L33) | History | SOURCE-VERIFIED | Shor says so himself | Shor p. 4 |
| si-08 | Opening doors at random takes about the square root (L17) | Average, large n | PROVEN | √(πN/2) different doors on average; for N = 2^20 the formula gives 1283 and 3000 runs gave 1283 | Proof 4 |
| si-09 | Clues 010 and 101 give 101; 011 is paired with 110 (L23, L25) | Worked values | PROVEN | Only 000 and 101 solve both equations | Direct |
| si-10 | Lab numbers and Guess (S) | Probabilities | PROVEN | See Lab. The Guess used the mask of the example in the text, and its reason named a control that does not exist | F4 |

## Proofs

1. After the call and H, the amplitude of \|y⟩ next to the label f(x) is 2^(−n) (−1)^(x·y) (1 + (−1)^(s·y)). It is 0 for s·y = 1 and ±2^(1−n) for s·y = 0. There are 2^(n−1) labels, so P(y) = 2^(n−1)·2^(2−2n) = 2^(−(n−1)). If f(x) = f(x ⊕ s) and labels repeat more often, the sum over each label still has the factor 1 + (−1)^(s·y), so s·y = 0 holds, but the chances can differ. For s = 0 and f one-to-one each label has one x, and y is uniform on all strings.
2. Let m = n − 1. With rank r the span has 2^r of the 2^m strings, so the next sample is new with chance 1 − 2^(r−m). The mean is Σ_{j=1..m} 1/(1 − 2^(−j)) = m + Σ 1/(2^j − 1), and the full sum is 1.60669..., so the mean is below n + 0.607. The chance for m runs is Π(1 − 2^(−j)), which falls to 0.28878... from above. If the rank stays below m, a nonzero linear equation on the space holds for all samples. There are 2^m − 1 of them, each holds for q samples with chance 2^(−q).
3. Take s uniform among the 2^n − 1 nonzero strings and random different labels for the pairs. While no label repeats, the answers are random different labels for every s that is still possible. Follow the method on such answers: after T different queries the differences x_i ⊕ x_j are at most T(T−1)/2 strings, fixed without use of s. If s is not among them the method names one string. So the success is at most (T(T−1)/2 + 1)/(2^n − 1). The average over random choices keeps this. For 2/3 this gives T ≥ about √(4/3)·2^(n/2) = 1.1547·2^(n/2).
4. Let a be the first ⌊n/2⌋ bits of s and b the rest. The strings a0 and 0b differ by s. Both are in the list of the page, and they are different because s ≠ 0. The two parts of the list share only 0^n, so its length is 2^⌊n/2⌋ + 2^⌈n/2⌉ − 1. All s for n ≤ 10 were run. For random different doors, each new pair of doors is a match with chance 1/(N − 1), which gives the mean √(πN/2) for large N.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. PDF and printed page numbers are equal unless both are given.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6 | arXiv v6 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 35 (printed 23) Chapter 3; p. 36 (24) the algorithm, O(n³); p. 37 (25) birthday, Section 3.3.2; p. 38 (26) end of the proof |
| koiran-2005-simon | https://arxiv.org/pdf/quant-ph/0501060v1#page=3 | arXiv v1 | `61d69a80779d1d024df9ec14d7d7c6ba1b529080973cf9fa910c53450d38eed9` | PDF p. 3, Theorem 1: T(n) ≥ (n + 2 + log₂(2 − 4ε))/8 for large n, error ε < 1/2, to decide if s is zero |
| brassard-1997-exact-simon | https://arxiv.org/pdf/quant-ph/9704027v1 | arXiv v1 | `76e2e7f8d8740181a672453ececff1f1e6a4bd6fba2e329615c4cb3690485158` | p. 1 abstract: zero error, worst-case polynomial time; p. 8: the bound in Simon’s own paper |
| cai-2016-simon | https://arxiv.org/pdf/1610.01920v5#page=9 | arXiv v5 | `b1449157f7d61d988b93b4508c99432cc58fd79040faee6211fe0d16285bdafe` | p. 9 to 11, Section 4: Theorem 6 and the upper bound, zero error |
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2#page=4 | arXiv v2 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | PDF p. 4: Simon’s algorithm inspired the work |
| IBM Quantum Learning, Simon | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm | page of that day | `a2eddd92f9dca0568f6418d0bc7bb68c8d548c33f3f8abded6116da83d6898e3` | covers s = 0 and a classical bound |

## Lab

A separate script with its own state vectors read every step title, amplitude and chance from the page in Chromium at 390 px, for all 7 settings: 63 steps, 7693 numbers, 0 differences, on the old build and on the new one. 100 shots in each setting gave no impossible result. No console error. There is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of the lab file, one at a time, in a copy: 40 changes, 1 not seen: the order of the two numbers in Math.min. A second script changed each number in the file by +1 and by −1: 36 changes, 30 seen by the tests, 6 not seen. Every unseen change was then run over these 7 settings and 63 steps, with one-register and all-wire readings and 503 draws each (63378 draws, 0, 1/2 and 1 − 2^−53 among them): none changed a text, number, Guess or draw.

The new test for texts, rows and the Guess fails on the old lab file and passes on the new one. The older tests of the amplitudes pass on both.

## Findings

- F1, P2, L33: si-06. The page now proves the bound itself and credits Simon with the first exponential gap.
- F2, P2, L25, L33: no reason for y·s = 0 at student level, no reason for the classical bound, nothing on s = 0, on the chance for exactly n − 1 runs, on the quantum lower bound or on the version that never fails.
- F3, P2, L17: the label rule and the rows of the lab were not explained.
- F4, P2, S: the example in the text helped with the Guess, and its reason said "secret" where the control says "Nonzero hidden mask". New mask 110.
- F5, P3: a stray capital "Each" (L33). The row "Unknown mask" shows the mask; it is now "Hidden mask".

Fixed in ccca2e737c7627b2ec5e7e852beb7a7866a480a2. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for, in a0066b71310f1609de7139a69873aeb91002a6b7; what did not fit stays in the engineer level.

The strongest attack that failed: the best classical play for n = 2 and 3 over all secrets. It meets the bound of Proof 3 with equality and does not beat it.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| si-11 | P(success) ≤ (T(T−1)/2 + 1)/(2^n − 1); 2/3 needs about 1.15·2^(n/2) | PROVEN | Proof 3 |
| si-12 | 2^⌊n/2⌋ + 2^⌈n/2⌉ − 1 fixed queries always find s | PROVEN | Proof 4 |
| si-13 | The same order for zero error in Cai and Qiu | SOURCE-VERIFIED | Section 4, pp. 9 to 11 |
| si-14 | Bounded-error quantum algorithms need Ω(n) queries, even to decide if s = 0 | SOURCE-VERIFIED | Koiran, Nesme and Portier, Theorem 1 |
| si-15 | A version that never fails, with polynomial worst-case time | SOURCE-VERIFIED | Brassard and Høyer, p. 1 |
| si-16 | n − 1 runs are enough with chance above 0.288; mean below n + 0.61 | PROVEN | Proof 2 |
| si-17 | The test for s = 0 with two more calls | PROVEN | f(0) = f(t) exactly for t = s. For s = 0, f is one-to-one |
| si-18 | If labels repeat more often, s·y = 0 still holds, but y need not be uniform | PROVEN | Proof 1; 271 of 300 random functions were not uniform |
| si-19 | First proven exponential gap against bounded error | SOURCE-VERIFIED | de Wolf p. 37 |
| si-20 | For a million doors about 1300 openings or 21 uses on average | PROVEN for 2^20 | Proof 4; 20.607 |
| si-21 | Guess: 4 strings | PROVEN | 000, 001, 110, 111 |

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Simon’s own paper (1994, 1997): only copies on course sites were found, so this audit did not use them. The earlier audit read one.
- The proof of Koiran, Nesme and Portier was not redone. Their Theorem 1 was read with its conditions.

### After the ten lessons were joined

Checked again with another script. The sum of 1/(2^j − 1) is 1.606695, so the mean is below n + 0.6067; the product of (1 − 2^(−j)) is above 0.288788. The failure bound holds for every list of up to 4 samples in 1 to 3 dimensions. The classical bound holds for every set of T queries with n = 2 to 4, and the query list of the upper bound contains a pair for every s for n = 1 to 8. 2^20 doors take 1283.4 on average. The lab paragraph now says what "Readout" shows. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 18 of the 36 changes inside lists, and ran each one over all settings, 63 steps and 63378 draws (0, 1/2 and 1 − 2^−53 among them). 30 changed a text, number, Guess or draw, and the tests saw all 30. The other 6 changed none. This gives the same counts as the run above.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: both constants, the failure bound, the classical lower and upper bound, and the case s = 0.
