# quantum-standards: lesson build (#190)

[Issue #190](https://github.com/alinademi/quantum-algos/issues/190). Writer evidence for a new lesson. Audited 2026-12-24 at commit be87bfc9ff8f7bc6a0e9f2d4bff57a1b639b5b41. Line numbers refer to `src/content/stops/quantum-standards.mdx` at that commit. Sim `src/lib/sims/quantum-standards.ts`, tests `quantum-standards.test.ts`.

**Scope:** the volt and ohm now come from the Josephson and quantum Hall effects, tied to fixed constants since 2019. **Needs:** quantum-sensing (built). The page says laboratories *can* realize the two units this way: the mise en pratique also allows a capacitance route for the ohm (p. 3).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qs-01 | The SI fixes the numbers of seven constants, among them h and e, from 20 May 2019 (2, 3, 28, 46) | Definition | SOURCE-VERIFIED | Brochure pp. 13, 14, 84 | none |
| qs-02 | Josephson steps U = n f / K_J (3, 30-32) | Effect | SOURCE-VERIFIED; PROVEN from the junction relation | Brun-Picard p. 2; proof 1 | locking itself is not proved |
| qs-03 | Hall plateaus R_K / i, i a whole number (3, 34) | Effect | SOURCE-VERIFIED; PROVEN for ideal channels | Brun-Picard p. 2; proof 2 | flatness in real samples not proved, said on the page |
| qs-04 | K_J = 2e/h = 483 597.848 416 984 GHz/V, R_K = h/e^2 = 25 812.807 459 3045 ohm (46-50) | Exact numbers | PROVEN (arithmetic); SOURCE-VERIFIED | tests; mise en pratique pp. 2, 3 | 15 digits |
| qs-05 | BIPM: the values follow from the assumption that the two equations are accurate, strongly supported by experiment and theory (50) | Maker's statement | SOURCE-VERIFIED | mise en pratique pp. 2, 3 | the word assumption is kept |
| qs-06 | 70 GHz step about 145 uV; about 69,000 steps for 10 V; R_K/2 about 12,906.4037 ohm (36) | Calculation | PROVEN | 70e9 / K_J = 144.75 uV; 10 V / that = 69,085; h / (2 e^2) = 12906.40373 | none |
| qs-07 | Exact numbers do not make a measurement exact (22, 38) | Statement | PROVEN | a definition fixes a constant, not an apparatus | none |
| qs-08 | Graphene and GaAs agree within 8.7e-11; tests the material, not h/e^2 (54) | Experiment | SOURCE-VERIFIED | Janssen p. 1 | none |
| qs-09 | mu0 was exactly 4 pi x 10^-7 and is now measured: 1.256 637 061 27(20) x 10^-6 (6, 56) | Definition; data | SOURCE-VERIFIED | Brochure p. 18; NIST list p. 1 | none |
| qs-10 | 1990 values 483 597.9 GHz/V and 25 812.807 ohm, dropped in 2018, new SI in force 2019 (58) | History | SOURCE-VERIFIED | Brochure pp. 64, 65, 84 | none |
| qs-11 | 1990 volt larger by 106.665e-9, 1990 ohm by 17.793e-9, so numbers go up (58, lab) | Calculation | PROVEN; SOURCE-VERIFIED | tests; mise en pratique pp. 2, 3 | none |
| qs-12 | Myth: not every electrical constant is exact (4-6) | Statement | SOURCE-VERIFIED | qs-09 | none |
| qs-13 | Kid picture and its break (16-22) | Picture | PROVEN | Plain form of qs-01, qs-03, qs-07, qs-08 | "same whatever it is made of" rests on qs-08 |
| qs-14 | Lab rows, Guess, badge, not-shown list (62-64) | Model output | PROVEN | quantum-standards.test.ts against values typed from the mise en pratique | none |

## Proofs

**1. Josephson steps.** Take the junction relation d(delta)/dt = 2 e V / hbar as the physical law of the device. If delta gains 2 pi n in every period 1/f, the average of d(delta)/dt is 2 pi n f, so the average voltage is (hbar / 2e) 2 pi n f = n f h / (2e) = n f / K_J.

**2. Hall plateaus, ideal channels.** A one-way channel filled up to an energy e V above the other end carries the current e times the number of states that pass per second. In one dimension the states per length per energy for one direction are 1 / (h v), so the number passing per second is (e V) v / (h v) = e V / h, and the current is e^2 V / h. With i such channels and no scattering back, I = i e^2 V / h, so V / I = h / (i e^2).

**3. The 1990 numbers.** A Josephson array gives U = n f / K, and its stated number is n f divided by the value of K used. So the number today is the 1990 number times K_J-90 / K_J. A Hall resistance is stated as R_K / i with the value of R_K used, so today's number is the 1990 number times R_K / R_K-90. Both factors are above 1.

## What goes out of date

New editions of the Brochure or mise en pratique; new CODATA value of mu0; better universality tests.

## Source errors and errata

None found. Errata search: not run. Von Klitzing 1980 (the curriculum's source) was not read: paid journal.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bipm-2019-si | https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf/2d2b50bf-f2b4-9661-f402-5f9d66e4b507?version=7.0&t=1780410776583 | 9th edition, V4.01 | 1979202 | `5442eea2c680caf77a9d96879205a97f57c7c270b98a0bd0126c18fefe47e02c` | BIPM site; title page | PDF pp. 13, 14, 18, 64, 65, 84 |
| bipm-2026-mep-ampere | https://www.bipm.org/documents/20126/41489676/SI-App2-ampere-2026.pdf/0987a90e-051b-dd7f-827d-3f7b32751a61?version=2.1&t=1793624332807 | Appendix 2 v1.01, 2 November 2026 | 192453 | `4026bb7a7f42970e31a865e9edd606a62252f54cc7831e964ab6c0d61884d62e` | BIPM site, linked from its mises en pratique page | PDF pp. 1-3 |
| brun-picard-2016-ampere | https://arxiv.org/pdf/1606.03964 | arXiv v2 | 864982 | `41f7c396c2c5d8c8d411c096e4be7bc4a62dca907069a4651e202ccc624e3c59` | Authors in the body; arXiv record names Phys. Rev. X 6, 041051; Crossref title matches the journal | PDF p. 2 |
| janssen-2012-graphene | https://arxiv.org/pdf/1202.2985 | arXiv v1 | 790031 | `9c1a5596905ee59f990301b317e3b13362549a92001834c2c0e58a7d95b16ad7` | Authors in the body; Crossref record of DOI 10.1088/0026-1394/49/3/294 | PDF pp. 1-3 |
| nist-2022-codata | https://physics.nist.gov/cuu/pdf/all.pdf | 2022 CODATA values | 193554 | `5c4a2c8127a80698d05f4d682bd4cac200dabcd9c2e9dd783661a0aa60f4bb1c` | NIST site | PDF p. 1 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#190](https://github.com/alinademi/quantum-algos/issues/190).
