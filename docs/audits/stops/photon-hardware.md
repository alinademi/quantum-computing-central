# photon-hardware: lesson build (#196)

[Issue #196](https://github.com/alinademi/quantum-algos/issues/196). Writer evidence for a new lesson. Audited 2026-12-24 at commit d1d76ab77563233a6314f7f051b8c810cc16bac0. Line numbers refer to `src/content/stops/photon-hardware.mdx` at that commit. Sim `src/lib/sims/photon-hardware.ts`, tests `photon-hardware.test.ts`.

**Scope:** making single or squeezed photons on demand, catching them with superconducting detectors, and fighting loss. **Needs:** photonic, flying-qubits (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ph-01 | A figure counts from one named point to another; a 99% detector does not catch 99% of the photons made (3, 5, 6) | Definition | PROVEN | proof 2: efficiencies along a path multiply, so the whole is no larger than any one part | none |
| ph-02 | A quantum dot can give one photon per flash, on demand but not every time (18, 34) | Experiment | SOURCE-VERIFIED | Ding pp. 1, 3 | 0.712, so not every time |
| ph-03 | Pair sources make photons at random; one announces the other (34) | Mechanism | SOURCE-VERIFIED | Slussarenko p. 4 | none |
| ph-04 | Squeezed light from a pumped ring (34) | Experiment | SOURCE-VERIFIED | Shen pp. 1, 2 | none |
| ph-05 | A nanowire biased near its critical current; one photon makes part resist; works within a few degrees of absolute zero (20, 36) | Mechanism | SOURCE-VERIFIED | Slussarenko p. 3; Marsili p. 3 | none |
| ph-06 | Losses multiply along a path (22, 38) | Math | PROVEN | proof 2 | independent losses |
| ph-07 | 15 dB through half loss: noise 0.032 to 0.516, 2.88 dB (40) | Calculation | PROVEN | proof 1; test | none |
| ph-08 | Ding: 0.712(18) from a laser pulse to a photon at the single-mode fiber end, detector's 0.79 taken out; 884.5 nm, 4 K; purity 0.9795(6), indistinguishability 0.9856(13) (52) | Measurement | SOURCE-VERIFIED | Ding pp. 1-4; p. 4 gives 0.5652 / 0.79 = 0.715 by a second method | reported, one device |
| ph-09 | PsiQuantum pair source: spectral purity 99.5 +- 0.1%, C band, temperature not given (53) | Measurement | SOURCE-VERIFIED | PsiQuantum pp. 1, 2 | preprint version read; one source design |
| ph-10 | Shen: 3.7 +- 0.2 dB directly detected intensity-difference squeezing, path 77%, detector 79%, 10.7 dB inferred on chip, pumped resonance 1553.5 nm (54) | Measurement | SOURCE-VERIFIED | Shen pp. 1, 3, 4 | temperature not given |
| ph-11 | 15 dB at 1064 nm, as reported by APS Physics (55) | Measurement, second hand | SOURCE-VERIFIED as a report | Rini | the paper itself was not read; said on the page |
| ph-12 | Chang: 94 to 99.5 (+-2.07)% system detection efficiency, 1280-1500 nm; 99% at 1350 nm; jitter 15-26 ps; 2.5 K (59) | Measurement | SOURCE-VERIFIED | Chang pp. 1, 2 | none |
| ph-13 | Marsili: about 93% around 1550 nm; dark counts about 1000 per second from room radiation, about 0.01 per second shielded; 120 mK (60) | Measurement | SOURCE-VERIFIED | Marsili pp. 1, 3, 4 | one detector system |
| ph-14 | PsiQuantum on chip: median 93.4%, mean 88.9 +- 3.1%, screened separate detectors, about 2 K (61) | Measurement | SOURCE-VERIFIED | PsiQuantum p. 2 | not one machine; said |
| ph-15 | Loss: 1.58 +- 0.50 dB/m single-mode SiN; 0.120 +- 0.017 dB chip to fiber; 70%, 3%, 97% pass (65, 66) | Measurement and calculation | SOURCE-VERIFIED; PROVEN | PsiQuantum p. 6; proof 2 | best separate parts; said |
| ph-16 | V_out = eta V_in + 1 - eta; no input can exceed -10 log10(1 - eta) dB (68-78) | Theorem | PROVEN | proof 1 | vacuum at the other input |
| ph-17 | Kid picture and its break (16-28) | Picture | PROVEN | plain form of ph-02, ph-05, ph-06, ph-16; the wave behaviour of a photon is the interference used in the hom lesson | none |
| ph-18 | Lab rows, Guess, badge, not-shown list (82-85) | Model output | PROVEN | photon-hardware.test.ts | one quadrature, one mode |

## Proofs

**1. Loss on a quadrature.** A beam splitter that keeps the fraction eta maps x_out = sqrt(eta) x_in + sqrt(1 - eta) x_vac. The inputs are independent and vacuum has mean zero and variance 1 in these units, so Var(x_out) = eta V_in + (1 - eta). Since V_in >= 0, V_out >= 1 - eta, hence -10 log10 V_out <= -10 log10(1 - eta). For 15 dB, V_in = 10^(-1.5) = 0.03162; eta = 1/2 gives 0.51581 and 2.875 dB.

**2. Losses multiply.** If each part passes a photon with its own probability, independently of the others, a photon passes all with the product, at most the smallest factor. In decibels the losses add: d dB passes 10^(-d/10). 1.58 dB gives 0.695; 15.8 dB gives 0.026; 0.12 dB gives 0.973.

## What goes out of date

Every hardware figure (ph-08 to ph-15).

## Source errors and errata

None found. Errata search: not run. The curriculum listed Eisaman 2011, Senellart 2017 and Hadfield 2009; none was read, so the curriculum row now lists what was read. The registry's earlier pick of Kok and others (2007) for this stop was replaced.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| slussarenko-2019-photonic | https://arxiv.org/pdf/1907.06331v2 | arXiv v2 | 1843370 | `05f15e504690e892a30bc06c6243cb3a60120ddcf4627d192d764b1fcb86e023` | Authors and title in the body; arXiv stamp on p. 1 | PDF pp. 1-4 |
| ding-2025-source | https://arxiv.org/pdf/2311.08347v2 | arXiv v2 | 25544336 | `6c24f831ed6fd5f3ca8ad98617a114a9f9bdb30413fea076934d60227ae5bfe4` | Same title as Crossref 10.1038/s41566-025-01639-8 | PDF pp. 1-4 |
| psiquantum-2025-platform | https://arxiv.org/pdf/2404.17570v1 | arXiv v1, not the journal version | 13773004 | `8b603c62faee874e35eb070b0a6c3e67a71e6c7dd4b8f7ed00c12788578254e0` | Same title as Crossref 10.1038/s41586-025-08820-7 | PDF pp. 1, 2, 6 |
| shen-2025-squeezing | https://arxiv.org/pdf/2411.11679v1 | arXiv v1 | 17478836 | `aa14db72718649d7e8d84110d2c3447a7e036bde883ebbbf977d00f562f60140` | Same title as Crossref 10.1364/optica.542968 | PDF pp. 1-5 |
| chang-2021-detectors | https://arxiv.org/pdf/2011.08941v1 | arXiv v1 | 20528169 | `039d383adf8c6b426ef8052c388f94aea06c7699edf7398be7e180e71e8cacdf` | Authors match Crossref 10.1063/5.0039772; journal title differs | PDF pp. 1, 2 |
| marsili-2013-detectors | https://arxiv.org/pdf/1209.5774v1 | arXiv v1 | 3836020 | `f76f0a28687069e2750c1d3e62da81cbb9117709c194ba547ccc7f1cd5ac2f3b` | Same title as Crossref 10.1038/nphoton.2013.13 | PDF pp. 1, 3, 4 |
| rini-2016-squeezing | https://physics.aps.org/articles/v9/s96 | Physics 9, s96, 6 September 2016 | 33677 | `8ee7e2a9e81cf61ab7344c1ae0f6b724d0f08aecc08921b45e59e26acdd0a3fa` | American Physical Society site; Crossref title matches | whole note |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#196](https://github.com/alinademi/quantum-algos/issues/196).
