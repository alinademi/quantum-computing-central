# willow-2024: lesson build (#170)

[Issue #170](https://github.com/alinademi/quantum-algos/issues/170). Writer evidence for a new lesson. Audited 2026-12-24 at commit e74636c987a0deaa014b1e0b16ef07597f1fd4ea. Line numbers refer to `src/content/stops/willow-2024.mdx` at that commit. Sim `src/lib/sims/willow-2024.ts`, tests `willow-2024.test.ts`.

**Scope:** 105 qubits; surface code errors fall as the code grows; on 103 qubits of a second chip, a random circuit run Google puts at 5 minutes vs 10^25 years. **Needs:** threshold, rcs (built).

**Model:** error per cycle at distance d is the measured distance-7 value divided by the fitted factor once per step of two; qubit count 2d^2 - 1.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| wi-01 | Two results on two chips of a 105-qubit design; their error rates and lifetimes differ (2, 3, 16, 28, 58-61) | Maker's statement | SOURCE-VERIFIED | Spec sheet p. 1, Chip 1 and Chip 2 tables; footnote on T1 | none |
| wi-02 | Distance 7 on 101 qubits: 0.143% +- 0.003% per cycle, neural network decoder, run offline (34, 65) | Experiment | SOURCE-VERIFIED | Paper p. 1 (abstract), §II | arXiv v1 read, not the Nature version |
| wi-03 | Factor 2.14 +- 0.02 per step of two, from distances 3, 5 and 7 (35, 60, 65) | Fit to measurements | SOURCE-VERIFIED | Paper p. 1 and §II; spec sheet "Λ3,5,7" | none |
| wi-04 | Memory lasts 2.4 +- 0.3 times its best physical qubit (36) | Experiment | SOURCE-VERIFIED | Paper p. 1 | none |
| wi-05 | Errors falling as the code grows means below threshold (18, 22, 38) | Definition | PROVEN | Definition, as in the [threshold audit](threshold.md) | none |
| wi-06 | Distance 9 would give about 0.067% per cycle, extrapolated (40) | Calculation | PROVEN | 0.143 / 2.14 = 0.0668 | labelled not measured |
| wi-07 | The memory keeps information and does not compute with it (42) | Scope of the experiment | SOURCE-VERIFIED | Paper p. 1: surface code memories | none |
| wi-08 | One error per million cycles needs distance 27 and 1,457 qubits, extrapolated (42) | Paper's extrapolation | SOURCE-VERIFIED; PROVEN under a constant factor | Paper p. 6 (outlook); tests | said per cycle, not per computation |
| wi-09 | Relation of eq. 1, definition of the factor, d^2 data and d^2 - 1 measure qubits; constant factor gives the lab formula (63) | Approximate relation; derivation | SOURCE-VERIFIED; PROVEN | Paper p. 1; proof below | the relation is approximate and said so |
| wi-10 | Real-time decoding at distance 5 on a 72-qubit processor: 0.35% and factor 2.0, worse than offline (65) | Experiment | SOURCE-VERIFIED | Paper §V, p. 6 | none |
| wi-11 | Rare correlated bursts in repetition code tests, about hourly, cause not understood, floor near 10^-10 (67, lab) | Experiment | SOURCE-VERIFIED | Paper pp. 1 and 5 | found in repetition codes, said so |
| wi-12 | 103 qubits, depth 40, XEB 0.1% (46, 47, 61, 69) | Maker's statement | SOURCE-VERIFIED (that the sheet says it) | Spec sheet p. 1 | **No method is given for 0.1%** by the sheet or the announcement; the page says so |
| wi-13 | 5 minutes on the chip (20, 48, 50, 69) | Maker's statement | SOURCE-VERIFIED (that they say it) | Spec sheet ("estimated time"); announcement ("under five minutes") | number of samples not stated |
| wi-14 | 10^25 years on Frontier is Google's estimate, with disks at no bandwidth cost; neither page names the method; classical methods expected to improve (3, 6, 48-50, 69) | Estimate | SOURCE-VERIFIED (that it is Google's estimate) | Announcement, random circuit section | **Not reproduced, not proved.** Stated only as their estimate |
| wi-15 | A search on 24 December 2026 found no published classical simulation of this circuit (52) | Search result | Recorded | Two web searches; Hangleiter arXiv:2603.09901v3 does not name Willow | absence of a find is not proof |
| wi-16 | Myth: nothing was timed on a supercomputer (4-6) | Statement | SOURCE-VERIFIED | Announcement calls it an assessment with assumptions | none |
| wi-17 | Kid picture and its break (16-22) | Picture | PROVEN | Plain form of wi-01, wi-05, wi-13, wi-14 | none |
| wi-18 | Lab rows, Guess, badge, not-shown list (73-76) | Model output | PROVEN | willow-2024.test.ts against values typed from the paper | none |

## Proofs

**Lab formula.** The paper defines Λ = ε_d / ε_(d+2). If Λ is the same at every step from 7 upward, then ε_(d+2) = ε_d / Λ, and by induction on the steps ε_d = ε_7 / Λ^((d-7)/2). The assumption "same at every step" is not proved and is the extrapolation.

**Smallest distance.** ε_d <= 10^-6 means Λ^((d-7)/2) >= 1430, so (d-7)/2 >= ln 1430 / ln 2.14 = 9.55; the smallest whole number of steps is 10, so d = 27. Then 2 * 27^2 - 1 = 1457.

## What goes out of date

Any classical simulation of the 103-qubit circuit; newer memory experiments; the Nature version if it differs.

## Source errors and errata

- The registry had Morvan and others (67-qubit Sycamore circuits) as a reading pick for this lesson. It is not about this run; the pick was replaced.
- Errata search: not run.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | arXiv v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | Title and collaboration in the body; the announcement links the Nature article of the same result | PDF pp. 1, 2, 5, 6 |
| google-2024-willow-spec | https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf | dated 9 December 2024 | 1459143 | `53f451a593cb70106920223e82cc24171991c454178fcf2eba8c7c88a0aab2e4` | Google Quantum AI's own site | PDF pp. 1-2 |
| google-2024-willow-blog | https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/ | page of 9 December 2024 | 461908 | `66e6d0e64403725138d0339c276b7506f71a800638ca68f07b3e270e653f6a6f` | Google's own blog; author and date on the page | Both result sections; closing section |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#170](https://github.com/alinademi/quantum-algos/issues/170).
