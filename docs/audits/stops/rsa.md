# rsa: lesson build (#128)

[Issue #128](https://github.com/alinademi/quantum-computing-central/issues/128). Writer evidence for a new lesson. Audited 2026-12-24 at commit 4b4513a48341668b48f0f2b9333eb31c26d45710. Line numbers refer to `src/content/stops/rsa.mdx` at that commit. Sim `src/lib/sims/rsa.ts`, tests `rsa.test.ts`.

**Scope:** Shor's algorithm factors and takes discrete logs, which breaks RSA, Diffie-Hellman and elliptic curves. **Needs:** shor, crypto-basics (built).

**Model:** textbook RSA with N = 55; Diffie-Hellman mod 23; the curve y² = x³ + 2x + 2 mod 17 with P = (5, 1). The lab finds each hard number by trying every value and says so. It runs no quantum algorithm.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rsa-01 | Shor's algorithms factor and take discrete logarithms in polynomial time on a large error-corrected quantum computer, so RSA, Diffie-Hellman and elliptic-curve keys fall (3, 22, 38, 52) | Theorem, model condition | SOURCE-VERIFIED | Shor sections 5 and 6, PDF p. 15 and p. 19; Proos and Zalka, abstract; audited earlier in `shor` and `discrete-log` ([batch 08](../batch-08.md)) | none |
| rsa-02 | No fast classical method is known; none is proved not to exist (3, 24, 52) | Open question | SOURCE-VERIFIED | Shor PDF p. 20 (the fastest method known is sub-exponential); batch 08 | none |
| rsa-03 | RSA returns every message from 0 to N − 1 (30, 46) | Theorem | PROVEN | P1; test "every message 0 to 54" | none |
| rsa-04 | The factors of N give d (32, 48) | Algorithm | PROVEN | P2 | none |
| rsa-05 | It is not known that reading RSA messages requires factoring (48) | Open problem | SOURCE-VERIFIED | Boneh, Open Problem 1, PDF p. 3 | A 1999 survey; a web search on 2026-12-24 found the question still described as open |
| rsa-06 | Both sides get the same key, and any x with g^x = A (or xP = aP) gives Eve the key (34, 36, 50) | Theorem | PROVEN | P3; tests for every pair of secrets | none |
| rsa-07 | Whether a discrete logarithm is necessary is another question; the 1976 authors had no proof (50) | Historical | SOURCE-VERIFIED | Diffie and Hellman PDF p. 6 | none |
| rsa-08 | Points of a curve over a prime field have an addition rule that makes a group (36, 52) | Theorem | SOURCE-VERIFIED for general curves; PROVEN for the toy curve | SEC 1 section 2.2.1; test "19 points form a group" checks all triples | The general theorem is textbook and not re-proved here |
| rsa-09 | Worked values: 9 locks to 14; A = 8, B = 19, key 2; 7P = (0, 6), 3P = (10, 6), shared (6, 3) (32, 34, 36) | Arithmetic | PROVEN | Tests "worked examples" (BigInt and a full point count) | none |
| rsa-10 | The discrete logarithm method works on curve points, given reversible addition circuits (52) | Theorem | SOURCE-VERIFIED | Proos and Zalka, abstract (curves over a prime field) | none |
| rsa-11 | Best known classical methods: number field sieve (heuristic) for factoring and logs mod p; about √r group steps for well-chosen curves (52) | State of the art | SOURCE-VERIFIED | Shor PDF p. 20; `shor` and `discrete-log`, batch 08 | none |
| rsa-12 | At comparable classical security, curves need fewer qubits than RSA, so they look like the easier target (54) | Estimate | SOURCE-VERIFIED | Roetteler et al., abstract, PDF p. 1 | An estimate for their circuits; the page says so |
| rsa-13 | As of October 2026 no existing quantum computer able to attack cryptography threatens current security levels (6, 22, 56) | Dated fact | SOURCE-VERIFIED | NIST IR 8547 final, section 3, PDF p. 15, quoted | The public draft says "cryptographically relevant"; the final says "cryptanalytically relevant" |
| rsa-14 | A 2022 preprint factored up to 48 bits and estimated 372 qubits; a 2023 preprint reported the method fails at random 80-bit numbers (6, 56) | Reported results, preprints | SOURCE-VERIFIED | Yan et al., abstract; Khattar and Yosri, abstract | none |
| rsa-15 | Plain RSA locks a message the same way each time and leaves 0 and 1 unchanged; plain Diffie-Hellman does not check the other end (40) | Limit | PROVEN | c depends only on m, e, N; 0^e = 0 and 1^e = 1; no value sent names its sender | none |
| rsa-16 | Lab rows, Guess answer "nothing more", "Classical demo", not-shown list (60-62) | Model output | PROVEN | Tests run every system and hidden number | none |

## Proofs

**P1.** For a prime p not dividing m, the numbers m, 2m, …, (p − 1)m are the residues 1, …, p − 1 in some order, so m^(p−1) (p − 1)! ≡ (p − 1)!, and (p − 1)! can be cancelled: m^(p−1) ≡ 1. With ed = 1 + k(p − 1)(q − 1), this gives m^(ed) ≡ m mod p. If p divides m, both sides are 0. The same holds mod q. Two different primes that divide m^(ed) − m give pq dividing it.

**P2.** With p and q known, (p − 1)(q − 1) is known. e has no common divisor with it above 1, so the extended Euclidean algorithm gives d with ed ≡ 1 mod (p − 1)(q − 1), and P1 applies.

**P3.** (g^b)^x = g^(bx) = (g^x)^b. If g^x ≡ A then this is A^b, and A^b = (g^a)^b is the key. In a commutative group written additively, x(bP) = (xb)P = b(xP), and xP = aP makes this abP.

## Source errors and errata

- Web searches on 2026-12-24 for the 1976, 1978, 1997, 1999, Roetteler and Proos-Zalka sources turned up no erratum, and the NIST page for IR 8547 lists none. SEC 1 and the two 2022 and 2023 preprints had one combined search with nothing relevant. These are not full errata checks.
- A news article of 26 September 2026 (privacyguides.org) reports a classical signature forgery against 1024-bit RSA that uses a signing oracle and does not factor the key. The paper (eprint.iacr.org 2026/2131) was not read: that site refuses automated fetches. The lesson makes no claim that it contradicts.
- Dated fact check, 2026-12-24: two large factoring results announced in September 2026 ([RSA-260](https://cognition.com/blog/factoring-rsa-260), [RSA-896](https://saweis.net/posts/rsa-896.html)) used classical computers on public challenge numbers. Neither page reports a broken key in use. A third announcement (November 2026, mersenneforum.org) answered HTTP 403 and was not read. The lesson names no factoring record.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, no cookies, logged out, all HTTP 200. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| rivest-1978-rsa | https://people.csail.mit.edu/rivest/Rsapaper.pdf | author copy | 182059 | `f7b1f78d9a7cbeb85e32b8c563a6db60771a5cc4bdc55580645f7cb778a4966b` | Title and authors, p. 1 | PDF p. 7, section VI |
| diffie-1976-directions | https://ee.stanford.edu/~hellman/publications/24.pdf | author copy | 2216632 | `03fa2f493a1448a309586b9cf9e5c3a4dfd14735e0786cc94674519570b890ff` | Title and authors | PDF p. 6 |
| boneh-1999-rsa | https://crypto.stanford.edu/~dabo/papers/RSA-survey.pdf | author copy | 310695 | `3ce350e43d2afdaf72f772ec8cb8c5df60e94e1bbc2028b45df4ad7619fc4eff` | Title and author | PDF p. 3 |
| certicom-2009-sec1 | https://www.secg.org/sec1-v2.pdf | 2.0 | 970457 | `54687189af3de645756a30a801b596fd14c6566992c13bfd58eede399f324a89` | Title page | PDF pp. 13-14, 33 |
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2 | arXiv v2 | 315663 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | Title and author | PDF pp. 15-20 |
| proos-2003-ecc | https://arxiv.org/pdf/quant-ph/0301141v2 | arXiv v2 | 330595 | `419931fc19f08a956e68c5b451f2b8426ec88b891946d05d65e2fbed2bda6b04` | Title and authors | PDF p. 1 |
| roetteler-2017-ecc | https://arxiv.org/pdf/1706.06752v3 | arXiv v3 | 866330 | `9d761d0a72c0fd395778487c29b667aecaa3505a898de98bf5a114a70328c941` | Title and authors | PDF p. 1 |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | Title page, approved 2026-10-21 | PDF p. 15 |
| yan-2022-factoring | https://arxiv.org/pdf/2212.12372 | arXiv v1 | 6510078 | `57c8c0cf7a25abb92e42ed8f5dad43e2938f1825f21ebfabc77002a555f5620d` | Title and authors | PDF p. 1 |
| khattar-2023-factoring | https://arxiv.org/pdf/2307.09651 | arXiv v2 | 154259 | `efe360b2fe43c918eb521033f7d2b93f6d13af34ff1971cf815a36d4633a7b8a` | Title and authors | PDF p. 1 |
| aaronson-2018-qclec (pick) | https://www.scottaaronson.com/qclec.pdf | current | 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Title page | PDF p. 151, section 19.1 |
| dewolf-notes (pick) | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | current | 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Title page | PDF p. 167, section 18.1 |
| chen-2016-ir8105 (pick) | https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf | 2016 | 199673 | `da3c1c6915e4043131a901d487c7a06de3b88d2e05ffe8a083e800f4e752559a` | Title page | PDF p. 6, section 1 |

## Independent review, 2026-12-24, revision 1f13c7ce81fc050a02075af9ccc865362651db43

PASS. The review is the `Review:` line for this revision on [#128](https://github.com/alinademi/quantum-computing-central/issues/128).
