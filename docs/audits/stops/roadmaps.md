# roadmaps: lesson build (#163)

[Issue #163](https://github.com/alinademi/quantum-algos/issues/163). Writer evidence for a new lesson. Audited 2026-12-24 at commit 7f3a070a74e26ef81dc2eaf2c318426891d250a2. Line numbers refer to `src/content/stops/roadmaps.mdx` at that commit. Model `src/lib/sims/roadmaps.ts`, tests `roadmaps.test.ts`.

**Scope:** what seven makers say they plan and by when, dated examples of plans met or replaced, and who checks. **Needs:** logical-qubits (built). The old scope asked how often dates slip; no source for a rate was found, so the curriculum line now asks for dated examples.

Every company statement is that company's claim. The evidence shows that the document says it, not that it is true or will happen.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rm-01 | A roadmap is a maker's own dated plan and not a delivery (3, 5-6, 16-22, 39) | Definition | SOURCE-VERIFIED | IBM roadmap page ("subject to change or withdrawal"); Pasqal chart note ("management's reasonable estimates") | none |
| rm-02 | Google: milestone 6, 10^6 physical qubits, logical error 10^-13, no year on the card (47) | Vendor statement | SOURCE-VERIFIED | Roadmap frame, milestone 6 card | none |
| rm-03 | Google: commercially relevant superconducting computers by the end of this decade (48) | Vendor statement | SOURCE-VERIFIED | Post of 24 Mar 2026 | Filed under 2030 in the lab, said there |
| rm-04 | IBM: 2029, Starling, 100 million gates, 200 logical qubits (49) | Vendor statement | SOURCE-VERIFIED | Article of 10 Jun 2025 | none |
| rm-05 | IonQ: 2027, 800 logical qubits, below 1e-7 (50) | Vendor statement | SOURCE-VERIFIED | Roadmap page, 2027 card | Page is undated |
| rm-06 | IonQ: 2030, 40,000 to 80,000 logical qubits, below 1e-12 for shallow memory schemes (51) | Vendor statement | SOURCE-VERIFIED | Post of 13 Jun 2025 | none |
| rm-07 | Pasqal: 2027E 20 logical, 99.9%; 2029E 200 logical, 99.999%; per what not said (52-53) | Vendor statement | SOURCE-VERIFIED | Chart p. 1, columns 2027E and 2029E | Chart is undated |
| rm-08 | PsiQuantum: site operational by end of 2027; first utility-scale system in the regime of 1 million physical qubits, with no year in the post; later new site and cryoplant date (54) | Vendor statement | SOURCE-VERIFIED | Announcements of 29 Apr 2024, 21 May 2026, 18 Jun 2026 | No new operating date is claimed either way |
| rm-09 | Quantinuum: 2027, Sol, 192 physical, about 100 logical, about 1e-5; Sol on track for 2H 2027 (55) | Vendor statement | SOURCE-VERIFIED | Post of 10 Sep 2024, chart; report of 5 Nov 2026 | none |
| rm-10 | QuEra: Libra 2028, 256 logical, target 1e-6, one error per million operations (56) | Vendor statement | SOURCE-VERIFIED | Roadmap page, last updated November 2026 | none |
| rm-11 | A rate needs a unit and conditions; only the QuEra line says per what (35, 58) | Reading of the lines above | PROVEN | Inspection of rm-02 to rm-10; lab rows | About the quoted lines only |
| rm-12 | 37% chance of no error for a million operations at 1e-6 (37) | Exact number | PROVEN | P1; test | Model stated on the page |
| rm-13 | IBM planned Condor, 1,121 qubits, for 2023 and introduced it on 4 Dec 2023 (62) | Release fact | SOURCE-VERIFIED | Posts of 15 Sep 2020 and 4 Dec 2023 | No claim about performance |
| rm-14 | Quantinuum's chart put Helios, 96 qubits, in 2025; a 2025 paper describes 98 qubits (63) | Release fact | SOURCE-VERIFIED | Chart of 2024; arXiv 2511.05465v1 (ransford-2025-helios) | No claim about performance |
| rm-15 | IBM's 2022 Kookaburra plan for 2025 and the 2025 plan for 2026; the 2022 post notes that the roadmap was updated (67) | Vendor statement | SOURCE-VERIFIED | Posts of 10 May 2022 and 10 Jun 2025 | Both statements side by side |
| rm-16 | QuEra's 2024 post: 100 logical qubits in 2026; the same post says the roadmap has been updated to Libra in 2028 (6, 68) | Vendor statement | SOURCE-VERIFIED | Post of 24 Apr 2024 | none |
| rm-17 | DARPA QBI: the 2033 question, three stages, not a competition, performers by stage as of 8 Oct 2026, stage C announcement (3, 70) | Programme fact | SOURCE-VERIFIED | darpa-qbi; darpa-qbi-stage-c-2026 | The list shows active performers only, said on the page |
| rm-18 | Guess answer 4 (lab) | Count over the data | PROVEN | P2; tests | none |

## Proofs

**P1.** With independent failures, each of chance p, in each of n operations, the chance of no failure is (1 - p)^n. For p = 10^-6 and n = 10^6, n ln(1 - p) = -1 - p/2 - ... = -1.0000005, so the value is e^-1.0000005 = 0.3679.

**P2.** A maker counts if one of its lines has a year, a logical qubit number (exact or rough) and an error rate or fidelity. From the data: IonQ (2027, 2030), Pasqal (2027, 2029), Quantinuum (2027), QuEra (2028). Google has a figure without year or count in one line and a year alone in the other. IBM's line has year and count without a figure. PsiQuantum's has a year alone. So the count is 4 of 7. This is a statement about the ten quoted lines, not about everything each maker has published.

## Source errors and errata

IonQ's cards write "Logical error state" and, for 2029 and 2030, "1.00^-12"; the page takes the 2030 figure from the post of 13 Jun 2025, which writes 1E-12. The IBM post of 10 May 2022 is titled "(Updated 2024)" and carries a disclaimer; its 2022 text on Kookaburra is what is quoted. PsiQuantum's site announcement carries 21 May 2026 in its text and 20 May in its metadata (US time).

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| google-roadmap | https://quantumai.google/roadmap | undated | 200, 132439 | `c03d767e123081347667e3d879dbdb4c5791c735c3632a3da12199508674a30d` | Page heading or text | Page shell |
| google-roadmap | https://quantumai.google/frame/roadmap/index_30cccd6b12c29056ff252bf30030366c05d5cce035230d3b95297f607abdc776.frame | undated | 200, 28632 | `cc98a90fbf24dfc256425a038af97dadf2fd557cc3aa57882e31b8f22fb762e3` | Page heading or text | Milestone cards, in the frame the page loads |
| google-2026-neutral | https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/ | 24 Mar 2026 | 200, 447502 | `335aa8cae1734ccafa4213419684adcbeb863bc0e2afa96dd97c450a86a9e1d9` | Page heading or text | Superconducting sentence |
| ibm-2025-ftqc | https://www.ibm.com/quantum/blog/large-scale-ftqc | 10 Jun 2025 | 200, 165811 | `aad6494e6354a11205bca4f7fbfd3b3cc791748dd215d5202a81ed06480a2c8a` | Page heading or text | Starling, Kookaburra |
| ibm-roadmap-page | https://www.ibm.com/roadmaps/quantum/ | undated | 200, 51361 | `9961eb489c8f0219a98847c26a5c1605c7de035e97ceab827ab2ced640671471` | Page heading or text | Disclaimer, 2029 entry |
| ionq-roadmap | https://ionq.com/roadmap | undated | 200, 117447 | `6b13dccefb9c5ed7320ec39b98096a12569cb3f8db65c2c0163f00e81f0bfa2a` | Page heading or text | Year cards |
| ionq-2025-accelerated | https://ionq.com/blog/ionqs-accelerated-roadmap-turning-quantum-ambition-into-reality | 13 Jun 2025 | 200, 156964 | `c1e57cd4ed6cad22ede3c7a5c70713578add5a786da07c24e4a80c3e5d7705d1` | Page heading or text | 2030 paragraph |
| pasqal-roadmap | https://www.pasqal.com/wp-content/uploads/2026/04/Pasqal-Roadmap-2026.pdf | undated | 200, 685669 | `76bccf693b2380ffa1af322d13c50a0f465b53d8620becdc2f0f767a82f6e7a1` | Chart title and maker logo | p. 1, read as an image |
| psiquantum-2024-australia | https://www.psiquantum.com/news-import/psiquantum-to-build-worlds-first-utility-scale-fault-tolerant-quantum-computer-in-australia | 29 Apr 2024 | 200, 300208 | `e603a020b5a01b468f8933de05f2df3520547a4ae1ec671cfd5eef2aa7b52f31` | Page heading or text | Site and first system |
| psiquantum-2026-site | https://www.psiquantum.com/news-import/psiquantum-unveils-new-australian-site-at-moreton-bay-central | 21 May 2026 | 200, 621923 | `0042ed2da54489bc8d7146d57812017e4381509ce0e2b0d3dae9724b6a26d390` | Page heading or text | New site |
| psiquantum-2026-ground | https://www.psiquantum.com/news-import/psiquantum-breaks-ground-in-australia-on-site-of-worlds-first-utility-scale-quantum-computer | 18 Jun 2026 | 200, 288385 | `1672e37911ebf72f9bea28231a071871cd50d16f9ba20424e910ce58c54dc476` | Page heading or text | Cryoplant date |
| quantinuum-2024-roadmap | https://www.quantinuum.com/blog/quantinuum-accelerates-the-path-to-universal-fault-tolerant-quantum-computing-supports-microsofts-ai-and-quantum-powered-compute-platform-and-the-path-to-a-quantum-supercomputer | 10 Sep 2024 | 200, 208177 | `85e86acd6dad25909033498cfbc117efd99b8ce8b76c64022154eaa7564e6037` | Page heading or text | Text and roadmap chart |
| quantinuum-2024-roadmap | (image on the page above) | chart image in the post | 200, 449716 | `db0eec9b815bc1ef3c1e9c262bef07e9d416908a40ab6b8bb7bba86238916292` | Chart title and maker logo | Year, qubit and error rows |
| quantinuum-2026-q3 | https://www.quantinuum.com/press-releases/quantinuum-reports-third-quarter-2026-results-and-raises-full-year-revenue-outlook | 5 Nov 2026 | 200, 212720 | `a68b0d7334d8b547370d38db2f0eb46116a4194a049ba3d9ead33a594676e891` | Page heading or text | Sol timing |
| quera-roadmap | https://www.quera.com/our-quantum-roadmap | November 2026 | 200, 153004 | `abfdd705c7a0ef1b2cd99de68f574a7f7d16a3172e64d3770022e0c593a9032a` | Page heading or text | Summary paragraph |
| quera-2024-phases | https://www.quera.com/blog-posts/the-road-to-large-scale-fault-tolerant-quantum-computers | 24 Apr 2024 | 200, 109832 | `652f94dd88ff973552394d96a0d046b564351a4fcae0d41e1adf63ec4e839262` | Page heading or text | Update note, phases |
| ibm-2020-roadmap | https://www.ibm.com/quantum/blog/ibm-quantum-roadmap | 15 Sep 2020 | 200, 87619 | `827074327cd69e97cc90a564b683306534d1fca8fffe770b54c7d16bdf9e8465` | Page heading or text | Condor |
| ibm-2022-roadmap | https://www.ibm.com/quantum/blog/ibm-quantum-roadmap-2025 | 10 May 2022 | 200, 114260 | `59eacdca9bd912cfe74fd0cbb04fb5dd44b9ca8cf6328e4243ea9f0564365973` | Page heading or text | Kookaburra, disclaimer |
| ibm-2023-roadmap | https://www.ibm.com/quantum/blog/quantum-roadmap-2033 | 4 Dec 2023 | 200, 106366 | `363de084c6d41131b7d05b160c6cdc1d0fb78ddddefabe6be105e23be427ca73` | Page heading or text | Condor introduced |
| darpa-qbi | https://www.darpa.mil/research/programs/quantum-benchmarking-initiative | list current to 8 Oct 2026 | 200, 51189 | `a2dfcdbd67c9e7d694714017de7e37fbf546b702f99bea99f57123b648e8455e` | Page heading or text | Stages, performers |
| darpa-qbi-stage-c-2026 | https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage | 7 Oct 2026 | 200, 42681 | `dc4598b0bfd579b477123cd2503779098fb2e31929271ee2fbdce12f40c60fdc` | Page heading or text | Stage C announcement |

## Independent review

Pending.

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#163](https://github.com/alinademi/quantum-algos/issues/163).
