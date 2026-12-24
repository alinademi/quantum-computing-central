# pulse-control: lesson build (#159)

[Issue #159](https://github.com/alinademi/quantum-computing-central/issues/159). Writer evidence for a new lesson. Audited 2026-12-24 at commit 28a78423faee490229ddc22a0490de1182ed7463. Line numbers refer to `src/content/stops/pulse-control.mdx`.

**Scope:** program the analog pulses under gates (OpenPulse); IBM removed pulse access from its processors in February 2025; its fractional gates cover only some of what pulses were used for. **Needs:** qubit-control, transpilation (built).

**Model (lab):** eq. 3 of Motzoi and others: three levels, rotating frame, rotating wave approximation, neighbouring levels only, λ = √2, anharmonicity −2π × 400 MHz (their example). Main signal: their Gaussian (eq. 5) with width tg/2, read at the middle of each step, scaled so the samples add to π. Each sample is held for one step. Gate error: their eq. 6.

**Symbols.** The paper writes E^x, E^y, δ1 and Δ; the lesson writes Ω_x, Ω_y, δ and α, because the qubit-control lesson uses Δ for detuning.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| pulse-control-01 | On many machines a gate is carried out by a pulse; a pulse program is a list of samples, one per time step dt, played on a channel with a frequency and phase (3, 18, 20, 32) | Description | SOURCE-VERIFIED | Alexander pp. 2-3, eq. 1 | none |
| pulse-control-02 | OpenPulse is an interface for writing such programs (30) | Fact | SOURCE-VERIFIED | Alexander p. 1 | none |
| pulse-control-03 | Half turn in 6 ns, 24 equal samples: 7.5° each, π/6 rad/ns, about 83 MHz (32) | Arithmetic | PROVEN | 180/24 = 7.5; π/6 per ns = 1/12 GHz | none |
| pulse-control-04 | A transmon has a third level with a nearby step frequency; a fast pulse can leave the qubit there (18, 34) | Physics | SOURCE-VERIFIED; in the model PROVEN | Motzoi p. 1; lab values | none |
| pulse-control-05 | A fast pulse can spoil the qubit's phase (3) | Physics | PROVEN in the model | P2; Gambetta p. 4 says the same of longer Gaussian pulses | none |
| pulse-control-06 | DRAG, worked out for smooth signals, reduces leakage and phase error (3, 20) | Theorem to first order, and values | PROVEN | P2; tests at 0.25 ns | With 1 ns samples leakage need not fall: said on line 60 |
| pulse-control-07 | Model and matrix H, symbols (42-48) | Model | SOURCE-VERIFIED | Motzoi p. 2, eq. 3; P1 | A model, labelled with its approximations |
| pulse-control-08 | With held samples U is the product of exp(−iH dt); the lab computes each factor numerically; a second method agrees within 1e-9 (50) | Algebra and check | PROVEN | P3; test with Runge-Kutta | none |
| pulse-control-09 | Gate error as 1 − average over six states; level 2 counts as wrong (52) | Definition | SOURCE-VERIFIED | Motzoi p. 2, eq. 6 | none |
| pulse-control-10 | The three DRAG formulas, from an expansion in Ω_x/α, with Ω_x zero at both ends (54-58) | Theorem | PROVEN | P2; Motzoi eqs. 9 and 10 | none |
| pulse-control-11 | The lab's main signal (60) | Model | PROVEN | `samples`; tests | none |
| pulse-control-12 | 6 ns, 0.25 ns: plain 0.30% leak and 1.7% error; scale 1 0.0002% and 1.5%; shift added 0.05%; scale 0.5 leaks more than scale 1 with a far smaller error; full recipe about 0.001% (6, 34, 62) | Computed values | PROVEN in the model | Tests; values first computed by a separate script; P3 | none |
| pulse-control-13 | With 1 ns samples the recipe's error at 6 ns is 0.08%; at 10 ns it leaks more than the plain pulse and errs less (62) | Computed values | PROVEN in the model | Tests | none |
| pulse-control-14 | OpenQASM 3 attaches pulses to a gate with defcal in a pulse grammar such as OpenPulse; support is optional (64) | Specification | SOURCE-VERIFIED | Cross p. 32 | none |
| pulse-control-15 | 7 November 2024: IBM announced removal on 3 February 2025 (66) | Dated fact | SOURCE-VERIFIED | IBM blog "New fractional gates", section on pulse-level control | none |
| pulse-control-16 | 3 April 2025: IBM wrote that the control had been removed and Qiskit 2.0 had removed `qiskit.pulse` (22, 66) | Dated fact | SOURCE-VERIFIED | IBM blog "Qiskit SDK 2.0 release summary", "Removing Qiskit Pulse" | none |
| pulse-control-17 | Fractional gates RX(θ) and RZZ(θ) on Heron cover some uses; the old module did much more (22, 66) | Vendor statement | SOURCE-VERIFIED | IBM blog of 2024; migration guide, "Use Qiskit Dynamics" | none |
| pulse-control-18 | Amazon Braket offers pulse control on certain devices, read 24 December 2026 (22, 66) | Dated fact | SOURCE-VERIFIED | Braket guide, "Pulse control on Amazon Braket" | none |
| pulse-control-19 | Calculations without noise or distortion; real settings are tuned by experiment (36) | Limit | SOURCE-VERIFIED | Motzoi's model has no noise here; Krantz (in the calibration lesson) | none |
| pulse-control-20 | A swing pushed from a written list; it breaks because each qubit measurement gives 0 or 1, so a list is judged over many runs (16, 24) | Analogy limit | SOURCE-VERIFIED (as an analogy) | Born rule | none |
| pulse-control-21 | Myth: less leakage need not mean a better gate (5, 6) | Counterexample | PROVEN | Row 12 | none |
| pulse-control-22 | Lab rows, badge "Exact simulation", not shown; guess (70-72) | Model output | PROVEN | Tests run all 24 settings | none |
| pulse-control-23 | A turn about Z can be done with no pulse, by shifting the phase of later pulses; it takes no time (30) | Fact | SOURCE-VERIFIED | Alexander pp. 3-4, ShiftPhase and virtual Z gates | none |

## Proofs

**P1.** In a frame rotating at the drive frequency ω_d, the level energies become 0, ω01 − ω_d = δ and ω01 + ω12 − 2ω_d = α + 2δ. A drive along both quadratures couples 0 to 1 with (Ω_x − iΩ_y)/2 and 1 to 2 with λ times that, after the fast terms are dropped. This gives the matrix of line 45. The phase convention matches the qubit-control lesson: Ω(cos φ X + sin φ Y)/2 has upper entry Ω e^{−iφ}/2.

**P2.** Let S = σy01 + λσy12, with σy_jk = i|k⟩⟨j| − i|j⟩⟨k|, and X_s = σx01 + λσx12. Then H = αΠ2 + δ(Π1 + 2Π2) + (Ω_x/2)X_s + (Ω_y/2)S. Change frame with V = exp(−iεS/2), ε = Ω_x/α. The new Hamiltonian is V H V† + i(dV/dt)V†, and the last term is (dΩ_x/dt)S/(2α). Keep terms up to order Ω²/α, using V H V† = H − (iε/2)[S,H] − (ε²/8)[S,[S,H]] + ...

- [S, Π2] = −iλσx12, so the first-order term from αΠ2 is −(λΩ_x/2)σx12. It cancels the drive between levels 1 and 2.
- [S, X_s] = diag(−2i, 2i(1 − λ²), 2iλ²), so the drive gives (Ω_x²/(2α)) diag(−1, 1 − λ², λ²).
- [S,[S,Π2]] = −λ(|0⟩⟨2| + |2⟩⟨0|) − 2λ²Π1 + 2λ²Π2, so the second-order term from αΠ2 is (Ω_x²/(8α))(λσx02 + 2λ²(Π1 − Π2)).
- [S, S] = 0; the other terms are of higher order.

Measured from level 0 (a multiple of the identity is only a global phase), the new Hamiltonian is (Ω_x/2)σx01 + [δ + (4 − λ²)Ω_x²/(4α)]Π1 + [α + 2δ + (λ² + 2)Ω_x²/(4α)]Π2 + (λΩ_x²/(8α))σx02 + (Ω_y/2 + (dΩ_x/dt)/(2α))S. So Ω_y = −(dΩ_x/dt)/α removes the last term, which drives both pairs of levels out of phase with the wanted drive, and δ = (λ² − 4)Ω_x²/(4α) removes the shift of level 1, which is a phase error. What is left in levels 0 and 1 is the wanted drive. V is the identity at both ends when Ω_x is zero there. This agrees with Motzoi's eq. 8 and eq. 9 term by term. The Ω_x³ correction is the paper's next order (eq. 10); it is used as published and its effect is computed, not proved in general.

**P3.** For a constant H the solution of the Schrödinger equation over dt is exp(−iH dt); held samples in turn give the product, first sample on the right. The sim computes each factor with the Taylor series in small steps (`evolve`, shared with the walk lessons). The test integrates the same equation with its own fourth-order Runge-Kutta code, 2,000 steps per ns; both end states agree within 1e-9 in all 24 settings.

## Source errors and errata

- Motzoi v3, p. 2: the text says the plain Gaussian errs by 1% at 6 ns, while Figure 1 shows about 2%, as this model gives (1.7%). p. 3 says DRAG gains 4 orders of magnitude at 6 ns; this model gives about 3. The lesson repeats neither number.
- Motzoi Figure 2A: the detuning curve peaks near 0.55 in the figure's units, and eq. 9 with the plotted signal gives about 0.34. The second signal and the main signal match. The lab follows the equations (P2 confirms eq. 9).
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git; licenses not checked, so nothing is redistributed.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| motzoi-2009-drag | https://arxiv.org/pdf/0901.0534v3 | arXiv v3; PRL 103, 110501 | 232513 | `9a88f90c4e000e1a7a878ade24c98d47fd7096ecd5c6b6d57d3e444419e9988e` | Title, authors, arXiv stamp | pp. 1-3 |
| alexander-2020-pulse | https://arxiv.org/pdf/2004.06755v1 | arXiv v1; QST 5, 044006 | 2097749 | `becebeab062bf10a52e1fab481a18955ce8125277b1f5cdd185ae1a2e236eaa1` | Title, authors, arXiv stamp | pp. 1-3, 6 |
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722v2 | arXiv v2 | 984616 | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | Title, authors, arXiv stamp | pp. 32-34 |
| gambetta (not registered; evidence only) | https://arxiv.org/pdf/1011.1949v2 | arXiv v2; PRA 83, 012308 | 1558426 | `fdabe4ec9c92d4f5fc7e12909de0f84e60905e9a6c03eefa170b9f11f6fdf57f` | Title, authors, arXiv stamp | p. 4 |
| ibm-2024-fractional-gates | https://www.ibm.com/quantum/blog/fractional-gates | web page, 7 November 2024 | 192526 | `9275d7eb296d782b958001ad4b762c2f4545a02b457e6bfcc5acf51b1d54ec39` | Title, date, authors | Pulse-level control note |
| ibm-pulse-migration | https://quantum.cloud.ibm.com/docs/en/guides/pulse-migration | web page | 326236 | `9c191808ddf7638997981b3ed6aada5458a4605ca403a139c595a15ae9352a1e` | Page title | Whole page |
| ibm-2025-qiskit2 | https://www.ibm.com/quantum/blog/qiskit-2-0-release-summary | web page, 3 April 2025 | 155622 | `b90513a17861f96771f2a6dabf4c5eb6a6a12b45b286f876809c2173e683ae47` | Title, date | "Removing Qiskit Pulse" |
| aws-braket-pulse | https://docs.aws.amazon.com/braket/latest/developerguide/braket-pulse-control.html | web page | 17637 | `3128e2ef4c7ef5164a2965b1d7be238fa84f36276415c6f0dded687c19c4403f` | Page title | Whole page |

## Not checked

Journal versions (the arXiv versions were read); the OpenPulse grammar page; what sample steps machines use today (one 2020 experiment in Alexander used 0.222 ns); the Braket device list beyond the guide's example; any real hardware; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#159](https://github.com/alinademi/quantum-computing-central/issues/159).
