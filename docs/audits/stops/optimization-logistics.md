# optimization-logistics: lesson build (#241)

[Issue #241](https://github.com/alinademi/quantum-algos/issues/241). Writer evidence for a new lesson. Audited 2026-12-24 at commit 14f02a0918aa02fdb3dbe954dc740b338d2212d2. Line numbers refer to `src/content/stops/optimization-logistics.mdx` at that commit. Model `src/lib/sims/optimization-logistics.ts`, tests beside it.

**Scope:** routes, schedules and portfolios as a cost with rules; what is proven, tried and estimated. **Needs:** use-cases, qaoa, annealing. It links to them, qaoa-variants, annealing-claims, minimum-finding and shor.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ol-01 | No practical advantage is proven; the proven gain for blind search is quadratic; some heuristics look promising in small simulations only (2-3) | Status | SOURCE-VERIFIED | Abbas p.2; Dalzell p.81; Shaydulin p.1 | a status as of the sources, dated in the text |
| ol-02 | A superposition can hold every route; with equal weights the best comes out with chance one over the number of routes (5-6) | Born rule | PROVEN | P1 | none |
| ol-03 | Many orders; an algorithm raises the weight of good ones; amplitudes can cancel (16-20) | Picture | PROVEN | P1, P2 | break of the picture is said |
| ol-04 | (n-1)!/2 round trips; 181,440; about 44 billion (28) | Calculation | PROVEN | P2, tests count tours for n up to 8 | assumptions said |
| ol-05 | QAOA and annealing look for the low end of one cost; a penalty is a common way to carry a rule (26, 30) | Definition | PROVEN | the qaoa and annealing lessons; P4 | said as "a common way" |
| ol-06 | Worked example (32) | Calculation | PROVEN | P3, tests | made-up numbers, said |
| ol-07 | 16 choices; the example shows no speedup (34) | Fact | PROVEN | 2^4 = 16 | none |
| ol-08 | P above max f minus min f is enough; 11 here, 3 works (40) | Theorem | PROVEN | P4, tests | said to be not necessary |
| ol-09 | Grover-type search: square root; still exponential; classical methods use structure and solve very large route problems close to optimally (44) | Theorem and review | SOURCE-VERIFIED | minimum-finding lesson; Abbas p.2 | none |
| ol-10 | Superpolynomial gap for approximation, specially built instances, RSA hardness assumed, uses Shor (45) | Conditional theorem | SOURCE-VERIFIED | Pirnay p.1, p.2, p.4 (Theorem II.3) | reported, not reproved |
| ol-11 | Superquadratic gains for exact answers to useful problems: open (46) | Survey statement | SOURCE-VERIFIED | Dalzell p.81 | none |
| ol-12 | Heuristics mostly without proof; LABS: up to 40 qubits, noiseless, fits 1.46^N, 1.21^N, 1.34^N; not error-correction cost; used for radar pulse design, not logistics (48) | Numerical study | SOURCE-VERIFIED | Dalzell p.81; Shaydulin p.1, p.5 Table 1, p.7 | said to be a fit, not a proof |
| ol-13 | Spin model with 512 variables: about a day, about a million physical qubits, against about four CPU-minutes, under assumptions that favor the quantum side (exactly quadratically fewer steps), at error 0.1% (52) | Resource estimate | SOURCE-VERIFIED | Sanders p.1 ("quantum-favorable assumptions"), p.55, p.53 Table VIII | Table VIII gives 1.4 x 10^6 qubits at 10^-3 and 4.4 x 10^5 at 10^-4, so "a million" is the 0.1% case |
| ol-14 | Interior point method, 100 assets: 8 x 10^6 logical qubits, 7 x 10^29 T gates, loading and readout counted; laptop seconds; authors: not the final word (53) | Resource estimate | SOURCE-VERIFIED | portfolio p.3, p.4 Table I; published 2023 (Crossref) | said to be another method than QAOA or annealing |
| ol-15 | Quadratic or smaller speedups alone unlikely useful unless overheads shrink greatly (54) | Survey judgement | SOURCE-VERIFIED | Dalzell p.76 | condition kept |
| ol-16 | Lab rows and guess (60-62) | Calculation | PROVEN | P3, tests against a hand-written cost | no quantum algorithm runs, said |

## Proofs

**P1.** For a state with amplitude 1/√R on each of R routes, measuring gives any one route with chance |1/√R|^2 = 1/R. One measurement gives one route. Amplitudes are complex numbers, so two paths to one outcome can cancel; probabilities are never negative.

**P2.** Fix the start town. The other n − 1 towns can be ordered in (n − 1)! ways. With equal distances both ways, an order and its reverse are one round trip, and for n ≥ 3 they differ. So there are (n − 1)!/2. For n = 10: 181,440. For n = 15: 14!/2 = 43,589,145,600.

**P3.** f = −5a − 4b − 3c − 2d + 3ab. Choices with two: AB −6, AC −8, AD −7, BC −7, BD −6, CD −5, so AC is best. All four: −11, and no choice is lower. With P (k − 2)^2: all four cost −11 + 4P, ABC −9 + P, ABD −8 + P, ACD −10 + P, BCD −9 + P. At P = 1 the lowest is ACD, −9, below AC's −8. At P = 3 every choice that breaks the rule costs at least −7 (ACD), so AC at −8 is the single winner.

**P4.** Let g = f + P (k − 2)^2, and y keep the rule. If x breaks it, (k − 2)^2 ≥ 1, so g(x) ≥ min f + P. If P > max f − min f then g(x) > max f ≥ f(y) = g(y). So x is not a cheapest choice. In the example min f = −11 and max f = 0.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | Pages read |
|---|---|---|---|---|---|
| abbas-2024-optimization | https://arxiv.org/pdf/2312.02279v3 | 2119302 | `1a201ff222a9e48031fd7dd2f66c88b9dc295bcb64fbb67d51d23dfbd119a515` | title on p.1 | 1, 2 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | title on p.1 | 76, 81 |
| pirnay-2024-advantage | https://arxiv.org/pdf/2212.08678v4 | 2559917 | `e6b64461c9f64e8f74c12e6baddcd498d11f1923d347ced93c08fba2fff82d96` | title on p.1; Crossref 10.1126/sciadv.adj5170 | 1, 2, 4 |
| shaydulin-2024-labs | https://arxiv.org/pdf/2308.02342v2 | 2099535 | `5213a3bbd83b4119358a5b138117b2703dfa5ba3e02c014fb13769ad6f45f9da` | title on p.1; Crossref 10.1126/sciadv.adm6761 | 1, 3, 5, 7 |
| sanders-2020-heuristics | https://arxiv.org/pdf/2007.07391v2 | 1457509 | `862ecac40b19f858e493f9679368920fbf30f603ff63474d8f3ae99dd55d8cba` | title on p.1; Crossref 10.1103/PRXQuantum.1.020312 | 1, 5, 53-55 |
| dalzell-2023-portfolio | https://arxiv.org/pdf/2211.12489v2 | 1350248 | `1e0942bd7d386ca55be871c43981cc825bd204ecc79864ee0deb05c50f63622c` | title on p.1; Crossref 10.1103/PRXQuantum.4.040325 | 1, 3, 4 |

**Not checked:** journal versions of the arXiv papers; errata; newer classical or quantum results on the LABS puzzle after the study's date; screen readers (#587).

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#241](https://github.com/alinademi/quantum-algos/issues/241).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
