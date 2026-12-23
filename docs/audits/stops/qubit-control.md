# qubit-control — independent scientific audit (#80)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #80](https://github.com/alinademi/quantum-algos/issues/80); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L445](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L445): microwave/laser pulses, Bloch sphere, Rabi oscillations, shape and timing. Needs: rotations, t1-t2. Read pinned [src/content/stops/qubit-control.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/qubit-control.mdx), [src/lib/sims/qubit-control.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/qubit-control.ts), [src/lib/sims/qubit-control.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/qubit-control.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: resonance/phase/sign conventions; distinguish area from time ordering.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| qubit-control-01 | Microwave/light/Raman control couples two levels; envelope/time and calibration (2–3,16,26,30,65) | Engineered drive models | **SOURCE-VERIFIED** | Krantz IV.D.1; Bruzewicz III.B.1–2 |  |
| qubit-control-02 | Longer/stronger does not monotonically increase P1; resonant axis, phase and area (5–6,18–20,28–32,46–53) | Coherent effective two-level fixed phase at resonance | **PROVEN** | P1 exact matrix exponential, π/2 states and recurrence |  |
| qubit-control-03 | Hamiltonian sign Δ=ωd−ωq, transverse φ and RWA (38–44) | Near-resonant weak drive with envelope slow relative carrier; two-level truncation | **PROVEN** | P1 transformation; RWA approximation conditions, not arbitrary fast envelopes |  |
| qubit-control-04 | Detuned flat pulse tilted axis, Ω²/(Ω²+Δ²) sin², max 1/2 at Δ=Ω (55–61) | Constant Ω≠0, angular frequencies | **PROVEN** | P1–P2; detuning 0 and pulse zero endpoints |  |
| qubit-control-05 | Same area off resonance does not force same gate; segment composition and Bloch outputs (32,61–63; sim) | Two equal-duration segments, normalized rate | **PROVEN** | P2 commutator and separate ket oracle all 288 |  |
| qubit-control-06 | Smooth shape helps leakage/phase but no universal guarantee, model excludes decoherence (32,65, lab) | Qualitative controls; no hardware data | **SOURCE-VERIFIED** | Krantz IV.D.1; Bruzewicz III.B, actual sim limits |  |

## Independent argument and falsification

**P1.** Starting H_lab=−ℏωqZ/2 plus oscillating transverse ℏΩ cos(ωdt+phase) X, transform ket by R† with R=exp(iωdt Z/2). H_rot=R† H_lab R−iℏ R†Ṙ has static +(ωd−ωq)Z/2, and drive product splits into co-rotating and twice-carrier terms; phase convention can choose co-rotating axis cosφ X+sinφ Y. Dropping twice-carrier factor is a rotating-wave approximation requiring weak near-resonant driving and sufficiently slow envelope (not an exact identity for arbitrary pulses). Pauli vector A=(Ω cosφ,Ω sinφ,Δ)·σ has A²=(Ω²+Δ²)I, so e^(−itA/2)=cos(rt/2)I−i sin(rt/2)A/r, r=√(Ω²+Δ²). Off-diagonal amplitude gives P1=Ω²/r² sin²(rt/2). At resonance all H commute; integrate Ω giving θ and ket (cos θ/2, −i e^(iφ)sin θ/2). Bloch coordinates are (sinφ sinθ,−cosφ sinθ,cosθ), so φ=0→(0,−1,0), φ=π/2→(1,0,0). θ=π/2,π,2π gives 1/2,1,0; Rabi period 2π/Ω for Ω>0. For Δ=Ω max 1/2 at π/(√2 Ω). Phase affects states even when Z probabilities agree, and arbitrary input probabilities can depend on phase.

**P2.** [A(t1),A(t2)] is proportional to iΔ(Ω1−Ω2) times a transverse perpendicular Pauli; vanishes on resonance or same amplitude. The lab uses half duration πℓ/2 each, rates (1,1),(.5,1.5),(1.5,.5), total transverse area πℓ. Apply ket matrices independently in order (not the sim's Rodrigues rotation), use x=2 Re(a* b), y=2 Im(a* b), z=|a|²−|b|², P0=|a|²,P1=|b|². All 288 menu points agree within 1e−9; zero duration identity, resonant shapes agree, noncommuting detuned shapes do not preserve full state. Model has no leakage/coherence or hardware distortion; arbitrary infinite-bandwidth drives not claimed. For the Guess ℓ=.5 resonant, P1=1/2.

## Primary source body locations (checked 2026-12-04)

- Krantz et al., *A quantum engineer’s guide to superconducting qubits*, APR 6 (2019), 1904.06560v5, IV.D.1 driving/calibration/RWA.
- Bruzewicz et al., *Trapped-ion quantum computing: Progress and challenges*, APR 6 (2019), 1904.04178v1, III.B.1–2, optical/Raman and microwave coupling.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **288** valid settings, Guess answer **1** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared pulse envelope, length/phase/detuning units, |0⟩ row, rounding below 1e−12 and 1e−9 test precision with computed spinor results; not a device.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed science defect; retained RWA as effective, not exact, under appropriate drive-bandwidth assumptions. Pending independent review; no self-approval or unconditional release PASS.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet writer, ticket #415. The ledger above stays as written against pin `10ee8dd14d3e0d76305aea35b7ac527e53d7603a`. Its curriculum row is unchanged at this revision. This section has no verdict; the reviewer gives it.

No lesson or sim line of this stop changed since the pin, and the earlier ledger has no open row. The earlier rows stand. Shared code did change (`MathLab.astro`, `guess.ts`, `quantum.ts`), so the tests and browser checks below were run again.

### Sources

Each reading-list row and inline link of the lesson, fetched logged out on 2026-12-22 with one script, 15 seconds between arXiv requests. Downloaded bodies are kept outside Git.

| Source | URL | Version | HTTP | Fetched (UTC) | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---:|---|---|---|---|
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | v5 | 200 | 2026-12-22 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §IV.D and §IV.D.1, single-qubit gates. Supports. |
| bruzewicz-2019-ions | https://arxiv.org/pdf/1904.04178v1 | v1 | 200 | 2026-12-22 | `120774f31a9ca8d6b0644ba7097d5e5ec40707dcdcf27b661825324fe2f60607` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §III.B.1–2, gate types and single-qubit gates. Supports. |
| blais-2021-cqed | https://arxiv.org/pdf/2005.12667v1 | v1 | 200 | 2026-12-22 | `abb05ed2a9b721fd62273833d2a7bea638ddfbbbced78c082455c5263ddb6f95` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §VII.A, single-qubit control, PDF p.42. Supports. |

### Lab, numbers and browser

- `node --test src/lib/sims/qubit-control.test.ts`: 3 of 3 pass.
- The batch checker `batch-19-check.mjs` from commit `04c61739`, run against current code (only its import paths changed): pass, 288 valid settings for this stop.
- The lesson's numbers did not change since the earlier audit. The checker rechecked the lab values and the Guess answer on current code.
- Real browser (Playwright Chromium, preview of a fresh build of `main` at `43ad07bb`; the later commits up to this revision touch only the map): 320, 390, 768 and 1280px, light and dark, reduced motion. All three levels, the right Guess answer, every lab choice, Calculate and Reset, no overflow, no console errors. No axe WCAG A/AA violation.
- Not run: screen reader (see #587); Safari and Firefox; the full live link replay (#7, #9).
