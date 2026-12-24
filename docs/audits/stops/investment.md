# investment: lesson build (#281)

[Issue #281](https://github.com/alinademi/quantum-computing-central/issues/281). Writer evidence for a new lesson. Written 2026-12-24 for commit 0b57c51ea29ba72f59ea0d7b2717ba8821813910. Line numbers refer to `src/content/stops/investment.mdx` at that commit.

**Scope:** kinds of funding, revenue, stock listings, and why money is not proof of progress. **Needs:** who-builds. **Neighbours:** national-programs owns public money, hype owns checking claims, who-builds owns the makers, finance is about quantum computing for money problems.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| in-01 | Grant, venture capital, debt, stock listing, revenue, net loss (3, 30 to 36) | Definitions | BACKGROUND | plain meanings | plain glosses |
| in-02 | Core companies are those centered on quantum technology or key inputs (38) | Method | SOURCE-VERIFIED | EPO-OECD p.67 | none |
| in-03 | 587 of 830 core companies had some funding, grants included; partly by design (40) | Database count | SOURCE-VERIFIED | EPO-OECD pp.67, 79 (note 29) | said as the study's database, as of October 2025 |
| in-04 | Close to US$5 billion raised in 2021 and in 2024 (41) | Database count | SOURCE-VERIFIED | EPO-OECD p.79 | same database and date |
| in-05 | About US$51 million a deal on average, US$5 million for the median firm (43) | Statistic | SOURCE-VERIFIED | EPO-OECD p.79 | the study does not say there whether deals of unknown size are left out, so the lesson does not |
| in-06 | Quantinuum: revenue US$9.1 million, GAAP net loss US$118 million, quarter to 30 September 2026 (45) | Company statement | SOURCE-VERIFIED | release of 5 November 2026 | dated; no judgement |
| in-07 | The release says its results include large non-cash charges, mainly stock-based compensation on the reorganization and remeasured warrants (45, 57) | Company statement | SOURCE-VERIFIED | same release, non-GAAP section | none |
| in-08 | Average and median definitions; nine of 5 and one of 465 give 51 and 5 (43, 53) | Math | PROVEN | P1, tests | deals said to be made up |
| in-09 | Database from Crunchbase and Dealroom matched with patents; funding covers grants, venture capital, debt-linked, IPO-related and other less common forms; seed and grants about 29% and 25% of deals (55) | Method | SOURCE-VERIFIED | EPO-OECD p.67 (databases), p.79 text (kinds covered), p.85 (shares of deals); grants with amounts also in Table A3.2, p.146 | none |
| in-10 | The chart by kind leaves out deals of unknown size (55) | Method | SOURCE-VERIFIED | EPO-OECD p.84, figure note | said for that chart only |
| in-11 | The company defines its own adjusted figures and says others may differ (57) | Company statement | SOURCE-VERIFIED | release | none |
| in-12 | The field is at a pre-commercial stage (59) | Study's reading | SOURCE-VERIFIED | EPO-OECD p.128 | none |
| in-13 | Money raised is not a measurement of a machine (3 to 6, 22, 47, 59) | Reasoning | PROVEN | P2 | none |
| in-14 | Lab rows and guess | Calculation | PROVEN | P1, tests | `notShown` said |

## Proofs

**P1.** Average $\frac1n\sum x_i$; median the middle of the sorted list, or the mean of the two middle values. Nine of 5 and one of 465: sum $45 + 465 = 510$, average 51; the fifth and sixth sorted values are both 5, median 5.

**P2.** A funding total is a sum of payments. Its inputs are amounts of money, none of which is a measured property of a machine, so the total by itself does not measure one. This does not say that funders learn nothing about machines.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Registry changes

Added: epo-oecd-2025-ecosystem (same row as in #280) and two picks. Already listed: quantinuum-2026-q3. Curriculum: the sources column now names the study and the release; McKinsey and the S-1 are dropped. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out. Web pages change with each load, so their hashes record the copy read.

| Key | Bytes | SHA-256 | Read |
|---|---|---|---|
| epo-oecd-2025-ecosystem | 10958305 | `5b76667cb2db3eae7a473c7e42ecb16b55b6662d75a4dbd564fc8deabd818f00` | PDF pp. 67, 79-81, 84, 85, 128, 146, 147 |
| quantinuum-2026-q3 | 212720 | `a68b0d7334d8b547370d38db2f0eb46116a4194a049ba3d9ead33a594676e891` | release text; its appendix tables are not on the page |

**Not checked:** the company's filings (sec.gov refused the request) and its release tables (its investor site refused); other companies; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#281](https://github.com/alinademi/quantum-computing-central/issues/281).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
