# modular-arithmetic: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/modular-arithmetic.mdx`, S is `src/lib/sims/modular-arithmetic.ts`, T is `src/lib/sims/modular-arithmetic.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. No formula or number is false. Two reasons given on the page did not prove their claim, one Scope fact was missing for kids, and the lab tests missed wrong readouts.

Checks ran in Python 3.12 with integers and exact fractions. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ma-01 | Clock with 5 spots: 7 forward is 2, 2 back is 3; −2 mod 5 = 3 (L:16, 26) | Arithmetic | PROVEN | Recomputed | 7 = 5+2, −2 = −5+3 |
| ma-02 | a mod N is the single residue in 0..N−1; quotient and residue are unique; a ≡ b exactly when N divides a−b (L:3, 26, 44) | Theorem; a any integer, N ≥ 1 | PROVEN | Negative a, a = 0, N = 1; all a from −N to N for N ≤ 200 | P1 |
| ma-03 | Reducing before or after adding and multiplying gives the same residue (L:26, 44) | Theorem; N ≥ 1 | PROVEN | Tried signs and 40-digit integers | P1 |
| ma-04 | gcd(a,b) is the largest positive common divisor; gcd(0,0) = 0 by convention; gcd(a,0) = abs(a) (L:28, 36, 46) | Definition | PROVEN | Both zero, one zero, negative | Every integer divides 0 |
| ma-05 | Euclid keeps the gcd and ends at (d,0) (L:46 to 52) | Theorem; y > 0 at each step | PROVEN | (0,0), (0,b), equal inputs, a < b | P2 |
| ma-06 | Kid reason: the last length is the answer "because a length that divides both ribbons also divides any leftover" (L:18) | Reason for the kid claim | FALSE | The reason shows only that the shared piece divides the last length. A wrong rule that keeps 18 and 36 passes the same test: every shared piece fits both, and it ends at 18, which does not fit 48 | P2 needs both directions; fixed |
| ma-07 | 48 and 18 give 12, 6, 0 and gcd 6 (L:18, 30 to 36, 52) | Worked numbers | PROVEN | Recomputed | 48=2·18+12, 18=12+6, 12=2·6 |
| ma-08 | The order of a modulo N exists exactly when gcd(a,N) = 1 (L:3, 38, 60) | Theorem; a integer, N ≥ 1 | PROVEN | Searched all N ≤ 200 and a from −N to N for a coprime a with no return, or a return without coprimality: none. N = 1 and a = 0 included | P3 |
| ma-09 | "The infinitely many powers have only N residues ... Hence the order exists and is at most N" (L:60) | Derivation of the bound | FALSE | Infinitely many powers give a repeat, but no bound on v − u. The bound itself is true | P3 takes the N+1 powers 0..N; fixed |
| ma-10 | The order is the least period of a^x mod N, x ≥ 0 (L:62) | Theorem; gcd(a,N) = 1 | PROVEN | All smaller shifts tried for N < 40 | P3 |
| ma-11 | 2 modulo 21 has cycle 1, 2, 4, 8, 16, 11, 1 and order 6 (L:20, 38, 62) | Worked numbers | PROVEN | Recomputed; also in the Watrous table, page 223 of the PDF | 2^6 = 64 = 63+1; no earlier 1 |
| ma-12 | 2 modulo 4 gives 1, 2, 0, 0, ... and has no order (L:6, 20, 38, 62) | Counterexample for the myth | PROVEN | Recomputed | 4 divides 2^k for k ≥ 2 |
| ma-13 | Kid level: which numbers return to 1 (Scope: order "of a number coprime to N") | Scope fact | FALSE | Missing: the page gave one example that returns and one that does not, with no rule | P3; added |
| ma-14 | N = 1: residue 0 is also the residue of 1, order 1 (L:60) | Edge case | PROVEN | 0^1 ≡ 1 modulo 1 | Direct |
| ma-15 | Division by zero is excluded; citation Sections 8.2 and 8.6 (L:52) | Source | SOURCE-VERIFIED | Section 8.6 takes moduli above 1 only, and the page did not say that the lesson goes further. Now it does | Lemma 8.2.1 (b not 0), PDF page 258; Section 8.6, PDF page 272 |
| ma-16 | Order "exists exactly when" cited to Watrous (L:60) | Source | SOURCE-VERIFIED | Watrous states only that coprime a return to 1. He does define the order this way. The citation now sits on the definition; the lesson proves both directions itself | PDF pages 222 to 224 |
| ma-17 | "the order of a modular power is the hidden number" (L:66) | Wording | FALSE | The order wanted is that of a, not of a power: 2 has order 6 modulo 21, its power 4 has order 3 | Now "the order of a number modulo N" |
| ma-18 | Lab, Guess 6 and its reason (L:68; S) | Exact integer calculation | PROVEN | 32,968 settings, see below | Lab comparison |

## Proofs

**P1, residues.** Take q = floor(a/N) and s = a − qN, so 0 ≤ s < N. Two residues of the same a differ by a multiple of N smaller than N in size, so by 0. If a = qN+s and b = tN+u, then a−b is a multiple of N exactly when s−u is, and since abs(s−u) < N, exactly when s = u. Also a+b = (q+t)N + s+u and ab = (qtN+qu+ts)N + su.

