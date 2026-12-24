# q-day: lesson build (#181)

[Issue #181](https://github.com/alinademi/quantum-algos/issues/181). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2c482b1dcc10871193938a60188fdfdd7ae8ba5c. Line numbers refer to `src/content/stops/q-day.mdx` at that commit. Sim `src/lib/sims/q-day.ts`, tests `q-day.test.ts`.

**Scope:** resource estimates for factoring RSA-2048 over time (20 million qubits in 2019, under 1 million in 2025, a 2026 preprint under 100,000), elliptic curves kept apart, and what follows for a reader. **Needs:** rsa, logical-qubits, shor (built).

**Model:** a table of published figures. The lab copies them and says which assumptions differ: number size, error rate, machine speed, code and links. It derives no resource count.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qd-01 | No computer today can break RSA-2048 (3, 46) | Reported | SOURCE-VERIFIED | NIST IR 8547, PDF p. 15 | Dated October 2026 |
| qd-02 | 2012: a 2000-bit number, about a billion qubits, about a day, 100 ns measurement, error about a tenth of the threshold (3, 18, 50) | Resource estimate, reported | SOURCE-VERIFIED | Fowler and others, PDF pp. 2-3, 52 | Smaller number, said so |
| qd-03 | 2019: 2048 bits, 20 million qubits, 8 hours; planar grid, 1e-3, 1 us, 10 us; Google and KTH (18, 32, 51) | Resource estimate, reported | SOURCE-VERIFIED | Gidney and Ekerå, PDF p. 1 | none |
| qd-04 | 2025: under 1 million, under a week, the same assumptions; sources of the saving; longer run from more Toffolis and fewer factories (18, 32-34, 52) | Resource estimate, reported | SOURCE-VERIFIED | Gidney 2025, PDF p. 1 | A bound, not a measured time, and said so |
| qd-05 | 2026: under 100,000 with the same rates, qLDPC codes and bounded longer links, about one month (18, 53) | Resource estimate, reported | SOURCE-VERIFIED | Webster and others, PDF pp. 1-2, 18 (Table VI) | The paper's text (p. 17) says 139 thousand for one week and its table 135 thousand; neither is used |
| qd-06 | 20 million / 1 million = 20; only the 2019 and 2025 lines are like for like (34, 55) | Calculation | PROVEN | P1; tests | none |
| qd-07 | Harvest now, decrypt later, and its three conditions (38) | Reported and argument | SOURCE-VERIFIED | NIST IR 8547, PDF p. 8; P2 | none |
| qd-08 | secp256k1: under 500,000 qubits, minutes, 1e-3, planar; circuits withheld, zero-knowledge proof (59) | Resource estimate, reported | SOURCE-VERIFIED | Babbush and others, PDF p. 1 | Preprint, said so |
| qd-09 | Survey: 26 experts, under 24 hours, 5 to 30 years, about 28% to 49% within 10 years, authors' interest (5-6, 61) | Opinion survey, reported | SOURCE-VERIFIED | Mosca and Piani, PDF pp. 1, 4, 6, 24, 36 and the declaration | Shown as opinions; no average of ours |
| qd-10 | NIST: deprecate after 2030, disallow under its standards after 2035; final, October 2026 (63) | Policy | SOURCE-VERIFIED | NIST IR 8547, PDF pp. 22, 24; approved 2026-10-21 | none |
| qd-11 | NCSC: complete migration by 2035, guidance of March 2025 (63) | Policy | SOURCE-VERIFIED | NCSC page, published 20 March 2025 | none |
| qd-12 | RSA is safe only while factoring is out of reach; Shor on an error-corrected machine; logical and physical qubits (16, 28-30) | Background | SOURCE-VERIFIED | The built rsa, shor, logical-qubits and resource-estimation lessons | none |
| qd-13 | Kid picture and its break (18-22) | Picture | PROVEN | P2 | none |
| qd-14 | Lab rows: other estimates (Beverland, fixed links, two atom layouts, modular atoms, cat qubits) with date, status, maker and day read | Resource estimates, reported | SOURCE-VERIFIED | Beverland PDF p. 18; fixed links p. 1; Cain PDF pp. 1-3, 6 (Fig. 3); Xue and Covey PDF pp. 1, 8, 10; Pappalardo and others PDF pp. 1, 5-6 | Preprints; companies' own marked |
| qd-15 | Guess, badge, not-shown list | Model output | PROVEN | P1; tests | none |

## Proofs

**P1.** Two entries are like for like when the number size, the error rate, the stated speed and the stated code and links are the same text. Among the eleven entries this holds for the 2019 and 2025 Gidney entries (the 2025 paper says it makes the same assumptions) and for the two layouts of one atom paper. A test lists all pairs. 20,000,000 / 1,000,000 = 20, and the 2025 count is below 1,000,000, so the factor is over 20.

**P2.** A recorded message is read only if it was recorded, its key exchange is broken afterwards, and its content still matters then; if any of the three fails, nothing is learned from it. A message already recorded is a copy the sender does not control, so a later software update cannot change it.

## What goes out of date

Every estimate and the survey. NIST and NCSC dates are planning dates and can change. A newer estimate may exist: no full search of the literature was made.

## Source errors and errata

- Webster and others v2: one week is 139 thousand qubits in the text (p. 17) and 135 thousand in Table VI (p. 18). Neither is shown.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/PhysRevA.86.032324 and 10.22331/q-2021-04-15-433 returned none. This does not show none exists. The preprints have no journal DOI.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| fowler-2012-surface | https://arxiv.org/pdf/1208.0928v2 | arXiv v2 | 2552441 | `eaeb6b9d1283fc0fe1040aebb8248a6ea2e7f514ed3981cd8bbfa9e1fb4d4000` | PDF pp. 2-3, 52 |
| gidney-2021-rsa | https://arxiv.org/pdf/1905.09749v3 | arXiv v3 | 1285111 | `297bfeafbc0705e915e2c886103e77676cd0b483699a79bb51ea75a077727912` | PDF p. 1 |
| beverland-2022-estimation | https://arxiv.org/pdf/2211.07629v1 | arXiv v1 | 4047190 | `61e443fac514aa7a1073b381e70da8795c7a3fb1a823b8f45bcd7186389ad5c8` | PDF p. 18 |
| gidney-2025-million | https://arxiv.org/pdf/2505.15917v1 | arXiv v1 | 4175818 | `3c42eedf9aa4a060d3ffb587dbcebb926e015a20113672c025b6cd32fbc8f189` | PDF p. 1 |
| webster-2026-pinnacle | https://arxiv.org/pdf/2602.11457v2 | arXiv v2 | 1188743 | `912b37f47e311f3b88ce22d3c885f09fddd0fec4960049d47f638e441f2408ec` | PDF pp. 1-2, 17-18 |
| webster-2026-fixed | https://arxiv.org/pdf/2609.21249v1 | arXiv v1 | 548491 | `77a65d995ad6f786206380699121f622197f35e56f65dcb5633c6f58b8bc3224` | PDF p. 1 |
| cain-2026-atoms | https://arxiv.org/pdf/2603.28627v1 | arXiv v1 | 5297101 | `9e38a056179ed432e34642744de74521e91b14e45a1a6f860014221f90a39180` | PDF pp. 1-3, 5-6 |
| babbush-2026-ecc | https://arxiv.org/pdf/2603.28846v2 | arXiv v2 | 1964648 | `1f59d951d24f360bb5fd89a25b22f28825519c65e17428f5ab204e7c2106ae99` | PDF p. 1 |
| xue-2026-modular | https://arxiv.org/pdf/2605.03951v2 | arXiv v2 | 2103807 | `bfc5f952a47b68e8e9a9cd65623ce5e1d7e94d5f76048a849879721164e7fe0b` | PDF pp. 1, 3, 8, 10 |
| pappalardo-2026-cat | https://arxiv.org/pdf/2610.37839v2 | arXiv v2 | 5425329 | `ac9e30a249b99a533eb137555a4d0b01b6a5c1d08a22af9dbefda5c04138bae2` | PDF pp. 1, 5-6 |
| mosca-2026-timeline | https://globalriskinstitute.org/mp-files/pdf-quantum-threat-timeline-report-2025.pdf/ | March 2026 | 9075183 | `b4df230e5a0049ed916a895f2c4553bf3d125f4122588e421fb585c40994915e` | PDF pp. 1-6, 17-19, 24, 32, 36 |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | PDF pp. 2, 8, 15, 22-24 |
| ncsc-2025-pqc | https://www.ncsc.gov.uk/guidance/pqc-migration-timelines | page dated 20 March 2025 | 264421 | `fd7f17ab714297cd4df0190768300b58a287f4d253dfbd76d1af03c8bb928157` | milestones |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#181](https://github.com/alinademi/quantum-algos/issues/181).
