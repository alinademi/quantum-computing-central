# lattice-crypto: lesson build (#206)

[Issue #206](https://github.com/alinademi/quantum-algos/issues/206). Writer evidence for a new lesson. Audited 2026-12-24 at commit 85bf4d2541a9845f5e9dde196447652d52eb2bf7. Line numbers refer to `src/content/stops/lattice-crypto.mdx` at that commit. Sim `src/lib/sims/lattice-crypto.ts`, tests `lattice-crypto.test.ts`.

**Scope:** lattice problems: learning with errors (behind ML-KEM and, with a short-solution problem, ML-DSA) and NTRU lattices (behind FN-DSA). The curriculum line put ML-DSA on learning with errors alone; FIPS 204 names a second problem, so it was changed. **Needs:** post-quantum (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| lc-01 | Learning with errors: find a secret from noisy equations mod p (3, 28, 40) | Definition | SOURCE-VERIFIED | Regev p. 2; FIPS 203 p. 22 | none |
| lc-02 | The toy: rows, sum, bit read, failure when errors pass 5; 529 secrets (30-34) | Calculation | PROVEN | proof 1; test | toy, not secure, stated |
| lc-03 | Encryption adds noisy equations and hides a bit far from correct (20, 32) | Method | SOURCE-VERIFIED | FIPS 203 p. 22 | none |
| lc-04 | Theorem 1.1: alpha p > 2 sqrt(n) and an LWE solver give a quantum approximation of GapSVP and SIVP (42) | Theorem | SOURCE-VERIFIED, reported | Regev p. 2 (formal form p. 18) | exception: its proof is the work of the paper |
| lc-05 | Peikert: classical reduction for GapSVP with a huge modulus or a less standard problem (44) | Theorem | SOURCE-VERIFIED, reported | Regev p. 6 | read in Regev's account, not in Peikert's paper |
| lc-06 | Theorem 1.1 as stated does not cover ML-KEM's noise; it is about plain LWE (46) | Calculation | PROVEN from stated definitions | Regev p. 14; FIPS 203 p. 48; proof 2 | our comparison; says nothing about strength |
| lc-07 | Practical instances are outside the range known to be NP-hard (46) | Status | SOURCE-VERIFIED | NIST IR 8413 p. 32 | a 2022 report |
| lc-08 | ML-KEM rests on Module-LWE, presumed hard (50) | Standard | SOURCE-VERIFIED | FIPS 203 pp. 3, 22 | none |
| lc-09 | ML-DSA rests on Module-LWE and SelfTargetMSIS (51) | Standard | SOURCE-VERIFIED | FIPS 204 p. 19 | none |
| lc-10 | Falcon: NTRU lattices, h = g/f, the NTRU assumption; its FIPS still being developed in October 2026 (52) | Specification and status | SOURCE-VERIFIED | Falcon p. 12; NIST IR 8547 p. 11 | dated |
| lc-11 | Nobody has proved these problems hard, also for quantum computers (3, 6, 22) | Status | SOURCE-VERIFIED | FIPS 203 p. 3 and FIPS 204 p. 11 say believed | none |
| lc-12 | Kid picture and its break (16-22) | Picture | PROVEN | plain form of lc-01 to lc-03 | none |
| lc-13 | Lab rows, Guess, badge, not-shown list (56-59) | Model output | PROVEN | proof 1; lattice-crypto.test.ts | none |

## Proofs

**1. The toy.** s = (5, 8), errors k(1, 0, -1, 1). The public sums at k = 1 are 19, 17, 7, 22 mod 23. A chosen set of rows gives u and v with v - u.s = 11 bit + E mod 23, E the sum of the chosen errors. The reader takes 1 if that number is nearer 11 than 0 around the circle. For |E| <= 5: with bit 0 the number is within 5 of 0, so at least 6 from 11; with bit 1 it is within 5 of 11, so at least 6 from 0. So the bit is right. E = 7 with bit 1 gives 18, at distance 5 from 0 and 7 from 11, so it is read as 0. There are 23 x 23 = 529 possible secrets.

**2. The noise comparison.** In the paper, Psi_alpha is a normal variable of mean 0 and standard deviation alpha/sqrt(2 pi), reduced mod 1; the noise mod p is that value times p, rounded. alpha alone is not the standard deviation. Before rounding, the standard deviation in whole numbers is alpha p / sqrt(2 pi). The condition alpha p > 2 sqrt(n) therefore means more than 2 sqrt(n) / sqrt(2 pi): 18.05 for n = 512, 22.11 for n = 768, 25.53 for n = 1024. ML-KEM's errors are drawn from the centered binomial distribution with eta = 2 or 3 (Table 2), the difference of two counts of eta fair bits, with variance eta/2: standard deviation 1 or 1.22. Its n is k times 256 = 512, 768, 1024 unknown numbers. 1.22 is far below 18, so the hypothesis of Theorem 1.1 is not met. The only conclusion is that the theorem as stated does not cover these settings. It does not show that they are weak. Rounding of ciphertexts, which adds further noise, is not counted here.

## What goes out of date

The state of the FIPS for FN-DSA (lc-10). NIST has planning notes on FIPS 203 (17 November 2025) and FIPS 204 (31 July 2026) pointing to errata spreadsheets; the spreadsheets were not read.

## Source errors and errata

None found in what was read. Regev's informal picture on p. 3 calls alpha p the standard deviation, while the definition on p. 14 gives alpha p / sqrt(2 pi); the lesson uses the definition. Papers on the hardness of module lattice and NTRU problems were not read (the archive that holds them refuses automated fetches), so nothing rests on them. A withdrawn 2024 claim of a quantum algorithm for LWE is not mentioned: only second-hand accounts were available.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| regev-2009-lwe | https://arxiv.org/pdf/2401.03703v1 | arXiv v1 (2024) | 715438 | `fea3b21a39e734a501b665ac8035f0a4ac9af10a015b84a85e34ea6ce9909d45` | Same title as Crossref 10.1145/1568318.1568324 | PDF pp. 1, 2, 3, 5, 6, 13, 14, 18 |
| nist-2024-fips203 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf | August 2024 | 1252341 | `fe1f12f32a7e44ec9fdebbf400cda843a40b506dee676725234dc6f7923b6cac` | Registry row | PDF pp. 3, 4, 22, 48 |
| nist-2024-fips204 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf | August 2024 | 3291746 | `57239b9f84c03227eda3ca0991204dc7764c79af9ce2e6824eda774918d46b6b` | Registry row | PDF pp. 11, 19 |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | Registry row | PDF pp. 1, 11 |
| alagic-2022-ir8413 | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | update 1 | 884808 | `ba91afac81e3bccb0fabdb5cf94d49a6deba5fbcdbcaff75fdbf0dea282205ac` | Registry row | PDF pp. 31, 32 |
| fouque-2020-falcon | https://falcon-sign.info/falcon.pdf | v1.2, 01/10/2020 | 382156 | `f887f3f9f367c664fb36639a830bf24390f19b3505abeac2e2c076fd1ad6c6f3` | Title and authors on p. 1 | PDF pp. 1, 12 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Registry row | PDF pp. 173, 174 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#206](https://github.com/alinademi/quantum-algos/issues/206).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
