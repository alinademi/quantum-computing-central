# shor: claim records for changed claims

The lesson's audit of record is [batch 08](../batch-08.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Finish the example": `src/components/tools/FinishExample.astro`, `src/lib/learn/shor.ts`, and one tag in `src/content/stops/shor.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| shor-r01 | For even r and x = a^(r/2) with x not −1 mod N, gcd(x − 1, N) and gcd(x + 1, N) are factors | PROVEN | r is the order, so x ≢ 1 and x² ≡ 1. N divides (x − 1)(x + 1). If it divides neither bracket, neither gcd is N. A gcd of 1 would make N divide the other bracket. So both are proper factors. Here N = pq, so the two differ |
| shor-r02 | The rounds (15, 7), (35, 8), (39, 5) and (55, 12) have r = 4 and factors 3 and 5, 7 and 5, 3 and 13, 11 and 5 | PROVEN | Direct arithmetic, repeated in the test |
| shor-r03 | From round 2 on, neither x − 1 nor x + 1 divides N | PROVEN | x = 29, 25, 34 for N = 35, 39, 55. None of 28, 30, 24, 26, 33, 35 divides its N |
| shor-r04 | For (65, 8): x = 64 = −1 mod 65, the gcds are 1 and 65, 65 = 5 × 13, and another a can work | PROVEN | 8² = 64. gcd(63, 65) = 1. The test finds another a with x not ±1 |
| shor-r05 | Each hint about a typed number: not 1 mod N, a smaller power works, not a remainder, does not divide N | PROVEN | With order r, a^v ≡ 1 exactly when r divides v. The remainder mod N lies from 0 to N − 1. The divisors of pq are 1, p, q and pq |

