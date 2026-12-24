# ml-dsa: lesson build (#251)

[Issue #251](https://github.com/alinademi/quantum-computing-central/issues/251). Writer evidence for a new lesson. Audited 2026-12-24 at commit f4376d2a440bc0932b47335ac32fecbdee522b35. Line numbers refer to `src/content/stops/ml-dsa.mdx` at that commit. Model `src/lib/sims/ml-dsa.ts`, tests `src/lib/sims/ml-dsa.test.ts`.

**Scope:** NIST's main post-quantum signature, from CRYSTALS-Dilithium, published 13 August 2024. **Needs:** lattice-crypto, built.

**Model:** a one-number toy of rejection sampling. It has no security, and the page says so.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| md-01 | NIST's main post-quantum signature, FIPS 204, from CRYSTALS-Dilithium, 13 August 2024 (3, 22, 30, 44) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.1, 11; IR 8413-upd1 p.11 | "Main" rests on NIST recommending Dilithium as the primary signature algorithm |
| md-02 | Believed secure, not proven (3, 38) | Source fact | SOURCE-VERIFIED | FIPS 204 p.11 | "Not proven": no unconditional proof; see md-13 |
| md-03 | Myth: signing is not encryption run backwards (5-6) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.19-20 | Construction is a proof of knowledge with a hash |
| md-04 | Dice picture and where it breaks (16-24) | Teaching picture | PROVEN as a picture | P2; tests | none |
| md-05 | Factoring and discrete-log signatures are at risk (30) | Source fact | SOURCE-VERIFIED | FIPS 204 p.11 | none |
| md-06 | Commit, hash to challenge, answer, check, restart (32, 48) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.20, 33-36 | Hints and encodings summarized |
| md-07 | Worked example: 7 of 20 for s = 2 and s = -2 (34) | Calculation | PROVEN | P2; tests | Said to be nothing like the real scheme |
| md-08 | Sizes 1312 and 2420 bytes; all nine sizes (36, 54-56) | Source fact and derivation | PROVEN | FIPS 204 pp.25-26; P1; tests | none |
| md-09 | Keys: ring, q, A, s1, s2, t; public key holds seed and high bits of t (46) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.20, 33 | none |
| md-10 | Why the z check works; 0.54, 0.62, 0.66 (50) | Derivation | PROVEN | P2, P3; tests | Model of the check, said; not a security proof |
| md-11 | Categories and expected loops 4.25, 5.1, 3.85; errata sheet proposes 4.36, 5.14, 3.91 and 821 for 814, not official (52-58) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.25, 62; errata sheet | Both printed together |
| md-12 | Hedged by default, deterministic not where side channels matter; no floating point (60) | Source fact | SOURCE-VERIFIED | FIPS 204 pp.21, 23 | none |
| md-13 | Aim of strong unforgeability; MLWE and SelfTargetMSIS; classical ROM reduction to MLWE and MSIS, loose; quantum ROM: MLWE and SelfTargetMSIS (62-65) | Source facts and reported theorems | SOURCE-VERIFIED | FIPS 204 p.19; team spec pp.6, 23 | Deep results, reported as the team's statements |
| md-14 | Preprint: earlier proof analyzed the aborts wrongly, later fixed; authors say they give the first quantum hardness proof of SelfTargetMSIS, for larger parameters (66) | Preprint, reported | SOURCE-VERIFIED | 2312.16619v2 pp.1, 3, 4 | "The authors say"; no verdict on ML-DSA |
| md-15 | The standard's loop counts agree with the team's approximation (58) | Calculation | PROVEN | P4; team spec p.15; tests | Table 1 prints 5.1 where the formula gives 5.09 |
| md-16 | Lab rows, guess, badge "Math calculation" (72-75) | Model output | PROVEN | P2; tests; browser pass | none |

## Proofs

**P1 (sizes).** q = 8380417 has 23 bits and d = 13 are dropped. Public key: 32 bytes of seed and, for each of k polynomials, 256 x 10 bits: 32 + 320k. Private key: 32 + 32 + 64 bytes, then l + k small polynomials at bitlen(2 eta) bits a coefficient and k polynomials at 13 bits: 128 + 32((l+k) bitlen(2 eta) + 13k). Signature: lambda/4 bytes of hash, l polynomials at 1 + bitlen(gamma1 - 1) bits, and omega + k bytes of hint: lambda/4 + 32l(1 + bitlen(gamma1 - 1)) + omega + k. With Table 1 this gives (2560, 1312, 2420), (4032, 1952, 3309), (4896, 2592, 4627).

**P2 (the check on z).** c has tau coefficients of size 1; s1 has coefficients of size at most eta. A coefficient of c s1 modulo X^256 + 1 is a signed sum of tau coefficients of s1, so its size is at most beta = tau eta. Fix c and let y be uniform on the integers in (-gamma1, gamma1], 2 gamma1 values. For |z| <= gamma1 - beta - 1, y = z - cs1 has size at most gamma1 - 1, so it is in range, and it is the only y giving z. So each kept z has chance 1/(2 gamma1), whatever cs1 is; there are 2(gamma1 - beta) - 1 such z. Toy: gamma1 = 10, beta = 6, kept z from -3 to 3, 7 of 20 rolls; with s = 2, c = 3, z = y + 6.

**P3.** The 256l coefficients of y are independent in the model, so all pass with chance (1 - (2 beta + 1)/(2 gamma1))^(256l): 0.5415, 0.6189, 0.6624.

**P4.** e^(256 beta (l/gamma1 + k/gamma2)) with Table 1 values gives 4.255, 5.094, 3.852. It is the team's approximation (spec p.15, equation 5), not an exact count.

## Reported results

The security reductions (team spec) and the two statements from the 2024 preprint are reported, not re-proved. The preprint is not called established.

## Source errors and errata

NIST's potential-updates sheet for FIPS 204 (last updated 31 July 2026) was read in full. Only the loop counts and the loop limit touch this page. Its other entries concern wording, symbols, links, Appendix A, one bound in Algorithm 40 and a return value.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL. "Pages read" lists the pages whose passages were used.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| nist-2024-fips204 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf | August 2024 | 3291746 | `57239b9f84c03227eda3ca0991204dc7764c79af9ce2e6824eda774918d46b6b` | 1, 11, 19-23, 25-26, 33-36, 62-63 |
| nist-2026-fips204-updates | https://csrc.nist.gov/files/pubs/fips/204/final/docs/fips-204-potential-updates.xlsx | 31 July 2026 | 23071 | `5bc93ce63bc647e6d1d456cb2d3a171426c15aca4a7a0e0edd40d08b7a34c793` | whole sheet |
| bai-2021-dilithium | https://pq-crystals.org/dilithium/data/dilithium-specification-round3-20210208.pdf | 3.1, 8 February 2021 | 1203112 | `3d8c26f44f3b2932b11e6bf05518e78c4d6a0992ae92ebc5d2f390be1d17d458` | 1, 6-7, 15, 23-24 |
| jackson-2024-dilithium | https://arxiv.org/pdf/2312.16619v2 | v2 | 929673 | `fa6182c8eaa42997fb452c1c797b9cc1e7d214683b4e324678fc2047b08e580c` | 1, 3-5 |
| alagic-2022-ir8413 | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | update 1 | 884808 | `ba91afac81e3bccb0fabdb5cf94d49a6deba5fbcdbcaff75fdbf0dea282205ac` | 4, 11, 52-53 |

## Checks

`src/lib/sims/ml-dsa.test.ts`: 8 tests. Changing the range test from `>=` to `>` makes 3 of them fail. Known-answer tests, encodings and side-channel papers were not looked at.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#251](https://github.com/alinademi/quantum-computing-central/issues/251).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

Open, P3: the page says the standard bars the deterministic form where side channels are a concern, but drops "and where they cannot be otherwise mitigated" (FIPS 204 p. 21).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

| ID | Claim or change (line) | Status | Proof or source |
|---|---|---|---|
| ml-dsa-r01 | The deterministic form "should not be used on platforms where side channels are a concern and cannot be otherwise mitigated" (60) | SOURCE-VERIFIED | [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf#page=21), PDF p. 21. |

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
