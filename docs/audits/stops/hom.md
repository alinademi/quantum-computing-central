# hom: lesson build (#184)

[Issue #184](https://github.com/alinademi/quantum-computing-central/issues/184). Writer evidence for a new lesson. Audited 2026-12-24 at commit 427fbc1c685d60dc53f374411ff3551fedfc8b72. Line numbers refer to `src/content/stops/hom.mdx`.

**Scope:** on a half-and-half beam splitter, two photons that are alike in every way leave together; the test of how alike two photons are. **Needs:** interference, flying-qubits (built). The curriculum line was reworded in this build, as approved on the ticket round: the old words, "always leave together", left out both conditions.

**Model (lab):** lossless splitter passing T; one photon per input, or two weak laser pulses with a random relative phase and equal brightness; equal Gaussian pulses of the same colour, one delayed; polarization fixed at an angle, or fully random on each input.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hom-01 | Alike photons on a half-and-half splitter leave by the same output; detectors never click at once (2, 3, 18) | Theorem | PROVEN | P1; tests | Ideal equipment |
| hom-02 | Chance of one at each output: (T - R)^2 alike, T^2 + R^2 told apart; 0, 1/9, 1/2 (30-35) | Theorem | PROVEN | P1; tests | none |
| hom-03 | P = T^2 + R^2 - 2TRx and the visibility 2TRx / (T^2 + R^2) (47-53) | Theorem | PROVEN | P1; tests sum the state vectors | none |
| hom-04 | Independent mixed photons: x = Tr(rho1 rho2); identical states give the purity; the SWAP test link (55) | Theorem | PROVEN | P2; Garcia-Escartin p. 1; Brańczyk p. 13 | none |
| hom-05 | 45 degrees and random polarization both give x = 1/2; a full dip needs pure and indistinguishable photons (57) | Theorem | PROVEN | P2; test "two different causes"; Mosley p. 1 | none |
| hom-06 | A delay of tau widths multiplies x by exp(-tau^2/4) for equal Gaussian pulses (59) | Theorem | PROVEN | P3; test integrates the pulses | Width is defined on the page |
| hom-07 | Classical waves with random phase: V <= 2TR <= 1/2, with the listed assumptions (6, 39, 61-67) | Theorem | PROVEN | P4; test averages over the phase | none |
| hom-08 | Weak laser pulses with counted photons obey it and need the random phase; a fixed phase can give a dark output (69) | Theorem | PROVEN to lowest order in brightness | P4; Bouchard p. 8 | Weak pulses only |
| hom-09 | 1987: pairs from down-conversion measured their time separation; width about 100 fs, set mostly by a filter; under 1 fs in principle (71) | Reported result | SOURCE-VERIFIED from the abstract | APS abstract; Bouchard p. 4 | BODY NOT READ (paywalled), so no visibility is given |
| hom-10 | A dip alone does not prove single photons, its cause, or that two separate sources match (6, 73) | Logic | PROVEN | P4 and P6; P2 for the cause | none |
| hom-11 | The antisymmetric polarization state always gives one photon at each output of a half splitter (73) | Theorem | PROVEN | P5 | none |
| hom-12 | Picture, myth, lab labels, badge, not shown, guess (20, 24, 5, 77-79) | Analogy and model output | PROVEN | P1; tests run all 96 settings | none |

## Proofs

**P1.** A lossless splitter sends input a to t times output c plus r times output d, and input b to -r times c plus t times d, with t^2 = T and r^2 = R = 1 - T (other phases give the same chances). One photon in each output arises from both passing, amplitude T on (first photon in c, second in d), or both reflecting, amplitude -R with the photons swapped. With internal states phi in a and chi in b, the amplitude vector is T phi x chi - R chi x phi. Its squared length is T^2 + R^2 - 2TR |<phi|chi>|^2. At x = 1 this is (T - R)^2, at x = 0 it is T^2 + R^2.

**P2.** For any joint internal state Psi, the same step gives T^2 + R^2 - 2TR <Psi|SWAP|Psi>. For independent mixed states rho1 and rho2, the average is Tr(SWAP (rho1 x rho2)) = Tr(rho1 rho2). Fully random polarization is rho = I/2, so Tr = 1/2; pure states at 45 degrees give cos^2 45 = 1/2.

**P3.** Let |f(t)|^2 be a normal density with standard deviation s, so f(t) = (2 pi s^2)^(-1/4) exp(-t^2/(4 s^2)). Completing the square in the product f(t) f(t - d) gives the integral exp(-d^2/(8 s^2)). Its square is exp(-d^2/(4 s^2)). A shared carrier frequency only adds a phase, which the square removes.

**P4.** Output brightnesses are T I1 + R I2 + k and R I1 + T I2 - k with k = 2 sqrt(TR x I1 I2) cos(u), u uniform. The average product over u is TR (I1^2 + I2^2) + (T^2 + R^2) I1 I2 - 2TR x I1 I2. Averaging over the brightnesses and comparing with x = 0 gives V = 2TRx M / (TR S + (T^2 + R^2) M), M = <I1 I2>, S = <I1^2 + I2^2>. (I1 - I2)^2 >= 0 gives S >= 2M, so V <= 2TR x / (T + R)^2 <= 2TR <= 1/2. For weak light the chance that both click-or-not detectors fire is proportional to the average product of the two brightnesses, to lowest order. With a fixed phase, I1 = I2, x = 1, T = 1/2 and cos(u) = 1, one output is dark, so the rate is zero and V = 1.

**P5.** For the antisymmetric state Psi, SWAP Psi = -Psi, so P = T^2 + R^2 + 2TR = 1.

**P6.** Give each input a small chance e of two photons instead of one. The rates change continuously with e, so for small e the dip stays far deeper than 1/2 although the input did not always hold one photon. Laser light (P4) gives a dip with no single photons at all. A pair from one source can match each other whatever a second source emits.

## Source errors and errata

- None found in the parts read. Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| hong-1987-hom | https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.59.2044 | abstract page | 77085 | `ac7609e27bd24ac50d088df46d42a51c4d950be151597eb7bfa620218f3c52c9` | abstract only; body NOT READ |
| bouchard-2020-hom | https://arxiv.org/pdf/2006.09335v1 | v1 | 9306064 | `f694ca45f5f2810da778b4373b9d2498d0c6850e4414610e8e98fb7fbc43b273` | pp. 2, 4, 8 |
| branczyk-2017-hom | https://arxiv.org/pdf/1711.00080v1 | v1 | 1743670 | `76bf695b5c101d8359104a7b3537a4e06dd16c9e09d68297f2265d68a3c8d90b` | pp. 1, 3, 13 |
| garcia-escartin-2013-swaphom | https://arxiv.org/pdf/1303.6814v1 | v1 | 220395 | `86333c4c8ba72c4c6c33ee39dc8606fa9c048cd079bf4526a2c084d39efcb883` | p. 1 |
| mosley-2007-heralded | https://arxiv.org/pdf/0711.1054v1 | v1 | 250638 | `7c8c837390a991000496f52768922019b87b8c7124cf765de2e25fde8bb71716` | p. 1 |

## Not checked

The body of the 1987 paper; journal versions; a search for later records; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#184](https://github.com/alinademi/quantum-computing-central/issues/184).
