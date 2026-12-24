# skills: lesson build (#284)

[Issue #284](https://github.com/alinademi/quantum-computing-central/issues/284). Writer evidence for a new lesson. Written 2026-12-24 for commit 568b269287db76e26434f5b440e7d2d7a94e00c1. Line numbers refer to `src/content/stops/skills.mdx` at that commit.

**Scope:** which math, physics, coding and lab skills each role wants, and free ways to learn them. **Needs:** careers. **Neighbours:** careers owns kinds of jobs, degrees and shortage; this lesson owns skills by role, what job ads named, and where the basics are taught for free.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sk-01 | 2020 survey: 131 companies of a US industry group asked, 57 answered; a skill is listed when more than half marked it primary (28, 51, 65) | Survey method | SOURCE-VERIFIED | Hughes et al. pp.3 to 5 | none |
| sk-02 | Skills by role in the four groups and in the lab (30 to 33, 65 to 67) | Table | SOURCE-VERIFIED | Table I p.5, bold type read from the rendered page | the four groups are this page's sorting, said on the page |
| sk-03 | 19 named roles: 7 list a quantum skill, 12 none; device or component engineer lists no skill (3, 51) | Count | PROVEN | P1 | none |
| sk-04 | No listed role asked for all of math, physics, programs and building or testing (18) | Count | PROVEN | P2 | none |
| sk-05 | 2019 interviews with 21 US companies: coding 90% and statistics 90% (19 of 21), laboratory experience 81% (17 of 21) (35) | Interview study | SOURCE-VERIFIED | Fox et al. p.6; P3 | none |
| sk-06 | Ads in Canada, UK and US naming a quantum skill, 2023-24: physics 56%, communication 45%; Python about a third, 2021 to 2024 (6, 37) | Job ad study | SOURCE-VERIFIED | EPO-OECD pp.93 to 94 | base of the share said |
| sk-07 | Data from Lightcast, January 2021 to July 2025; how ads were grouped; physics and communication are not on the quantum skill list (53, 55) | Method | SOURCE-VERIFIED | EPO-OECD pp.91, 148, 149 | none |
| sk-08 | Changes 2021-22 to 2023-24, and the second group's photonics 73%, physics 55%, optics 52% (53, 55) | Job ad study | SOURCE-VERIFIED | EPO-OECD pp.93 to 94 | none |
| sk-09 | Worked example: at least 1 and at most 45 of 100 ads name both (39) | Arithmetic | PROVEN | P4 | none |
| sk-10 | MIT OpenCourseWare calls itself free and open; it has 18.06, 8.04 and 6.0001 (20, 41, 59) | Publisher's statement | SOURCE-VERIFIED | OCW about page and the three course pages | only MIT's material is called free |
| sk-11 | These courses give no lab practice (41) | Reading of the pages | SOURCE-VERIFIED | course descriptions: matrix theory, quantum mechanics, programming | none |
| sk-12 | The IBM course page recommends linear algebra, complex numbers, sets and functions (43) | Publisher's statement | SOURCE-VERIFIED | course page, "Recommended background" | page states no price, so the lesson does not call it free |
| sk-13 | Framework 3.0 (April 2025): 8 domains, levels A1 to C2, made for planning and comparing courses, qualifications and job requirements (57) | Framework | SOURCE-VERIFIED | CFQT 3.0 pp.1, 3, 5 | none |
| sk-14 | Myth, answer and guess (3 to 6, 66) | Reading of the sources | PROVEN | sk-03, sk-06, tests | none |

## Proofs

**P1.** Table I has 20 rows. One is "Other role", left out. Of the 19 named rows, those with bold type are: applications or solutions architect, computational chemist, error correction scientist, experimental physicist, photonics or optics engineer, quantum algorithm developer, theoretical physicist. That is 7, so 19 - 7 = 12 have none. The device or component engineer row reads "N/A".

**P2.** Take the groups as the page gives them. Math is listed only for the error correction scientist and the theoretical physicist. Neither row has a skill in the lab and hardware group. So no row has all four. The unit test checks this over all 19 rows.

**P3.** 19/21 = 0.905, which rounds to 90%. 17/21 = 0.810, which rounds to 81%.

**P4.** Of 100 ads, let 56 name physics and 45 name communication, and let b name both. Then 56 + 45 - b <= 100, so b >= 1. Also b <= 45. The real shares are rounded, so the page states this for an exact set of 100 ads.

## Source errors and errata

None found in the passages used.

## Registry changes

Added: epo-oecd-2025-ecosystem (same row as the other lessons of this batch), greinert-2025-cfqt, ibm-learning-basics, mit-ocw-18-06, mit-ocw-6-0001, mit-ocw-8-04, mit-ocw-about, and one pick. Already listed: hughes-2021-needs, fox-2020-industry. The curriculum row's sources column now also names the job ad study. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out. The IBM course page was read in its text form, the same address with `.md` added. Web pages change with each load, so their hashes record the copy read.

| Key | Bytes | SHA-256 | Read |
|---|---|---|---|
| hughes-2021-needs (arXiv 2109.03601v1) | 481278 | `38670ce76109e8c30e9a853b2e7b0433ff53339d9ab6657954cbdcd075a035db` | PDF pp. 2-5 |
| fox-2020-industry (arXiv 2006.16444v2) | 3023785 | `45b85e2af1cd4bab939c5988a8b5041acd85e9de6270094744ade1ce3a75183b` | PDF pp. 6-8 |
| epo-oecd-2025-ecosystem | 10958305 | `5b76667cb2db3eae7a473c7e42ecb16b55b6662d75a4dbd564fc8deabd818f00` | PDF pp. 91-95, 148, 149 |
| greinert-2025-cfqt | 2475638 | `757ac8c47a184abf8c7454c587d190550abc93533821d99f5d86e551eb9cf39e` | PDF pp. 1-6, 9, 14 |
| ibm-learning-basics (text) | 6544 | `3c901cb9b06ac345a16b1dc863534d7dbbd36adf454dd5ccfccd8a71a5734972` | page |
| mit-ocw-18-06 | 55680 | `0789690ad2c0b61a7c04bdb701b567b725a96c13d4fb0415c04d2f14b7d98e90` | page |
| mit-ocw-8-04 | 59730 | `3354d94339611bfeb53e7a05b7f1f88d3200cf7da8bfb328fc027bfb2a937e94` | page |
| mit-ocw-6-0001 | 72802 | `8ded8fc166e48a0c01c9f4fde9ebe7c892daba57a6a1beabd2e638ede4202674` | page |
| mit-ocw-about | 92265 | `28723696ddbb9b96aba6281642d85ba19c946414bf4bbcfac7aa2f49c25bc80f` | page |

**Not checked:** job ads outside Canada, the UK and the US; the survey's supplement; the content of the courses beyond their descriptions; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#284](https://github.com/alinademi/quantum-computing-central/issues/284).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
