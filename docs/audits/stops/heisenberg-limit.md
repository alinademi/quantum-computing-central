# heisenberg-limit: lesson build (#217)

[Issue #217](https://github.com/alinademi/quantum-computing-central/issues/217). Writer evidence for a new lesson. Audited 2026-12-24 at commit 44c68b0d103515dc017336721abeaf7b59f0b9ec. Line numbers refer to `src/content/stops/heisenberg-limit.mdx` at that commit. Model `src/lib/sims/heisenberg-limit.ts`, tests `heisenberg-limit.test.ts`, lab entry `src/lib/labs/heisenberg-limit.ts`.

**Scope:** what entangled probes add to a fixed number of probes, without noise and with it. **Needs:** shot-noise-limit (1/√N) and ghz-paradox (the GHZ state), both built. The curriculum line changes "the ultimate scaling" to "the best scaling when the probes do not interact".

**Model:** error formulas for one run at the best phase, perfect preparation and readout. Phase noise and photon loss act on each probe on its own, equally.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hl-01 | No noise, fixed N, no interaction: smallest error falls as 1/N against 1/√N (2-3, 28) | Theorem | PROVEN; SOURCE-VERIFIED | P1; quant-ph/0509179v1 pp. 2-3 | Assumptions on the same line |
| hl-02 | With independent phase noise or photon loss no state goes below a fixed multiple of 1/√N (3) | Theorem | SOURCE-VERIFIED | 1201.3940v2 Table I, p. 5 | Noise models named |
| hl-03 | Myth: 0.595 against 0.378 rad at 70%; faster fringes without entanglement (5-6) | Derivation and source | PROVEN; SOURCE-VERIFIED | P4; quant-ph/0511214v2 p. 1; test | none |
| hl-04 | Ten guesses: error down by √10; linked: ten times, with no noise (16-18) | Picture | PROVEN as a picture | Variance of a mean of 10 independent equal errors; P1, P2 | none |
| hl-05 | Where the picture breaks (20) | Picture | PROVEN | P3, P4: below the threshold separate probes do better | "can", not "does" |
| hl-06 | GHZ and NOON states, cos(Nφ), 1/N called the Heisenberg limit (26-28) | Definition and theorem | PROVEN | P2 | none |
| hl-07 | N = 100: 0.1 and 0.01 rad; window π/100 (30-32) | Derivation | PROVEN | P2; π/100 = 0.0314 | none |
| hl-08 | 10 qubits at 85%: 0.508 against 0.372 rad; one lost photon empties a NOON run (34) | Derivation | PROVEN | P3, P4; test | none |
| hl-09 | Bound from one observable, δφ ≥ 1/(√ν N Δλ) (44-52) | Theorem | PROVEN | P1; test with random observables | none |
| hl-10 | Every unbiased estimator; joint measurements and helper qubits; one probe used N times (54) | Theorem | SOURCE-VERIFIED | quant-ph/0509179v1 Eqs. 2, 4, 7, pp. 2-3 | Reported, not proved here |
| hl-11 | GHZ parity reaches it, within a window π/N; Bollinger 1996; fringes without entanglement (56) | Theorem and record | PROVEN; SOURCE-VERIFIED | P2; Bollinger et al. pp. R4649-R4651; quant-ph/0511214v2 p. 1 | none |
| hl-12 | k-body coupling gives 1/N^k (58) | Theorem | SOURCE-VERIFIED | quant-ph/0609179v2 p. 1 | Reported |
| hl-13 | Phase noise: 1/(Nη^N), 1/(√N η), thresholds (64) | Theorem | PROVEN | P3, P5; density matrix test | none |
| hl-14 | Photon loss: 1/(Nη^(N/2)), 1/√(Nη), thresholds (66) | Theorem | PROVEN | P4, P5; density matrix test | none |
| hl-15 | Reported floors and the fixed gain they allow (68) | Reported; derivation | SOURCE-VERIFIED; PROVEN | 1201.3940v2 Table I, p. 5; P6; test that neither state goes below | none |
| hl-16 | Best wait time: both states give √(2γe/(NT)) (70) | Theorem | PROVEN; SOURCE-VERIFIED | P7; quant-ph/9707014v1 Eq. 14, p. 2 | γ as in Eq. 11 there |
| hl-17 | δω ≥ √(2γ/(NT)), gain at most √e (72-78) | Derivation from a reported bound | PROVEN given hl-15 | P8; test | Said "derived" from the reported floor |
| hl-18 | Up to 8 ions, decay rate grew as N², matching a model of shared noise (80) | Experiment | SOURCE-VERIFIED | 1009.6126v2 p. 1 | Preprint read, not the journal text |
| hl-19 | Lab, guess, badge "Math calculation" (84-86) | Model output | PROVEN for the two state rows; the floor row is as hl-09 and hl-15 | Tests; browser pass | none |

## Proofs

**P1.** For any state ρ(φ) = e^(−iHφ) ρ e^(iHφ) and observable M, d⟨M⟩/dφ = i⟨[H, M]⟩. Robertson: |⟨[H, M]⟩| ≤ 2 ΔH ΔM. So the error from the mean of M over ν runs, ΔM/(√ν |d⟨M⟩/dφ|), is at least 1/(2√ν ΔH) when the slope is not zero. H is the sum of the h_j, which act on different probes, so its eigenvalues lie in an interval of width NΔλ and ΔH ≤ NΔλ/2.

**P2.** (|0…0⟩ + |1…1⟩)/√2 under e^(−iφΣZ_j/2) gains a relative phase Nφ. X^⊗N swaps the two branches, so its mean is cos Nφ and its square is 1. Error: |sin Nφ|/(N |sin Nφ|) = 1/N per run. cos Nφ is one-to-one on a window of width π/N between its turning points.

**P3.** Dephasing that multiplies each qubit's off-diagonal by η multiplies the GHZ off-diagonal by η^N. With a = η^N the mean is a cos x (x = Nφ) and the variance 1 − a² cos²x, so (error)² = (1 − a² + a² sin²x)/(a² N² sin²x), smallest at sin²x = 1: 1/(N η^N). One qubit alone gives 1/η by the same line, N of them 1/(√N η).

**P4.** NOON with loss on both arms: with chance η^N no photon is lost and the state is the NOON state; after any loss, the photons left show which arm it was, so no phase is left. M = |N0⟩⟨0N| + |0N⟩⟨N0| has mean a cos Nφ with a = η^N, and ⟨M²⟩ = η^N. (Error)² = (η^N − a² cos²x)/(a² N² sin²x), smallest at sin²x = 1: 1/(N² η^N). One photon gives 1/√η, N of them 1/√(Nη).

**P5.** 1/(N η^N) < 1/(√N η) is η^(N−1) > N^(−1/2). 1/(N η^(N/2)) < 1/√(Nη) is η^((N−1)/2) > N^(−1/2). For N ≥ 2.

**P6.** (1/(√N η)) / (√(1 − η²)/(η√N)) = 1/√(1 − η²), and (1/√(Nη)) / √((1 − η)/(ηN)) = 1/√(1 − η).

**P7.** φ = ωt, T/t rounds: δω = δφ/(t √(T/t)). Separate: e^(γt)/√(N T t), smallest at t = 1/(2γ). GHZ: e^(Nγt)/(N √(T t)), smallest at t = 1/(2Nγ). Both values are √(2γe/(NT)).

**P8.** By the reported floor, a round of length t carries Fisher information on ω at most N t² η²/(1 − η²) = N t²/(e^(2γt) − 1) ≤ N t/(2γ), since e^x − 1 ≥ x. Rounds that are not entangled with each other add, so the total is at most N T/(2γ) and δω ≥ √(2γ/(NT)). With one t for all rounds the sharper form √((e^(2γt) − 1)/(NTt)) holds. The ratio of P7 to this limit is √e.

## Reported results

The bound for every unbiased estimator, the k-body scaling, the two noise floors, the fringe experiment and the ion decay are quoted from their papers with their setups. The noise floors are used as given; P8 rests on the first.

## Source errors and errata

quant-ph/9707014v1: the master equation (Eq. 10) gives the off-diagonal a decay rate of 2γ, while Eq. 11 and the results after it use γ. The page defines γ as the decay rate of the off-diagonal, which fits Eqs. 11 to 14. No search for published errata was made.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| giovannetti-2006-metrology | https://arxiv.org/pdf/quant-ph/0509179v1 | v1 | 129134 | `06ff2d7644da2569ec84ef11e56a8a74203f136ce88507d351660b69301ca4bc` | 1-3 |
| huelga-1997-frequency | https://arxiv.org/pdf/quant-ph/9707014v1 | v1 | 232982 | `7dafa5e8a69f2703c7d0306c309f0538a83107bfb80100e21bc3d7048cdfe4bd` | 1-2 |
| demkowicz-2012-elusive | https://arxiv.org/pdf/1201.3940v2 | v2 | 939314 | `9f47df8ddc66e6616d9c3f2209ac7bbacf642131aabc3ecf74f32db622214980` | 1-5 |
| bollinger-1996-optimal | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104859 | journal copy | 113903 | `0d1d002a4e5a0b475d495adedcb035f2a0249f7337dbd003d3b2b61375b80164` | 1-3 |
| boixo-2007-limits | https://arxiv.org/pdf/quant-ph/0609179v2 | v2 | 146648 | `1aaf87b245f976d5b618fcc89c2668dfc3c2e8b2553d16b744bf34bdd0c78e68` | 1 |
| monz-2011-ghz | https://arxiv.org/pdf/1009.6126v2 | v2 | 206628 | `8cdef3b8fed94c976fabdfb58ee97075519ac54c81e75b603e3aa04e5e967213` | 1, 4 |
| resch-2007-phase | https://arxiv.org/pdf/quant-ph/0511214v2 | v2 | 624102 | `beb015856ad81322537057ba4ae56a23c03287503bf01b749754d95a42cbe4d7` | 1 |

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#217](https://github.com/alinademi/quantum-computing-central/issues/217).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
