# noise-sources — independent scientific audit (#81)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #81](https://github.com/alinademi/quantum-algos/issues/81); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L443](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L443): real defect, flux/charge, laser/motion noise and crosstalk by platform. Needs: t1-t2. Read pinned [src/content/stops/noise-sources.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/noise-sources.mdx), [src/lib/sims/noise-sources.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/noise-sources.ts), [src/lib/sims/noise-sources.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/noise-sources.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: ordered vs symmetric PSD, coherent vs stochastic dephasing and echo filter, actual source count.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| noise-sources-01 | Energy vs phase noise; platform dependent coupling (2–6,16–20,26–28) | Weak coupling; frequency-selective transverse vs longitudinal | **PROVEN** | P1–P2; distinct couplings; white and monochromatic examples |  |
| noise-sources-02 | TLS defects, charge/flux 1/f, quasiparticle origin unknown, laser/motion/crosstalk (18,30–39,73–77) | Device/review empirical and model | **SOURCE-VERIFIED** | Krantz III.C, Müller defect sections, Bruzewicz II.B/C, Sarovar definitions | Not universal dominance or microscopic attribution |
| noise-sources-03 | Charge mainly transverse; longitudinal dispersion exponentially suppressed, not zero at EJ/EC 60; sweet spot vanishing first derivative (32–33,73) | Transmon large EJ/EC; device-specific target | **UNRESOLVED** | P4 WKB exponent and sweet-spot derivative; Koch Eq.2.5 body, prefactor matching not reconstructed | #508; numerical ratio is not universal threshold |
| noise-sources-04 | Residual photons give Γφ=η(4χ²/κ)n̄, η=κ²/(κ²+4χ²), white-like below κ (34,73) | Dispersive low occupation approximation | **UNRESOLVED** | Krantz III.C.3 eqs.51–52; rate derivation not completed | #508, state approximation |
| noise-sources-05 | Trapped-ion cooling about 100-fold at 4 K; Ca43 T2* 50(10) s; field-clock and laser noise (37,75) | Reported results, specific device | **SOURCE-VERIFIED** | Bruzewicz II.C.2, II.B; Harty Fig.2(b) | Not all traps or all coherence metrics |
| noise-sources-06 | Classical even PSD; quantum ordered PSD not even, positive bath absorption; rates, detailed balance, Γ1, low-T limit (49–60) | Stationary Hermitian noise; weak coupling, Markov coarse graining | **PROVEN** | P1 spectral expansion, population equation |  |
| noise-sources-07 | Gaussian characteristic function, Ramsey/Hahn filters, static, white and narrowband; 1/f leading log and T2 rates (6,20,41,62) | Zero-mean stationary Gaussian longitudinal noise, finite cutoffs, instantaneous pulses | **PROVEN** | P2–P3; longitudinal non-Gaussian not implied |  |
| noise-sources-08 | OU variance formulas and limits; worked slow/fast examples (43,64–71; sim outputs and Guess) | Gaussian OU, fixed T and sigma; rapid noise limit with sigma fixed | **PROVEN** | P3 exact integration, 20 independent quadrature settings |  |
| noise-sources-09 | Charge/flux PSD normalization/exponents/range; quasiparticle densities (73) | Literature summaries not universal, PSD per Hz convention | **SOURCE-VERIFIED** | Krantz III.C.1–4 Eqs.49–52 |  |
| noise-sources-10 | Ion heating one-sided rate, exponent, isolated-motion no internal dephasing, occupation shifts, weak heating gate error (37,75) | Harmonic oscillator, classical weak noise; fixed gate; no RF mixing | **PROVEN** | P5 golden rule and one-fault expansion; source scope |  |
| noise-sources-11 | Crosstalk detection at most cubic distinct experiments (77) | Claimed scaling | **FALSE** | Source-attribution discrepancy: Sarovar §6.3.1 explicit O(n³ log n), O(n² log n) local; abstract loose wording | #511; exact partition proof gate #508 |
| noise-sources-12 | Lab no T1, non-Gaussian, 1/f or finite pulses (71,81–84) | Model boundary | **PROVEN** | P3 and sim; no device inference |  |

## Independent argument and falsification