**P2, Euclid.** Let x = qy + r. A number dividing x and y divides r = x − qy. A number dividing y and r divides x = qy + r. So (x,y) and (y,r) have the same common divisors and the same gcd. The remainders are integers with 0 ≤ r < y, so they fall until one is 0. The pair (d,0) has gcd d. Solving the divisions backward writes d = sa + tb with integers s, t (signs go into s and t).

**P3, order.** If a^r ≡ 1 with r ≥ 1, a common divisor of a and N divides a^r and a^r − 1, so it divides 1. If gcd(a,N) = 1, P2 gives sa + tN = 1, so sa ≡ 1. The N+1 powers a^0..a^N have at most N residues, so a^u ≡ a^v with 0 ≤ u < v ≤ N. Multiply by s^u: a^(v−u) ≡ 1 with 1 ≤ v−u ≤ N. For the least such r, a^(x+r) ≡ a^x for all x ≥ 0, and a period p must give a^p ≡ a^0 = 1, so p ≥ r.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because no licence to redistribute was checked; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| lehman-2015-mcs | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf | 18 May 2015 | a07e73979a55f0be10633fcba12c0195f4475288a9b84331c8eb0de0e0a1571a | 200 | Section 8.2 with Lemma 8.2.1 (PDF pages 257, 258); Theorem 8.1.4 (d > 0); Section 8.6 (PDF pages 272 to 274) |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only version listed | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | 200 | Some basic number theory and the order finding problem (PDF pages 222 to 224) |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab comparison

The script `check.py` recomputed every row of the lab from its own formulas and compared the text exactly. 32,968 settings: every a from 0 to N−1 (some shifted below 0) for every N from 1 to 256 with a varied b, plus 40-digit, zero and signed inputs. 0 differences. In a real browser at 320px, 17 settings, hostile input included (empty, zero, negative, too large, letters, commas, decimals), gave the same text as the calculation, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. Wrong results were planted in the lab one at a time: 9 of 11 at the audited commit went unnoticed by the tests. The first repair of the tests did not read the row list for N = 1; the final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:18 | The kid reason for Euclid proves one direction only | [adaa15ae](https://github.com/alinademi/quantum-computing-central/commit/adaa15aea9e0f09a6a99ef97dc02b33a21098005) |
| P2 | L:20 | Kid level never said when powers return to 1, a Scope item | [9f8807ff](https://github.com/alinademi/quantum-computing-central/commit/9f8807ff59106ca1e0ed19373ed099eac8d00f50) |
| P2 | L:60 | The bound "at most N" did not follow from infinitely many powers | [eaf2c8e4](https://github.com/alinademi/quantum-computing-central/commit/eaf2c8e480475029d94838bdb8a63bef75701e40) |
| P2 | T | The tests missed 9 of 11 wrong readouts planted in the lab | [066b7c09](https://github.com/alinademi/quantum-computing-central/commit/066b7c09fd454f81f2fcfd8c66a53e8a57ab652d) |
| P3 | L:52, 60, 66 | Citations not on the claims they support; "order of a modular power"; Bézout not tied to Euclid | [63873daa](https://github.com/alinademi/quantum-computing-central/commit/63873daabdd3459ec3d0bc0394fcfbaa53d90141) |
| P3 | S:54 to 58 | Letters or an empty modulus gave "at most 40 digits", while the limit is 1 to 256 | [88a83f91](https://github.com/alinademi/quantum-computing-central/commit/88a83f912246b45614853aaaeb2c86a208d71610) |

## Changed claims, 2026-12-25, revision 3e75645501f6a5b7c8d3897d399c1467bb8e9566

Euclid is now explained in both directions, the kid level says that powers return to 1 exactly when the multiplier and the number of spots share no divisor above 1 (P3), and the bound is proved with N+1 powers (P3).

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [16e4bcd7](https://github.com/alinademi/quantum-computing-central/commit/16e4bcd74798a07cf4a48f750020ce79581f6661).

P2: the student recipe said "repeat the division" without saying of what (line 38). P3: "the multiplier" and "coprime bases" had no clear meaning (lines 20, 28).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ma-L1 | One division step a = qb + r keeps every common divisor, so the gcd does not change (line 38) | PROVEN | d divides a and b exactly when it divides b and r, as r = a − qb |
| ma-L2 | For N ≥ 1, powers of a return to 1 modulo N exactly when gcd(a, N) = 1 (lines 20, 28) | PROVEN | If a·a^(r−1) = 1 + mN, a common divisor divides 1. The other direction: the bound proof above |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

No lesson text changed; the lab or its tests did.

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [4dd1a0fe](https://github.com/alinademi/quantum-computing-central/commit/4dd1a0fe6d480f936a097d51aaa88efd93722fb5).

P2: no test read the rows for N = 1. P2: a modulus with zeros in front, such as 45 zeros and then 21, was refused as if it were outside 1 to 256; the zeros are now dropped.

The final run changed the lab file in 103 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 98. The 5 that no test sees change nothing a reader can get: four swapped arguments of gcd, and `a <= 0` for `a < 0` in the absolute value, where a = 0 gives 0 both ways. The run does not cover faults of other kinds, such as two changes at once.

Second repair, [428de3e0](https://github.com/alinademi/quantum-computing-central/commit/428de3e09f17947015ddf02e276ab8ba1d6b170c). P3: no test read a negative modulus with zeros in front; `-021` is refused with the range. The lab did not change.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 102 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
