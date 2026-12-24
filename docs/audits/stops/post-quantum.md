# post-quantum: lesson build (#183)

[Issue #183](https://github.com/alinademi/quantum-computing-central/issues/183). Writer evidence for a new lesson. Audited 2026-12-24 at commit 86a6819ba7f507a6fb6e8135307e89faa144f3b5. Line numbers refer to `src/content/stops/post-quantum.mdx`.

**Scope:** classical algorithms built on problems quantum computers are not known to solve: lattices, codes, hashes. **Needs:** rsa (built). Single schemes, migration dates and the machine size question stay with their own stops.

**Model (lab):** two secret numbers mod 13; six fixed equations (3,4), (2,5), (1,1), (4,1), (6,9), (7,2) with secret (5, 8) and fixed errors 1, -1, 0, 1, 0, -1; all 169 secrets are tried. A toy, not a scheme.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| post-quantum-01 | Post-quantum algorithms are public-key algorithms for ordinary computers, designed against quantum attackers; they need no quantum computer and are not quantum key distribution (2, 3, 20, 42) | Definition | SOURCE-VERIFIED | IR 8105 p. 4 (goal quoted) | none |
| post-quantum-02 | FIPS 203, 204, 205 published 13 August 2024: names, purpose, family (3, 50-52) | Fact | SOURCE-VERIFIED | Each standard; csrc.nist.gov FIPS list, read 2026-12-24 | none |
| post-quantum-03 | Believed secure or presumed hard, not proven (3, 6, 22, 51-52) | Status | SOURCE-VERIFIED | FIPS 203 p. 22, FIPS 204 p. 11, FIPS 205 p. 11 | none |
| post-quantum-04 | SP 800-208: LMS and XMSS, state must be kept, October 2020 (53) | Fact | SOURCE-VERIFIED | SP 800-208 pp. 2-4 | none |
| post-quantum-05 | SP 800-230 is an initial public draft of 13 April 2026 (55) | Fact | SOURCE-VERIFIED | Its csrc page, read 2026-12-24 | Status can change |
| post-quantum-06 | FN-DSA and HQC selected; no public draft found (55) | Fact and search result | SOURCE-VERIFIED for the selection | NIST project page; a search of the csrc FIPS list, and the draft addresses for FIPS 206 and 207 gave 404 | A search result, not proof that no draft exists |
| post-quantum-07 | A FIPS for HQC-KEM is under development; HQC rests on a quasi-cyclic decoding problem (55) | Fact | SOURCE-VERIFIED | IR 8547 p. 11; IR 8545 p. 17 | none |
| post-quantum-08 | Public key, ciphertext and signature sizes (59-61) | Table values | SOURCE-VERIFIED | FIPS 203 Table 3 p. 48; FIPS 204 Table 2 p. 26; FIPS 205 Table 2 p. 53 | none |
| post-quantum-09 | ML-KEM unknowns hold 512, 768 or 1024 numbers (38) | Arithmetic from a table | PROVEN from source | FIPS 203 Table 2 p. 48: n = 256, k = 2, 3, 4 | none |
| post-quantum-10 | Shor solves factoring and discrete logarithms; no public way to use it on these problems (28, 40) | Fact | SOURCE-VERIFIED | IR 8547 pp. 10-11; claim 03 | "No way is publicly known" |
| post-quantum-11 | Search of N with no structure takes about √N quantum steps and no fewer, up to a constant (40) | Theorem | SOURCE-VERIFIED | Bennett and others p. 1 | Proof not rederived |
| post-quantum-12 | If P = NP, signatures with a quick deterministic check can be forged, so proving a family secure would prove P differs from NP (63) | Theorem | PROVEN | P3; Clay page lists P vs NP as unsolved | About a family, not one size |
| post-quantum-13 | Rainbow: finalist; category 1 key recovered in a little over two days on one laptop (6, 67) | Reported result | SOURCE-VERIFIED | IR 8413-upd1 pp. 20, 26 | The attack was not rerun |
| post-quantum-14 | SIKE: fourth round; SIKEp434 broken in under an hour, classical computer; called insecure by NIST (6, 68) | Reported result | SOURCE-VERIFIED as reported | Sutherland p. 2; IR 8545 pp. 15, 24 | Sutherland is a summary; the attack paper was not read |
| post-quantum-15 | Worked example: 8 and 11 give (5, 8); 9 and 10 give (10, 11) by elimination; 9 pairs fit (30-36) | Arithmetic | PROVEN | P1; tests | none |
| post-quantum-16 | 9, 3 and 1 secrets for 2, 3 and 6 equations; 169 in all (36, 38) | Computed | PROVEN | P1, P2; tests | For these fixed equations |
| post-quantum-17 | The toy as a lattice (70) | Theorem | PROVEN | P4 | none |
| post-quantum-18 | Picture, myth, lab labels, badge, not shown, guess (22, 5, 74-76) | Analogy and model output | PROVEN | Tests run every setting; P1 | none |

## Proofs

**P1.** For rows (3,4) and (2,5) the determinant is 3*5 - 4*2 = 7, not 0 mod 13. 13 is prime, so the map s to As is one to one on the 169 pairs. A pair fits noisy right sides b when As = b - e for some e in {-1,0,1}^2. There are 9 choices of e and each has one solution, all different. With no error there is one. Inverse of 7 is 2, so from (8, 11): s = 2(8*5 - 4*11) = -8 = 5 and t = 2(3*11 - 2*8) = 34 = 8. From (9, 10): s = 2*5 = 10, t = 2*12 = 24 = 11.

**P2.** With 3 and 6 equations the counts 3 and 1 are by trying all 169 pairs (test "2, 3 and 6 equations").

**P3.** Let a signature scheme have a deterministic check V(pk, m, x) that runs in polynomial time, with signatures of polynomial length. The honest signer shows that for each key and message some x passes. "Is there a passing x that starts with these bits?" is a question in NP. If P = NP it is answered in polynomial time, so asking it bit by bit builds a passing x from pk and m alone. That is a forgery. So if no polynomial-time forger exists for a family of such schemes, P differs from NP.

**P4.** Let L be the set of y in Z^m with y = As mod 13 for some integer pair s. L is closed under addition and negation and contains 13Z^m, so it is a lattice. A secret fits b when some y in L with y = As mod 13 lies within 1 of b in each entry. For two independent rows A is invertible mod 13, so L = Z^2.

## Source errors and errata

- My plan said SIKEp434 fell "on one core". Sutherland gives one core for the smaller SIKEp217 challenge only, so the lesson does not say it for SIKEp434.
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| nist-2024-fips203 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf | 13 August 2024 | 1252341 | `fe1f12f32a7e44ec9fdebbf400cda843a40b506dee676725234dc6f7923b6cac` | pp. 3, 22, 48 |
| nist-2024-fips204 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf | 13 August 2024 | 3291746 | `57239b9f84c03227eda3ca0991204dc7764c79af9ce2e6824eda774918d46b6b` | pp. 3, 11, 26 |
| nist-2024-fips205 | https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf | 13 August 2024 | 1055752 | `8ef34228276f3386d23cb0da8c14592b8cfb0db3358016bba64df7a004f8d13d` | pp. 11, 53 |
| cooper-2020-sp800208 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf | October 2020 | 872986 | `9ac6bee3da878e883874847b40f80d2265d6268385d8201f866581437533465f` | pp. 2-4 |
| chen-2016-ir8105 | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf | April 2016 | 199673 | `da3c1c6915e4043131a901d487c7a06de3b88d2e05ffe8a083e800f4e752559a` | p. 4 |
| alagic-2022-ir8413 | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | upd1 | 884808 | `ba91afac81e3bccb0fabdb5cf94d49a6deba5fbcdbcaff75fdbf0dea282205ac` | pp. 20, 26 |
| alagic-2025-ir8545 | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf | March 2025 | 588999 | `d802f4849a52d18001533cef86e0950f31350643cc06881ee62b2382e1ea0e9d` | pp. 15, 17, 24 |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | pp. 10-11 |
| sutherland-2022-sidh | https://math.mit.edu/~drew/CastryckDecruSikeAttack.pdf | 1 August 2022 | 295382 | `33f7725edc2d36ab1feb407cb79ed7bfdc523c84740a751a1d00d2a6c5911546` | pp. 1-2 |
| bennett-1997-strengths | https://arxiv.org/pdf/quant-ph/9701001v1 | v1 | 234713 | `7ade70e376984bcf3ee1770cd3b7670633d02d24afa680039b9058c2e1f8c76e` | p. 1 |
| clay-p-vs-np | https://www.claymath.org/millennium/p-vs-np/ | page read 2026-12-24 | 201811 | `25b46d1f8200696fc9be6c74090a4b1869f99b9b04cd70a7ae7ea6ec5a1f0c20` | status line |
| nist-pqc-project | https://csrc.nist.gov/projects/post-quantum-cryptography | page read 2026-12-24 | 60894 | `3430e7eed6cbee59b53195eb2f1478d9a474a06bc5aa1ff9a650e3067e858b5d` | selection sentence |
| nist-2026-sp800230ipd | https://csrc.nist.gov/pubs/sp/800/230/ipd | page read 2026-12-24 | 48401 | `ee3bd6107ec2aad8917fa609045c4b1450a54daa0d46cd7d41e562423093bf6e` | title, date |

## Not checked

The Rainbow attack paper (the eprint site refused the request) and the Castryck and Decru paper; Bernstein and Lange (Nature, paywalled); the proof of the search lower bound; the standards beyond the pages listed; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#183](https://github.com/alinademi/quantum-computing-central/issues/183).