**P1.** For real stationary scalar noise, stationarity and commutativity give c(−t)=c(t); Fourier transform even. Quantum bath diagonal in energy (within degenerate sectors diagonalize state) gives S(ω)=2π Σ_ab p_a |B_ab|² δ(ω−(E_b−E_a)/ℏ). Positive frequencies increase bath energy. First-order transition amplitude equals A_fi/ℏ times Fourier amplitude of noise, and squared time integral per T tends to the PSD under integrable correlations as T grows. The quantum transition paired with bath final energy yields the same positive argument for system decay. Rate equation ṗ1=Γ↑−(Γ↑+Γ↓)p1; thermal weights p_b/p_a=exp[−β(E_b−E_a)] prove detailed balance. For longitudinal Z noise energies change, populations remain fixed. Low T suppresses upward rate; classical gives equal rates. This is a weak-noise golden-rule limit, not exact for arbitrary coherent drive.

**P2.** Gaussian φ=∫sδ is centered normal; Fourier transform of its density gives E e^(iφ)=exp(−Varφ/2). Stationarity, substitution and Fourier inversion give Var=∫S|F|²/(2π). For s=1, |F|²=4sin²(ωT/2)/ω²; echo |F|²=16sin⁴(ωT/4)/ω². Static cancellation ∫s=0. White S constant gives identical Var by Parseval since ∫s²=T. Echo is not a universal improvement: near ωT=2π Ramsey has zero response and echo does not. Both have notches, echo suppresses DC. For S=K/|ω|, the low band ∫_{ω_l}^{1/T} K T²/(πω)dω gives K T² ln(1/ω_l T)/π; high band and low-band corrections O(KT²). W=exp(−Var/2), hence the leading logarithm and its 2π denominator. For independent exponential relaxation and phase attenuation, multiply exp(−t/(2T1)) by exp(−t/Tφ) to add rates. Not constant rates for generic Gaussian 1/f.

**P3.** Normalize T=1; overlapping pairs at lag u give kernel 1−u for Ramsey, and for echo 1−3u at 0≤u≤1/2 and u−1 thereafter. Var=2σ²∫K(u)e^(−u/τ)du; integration gives the two displayed closed forms. Taylor as x→0 gives R~σ²T² and E~σ²T³/(6τ); x→∞ gives both ~2σ²τT for fixed σ. At τ/T=10, σT=1: R=.96748, E=.01606, coherences .6165 and .9920; at .01,10: R=1.98, E=1.94, W=.3716,.3791. P0=(1+W)/2 from ideal final H. A telegraph fluctuator's exponential corr gives Lorentzian 2σ²τ/(1+ω²τ²); log-uniform lifetimes integrate ∫dτ/(1+ω²τ²) ∝1/|ω| between inverse cutoffs. Independent Simpson integration per half verifies all menu points.

**P4.** In transmon H=4EC(n−ng)²−EJ cosφ, derivative of level gap vs ng gives longitudinal sensitivity and off-diagonal derivative matrix elements transverse transitions. For large EJ/EC, tunneling under the cosine barrier has action ∫₀^{2π}√[(EJ/4EC)(1−cosφ)]dφ=√(8EJ/EC), giving the leading exponential in a semiclassical argument; not an independent proof of the band splitting prefactor or asymptotic regime. At a differentiable flux extremum first derivative is zero, not all higher orders. Residual resonator-photon dephasing rate and full microscopic analysis are explicit open proof handoffs #508; source body records formula, not proof completed.

**P5.** Dipole interaction −q E x and oscillator transition |x_(n+1,n)|²=ℏ(n+1)/(2mω); classical equal-frequency rates give d⟨n⟩/dt= q²S_two/(2mℏω) because n+1−n=1. Replacing S_one=2S_two produces 4 in denominator. Multiply ω^−1 by measured ω^−α to obtain exponent −(1+α). A fixed weak-heating gate has first-order probability proportional to heating rate times duration (multiple events higher order); coefficients depend on gate. Factorized idle evolution acts on motion only and partial trace leaves internal density operator unchanged. Coupling −ℏα n Z/2 gives level splitting shift αn, so fluctuating n affects phase. At a clock transition frequency extrema derivative zero; optical phase is relative to drive, so phase fluctuations alter that relative phase.

**Counterexample to source attribution:** §6.3.1 states O(n) distinct settings per partition times O(n² log n) partitions, not strict cubic. Its local graph bound is O(n² log n). Log not bounded by constant as n grows. The abstract's prose does not justify deleting it. This refutes the claimed strict bound as a report of the source result, not a proof that a tighter bound is impossible. See #511.

## Primary source body locations (checked 2026-12-04)

