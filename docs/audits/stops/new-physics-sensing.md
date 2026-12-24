# new-physics-sensing: lesson build (#261)

[Issue #261](https://github.com/alinademi/quantum-algos/issues/261). Writer evidence for a new lesson. Audited 2026-12-24 at commit da877001910e0ff7f7a4de0bcf693a36fd5d472e. Line numbers refer to `src/content/stops/new-physics-sensing.mdx` at that commit.

**Scope:** how to read a search for new physics with quantum sensors: every result is no signal or a limit, with month or year. **Needs:** squeezing, atomic-clocks. How squeezing, clocks and atom gravity sensors work stays with their lessons.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| nps-01 | Precise sensors look for tiny effects; none of these searches saw one; each limit is stated under assumptions; myth | Report | SOURCE-VERIFIED | the sources below | bounded to the searches on the page |
| nps-02 | Lost keys under a lamp (kid) | Picture | PEDAGOGICAL | - | break said |
| nps-03 | The Standard Model does not explain dark matter or the matter-antimatter imbalance | Report | SOURCE-VERIFIED | Safronova p.3 | none |
| nps-04 | HAYSTAC Phase IIc/d: no signal, 2025 | Report | SOURCE-VERIFIED | Bai et al. p.1, p.5 | none |
| nps-05 | Two clock transitions in one Yb ion: no drift of alpha, 1.8 +- 2.5 in 10^19 per year (January 2023) | Report | SOURCE-VERIFIED | Filzinger et al. pp.1, 2, 5 | newer than Lange et al. 2021 (1.0 +- 1.1 in 10^18), which is not used; a September 2026 preprint (arXiv:2609.26775v1) reports 2.4 +- 2.7 in 10^19, not tighter, not cited |
| nps-06 | Rubidium isotopes fall alike, eta = [1.6 +- 1.8 +- 3.4] 10^-12 (June 2020); satellite test without quantum sensors about a thousand times finer (September 2022) | Report | SOURCE-VERIFIED | Asenbaum p.1 (page image); Touboul p.1: [-1.5 +- 2.3 +- 1.5] 10^-15 | the classical result is said so the atom one is not read as the best |
| nps-07 | Electron electric dipole moment below 4.1e-30 e cm at 90% (December 2022) | Report | SOURCE-VERIFIED | Roussy pp.1, 5 | published in Science 2023 |
| nps-08 | From 17.28 to 17.89 microeV, couplings from 2.75 KSVZ excluded at 90%; worked example | Report and reading | SOURCE-VERIFIED | Bai et al. p.5; test | mode crossings 17.89-18.08 and 18.13-18.18 are excluded from the statement, p.5 |
| nps-09 | Axion converts to a photon of frequency mc^2/h; squeezing gave 1.7 times the scan rate on average | Model and report | SOURCE-VERIFIED; PROVEN (arithmetic) | Jewell p.1 pairs ranges; Bai p.4; test | none |
| nps-10 | Limits assume axions are the local dark matter at 0.45 GeV/cm^3; power goes as g^2 rho, so the limit on g goes as 1/sqrt(rho) | Assumption and calculation | SOURCE-VERIFIED; PROVEN | Bai p.1; Jewell p.3 eq. (3); P1 | none |
| nps-11 | 90% means the odds fell by at least 90%, averaged over the window | Report | SOURCE-VERIFIED | Backes p.7 | said at the lab result |
| nps-12 | 1.38 KSVZ (August 2020) was corrected to 1.95 (January 2023); 2.06 for 18.44-18.71 | Report | SOURCE-VERIFIED | Backes p.1; Jewell pp.12-13 | the planned lab values 1.38 and "18.44-18.71 not tested" were wrong and are not used |
| nps-13 | Very light dark matter limits for 1e-24 to 1e-17 eV | Report | SOURCE-VERIFIED | Filzinger p.1 | no number quoted beyond the mass range |
| nps-14 | Lab and guess | Data lookup | SOURCE-VERIFIED | P2; tests | `notShown` said |

## Proofs

**P1.** Jewell et al. eq. (3): signal power is proportional to g^2 times rho, the local axion density. A search rules out a signal power. So the smallest g ruled out satisfies g^2 rho = constant, hence g goes as 1/sqrt(rho).

**P2.** Lab windows, mass in microeV, smallest excluded coupling in KSVZ units: 16.96-17.12 and 17.14-17.28: 1.95 (Jewell p.12). 17.28-17.89, 18.08-18.13, 18.18-18.44: 2.75 (Bai p.5, with the two mode crossings cut out). 18.44-18.71: 2.06 (Jewell p.13). 18.71-19.46: 2.96 (Bai p.5). The window edges equal h f for the printed frequency ranges (test). Anything else answers not tested.

## Source errors and errata

Backes et al. 2020: the noise was underestimated by a factor of 2; corrected by the same collaboration (Jewell et al. p.12). The page reports both numbers and uses the corrected one; the reading pick says so. No other erratum was searched for.

## Registry changes

Added asenbaum-2020-equivalence, bai-2025-haystac, filzinger-2023-clocks, jewell-2023-haystac, roussy-2023-eedm, touboul-2022-microscope; DOIs checked online at Crossref. New reading pick for bai-2025-haystac; the Backes pick now names the correction.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| safronova-2018-newphysics | https://arxiv.org/pdf/1710.01833v3 | 14242463 | `014bcee170612bbd8334efaa4f02b4309235532519ad6bd742eab060a3a18b7a` | 3 |
| backes-2021-axions | https://arxiv.org/pdf/2008.01853v1 | 2764362 | `8455c97cddd01e3a284c8c77068795071a987bba6242ad26cee42f1096beb963` | 1, 4, 7 |
| jewell-2023-haystac | https://arxiv.org/pdf/2301.09721v2 | 6338639 | `cc4e2cefebcfec05bd004724b9161d98c408f48d39f3e20e649f60667ea2516c` | 1, 3, 12, 13 |
| bai-2025-haystac | https://arxiv.org/pdf/2409.08998v4 | 3676932 | `826f58c894a384cdbf922cecb9dabe60539ab571d59c552b56c1f56ba0c94175` | 1, 2, 4, 5 |
| filzinger-2023-clocks | https://arxiv.org/pdf/2301.03433v1 | 856767 | `e45ed8cff4bca9b03582f18f98ae92c4e4878321161e636539e03c6d2a8734cc` | 1, 2, 5 |
| asenbaum-2020-equivalence | https://arxiv.org/pdf/2005.11624v2 | 2250309 | `0884835b7a1632ec598746595042964abe753e48703b81a8f173aca65da70129` | 1 |
| touboul-2022-microscope | https://arxiv.org/pdf/2209.15487v1 | 460403 | `790aeec17229c93bd63618ae790a37d4452e7b0b4ea1c9f4e41128b0a88f78ef` | 1 |
| roussy-2023-eedm | https://arxiv.org/pdf/2212.11841v3 | 1941637 | `9ae1a8d6474fc8c6e192dabbf2c66bc945bcef4d1e6db6796a85b0227502f247` | 1, 5 |

**Not checked:** journal versions; how each limit was computed; other axion experiments; narrow frequency slices cut for radio noise; whether newer results exist beyond one web search per topic on 2026-12-24; screen readers (#587). The browser check runs typed lab values in one extra script, at 320 px.

**Join:** squeezing and atomic-clocks could link `/learn/new-physics-sensing/` in a later link batch.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#261](https://github.com/alinademi/quantum-algos/issues/261).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
