# cv-qkd: lesson build (#299)

[Issue #299](https://github.com/alinademi/quantum-computing-central/issues/299). Writer evidence for a new lesson. Written 2026-12-24 for commit 429e42bb87d24d4803c4f824305b5079b6f8a3bf. Line numbers refer to `src/content/stops/cv-qkd.mdx` at that commit.

**Scope:** encode keys in the amplitude and phase of light and read them with telecom-style coherent detectors. **Needs:** qkd, noise-channels. The protocol is GG02: Gaussian-modulated coherent states, homodyne detection, reverse reconciliation, collective attacks, very long key, loss only.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | two random numbers set amplitude and phase of a weak laser pulse (3, 16, 28) | source | SOURCE-VERIFIED | grosshans-2002 v2 p. 2 (steps 1, 2); grosshans-2003 v1 p. 1 | - |
| C2 | the receiver mixes the pulse with a strong reference beam on a balanced splitter and subtracts two detectors; it reads one quadrature, chosen at random, then says which (3, 18, 30) | source | SOURCE-VERIFIED | pirandola-2020 v1 p. 37 (homodyne detector, local oscillator); grosshans-2002 v2 p. 2 (steps 3, 4) | - |
| C3 | this is the kind of coherent detection used in optical communication (30) | source | SOURCE-VERIFIED | grosshans-2002 v2 p. 4 ("like in a coherent optical telecommunication scheme") | - |
| C4 | the reading jitters even with no light; this vacuum noise also limits what a spy reads (18, 30) | math | PROVEN | P1: both output ports carry the noise | - |
| C5 | the two numbers cannot both be sharp; no squeezed light is needed (22, 28) | math and source | SOURCE-VERIFIED | quadratures do not commute (pirandola-2020 p. 37, Eq. 72); grosshans-2003 v1 p. 1 | - |
| C6 | a key is left only if the two ends know more than the spy (6, 20) | math | PROVEN given C7 | K = βI − χ must be positive; P2, P3 | - |
| C7 | the rate K = βI_AB − χ_BE for reverse reconciliation and collective attacks (48 to 58) | cited theorem | SOURCE-VERIFIED | pirandola-2020 v1 p. 39, Eq. 75 (Devetak and Winter) | not proved here |
| C8 | I_AB = ½ log2(1 + ηV_A) (55) | math | PROVEN | P2, test 1 | - |
| C9 | χ_BE with ν and g (60 to 68) | math | PROVEN | P3, test 1 (second route through the two-port covariances) | - |
| C10 | worked example: η = 0.1, 0.243, 0.186, 0.045 bit per pulse (32) | math | PROVEN | P1 to P3, test 2 | - |
| C11 | direct correction gives no key at η ≤ ½, 3 dB, about 15 km at 0.2 dB/km (34, 74) | math | PROVEN | P4; grosshans-2002 v2 p. 2 states the same limit for individual attacks | - |
| C12 | reverse correction removes that barrier; with β = 1 and strong signals K tends to −½ log2(1 − η) > 0, half the limit for any protocol (34, 72) | math and cited theorem | PROVEN and SOURCE-VERIFIED | P5, test 4; pirandola-2020 v1 pp. 39 and 40 (Eqs. 83, 90); the repeaterless-bound lesson for −log2(1 − η) | - |
| C13 | with V_A = 4 at 100 km, β = 0.95 gives 0.0041 and β = 0.8 gives no key; V_A = 1.2 gives 0.0019 at β = 0.8 (76, guess) | math | PROVEN | P1 to P3, tests 2 and 7 | - |
| C14 | noise must be estimated from finite data; it lowers the key and enough removes it; real systems also have finite-size, detector and side-channel effects (6, 36, 78) | source | SOURCE-VERIFIED | grosshans-2003 v1 p. 3 (bound on excess noise); pirandola-2020 p. 38 (parameter estimation, abort); zhang-2020 v2 pp. 2 and 3 | - |
| C15 | Gaussian attacks are the best collective attacks for the measured covariances (70) | cited theorem | SOURCE-VERIFIED | garcia-patron-2006 v1 pp. 1 to 3 | not proved here |
| C16 | GG02 first with direct correction, then run with reverse correction; heterodyne is another protocol (44) | source | SOURCE-VERIFIED | grosshans-2002 v2 pp. 1 and 2; grosshans-2003 v1 p. 1; pirandola-2020 p. 38 | - |
| C17 | an authenticated public channel is needed (44) | source | SOURCE-VERIFIED | grosshans-2003 v1 pp. 1 and 2 | - |
| C18 | 6.214 bit/s over 202.81 km, 32.45 dB, published 2020 (38) | experiment | SOURCE-VERIFIED | zhang-2020 v2 pp. 1, 2, 4; Table I p. 3; 1380889 bits in 61.73 h gives 6.214 bit/s | one experiment; 162.25 km = 32.45 / 0.2 |
| C19 | that rate counts finite data; the method cited covers collective attacks only (38) | source | SOURCE-VERIFIED | zhang-2020 v2 p. 3, Eq. 1, refs. [3, 36]; leverrier-2010 v2 p. 5 | the experiment paper never writes "collective attacks"; the statement comes from the method it cites |
| C20 | excess noise estimated from the data, worst case at 6.5 standard deviations; the receiver's detector is assumed out of reach (38) | source | SOURCE-VERIFIED | zhang-2020 v2 p. 3 (estimators) and p. 4 (detector assumption) | - |
| C21 | "laboratory experiment" (38) | reading of the source | SOURCE-VERIFIED | zhang-2020 v2 p. 4: results "pave the way" for more practical settings; no field link is described | the paper does not use the word laboratory |
| C22 | telecom parts do not make it work like any fiber link (5, 6) | myth | SOURCE-VERIFIED | zhang-2020 v2 p. 1 (standard telecom components); C6, C14 | - |
| C23 | variances here are twice those of the continuous-variable computing lesson (46) | convention | PROVEN | that lesson: vacuum variance 1/2; here 1 | - |
| C24 | a reference beam sent through the fiber opens side channels (78) | source | SOURCE-VERIFIED | zhang-2020 v2 p. 2 | - |
| C25 | for one photon, loss is amplitude damping (78) | definition | PROVEN | a beam splitter of transmission η maps \|1⟩ to \|1⟩ with probability η and to \|0⟩ otherwise, and scales the coherence by √η: the amplitude damping channel with γ = 1 − η | - |

## Proofs

Shot-noise units: the vacuum has quadrature variance 1. Alice draws x and p independently from N(0, V), V = V_A > 0, and sends the coherent state of amplitude (x + ip)/2. The channel is a beam splitter of transmission η, 0 < η ≤ 1, with vacuum in the other input. Bob gets one output, the spy the other. Every isometry that gives this channel to Bob differs from this one only by an isometry on the spy's side, so her entropies are the same for all of them.

**P1 (the two outputs).** A coherent input gives the product of coherent states of amplitudes √η and √(1 − η) times the input. So, per quadrature, x_B = √η x + n_B and x_E = √(1 − η) x + n_E, with n_B, n_E independent, each N(0, 1), independent of x. Each output therefore carries the vacuum noise.

**P2 (Alice and Bob).** Bob reads one quadrature and Alice keeps the matching number. x_B is Gaussian with variance 1 + ηV; given x its variance is 1. So I_AB = ½ log2(1 + ηV) per pulse (the other number of the pair is discarded).

**P3 (the spy).** Averaged over Alice, the spy's mode has both variances 1 + (1 − η)V and no correlation: a thermal state with mean photon number n = (1 − η)V/2. Bob announces which quadrature he read, say x. Given x_B = y, the number x is Gaussian with mean √η V y / (1 + ηV) and variance V / (1 + ηV), while p keeps N(0, V). The spy's state given y is the mixture of coherent states of amplitude √(1 − η)(x + ip)/2 over that posterior. It is Gaussian with variances a = 1 + (1 − η)V/(1 + ηV) = (1 + V)/(1 + ηV) and b = 1 + (1 − η)V, no correlation, and a mean that depends on y. The mean does not change entropy. A one-mode Gaussian state has entropy g((ν − 1)/2), ν = √det (pirandola-2020 v1 p. 39, Eq. 81, in the same units). So χ_BE = g((1 − η)V/2) − g((ν − 1)/2) with ν = √(ab). Test 1 reaches a by a second route, the conditional variance of the two-port covariances, and sums the thermal entropies state by state.

**P4 (direct correction, η ≤ ½).** The spy holds √(1 − η)α. She mixes it with vacuum on a splitter of transmission η/(1 − η) ≤ 1 and keeps the output of amplitude √η α: exactly Bob's state. Measuring the announced quadrature of it gives her a number with the same joint distribution with Alice's number as Bob's. By the Holevo bound her information χ_AE is at least what any one measurement gets, so χ_AE ≥ I_AB ≥ βI_AB for β ≤ 1. The direct rate βI_AB − χ_AE is not positive. At η = ½ the loss is 10 log10 2 = 3.01 dB, 15.05 km at 0.2 dB/km.

**P5 (strong signals, β = 1, 0 < η < 1).** As V grows, g(n) = log2(n) + log2 e + o(1). Here n = (1 − η)V/2 and m = (ν − 1)/2 with ν² = (1 + V)(1 + (1 − η)V)/(1 + ηV) ~ V(1 − η)/η. So χ = log2(n/m) + o(1) = ½ log2((1 − η)ηV) + o(1). And I_AB = ½ log2(ηV) + o(1). The difference tends to −½ log2(1 − η). Test 4 checks this at V = 10^9.

**Not proved here.** The rate formula (C7), the optimality of Gaussian attacks (C15), the bound −log2(1 − η) and the finite-size analysis are cited. That every lab setting stays below −log2(1 − η) follows from the cited bound and is also checked on a grid (test 3).

## Source errors and errata

pirandola-2020 v1 p. 39 gives the entangling cloner's variance as ω = n̄ + 1. In the paper's units (vacuum variance 1) a thermal state with mean photon number n̄ has variance 2n̄ + 1. The lesson uses only ω = 1 (no thermal noise), where both agree.

## Registry changes

Added: `garcia-patron-2006-gaussian`, `grosshans-2003-gaussian`, `leverrier-2010-finite`, `zhang-2020-cvqkd`. Two cv-qkd Learn more links now open at the section's page (review p. 37, scarani-2009 p. 32; only the section title of the second was checked). Curriculum sources add grosshans-2003 and zhang-2020. DOIs of the five papers were checked against Crossref records on 2026-12-24.

## Source manifest

| File | Bytes | SHA-256 |
|---|---|---|
| arXiv quant-ph/0109084v2 | 144144 | 96032a13c0f60f06acdef16857fbc920b763d7e3ee775a62ad09bdd36a3c859d |
| arXiv quant-ph/0312016v1 | 336586 | 253868382d28b6128eabb148f3419c202f7330b36d693e80037a0dcd48e9f3f5 |
| arXiv quant-ph/0608032v1 | 181479 | 6e391e1a6b75270ae57ad26b8ff130c1ea41513af8ec1c1c2d70f7a4dfffc2be |
| arXiv 1005.0339v2 | 279173 | 93512064dda447992f3b6fa3f66abd9cfc672ab411854fef7e427102099eaa02 |
| arXiv 2001.02555v2 | 729563 | 90b88fe9b55b6033973a75e4570591ea045ac330197161f41cc4788b28c3ec9d |
| arXiv 1906.01645v1 | 3523508 | ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014 |
| arXiv 0802.4155v3 | 1179575 | dd1e1948a272ee049e1777ee426c84fb001035c9482105c456227d89e2823c5a |

Not checked: journal versions (arXiv versions were read), live link replay, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#299](https://github.com/alinademi/quantum-computing-central/issues/299).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