- Clerk et al., *Introduction to quantum noise, measurement, and amplification*, RMP 82 (2010), arXiv:0810.4729v2, §II.B.1 Eqs.2.6–7 and App.B.1 (ordered spectrum and transition sign).
- Cywiński et al., *How to enhance dephasing time in superconducting qubits*, PRB 77 (2008), 0712.2225v2, §IV.A Eq.21. Paladino et al., *1/f noise: implications for solid-state quantum information*, RMP 86 (2014), 1304.7925v2, fluctuator discussion.
- Krantz et al., *A quantum engineer’s guide to superconducting qubits*, APR 6 (2019), 1904.06560v5, III.B/C, Eqs.49–52; Müller, Cole, Lisenfeld, *Towards understanding two-level-systems in amorphous solids*, RPP 82 (2019), 1705.01108v3, defects/microscopic models. Koch et al., *Charge-insensitive qubit design derived from the Cooper pair box*, PRA 76 (2007), cond-mat/0703002v2, II.B Eq.2.5/V.A.
- Brownnutt et al., *Ion-trap measurements of electric-field noise near surfaces*, RMP 87 (2015), 1409.6572v1, II.C.1 Eqs.11–12; Bruzewicz et al., *Trapped-ion quantum computing: Progress and challenges*, APR 6 (2019), 1904.04178v1, II.B, II.C.2, VI.B.3 Eq.10. Harty et al., *High-fidelity preparation, gates, memory, and readout of a trapped-ion quantum bit*, PRL 113 (2014), 1403.1524v3, Fig.2(b) and coherence measurement (50(10) s).
- Sarovar et al., *Detecting crosstalk errors in quantum information processors*, Quantum 4, 321 (2020), 1908.09855v3, definition §§2–3, partition/experiment design §6.3.1, contrast abstract and body.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **20** valid settings, Guess answer **2** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared control menu/units, |+⟩ starting-state row, 10-significant-digit precision disclosure and no-T1/no-1/f/no-device model against the actual OU calculation.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** P2 #511 strict scaling; unresolved proof dependencies #508. Other audited toy formulas and examples proven under stated assumptions. Pending independent review; no self-approval or unconditional release PASS.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet writer, ticket #415. The ledger above stays as written against pin `10ee8dd14d3e0d76305aea35b7ac527e53d7603a`. Its curriculum row is unchanged at this revision. This section has no verdict; the reviewer gives it.

