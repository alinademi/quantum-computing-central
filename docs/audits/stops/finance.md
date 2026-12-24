# finance: lesson build (#243)

[Issue #243](https://github.com/alinademi/quantum-algos/issues/243). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2d3eaf6f47111a9907c9acb2ba7ba8a60eb19b9c. Line numbers refer to `src/content/stops/finance.mdx` at that commit. Sim `src/lib/sims/finance.ts`, tests `finance.test.ts`.

**Scope:** faster Monte Carlo pricing and risk; one estimate needs about 8,000 logical qubits. **Needs:** use-cases, amplitude-estimation (built). Payoff encoding is on `option-pricing`, the query count on `mc-speedup`; both are linked, not repeated. No investment advice; no bank or product is named.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fi-01 | Averaging prices and measures risk; square root as many steps in principle; no machine yet; 8,000 qubits and 54 million T layers without loader training (2, 3, 16, 22) | Summary | covered by fi-03 to fi-09 | those rows | none |
| fi-02 | Myth and its answer: 54 seconds at a million layers a second (5, 6) | Arithmetic | PROVEN | proof 1 | 54e6 / 1e6 |
| fi-03 | Sample error sigma / sqrt M; 100 times more samples per digit; about 10 times more calls with amplitude estimation (18, 20, 28, 30) | Mathematics | PROVEN | proof 2; Montanaro p. 12; use-cases ledger P3, P4 | log factors dropped in the plain wording |
| fi-04 | Value at risk by halving the search over amplitude estimates (32) | Method | SOURCE-VERIFIED | Woerner and Egger pp. 2, 4 | none |
| fi-05 | Worked example and tie at error 0.001 after 1 second (34-39) | Arithmetic | PROVEN | proof 3 | times are made up, said so |
| fi-06 | Bounded variance mean estimation: uses and success 2/3; input model (47-53) | Theorem | SOURCE-VERIFIED | Montanaro Theorem 5, p. 12 | reported, not proved here |
| fi-07 | Break-even error c/q and run q^2/c; S cores give S times longer (55) | Mathematics | PROVEN | proof 3 | assumptions listed in the line |
| fi-08 | 2021: 8,000 qubits and T-depth 54 million (autocallable), 11,500 and 82 million (second contract), training left out, error 0.002, 68%, geometric Brownian motion; authors' target about 1 second; 54 million layers a second (59, 60) | Estimate, reported | SOURCE-VERIFIED; rate PROVEN | Chakrabarti pp. 1, 3, 13, 14, 20; proof 1 | see source errors |
| fi-09 | 2024: same benchmark (3 assets, 20 time steps) and total error 0.002; 4,700 qubits, T-depth 45 million at amplitude error 0.001; 45 million layers a second (61) | Estimate, reported | SOURCE-VERIFIED | Stamatopoulos and Zeng pp. 1, 10, 11; Chakrabarti p. 14 | none |
| fi-09b | Not comparable with 54 million: the 2024 re-count of the arithmetic method is 36k T-depth per step, 19,200 qubits, 207 million layers a second (2021 counted 9.5k per step); 2021 assumed a piecewise polynomial for the exponentials, the re-count used a lookup table (62; lab not-shown) | Estimate, reported | SOURCE-VERIFIED | Stamatopoulos and Zeng p. 11, Table 1 and text on p. 12; Chakrabarti p. 14 | the re-count comes from the Q# circuits the 2024 paper cites as [9] |
| fi-10 | Changing volatility: about 10 million T layers a second for a run of about 1,000 s (63) | Estimate, reported | SOURCE-VERIFIED | Wang and Kan p. 30 | preprint by a company (ORCA Computing); their qubit counts are not quoted |
| fi-11 | Classical pricing takes a few seconds; samples run side by side; quasi and multilevel Monte Carlo, and a quantum multilevel method (67) | Survey statement | SOURCE-VERIFIED | Dalzell p. 155 | none |
| fi-12 | Risk: M^(-2/3) for the shortest circuits, towards M^(-1) with depth; toy models (69) | Reported | SOURCE-VERIFIED | Woerner and Egger p. 1 | none |
| fi-13 | Slow error-corrected gates (55); logical clock targets of about 10,000 a second (75) | Reported | SOURCE-VERIFIED | Babbush p. 1; Chakrabarti p. 20 | the 10,000 is the 2021 authors' citation of a target |
| fi-14 | Lab rows, Guess, badge and not-shown list (75-77) | Model output | PROVEN (numerical) | proof 1; tests | the rates are choices, not predictions |

## Proofs

**1. Time from layers.** A T-depth of D means D layers that run one after another, so at r layers a second they take D / r seconds, and finishing in s seconds needs D / s layers a second. D = 54e6: r = 1e4 gives 5,400 s, r = 1e6 gives 54 s; s = 1 gives 54e6. This counts only the T layers, so it is a lower figure for the time.

**2. Sampling error.** The mean of M independent samples of variance sigma^2 has variance sigma^2 / M. By Chebyshev, the chance of an error of at least eps is at most sigma^2 / (M eps^2), so M = 3 sigma^2 / eps^2 gives success 2/3. The worst-case lower bound of order 1 / eps^2 for bits is proved in the use-cases ledger (P3).

**3. Break-even.** Quantum time q / eps, classical time c / eps^2 (constants inside q and c). q / eps < c / eps^2 exactly when eps < c / q. At eps = c / q both are q^2 / c. With S classical cores running samples side by side, c becomes c / S and the break-even time q^2 S / c. Example: c = 1e-6, q = 1e-3 gives eps = 1e-3 and 1 s. At eps = 0.01: 1e4 samples, 10 ms, against 100 calls, 0.1 s. At eps = 1e-4: 1e8 samples, 100 s, against 1e4 calls, 10 s.

## What goes out of date

Every resource estimate and every clock rate target. A newer end-to-end estimate would replace the 2024 ones; one web search on 2026-12-24 found none, which does not show there is none.

## Source errors and errata

- Chakrabarti and others print a T-gate rate of 10 MHz for a 1 second target (p. 20). Their T-depth of 54 million needs 54 million layers a second (proof 1). The page does not print their 10 MHz. Erratum search (Crossref record, journal page, arXiv history): none found. See #636.
- The curriculum said about 7,500 logical qubits. That is from arXiv v1 and v2 (December 2020, T-depth 46 million). The published version says 8k. The curriculum line is changed in this ticket.
- Chakrabarti p. 14 prints an amplitude estimation error of 10^-4 for the re-parameterization count. Its own T-depth does not fit that: 5.4 x 10^7 / 9.5k is about 5,700 calls, which by its Eq. 19 (p. 6) is an error of 10^-3 (p. 11 uses 10^-3); 10^-4 would need about 61,000 calls. The page names only the total error 0.002 for 2021.
- Dalzell p. 156 repeats about 10^7 layers of T gates a second; not used here.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| chakrabarti-2021-threshold | https://arxiv.org/pdf/2012.03819v3 | arXiv v3, the published version | 1621048 | `c3db8707a45e9c659ff0d738e60d82388ee1792ae7814e0002bdd80cd82703ae` | Title and authors on p. 1; Crossref 10.22331/q-2021-06-01-463 | PDF pp. 1, 3, 6, 11-14, 20 |
| stamatopoulos-2024-qsp | https://arxiv.org/pdf/2307.14310v2 | arXiv v2 | 932126 | `e06bd0e05c184d5d072cbe707a5cae796cafc49cbdba2eb26c6cd3c2f9d74636` | Title and authors on p. 1; registry row | PDF pp. 1, 8-12 |
| wang-2024-heston | https://arxiv.org/pdf/2312.15871v3 | arXiv v3, preprint | 1735785 | `0e24f137213b05aedfc516556d8790ff639e9e4ccdad6c6743f8b063c3ad53b5` | Title and authors on p. 1 | PDF pp. 1, 30 |
| montanaro-2015-montecarlo | https://arxiv.org/pdf/1504.06987v3 | arXiv v3 | 500437 | `361ac540aeba94c89ad19bbd1c122c3a46e43b073522e155653dfb055e76c616` | Registry row; title on p. 1 | PDF pp. 1, 12 |
| woerner-2019-risk | https://arxiv.org/pdf/1806.06893v1 | arXiv v1 | 946123 | `850510961c10f992b7954f1dc7779491b65963a5eb3f1a839a87262fa6c46320` | Registry row; title and authors on p. 1 | PDF pp. 1, 2, 4 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | arXiv v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | Registry row; chapter header on p. 153 | PDF pp. 153-156 |
| babbush-2021-focus | https://arxiv.org/pdf/2011.04149v2 | arXiv v2 | 639745 | `41459329be11c551d308e3de30ee335a690e9e334a0fcf6af49b2a4196a8058b` | Registry row; title and authors on p. 1 | PDF pp. 1, 4-6 |
| herman-2022-survey | https://arxiv.org/pdf/2201.02773v4 | arXiv v4 | 1955250 | `61f25f790b822aa71e05334e0f79b1aab30df2ab30ff5e3ee1929ec67379a457` | Title and authors on p. 1 | PDF pp. 1, 10; reading row |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#243](https://github.com/alinademi/quantum-algos/issues/243).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
