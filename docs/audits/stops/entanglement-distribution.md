# entanglement-distribution: lesson build (#212)

[Issue #212](https://github.com/alinademi/quantum-algos/issues/212). Writer evidence for a new lesson. Audited 2026-12-24 at commit 54e660eb0a11cc883e78a0f2cad58c5ff5a35fe8. Line numbers refer to `src/content/stops/entanglement-distribution.mdx` at that commit. Sim `src/lib/sims/entanglement-distribution.ts`, tests `entanglement-distribution.test.ts`.

**Scope:** sending halves of Bell pairs through fibre, open air and space. **Needs:** bell-states, fiber-loss (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ed-01 | A source sends one half of each pair to each end by fibre, open air or satellite (3, 18, 28) | Definition | SOURCE-VERIFIED | Ursin p. 2; Yin p. 3; Neumann p. 1 | none |
| ed-02 | Loss makes whole pairs rarer; noise decides what they still show (3, 18-20, 32) | Model statement | PROVEN | proofs 1, 2, 4 | none |
| ed-03 | Loss alone leaves a pair that arrives unchanged; quality falls through noise (6) | Theorem and observation | PROVEN; SOURCE-VERIFIED | proof 4; Neumann p. 7 (accidentals, polarisation), Du p. 6 (PMD) | loss that does not depend on the qubit state |
| ed-04 | 1 in 10 per 50 km at 0.2 dB/km, 10,000 of a million either way (30) | Calculation | PROVEN | proof 1; test | ideal detectors |
| ed-05 | Longest found of each kind, with the date read; 404 km run gave 31 key bits and no Bell test (34) | Status | SOURCE-VERIFIED | rows ed-11 to ed-18 | what our searches found, not proof that none is longer |
| ed-06 | T = R eta_A eta_B; only the total fibre length matters (40-46) | Formula | PROVEN | proof 1 | identical fibre |
| ed-07 | A = S_A S_B tau and V = T/(T+A) (48) | Formula | PROVEN | proof 2 | S tau much less than 1; perfect true pairs |
| ed-08 | S = 2 sqrt 2 V, above 2 iff V > 1/sqrt 2; F = (1+3V)/4; (1+V)/2 for dephasing only, and larger (50) | Theorem | PROVEN | proof 3; test | white noise, ideal settings |
| ed-09 | Spot about theta L; collected share about (D/theta L)^2 when the spot is much wider (52) | Geometry | PROVEN | proof 5 | far field, spot much wider than receiver |
| ed-10 | Kid picture and its break (16-22) | Picture | PROVEN | plain form of ed-02; a Bell test separates the two (bell-test lesson) | none |
| ed-11 | 2007, 144 km open air, 7058 in 221 s, S = 2.508 +- 0.037, one photon kept (56) | Experiment | SOURCE-VERIFIED | Ursin p. 4 | none |
| ed-12 | 2013, 150+150 km spool, about 100 an hour, visibility 84%, 2.9 sigma (57) | Experiment | SOURCE-VERIFIED | Inagaki pp. 1, 3, 5 | none |
| ed-13 | 2017, 1203 km apart, 1.1 /s, S = 2.37 +- 0.09, F at least 0.87 +- 0.09 estimated (58) | Experiment | SOURCE-VERIFIED | Yin pp. 6, 7 | none |
| ed-14 | 2020, undersea, 96 km there and back, 4.3 /s per matching setting, F 85 +- 2% estimated (59) | Experiment | SOURCE-VERIFIED | Wengerowsky pp. 1, 3, 4 | preprint read |
| ed-15 | 2020, 1120 km apart, 2 /s, S = 2.56 +- 0.07, error 4.5% (60) | Experiment | SOURCE-VERIFIED in the review | Lu p. 31 (rate p. 30) | the journal paper was not read; the page says it is the review's account |
| ed-16 | 2022, 129+119 km installed, 9 /s, visibility 86%, error 7.0% (61) | Experiment | SOURCE-VERIFIED | Neumann pp. 1, 3, 7 | none |
| ed-17 | 2025, 404 km spool, 552 pairs in 333.3 min, error 8.69%, 31 asymptotic key bits (62) | Experiment | SOURCE-VERIFIED | Zhuang p. 10, Table 1 | the table calls the 552 raw key bits; one every 36 s is our division |
| ed-18 | 2025, installed loops over 155 km, both ends at one place, 0.7 /s, F 87.6(5)% estimated from visibility (63) | Experiment | SOURCE-VERIFIED | Du pp. 1, 6 | none |
| ed-19 | Lab rows, Guess, badge, not-shown list (67-70) | Model output | PROVEN | proofs 1-3; test | none |

## Proofs

**1. Pair rate.** A pair is detected at both ends when both photons survive. The two losses are independent, so the chance is eta_A eta_B and T = R eta_A eta_B. For one kind of fibre eta_A eta_B = 10^(-alpha (L_A + L_B)/10). With detector shares the product is times eta_det^2 wherever the source sits. At alpha = 0.2 and 50 km, eta = 1/10; 10^6 x 1/100 = 10^4.

**2. Chance pairs.** If clicks at the two ends are unrelated Poisson streams of rates S_A and S_B, each click at A meets a click at B inside a window tau with probability about S_B tau, so the rate is S_A S_B tau when S tau is much less than 1. Chance pairs carry random results, so they add the same count to all four outcome pairs and nothing to the correlation. With perfect true pairs the correlation in a matched basis is T/(T+A). Dark counts and lost partners are both inside S. The lab takes S = R eta + d.

**3. Noise model.** rho = V |Phi+><Phi+| + (1-V) I/4. Each correlation <a x b> is V times that of Phi+, because Tr(a x b) = 0 for spin observables. The best CHSH value of Phi+ is 2 sqrt 2, so S = 2 sqrt 2 V, above 2 iff V > 1/sqrt 2. F = <Phi+|rho|Phi+> = V + (1-V)/4 = (1+3V)/4. For rho = V Phi+ + (1-V)(|00><00| + |11><11|)/2, F = V + (1-V)/2 = (1+V)/2, and (1+V)/2 - (1+3V)/4 = (1-V)/4 >= 0.

**4. Loss alone.** Let each photon be lost with a probability that does not depend on its polarisation or time-bin state. The map on the arriving branch is sqrt(eta_A eta_B) times the identity on the two qubits, so the state conditioned on both arriving is the state sent.

**5. Spreading beam.** For a far-field beam of half-angle about theta/2, the width at distance L is about theta L. If the spot is spread roughly evenly and is much wider than a receiver of diameter D, the share collected is the ratio of areas, about (D/(theta L))^2, proportional to 1/L^2. When the spot is not much wider than D, the share tends to a constant near 1 and the rule fails.

## What goes out of date

The longest reports (ed-05).

## Source errors and errata

None found in what was read. Du's comparison table lists a fidelity for the undersea run that differs from that paper's own 85 +- 2%; the lesson uses the original. Errata search: not run. Years on the page are of publication (journal records from Crossref); the copies read are the arXiv versions above, and journal bodies were not compared. The two-memory experiment over 420 km of summed fibre is left out.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| ursin-2007-144km | https://arxiv.org/pdf/quant-ph/0607182v2 | arXiv v2 | 383412 | `8549d7f43e36f5478c402ea67dec7280a6d275e8fcdf487911d0e76c688ef642` | Registry row; title on p. 1 | PDF pp. 1-4 |
| inagaki-2013-300km | https://arxiv.org/pdf/1310.5473v1 | arXiv v1 | 416452 | `c4840348cd3341096a5b9db15ec3cd0e7168c5fe3c23b3827d9a1d2afeb5430b` | Same title as Crossref 10.1364/OE.21.023241 | PDF pp. 1, 3, 5 |
| yin-2017-satellite | https://arxiv.org/pdf/1707.01339v1 | arXiv v1 | 1410199 | `9aec57ed86d6e900d6c5568ad3a9c1a36406235e37415bc241aef7a0032e9d18` | Registry row; title on p. 1 | PDF pp. 1, 3, 6, 7 |
| wengerowsky-2019-submarine | https://arxiv.org/pdf/1907.04864v1 | arXiv v1 | 3419027 | `21d155facadf56995287f680e703e5f183b67c8421f623a740bf9ad97b3a2ff7` | Same title as Crossref 10.1038/s41534-019-0238-8 | PDF pp. 1-4 |
| lu-2022-micius | https://arxiv.org/pdf/2208.10236v1 | arXiv v1 | 38589334 | `eaafb9f4afe53e6b5dbe05bb056bd899765928ed411f9bd58bbfecb079d5fecc` | Registry row; title on p. 1 | PDF pp. 29-31 |
| neumann-2022-248km | https://arxiv.org/pdf/2203.12417v1 | arXiv v1 | 1059743 | `719568a50642bf216918d1788651e07a403333f4b823aaa54e920593ce6b8024` | Same title as Crossref 10.1038/s41467-022-33919-0 | PDF pp. 1, 3, 4, 7 |
| zhuang-2025-404km | https://arxiv.org/pdf/2408.04361v3 | arXiv v3 | 8659977 | `415d43bad823b06feabfb365789089708cde4141b15e004c4584d32dd3607753` | Same title as Crossref 10.1103/PhysRevLett.134.230801 | PDF pp. 1, 7, 9, 10 (Table 1) |
| du-2025-155km | https://arxiv.org/pdf/2409.17558v2 | arXiv v2 | 5030921 | `d14b781fe2f8443d996c33651c4ec6539f72f472b396c81ae2293cfcfc8ee48b` | Same title as Crossref 10.1016/j.newton.2025.100303 | PDF pp. 1, 2, 6 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#212](https://github.com/alinademi/quantum-algos/issues/212).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