Since the pin, `git diff 10ee8dd1..68a25e54` shows two changed lesson lines, 73 and 77, and one new text test (#511, #508).

| Row | Current claim (lines) | Proof or source | Status |
|---|---|---|---|
| noise-sources-04 (new wording) | `mdx:73` n̄, κ, χ defined, 2χ shift per photon; Γ_φ = η(4χ²/κ)n̄ to first order for n̄ ≪ 1; effective spectrum flat to about κ | [batch-19-noise.md](../proofs/batch-19-noise.md), thermal photons; Krantz Eqs. (51)–(52) | PROVEN |
| noise-sources-11 (new wording) | `mdx:77` disjoint one- and two-qubit regions; O(n³ log n) settings, O(n² log n) local; shots, low weight, faithfulness limits | [batch-19-noise.md](../proofs/batch-19-noise.md), crosstalk; Sarovar §§6.2–6.3.1 | PROVEN at the stated model; SOURCE-VERIFIED |

**Old open rows.**

| Row | Current lines | How it is settled | Status |
|---|---|---|---|
| noise-sources-03 | `mdx:32`, `mdx:73` | Koch Eq. (2.5), sign and prefactor, derived in [batch-19-noise.md](../proofs/batch-19-noise.md) (#508, closed). The lesson says exponentially small in √(E_J/E_C), often negligible near 60, not zero | PROVEN |
| noise-sources-04 | `mdx:34`, `mdx:73` | Same proof file; the low-occupation condition is now in the lesson | PROVEN |
| noise-sources-11 | `mdx:77` | The "at most cubic" text is gone (#511, closed) | FIXED; new row above |

### Sources

Each reading-list row and inline link of the lesson, fetched logged out on 2026-12-22 with one script, 15 seconds between arXiv requests. Downloaded bodies are kept outside Git.

| Source | URL | Version | HTTP | Fetched (UTC) | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---:|---|---|---|---|
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | v5 | 200 | 2026-12-22 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §III.B.2 PDF pp.14–16 (1/f often matters most for dephasing); §III.C.1 p.18 (charge and flux noise numbers, ranges, E_J/E_C about 60); §III.C.3 p.19 Eqs. (51)–(52); §III.C.4 (quasiparticle densities). Supports. |
| bruzewicz-2019-ions | https://arxiv.org/pdf/1904.04178v1 | v1 | 200 | 2026-12-22 | `120774f31a9ca8d6b0644ba7097d5e5ec40707dcdcf27b661825324fe2f60607` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §II.C.2 PDF p.14 (two orders of magnitude on cooling to about 4 K); §VI.B.3 p.45 Eq. (10). Supports. |
| sarovar-2020-crosstalk | https://quantum-journal.org/papers/q-2020-09-11-321/pdf/ | - | 200 | 2026-12-22 | `9a9434dae9e1f2a277b9e1513d3c2788dcbd8659ce2756cb2ef71d1c59678bfc` | not established | §6.2 Theorem 1 PDF p.13; §6.3.1; p.16 O(n³ log n) general, O(n² log n) local. Supports. |
| cywinski-2008-filter | https://arxiv.org/pdf/0712.2225v2 | v2 | 200 | 2026-12-22 | `e855ea861258c7372062f8c0ec395b873a84c0fc00b0add8ef5ec65dc362d9b5` | http://arxiv.org/licenses/assumed-1991-2003/ | §IV.A Eq. (21), PDF p.5: χ ≈ (A₀t)²/(2π) · ln(1/(ω_ir t)) for S = A₀²/ω. Same as the lesson with K = A₀². Supports. |
| clerk-2010-noise | https://arxiv.org/pdf/0810.4729v2 | v2 | 200 | 2026-12-22 | `1cce1492df1940404923b55ff20a01d862d611d8f25f5f47b73e93d0abf0583d` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Eqs. (2.6)–(2.7) PDF p.7; Appendix B, golden rule rates, pp.56–57. Supports. |
| koch-2007-transmon | https://arxiv.org/pdf/cond-mat/0703002v2 | v2 | 200 | 2026-12-22 | `d46c9a6a9e5a1c09d2026c1a8f7e289223d71882ac7e5203702dde4846bc2b77` | http://arxiv.org/licenses/assumed-1991-2003/ | §II.B Eq. (2.5) PDF pp.4–5 (stated for E_J/E_C ≫ 1); §V.A charge noise, p.15. Supports. |

Named in the text without a link and not downloaded this time: Müller, Cole and Lisenfeld (`mdx:30`) and Paladino et al. (`mdx:71`). Those lines did not change, so the earlier audit stands. Harty et al. (`mdx:37`) is in the source table of [readout](readout.md).

### Lab, numbers and browser

- `node --test src/lib/sims/noise-sources.test.ts`: 6 of 6 pass.
- The batch checker `batch-19-check.mjs` from commit `04c61739`, run against current code (only its import paths changed): pass, 20 valid settings for this stop.
- Recomputed: at τ=10, σ=1 the Ramsey variance is 0.967484 and the echo variance 0.016056 (coherences 0.6165, 0.9920); at τ=0.01, σ=10 they are 1.98 and 1.94 (0.3716, 0.3791). At E_J/E_C = 60 the factor e^(−√480) is 3.06e-10.
- Real browser (Playwright Chromium, preview of a fresh build of `main` at `43ad07bb`; the later commits up to this revision touch only the map): 320, 390, 768 and 1280px, light and dark, reduced motion. All three levels, the right Guess answer, every lab choice, Calculate and Reset, no overflow, no console errors. Axe 4.14.1 flags the 20px radio dot of the Guess (rule target-size) at 320px, light and dark. Each dot sits inside its label, which is at least 188 by 44 px, so the clickable target meets 24 px. Reported for the reviewer, not changed.
- Not run: screen reader (see #587); Safari and Firefox; the full live link replay (#7, #9).

## Citation change, 2026-12-23, revision 0b235af105cfbea505f06541fcbfccebfa3530cb

Ticket #9. One section number changed at line 60: "Clerk et al. 2010, §II.B.1" is now "§II.B". The link and the science words did not change. Section II.B of the linked copy has no numbered part, so the "§II.B.1" above was wrong. The rows above stay as they were. Review pending.

| Source | URL | Version | HTTP | Fetched (UTC) | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---:|---|---|---|---|
| clerk-2010-noise | https://arxiv.org/pdf/0810.4729v2 | v2 | 200 | 2026-12-22 | `1cce1492df1940404923b55ff20a01d862d611d8f25f5f47b73e93d0abf0583d` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §II.B starts on PDF p.7 and holds Eqs. (2.5) to (2.7) there, with no subsection (contents list on p.1; page p.7 read). Appendix B.1, "Two-level system as a spectrum analyzer", p.56, derives the rates of Eqs. (2.6). Supports. |

Identity: the arXiv stamp on p.1 reads 0810.4729v2. The working copy is kept outside Git; fetch it again from the URL.
