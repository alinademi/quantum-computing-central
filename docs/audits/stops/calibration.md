# calibration: lesson build (#139)

[Issue #139](https://github.com/alinademi/quantum-algos/issues/139). Writer evidence for a new lesson. Audited 2026-12-24 at commit b1c29c888bf68faddd949471e4f3da44e3fe5105. Line numbers refer to `src/content/stops/calibration.mdx` at that commit. Sim `src/lib/sims/calibration.ts`, tests `calibration.test.ts`.

**Scope:** tuning frequencies and pulse shapes (for example DRAG), then tuning again as qubits drift; often automated. **Needs:** qubit-control, t1-t2 (built).

**Model:** an ideal two-level qubit, flat 20 ns resonant pulses back to back with no gap, a fixed fractional strength error and a fixed frequency offset. No noise, no third level.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ca-01 | Calibration sets frequency, strength and shape from measurements; parameters are found by experiments (3, 16, 26) | Definition | SOURCE-VERIFIED | Kelly and others, PDF pp. 1-2; Krantz and others, Section IV.D.3, PDF p. 30 | none |
| ca-02 | A strength error that is the same every time piles up when the pulse is repeated; random noise does not add like that (3, 18, 28-30, 46) | Theorem and limit | PROVEN | P1, P3 | Condition stated in the kid and student text |
| ca-03 | 1% on a half turn is 1.8°; one pulse 0.025% wrong; 25 pulses give 45° and 14.6% (28) | Calculation | PROVEN | P1; test "angle errors add up" | none |
| ca-04 | The wrong-answer formula for odd N with strength error and offset; sin²(Nπε/2) at Δ = 0 (38-46) | Theorem | PROVEN | P1; test against gates for all 64 settings | none |
| ca-05 | A small offset grows much more slowly; a wait τ between two quarter turns puts a phase Δτ (46) | Theorem | PROVEN | P2; test "the lab" (1 MHz in the grid) | A large offset does grow: 51.2% at 5 MHz and 25 pulses |
| ca-06 | A transmon's third level lets fast pulses cause leakage and phase errors; DRAG adds a signal proportional to the time derivative; its scale is tuned on the device because line distortions can move the best value (48) | Method | SOURCE-VERIFIED | Krantz and others, Section IV.D.3, PDF pp. 30-31 | none |
| ca-07 | Motzoi and others report about ten times lower error than the state of the art of the time, in their calculation (48) | Reported result | SOURCE-VERIFIED | Motzoi and others, abstract and conclusions, PDF pp. 1 and 4 | A calculation, not a measurement, and the page says so |
| ca-08 | Kelly and others (preprint): a directed acyclic graph, dependencies, a timeout per calibration, a data check before full recalibration (50) | Method | SOURCE-VERIFIED | Kelly and others, PDF pp. 3-4 | Preprint, and the page says so |
| ca-09 | Settings can drift, are checked again and retuned, often by software (3, 6, 16, 32) | Fact | SOURCE-VERIFIED | Kelly and others, PDF p. 1 | "Can", not a rate |
| ca-10 | A guitar picture and where it breaks (16, 20) | Picture | PROVEN | A qubit's settings are read only through measurement outcomes | none |
| ca-11 | Lab rows, Guess, badges and not-shown list (54-56) | Model output | PROVEN | P1; tests "the lab" and "Guess" | none |

## Proofs

**P1.** With ħ = 1 and H = [(1+ε)Ω X + Δ Z]/2, constant in time, N pulses with no gap are exp(−i H N T_p). H = Ω_R (n·σ)/2 with Ω_R the square root of (1+ε)²Ω² + Δ² and n a unit vector with x part (1+ε)Ω/Ω_R. So exp(−iHt) = cos(Ω_R t/2) − i sin(Ω_R t/2) n·σ, and the chance of going from 0 to 1 is n_x² sin²(Ω_R t/2). The wrong answer for odd N is one minus this at t = N T_p. At Δ = 0, Ω_R T_p = (1+ε)π, and sin²(N(1+ε)π/2) = cos²(Nπε/2) for odd N, so the wrong answer is sin²(Nπε/2). For small Nπε it is about (Nπε/2)², which is N² times one pulse.

**P2.** For Δ much smaller than Ω the extra turning angle per pulse is π(sqrt(1 + Δ²/Ω²) − 1), about πΔ²/(2Ω²), second order in Δ, and the tilt of the axis takes off (Δ/Ω)² at most once. A strength error adds πε per pulse, first order. A free wait τ applies exp(−iΔτZ/2), a relative phase Δτ between 0 and 1, which grows with τ. With the second quarter turn about an axis a quarter circle from the first, the chance moves in first order in Δτ.

**P3.** Independent random angle errors with mean zero add in variance, not in size: after N pulses the typical extra angle grows as sqrt(N), not N.

## Source errors and errata

- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/PhysRevLett.103.110501 and 10.1063/1.5089550 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. The published texts of Motzoi and Krantz were not read, only the arXiv versions.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| kelly-2018-optimus | https://arxiv.org/pdf/1803.03226 | arXiv v1 (preprint) | 200, 458541 | `fb3c51d563c8a99398a0aa8283424e829c1599d953a96d2bf30f363bb028f899` | Title and authors | PDF pp. 1-5 |
| motzoi-2009-drag | https://arxiv.org/pdf/0901.0534 | arXiv v3 | 200, 232513 | `9a88f90c4e000e1a7a878ade24c98d47fd7096ecd5c6b6d57d3e444419e9988e` | Title and authors | PDF pp. 1-4 |
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560 | arXiv v5 | 200, 5205132 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | Title and authors | Section IV.D.3, PDF pp. 30-31 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#139](https://github.com/alinademi/quantum-algos/issues/139).
