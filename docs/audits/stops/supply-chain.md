# supply-chain: lesson build (#280)

[Issue #280](https://github.com/alinademi/quantum-computing-central/issues/280). Writer evidence for a new lesson. Written 2026-12-24 for commit e5100f15febf715f5b0062112b90819aa19fd0aa. Line numbers refer to `src/content/stops/supply-chain.mdx` at that commit.

**Scope:** what builders must buy (fridges, helium-3, lasers, control electronics, chip factories) and how market concentration is measured. **Needs:** cryogenics, who-builds. **Neighbours:** cryogenics owns how the fridge works, control-electronics owns wiring and cold chips, who-builds owns the makers, geopolitics (not built at this commit) owns export rules.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sc-01 | Superconducting qubits use a helium-3 and helium-4 dilution fridge and warm-room electronics (18, 28) | Physics | SOURCE-VERIFIED | Krinner v1 p.1 | preprint version cited |
| sc-02 | One group used a customized version of a maker's fridge (28) | Fact | SOURCE-VERIFIED | Krinner v1 p.11 | one laboratory |
| sc-03 | An ion machine typically needs 6 to 10 types of laser, an atom machine up to a dozen (29) | Company statement | SOURCE-VERIFIED | TOPTICA page | seller's own words, said so |
| sc-04 | IBM sells access; its new chips are made on 300 mm wafers at the Albany NanoTech Complex (30) | Company statement | SOURCE-VERIFIED | IBM plans page; IBM blog of 12 November 2025 | company's own words, said so |
| sc-05 | DOE's only helium-3 source is nuclear security agency work, as tritium decays (6, 32); small amounts can also come from some natural gas deposits (37); myth that it mostly comes out of gas wells (5) | Official page; article | SOURCE-VERIFIED | DOE page for the US government's supply; War on the Rocks, 20 October 2025, for tritium as the main source and gas deposits as a small one | DOE's statement is said for the US government only |
| sc-06 | Demand up to 70,000 litres a year outpaced government supply in 2008; neutron detectors; Russian exports fell (34) | Official page | SOURCE-VERIFIED | DOE page | undated page, read date said |
| sc-07 | Federal demand now projected under 6,000 litres a year; needs met for decades is DOE's projection (35) | Official projection | SOURCE-VERIFIED | DOE page | not our forecast |
| sc-08 | The DOE page says nothing about quantum demand (37) | Absence | CHECKED | the page's text has no "quantum", "cryo" or "dilution" | none |
| sc-09 | Two authors call dilution refrigerators the most critical bottleneck for superconducting and some spin-qubit systems (39) | Opinion | SOURCE-VERIFIED | War on the Rocks, 20 October 2025 | marked as their view |
| sc-10 | Index definition; bands 0.15 to 0.25 and above 0.25 from earlier work (41, 49) | Definition | SOURCE-VERIFIED | EPO-OECD p.109 | none |
| sc-11 | Worked example 0.52 and 0.25; 1 for one seller; 1/n for n equal; never below 1/n (41, 49) | Math | PROVEN | P1, tests | none |
| sc-12 | The study computes the index over exporting economies (49) | Method | SOURCE-VERIFIED | EPO-OECD p.109 | none |
| sc-13 | Each customs code counts every good in it; the five codes listed (51 to 57) | Method | SOURCE-VERIFIED | EPO-OECD p.104, Table 7.1 | none |
| sc-14 | Isotope code index above 0.25, averaged over 2022 and 2023; flows likely serve larger industries (59) | Statistics | SOURCE-VERIFIED | EPO-OECD pp.103, 109 | warning kept next to the figure |
| sc-15 | Concentration and dependencies rising for several critical inputs; read with caution (61) | Study's reading | SOURCE-VERIFIED | EPO-OECD p.112 | none |
| sc-16 | The fridge wiring has coaxial cables, attenuators and other microwave parts that add heat (63) | Physics | SOURCE-VERIFIED | Krinner v1 p.1 | one laboratory's list |
| sc-17 | Lab rows and guess | Calculation | PROVEN | P2, tests | sellers said to be made up |

## Proofs

**P1.** Let $s_i \ge 0$ with $\sum_{i=1}^n s_i = 1$. Since $s_i \le 1$, $s_i^2 \le s_i$, so $\sum s_i^2 \le 1$, with equality only when one $s_i$ is 1. By Cauchy-Schwarz, $1 = (\sum s_i \cdot 1)^2 \le n \sum s_i^2$, so $\sum s_i^2 \ge 1/n$, with equality when all are $1/n$. Examples: $0.7^2 + 3 \times 0.1^2 = 0.52$ and $4 \times 0.25^2 = 0.25$.

**P2.** One seller has $f$ percent and $n$ others share the rest equally. Then $\mathrm{HHI} = (f/100)^2 + n\left(\frac{100-f}{100n}\right)^2 = \frac{f^2 n + (100-f)^2}{10000\,n}$. The lab compares the two whole numbers, so the band edges are exact. The study says "between 0.15 and 0.25" and "greater than 0.25"; the lab counts both 0.15 and 0.25 as moderate.

## Source errors and errata

War on the Rocks says small amounts of helium-3 also come from natural gas deposits. The lesson says so next to the US government's figures, and the myth says "mostly". No erratum was searched for.

## Registry changes

Added: doe-he3-supply-demand, epo-oecd-2025-ecosystem, ibm-2025-300mm, ibm-quantum-plans, narang-2025-chokepoints, toptica-quantum-computing, and three picks. Already listed: krinner-2019-cryogenic. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out. Web pages change with each load, so their hashes record the copy read.

| Key | Bytes | SHA-256 | Read |
|---|---|---|---|
| krinner-2019-cryogenic (arXiv v1) | 5210672 | `d0706dc8e4bf5fa35f74c1d3c385b45931bbd7d2412599f1af777898e84bce80` | PDF pp. 1-2, 11-12 |
| doe-he3-supply-demand | 44665 | `7fe83e1f5c2b9c4afc1be0f77dc2b7f379740907be85248545939588807fa506` | page |
| toptica-quantum-computing | 94158 | `439aa003c7ad052439e63ffb220ef4038b3de29ab96b4f073b87543c00f99665` | page |
| ibm-2025-300mm | 106200 | `9920c2abeb698d93052b9dc9f434ea9a817c6b1e2efebafa94385009267e4e44` | page |
| ibm-quantum-plans | 356957 | `c5a4009489a669ab05eab5ff607f7ab0d2f7a7d3f760612d6d1c714cc68fe25c` | page, plan names |
| narang-2025-chokepoints | 118576 | `6cc15a2bff331d9b932aff212e2b3b74f3a86e8b3791fd22a6a72350b08d0485` | article |
| epo-oecd-2025-ecosystem | 10958305 | `5b76667cb2db3eae7a473c7e42ecb16b55b6662d75a4dbd564fc8deabd818f00` | PDF pp. 103, 104, 109, 110, 112, 128, 129 |

**Not checked:** real market shares for any quantum part; helium-3 supply outside the US government; a GAO report that refused the request (403) and was not read; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#280](https://github.com/alinademi/quantum-computing-central/issues/280).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