`src/lib/learn/shor.test.ts` computes each order, x and gcd on its own and checks each message. `src/lib/learn/blanks.ts` picks the message and accepts a right answer before any hint.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Renkl, Atkinson, Maier 2000, [CogSci 22, tables 1 and 2](https://escholarship.org/content/qt81b9j9hs/qt81b9j9hs.pdf): fading worked steps helped near transfer (n = 35 and n = 54). It did not help far transfer. Body read on 2026-12-24, SHA-256 `eab9b40b5509aa4132f3b1a7ca27f030c2b6796202bfcfe3c560a402641aec3c`, not committed.

## Adversarial audit of the whole lesson

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the first run of the lab.

L = `src/content/stops/shor.mdx`, S = `src/lib/sims/shor.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sh-01 | Even r and x = a^(r/2) not ±1 mod N: both gcds are proper factors, product N (L32) | Theorem; N odd | PROVEN | All odd N < 1200 with at least two primes | Proof 1 |
| sh-02 | x = 1 cannot happen; x = −1 gives no factor (L32) | Theorem | PROVEN | N = 33, a = 2: gcds 1 and 33 | Proof 1 |
| sh-03 | Chance at least 1/2 over the units, N odd, no prime power (L32) | Theorem | PROVEN; the general form and the reason were missing | N = 21 gives exactly 1/2. The stronger 1 − 1/2^k is false there. 9, 25, 27 and 49 never split | Proof 2; F3 |
| sh-04 | Prime powers and even inputs are handled classically (L3, L32) | Method | PROVEN; how, and the check for primes, were missing | A prime N never splits, so the loop would not end | Proof 3; F3 |
| sh-05 | O(n³) gates per run, schoolbook (L32) | Count | PROVEN | None found | order-finding |
| sh-06 | Best classical methods, no proven lower bound (lab note, L36) | Comparison | SOURCE-VERIFIED; not in the text, and no figure or date for real key sizes | Looked for it at each level | F4 |
| sh-07 | Myth: some a "can fail" (L6) | Statement | PROVEN but unclear: this a gives no factor, every time | N = 33, a = 2 | F6 |
| sh-08 | Lab note "The half-order is a nontrivial square root of 1" (S) | Statement | FALSE: the half-order is r/2; a^(r/2) is the root. No page showed it | N = 15, a = 2: r/2 = 2, 2² = 4 | F2 |
| sh-09 | Lab says "Retry" with no reason (tool) | Lab text | Missing: an odd order and −1 look the same | 21 with 4, 33 with 2 | F2 |
| sh-10 | "There is no reversible unit orbit" (tool) | Wording | PROVEN but jargon | Read by a kid | F5 |
| sh-11 | Guess (S) | Exact value | PROVEN, but the text and the start readout give the answer | Read L26 | F1 |

## Proofs of the whole-lesson audit

1. x² ≡ 1, so N | (x − 1)(x + 1). r is the least power, so x ≢ 1. If x ≢ −1, N divides neither bracket. A gcd equal to 1 would make N divide the other bracket, so both gcds are proper. A common divisor of both brackets divides 2, and N is odd, so the gcds are coprime. N divides the product of the brackets, so the product of the gcds is N.
2. N = Π p_i^(e_i), all p_i odd, k ≥ 2. By the Chinese remainder theorem a uniform unit a gives k independent uniform units a_i. Let r_i be the order of a_i, 2^(c_i) its largest power of 2; r is the least common multiple. If all c_i = 0, r is odd. If all c_i = c > 0, then r/2 is an odd multiple of r_i/2 for each i, so x ≡ −1 modulo each prime power. If they differ, some r_i divides r/2, so x ≡ 1 there, and x ≢ −1. So a fails exactly when all c_i are equal. Each group is cyclic of even order 2^d m, m odd. The share of elements with c = 0 is 2^(−d), and with c > 0 it is 2^(c−1−d), at most 1/2. So the chance of k equal values is at most 2^(−(k−1)).
3. N = p^j needs j ≤ log₂N. For each j the nearest whole numbers to N^(1/j) are tested by raising to the power j. Primes are found in polynomial time (Agrawal, Kayal and Saxena 2004; a known theorem, the paper was not opened).

## Source manifest of the whole-lesson audit

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2 | v2 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | PDF = printed pages. p. 1: first version 1994; p. 15: number field sieve, O((log n)² (log log n)(log log log n)), the reduction; p. 16: 1 − 1/2^(k−1) with the proof idea, prime powers |
| gidney-2021-rsa | https://arxiv.org/pdf/1905.09749v3#page=1 | v3 | `297bfeafbc0705e915e2c886103e77676cd0b483699a79bb51ea75a077727912` | PDF p. 1: 20 million noisy qubits, 8 hours, grid, 0.1%, 1 and 10 microseconds |
| gidney-2025-million | https://arxiv.org/pdf/2505.15917v1#page=1 | v1, 21 May 2025 | `3c42eedf9aa4a060d3ffb587dbcebb926e015a20113672c025b6cd32fbc8f189` | PDF p. 1: less than a million noisy qubits, less than a week, the assumptions of 2019 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of that day | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF pp. 49 and 50: Section 5.2 |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm | page of that day | `f063a6bfb0529a59969521d87df9d94e117d2dca85fd78ce65fe379f47923133` | Section Factoring by order finding |

## Lab of the whole-lesson audit

A separate Python script drove the comparison with the built page in Chromium: all 32 settings, every row and the reason line, 0 differences, no console error. Odd orders: 4 mod 21, 11 mod 35, 4 mod 33. Halfway −1: 5 mod 21, 2 and 8 mod 33. Shared factor: 8 settings. The four rounds of "Finish the example" were checked by hand again and not changed.

The old lab file fails 2 of the 4 new tests. One script made 92 single changes; 17 are not seen by the tests. They were run over all 32 settings and changed no text or number: orders of the two arguments of a gcd, parts of the check for proper factors that never differ for these N, and the two Guess branches that do not run. Another script changed each number in the lab file by +1 and by −1, 30 of the 48 changes inside lists, and ran each one over all settings, 56 steps (this lab has no draws). 39 changed a text, number, Guess or draw, and the tests saw all 39. The other 9 changed none.

## Findings of the whole-lesson audit

- F1, P2, S: sh-11. New Guess: N = 33, base 2, halfway 32. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf. `notation-guesses.test.ts` holds the text of the right choice, so its one expected value for this Guess changed too.
- F2, P2, S and `src/components/tools/ModularOrbit.astro`: sh-08 and sh-09. The page now says why a base fails. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.
- F3, P2, L32: sh-03 and sh-04. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.
- F4, P2, L32: sh-06. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.
- F5, P2, tool: sh-10. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.
- F6, P3, L6: sh-07. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.
- F7, P3, `docs/references.md`: the link to Shor's paper opened the abstract. Now PDF p. 15. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.

The strongest attack that failed: every odd N < 1200 with at least two primes and every unit, to find a success share below 1 − 1/2^(k−1). None; 21, 33 and 57 reach it.

## Not checked in the whole-lesson audit

- Screen reader (#587). Browsers other than Chromium.
- The resource estimates were read, not recomputed.
- Regev's algorithm, small "compiled" runs and symmetric ciphers are not on this page. The page does not claim that Shor breaks symmetric ciphers.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| sh-12 | Classical checks first: even, prime, roots for 2 ≤ j ≤ log₂N | PROVEN | Proof 3 |
| sh-13 | 1 − 1/2^(k−1) and its reason; 6 of 12 for N = 21 | PROVEN; SOURCE-VERIFIED | Proof 2; Shor p. 16; the lab test counts all odd N < 400 |
| sh-14 | O(n² log n log log n) with fast multiplication | SOURCE-VERIFIED | Shor p. 15, with n for the number of bits |
| sh-15 | Number field sieve: about exp(c n^(1/3)(log n)^(2/3)), heuristic; faster growth than any power of n | SOURCE-VERIFIED for the formula, PROVEN for the growth | Shor p. 15; n^(1/3) grows faster than any multiple of log n |
| sh-16 | 2019 and 2025 estimates for RSA-2048 with their conditions | SOURCE-VERIFIED | Manifest |
| sh-17 | The first version is from 1994 | SOURCE-VERIFIED | Shor p. 1 |

### After the ten lessons were joined

A paragraph now explains each lab label. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the bound 1 − 1/2^(k−1) for every odd N below 600 that is not a prime power, and all 32 settings of the lab. The 2019 and 2025 estimates were read again at the source.
