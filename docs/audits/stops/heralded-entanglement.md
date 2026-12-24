# heralded-entanglement: lesson build (#254)

[Issue #254](https://github.com/alinademi/quantum-algos/issues/254). Writer evidence for a new lesson. Audited 2026-12-24 at commit a7391c27291c7455a0db94c6e40cdf30695ffa21. Line numbers refer to `src/content/stops/heralded-entanglement.mdx` at that commit. Sim `src/lib/sims/heralded-entanglement.ts`, tests `heralded-entanglement.test.ts`.

**Scope:** entangle two distant matter qubits and get a signal saying when it worked. **Needs:** bell-measurement, entanglement-swapping (built). The linear-optics one-half limit, swapping and distillation are linked, not taught again.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| he-01 | Description and answer: what a herald is and leaves open (2, 3) | Summary | covered by he-03 to he-09 | those rows | none |
| he-02 | Myth and the 0.534 figure (5, 6) | Experiment, reported | SOURCE-VERIFIED | Stolk p. 6 | the myth is a judgment about what readers believe |
| he-03 | Kid picture: flashes to a middle station, most tries fail, herald does not grade the link, message no faster than light (16-22) | Picture | covered by he-05, he-09 | those rows | break stated |
| he-04 | Photon from each qubit, Bell measurement, swapping; click pattern says which Bell state (28, 34) | Physics | SOURCE-VERIFIED | Bernien pp. 2, 6; Barrett and Kok p. 2 | none |
| he-05 | Two photons: half of both-arrive cases, 1 in 200 in the example (30, 44-50) | Formula | SOURCE-VERIFIED; PROVEN | Bernien p. 6; proof 1 | ideal linear optics without helper photons |
| he-06 | One photon: 1 in 50, fidelity about 0.90; p = a eta (2 - a eta), F = 2(1 - a)/(2 - a eta), with its assumptions; limits (32, 52-58) | Derived | PROVEN | proof 2; test over every amplitude | fidelity is of the ideal model only |
| he-07 | Trade measured: rate against fidelity; named error sources (58, 62) | Experiment, reported | SOURCE-VERIFIED | Humphreys pp. 3, 4 | shares of each error are on p. 4; not repeated as numbers |
| he-08 | With the nodes L apart and each try waiting for an answer that travels back as far as the light came, at most v/L tries a second (60, 78); on spools the answer can take a shorter path, as in the 2022 atom test (71) | Derived under that assumption; experiment, reported | PROVEN; SOURCE-VERIFIED | proof 3; van Leent pp. 1, 3, 4, 7 | the rule does not hold for fiber on spools with a short way back |
| he-09 | Herald does not grade the pair; memory decays (20, 36, 62) | Physics; reported | SOURCE-VERIFIED | Humphreys p. 4; Bernien pp. 5, 6 | none |
| he-10 | 2008: about 1 m, one pair in 39 s, fidelity 0.81 (66) | Experiment, reported | SOURCE-VERIFIED | Matsukevich pp. 1, 3 (0.813 +/- 0.015) | from 2121 coincidences |
| he-11 | 2013: 3 m, one in 10 minutes, fidelity at least 0.69 +/- 0.05 and 0.58 +/- 0.06 (67) | Experiment, reported | SOURCE-VERIFIED | Bernien pp. 5, 6 | detection time windows chosen for the data, p. 5 |
| he-12 | 2015: 1.3 km apart, 1.7 km of fiber in all, Delft campus, a few an hour, 0.92 +/- 0.03 estimated (68) | Experiment, reported | SOURCE-VERIFIED | Hensen pp. 1, 2, 5 | an estimate, said so |
| he-13 | 2018: 2 m, 6 Hz at 0.81, 39 Hz at 0.60; a pair at every 0.1 s with average fidelity above 0.5, no post-selection (69) | Experiment, reported | SOURCE-VERIFIED | Humphreys pp. 1, 4 | the second claim is not heralded-only, said so |
| he-14 | 2020: 2 m, 182 a second, 0.94 (70) | Experiment, reported | SOURCE-VERIFIED | Stephenson pp. 1, 2, 4 (94.0 +/- 0.5%) | none |
| he-15 | 2022: 400 m apart, 33 km of fiber mostly on spools, one in 208 s, at least 0.622 (71) | Experiment, reported | SOURCE-VERIFIED | van Leent pp. 1-4 | lower bound |
| he-16 | 2024: 10 km apart, 25 km installed fiber, 0.022 a second, 0.534 +/- 0.015, readout corrected (72) | Experiment, reported | SOURCE-VERIFIED | Stolk pp. 1, 6, 16 | corrected for readout errors, said so |
| he-17 | Above 0.5 the pair is surely entangled and can be distilled (74) | Mathematics; theorem | PROVEN; SOURCE-VERIFIED | proof 4; Bennett and others pp. 1, 3 | distillation needs many copies |
| he-18 | Lab rows, Guess, badge, not-shown list (78-80) | Model output | PROVEN (numerical) | proofs 1-3; tests | ideal apart from loss |

## Proofs

**1. Two photons.** The two photons are lost independently, so both reach the station with chance eta_A eta_B. A Bell measurement built from linear optics without helper photons names the state in at most half of the cases, and the standard circuit reaches half. So p = eta_A eta_B / 2. A photon crosses L/2 of fiber, so eta = q 10^(-alpha L/20) and the product falls like 10^(-alpha L/10).

**2. One photon.** Each node: sqrt(a) |up, 1> + sqrt(1 - a) |down, 0>. Exactly one node up (chance 2a(1 - a)) and its photon detected (eta): the clicking detector leaves (|up down> +/- |down up>)/sqrt 2, the sign set by which detector, fidelity 1 with the phase known. Both up (a^2): identical photons that both arrive leave the splitter together, so one detector clicks; with exactly one surviving, one detector also clicks. Total eta^2 + 2 eta (1 - eta) = eta (2 - eta). Both qubits are then up, fidelity 0 with either Bell state. So p = 2a(1 - a) eta + a^2 eta (2 - eta) = a eta (2 - a eta), and F = 2a(1 - a) eta / p = 2(1 - a)/(2 - a eta). The test follows every amplitude through loss and a 50:50 splitter and agrees.

**3. Rate.** Assumption: the two nodes really are L apart, so the answer travels back over as much fiber as the light came. The light travels L/2 to the station and the answer L/2 back, so a try that waits for the answer lasts at least L/v. Without the assumption there is no such bound. The 2022 atom test had its long fiber mostly on spools and its nodes 400 m apart (van Leent p. 1). It ran 9.7 kHz at 33 km (p. 4), above v/L = 6,060 a second, so its tries cannot all have waited for an answer over 16.5 km of fiber. The paper says the signal back was delayed electronically to mimic that way (p. 3), and atoms were read 171 and 178 microseconds after excitation (p. 7). That the tries did not wait that long is inferred from the rate; the paper does not say it in those words.

**4. The line of 0.5.** For a product state |a>|b>, |<Phi+|a b>|^2 = |sum a_i b_i|^2 / 2 <= 1/2 by Cauchy and Schwarz. A local change of basis turns Phi+ into any Bell state, and a mixture of product states cannot exceed its parts, so an unentangled pair has F <= 1/2. Distillation: local random rotations turn a pair into a Werner pair of the same F (Bennett and others p. 1). One round of their recurrence gives F' with F' - F = (2F - 1)(4F - 1)(1 - F) / (9 D), D the success chance in its denominator (p. 3), positive for 1/2 < F < 1. Repeating it and then hashing gives nearly perfect pairs (same paper).

## Not used

- Moehring et al., Nature 449, 68 (2007), named in the curriculum: not read, so no number is taken from it.

## What goes out of date

Rates, distances and fidelities.

## Source errors and errata

None noticed. No errata search was run. Journal texts were not read; arXiv versions were.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| matsukevich-2008-bell | https://arxiv.org/pdf/0801.2184 | arXiv v1 | 167351 | `136e625a5638168932bf718a1544e97ea94ffd491e045613f23b43b7ad79e416` | title and authors on p. 1 | PDF pp. 1, 3 |
| bernien-2013-heralded | https://arxiv.org/pdf/1212.6136 | arXiv v1 | 3771358 | `726cfe8d3a1f19035854c48cac3e7faf753fe2fe3a0a1f1c1a759cab5d6cb77c` | title and authors on p. 1 | PDF pp. 1, 2, 5, 6 |
| hensen-2015-loophole | https://arxiv.org/pdf/1508.05949 | arXiv v1 | 3314850 | `c4acd5fca880cdc64fd3273f6d80e0c7d3055954b4522f1aa89111891f212d06` | title and authors on p. 1 | PDF pp. 1-3, 5 |
| humphreys-2018-deterministic | https://arxiv.org/pdf/1712.07567 | arXiv v2 | 5270517 | `fa07e0e3579ca2eed32df9c069cdfac5c705ce15635b844f84f3f6b96769d16e` | title and authors on p. 1 | PDF pp. 1-4 |
| stephenson-2020-network | https://arxiv.org/pdf/1911.10841 | arXiv v2 | 1090469 | `9d1b3e8f79a4442c02aa7eb143a9cd64f131c8ef7df90e507b103ad81ae6ec03` | title and authors on p. 1 | PDF pp. 1, 2, 4 |
| vanleent-2022-33km | https://arxiv.org/pdf/2111.15526 | arXiv v1 | 1087500 | `a228be3d643b98375663351041e2b44d625767506b33be76a309c2a63b9e61e7` | title and authors on p. 1 | PDF pp. 1-4, 7, 9 |
| stolk-2024-metro | https://arxiv.org/pdf/2404.03723 | arXiv v1 | 6357228 | `70dc79cfc6027ceed8c2690ee8ee91fd277fd39d554be1272774d2cab35385f6` | title and authors on p. 1 | PDF pp. 1-2, 4-6, 16 |
| barrett-2005-efficient | https://arxiv.org/pdf/quant-ph/0408040 | arXiv v2 | 165013 | `dbaf79b8506e8da443c74f7f25125711d7edd9d2ad412bbf3fa2593226dc46fc` | title and authors on p. 1 | PDF pp. 2, 3 |
| Bennett and others 1996, mixed-state purification | https://arxiv.org/pdf/quant-ph/9511027v2 | arXiv v2 | 119150 | `a8074d8857aa8cb794829d3f16c55954821c3950d272134f4143526afd9b62bb` | title and authors on p. 1 | PDF pp. 1, 3 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#254](https://github.com/alinademi/quantum-algos/issues/254).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
