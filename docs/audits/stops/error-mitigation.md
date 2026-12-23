# error-mitigation — independent scientific audit (#88)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #88](https://github.com/alinademi/quantum-algos/issues/88); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L482](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L482): ZNE and PEC reduce bias without full EC at a sampling cost. Needs: nisq, decoherence, noise-channels. Read pinned [src/content/stops/error-mitigation.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/error-mitigation.mdx), [src/lib/sims/error-mitigation.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/error-mitigation.ts), [src/lib/sims/error-mitigation.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/error-mitigation.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: distinguish range-bound sufficient samples from necessary copies; exact noise vs device.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| error-mitigation-01 | No encoding/no syndrome feedback for all mitigation (3,26,40) | General QEM taxonomy | **FALSE** | Cai §III symmetry verification explicit encoded QEC stabilizer checks; ZNE/PEC toy narrower | #507 |
| error-mitigation-02 | Postprocessing estimates average not corrected state; scale analogy unconditional improvement (16–20,26,40) | Basic ZNE/PEC model; improvement not universal | **FALSE** | P2 counterexample; analogy needs conditions | #507; true that toy not state repair |
| error-mitigation-03 | ZNE/PEC source history (40) | Historical published and preprint taxonomy | **SOURCE-VERIFIED** | Li/Benjamin, Temme, Endo, Cai bodies |  |
| error-mitigation-04 | Depolarizing channel commutes unitary, f^L shrink, L even X returns \|0⟩, .81 for L2 λ=.1 (28,42) | One-qubit replacement depolarization, ideal gates, model exact | **PROVEN** | P1 eigenbasis; all 30 settings |  |
| error-mitigation-05 | Pauli twirling preserves process fidelity but not Markov/dep assumption (42) | Channel twirl, process fidelity to identity/error frame | **PROVEN** | P1 orthogonality of characters, fidelity linear in identity-frame Choi |  |
| error-mitigation-06 | Folding U(U†U)^k, weights 15/8 −5/4 3/8, equal variance sum334/64, bias and values (30,34,44) | Identical added noise and independent shots each scale; equvariance case | **PROVEN** | P2 interpolation, all 30 settings |  |
| error-mitigation-07 | PEC q, γ, γ^L, unbiased expectation, accurate model and Hoeffding sufficient bound (32,46–52) | Exact implementable signed decomposition; independent shots \|O\|≤1 | **PROVEN** | P3 linearity, Pauli eigenvalues, Hoeffding |  |
| error-mitigation-08 | γ^(2L) necessary shots or all runs exponentially costly (3,6,20,32,34,52 and sim Guess/row95) | Range-based budget vs necessary counts | **FALSE** | P3 noiseless deterministic Z has variance0; γ^2L is ratio of sufficient Hoeffding budgets; γ values correct, lab notShown already says worst case | #401 existing handoff, no duplicate |
| error-mitigation-09 | Takagi any protocol in class necessary overhead (54) | Estimator-spread bound misattributed | **FALSE** | Takagi Theorem 3 and existing seam #401; Hoeffding sufficiency ≠ necessary sample count | #401, independently complete theorem #509 |
| error-mitigation-10 | Quek worst-case copies s⁻¹p^(−Ω(nD/s)) at D≥Ω(log²(n/s)), 2-design; p strength (54) | Input-state-agnostic weak mitigation, p retention not λ; existence not every circuit | **UNRESOLVED** | Quek Thm1 and supp Thm4; proof not fully reconstructed; p needs explicit convention and hypotheses | #509 |
| error-mitigation-11 | Berg sparse model experimental PEC; Kim 127-qubit amplified ZNE; Tindall classical simulation (52,56) | Dated empirical; no demonstrated general speedup | **SOURCE-VERIFIED** | Berg results/figures, Kim and Tindall bodies; compare same observables |  |
| error-mitigation-12 | Gottesman threshold polylog overhead for local-stochastic noise (56) | Full fault-tolerant model under threshold; not every noise model | **UNRESOLVED** | Theorem 10 and recursion intuition P4; gadgets and matching assumptions not fully rebuilt | #509 plus #406 |
| error-mitigation-13 | Lab exact expected model, real shots not drawn, rounded numerical values, all 30 combinations (60–63; sim) | Depolarizing arithmetic and sufficient γ factor | **PROVEN** | P1–P3, checker; nonzero tiny expectations round to zero under explicitly stated six decimals | Correct numeric factors not actual shot counts |

## Independent argument and falsification

**P1.** Dλ(I)=I, Dλ(P)=(1−λ)P for nonidentity Pauli P. Dλ commutes unitary conjugation since identity invariant and traceless subspace scaled, so f^L expectation and X^(even)=I. Pauli twirl averaging conjugations makes transfer matrix diagonal: P_a and P_b distinct have distinct sign characters under Pauli conjugation, average product zero; diagonal retained. Choi overlap with maximally entangled ideal (process fidelity in error frame) linear and invariant under Pauli conjugation, so twirl preserves it, not all channel features or temporal correlations.

**P2.** Lagrange polynomial evaluation at 0: w_j=∏_{k≠j}(0−c_k)/(c_j−c_k). For 1,3,5 yields 15/8,−10/8,3/8; weights sum1, first and second moments0. Equal independent per-scale N and common variance v gives vΣw²/N=(225+100+9)v/(64N)=334v/(64N). At same total shots rather than N per scale, multiply by number of scales for this allocation. In this model r=f^L, Ehat=(15r−10r³+3r⁵)/8; derivative 15(1−r²)²/8≥0, Ehat(1)=1, Ehat(0)=0, hence strictly below1 for 0≤r<1 and >r on (0,1), so here improves but biased. L2 λ=.1 gives .81,.531441,.34867844 -> .98520. L100 λ=.01 gives r=.366032, Ehat≈.627. General ZNE has no unconditional improvement: E(0)=0, E(1)=0.1, E(3)=−1, E(5)=1 possible bounded means, quadratic extrapolation=.1875+1.25+.375=1.8125, much worse than .1; smooth bounded interpolant can attain points. Analogy must not imply universal guarantee. Actual per-scale ±1 variance is 1−r^(2c), not common; 334/64 is the stated conditional factor.

**P3.** Inverse diagonal eigenvalues (1,1/f,1/f,1/f). Signed Pauli conjugations have Walsh sign table, equations qI+3qP=1, qI−qP=1/f give displayed qI,qP for 0<f≤1; γ=qI−3qP=(3/f−1)/2=(2+λ)/(2(1−λ)), Taylor 1+1.5λ+O(λ²). Sample |q_i|/γ, multiply by γ sign(q_i); expectation matches linear signed channel. Independent layer products yield γ^L; for bounded outcome |O|≤1 each estimator in [−γ^L,+γ^L]. Hoeffding proof: convex exponential bound for centered variable in an interval of length 2γ^L gives E exp(t(Y−EY))≤exp(t²γ^(2L)/2) (bounded log-MGF second derivative at most interval²/4). Markov on sum, optimize t, union two tails gives 2 exp(−Nε²/(2γ^(2L))). Thus the printed N is sufficient. Ratio of sufficient budgets to gamma=1 is γ^(2L), not an actual necessary overhead. For this ±1 estimator E[Y²]=γ^(2L), Var Y=γ^(2L)−μ²; ideal μ=1 deterministic Var=0. At λ=.1,L2 cost factor≈1.8526; λ=.01,L20≈1.82488, L100≈20.23827, L200≈409.58766. Exact values tested from independent powers, not sampled runs. Noiseless deterministic run does not need Hoeffding budget. Therefore question “how many more shots does it need than a noiseless run” is not justified even though chosen answer is closest to range-budget ratio. Existing #401 explicitly asks answer/myth wording; add this evidence to same issue. Universal exponential claim false even for a known observable E=I, which returns 1 always without shots. QEM can encode for error detection; e.g. stabilizer symmetry check and postselection, no full correction. Cai directly includes this.

**P4 (open).** Takagi Thm3 lower-bounds maximum spread for prescribed model/class, not necessary sample overhead. Quek uses contraction parameter p such that D_p(P)=pP, opposite direction from this lesson’s λ; Theorem 1 formal supplementary Thm4 input-state-agnostic weak mitigation and constructed hard instances. The formal statement (77) includes noise-dependent depth through log(4/(1+3p²)), 0<s<n, simultaneous estimates of all Zi with error ε<1/2 and probability ≥1−δ; (79) prints c^(−Õ(Dn/s))/s with c≥1, apparently inconsistent in sign/notation with the main-text p^(−Ω(nD/s))/s. Reconcile source formal notation and proof rather than silently identify the bounds; fixed-noise informal statement must not be used as uniform in p. Distinguishability reduction: if two ideal expectation values differ by >2ε, a successful estimator distinguishes input hypotheses; data-processing then limits discrimination on copies of noisy output. Full design-mixing contraction and copy lower bound not completed, #509. For threshold recursion the heuristic p_(j+1)≤c p_j² implies p_j≤(cp)^(2^j)/c; choosing j=O(log log(|C|/ε)) gives polylog overhead only if constant-size verified gadgets with matching local stochastic assumptions exist. Full gadget construction and Gottesman Thm10 assumptions unresolved, #509/#406. No theorem inferred solely from this recursion.

## Primary source body locations (checked 2026-12-04)

- Cai et al., *Quantum error mitigation*, RMP 95 (2023), 2210.00921v3, II.A, symmetry verification section around p.13 (“Encoding the qubits into QEC codes”), QEM/QEC discussion. Li & Benjamin, PRX 7 (2017) 1611.09301v5; Temme, Bravyi, Gambetta PRL 119 (2017), 1612.02058v3, extrapolation/cancellation; Endo et al. PRX 8 (2018), 1712.09271v2, practical decomposition.
- Wallman & Emerson, *Noise tailoring for scalable quantum computation via randomized compiling*, PRA 94 (2016), 1512.01098v3, Pauli noise/fidelity.
- Takagi et al., *Fundamental limits of quantum error mitigation*, npj QI 8 (2022), 2109.04457v5, Thm3 and spread/Hoeffding discussion; #401. Quek et al., *Exponentially tighter bounds on limitations of quantum error mitigation*, Nat Phys (2024), 2210.11505v3, Thm1/supp Thm4, Definition 2, Lemma 2 (contraction convention).
- van den Berg et al., *Probabilistic error cancellation with sparse Pauli–Lindblad models on noisy quantum processors*, Nat Phys (2023), 2201.09866v2, model and experiment. Kim et al., *Evidence for the utility of quantum computing before fault tolerance*, Nature (2023), 2302.11585v2, 127-qubit experiment; Tindall et al., *Efficient tensor network simulation of IBM's Eagle kicked Ising experiment*, PRX Quantum (2024), 2306.14887v3, observable comparison.
- Gottesman, *An introduction to quantum error correction and fault-tolerant quantum computation*, 0904.2557v1, Thm10 local stochastic threshold. #509 / #406.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **30** valid settings, Guess answer **2** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared even-L X circuit/noise labels, exact expected-value and six-decimal disclosure, cost labels; necessary-shot wording conflicts with worst-case model disclaimer (#401).
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** P1 existing #401 confirmed, P2 taxonomy/analogy #507, required proof scope #509. No duplicate #401 created. Pending independent review; no self-approval or unconditional release PASS.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet writer, ticket #415. The ledger above stays as written against pin `10ee8dd14d3e0d76305aea35b7ac527e53d7603a`. Its curriculum row is unchanged at this revision. This section has no verdict; the reviewer gives it.

Since the pin, the lesson changed at lines 3, 6, 16–56 and 60, and the lab wording in `error-mitigation.ts` (#401, #507, #330).

| Row | Current claim (lines) | Proof or source | Status |
|---|---|---|---|
| 01 (new wording) | `mdx:3`, `mdx:26`, `mdx:40` no full fault-tolerant correction needed; the two lab methods use no encoding; other mitigation may use encoded checks | Cai §III.D | SOURCE-VERIFIED |
| 02 (new wording) | `mdx:16`, `mdx:18` the guess may be better or worse; the two methods do not repair a single run | A quadratic fit to an exponential can overshoot or undershoot; earlier row 02 gives the counterexample | PROVEN |
| 08 (new wording) | `mdx:3`, `mdx:6`, `mdx:32`, `mdx:34`, `mdx:52`, lab Guess: γ^(2L) is a sufficient budget factor, not a necessary count | For independent shots in [−γ_tot, γ_tot], Hoeffding gives P(error ≥ ε) ≤ 2·exp(−Nε²/(2γ_tot²)), so N ≥ 2γ_tot² ln(2/δ)/ε² is enough | PROVEN |
| new | `mdx:52` for a ±1 Pauli, a PEC shot has second moment γ_tot² and variance γ_tot² − μ²; noiseless variance 1 − μ² = 0 here | The shot is ±γ_tot, so its square is γ_tot²; its mean is μ because the estimator is unbiased; with μ = 1 the noiseless variance is 0 | PROVEN |
| 09 (new wording) | `mdx:54` Takagi: lower bound on maximum spread, bounds a sufficient budget, not the shot count | [batch-19-mitigation.md](../proofs/batch-19-mitigation.md); Takagi Theorem 3 | PROVEN |
| 10 (new wording) | `mdx:54` Quek: worst-case copies s⁻¹p^(−Ω_p(rℓ)), retention p, 2-design layers, all Z_i, input-state agnostic | [batch-19-mitigation.md](../proofs/batch-19-mitigation.md) with its 2026-12-11 follow-up; Quek Theorem 1 | PROVEN |

**Old open rows.**

| Row | How it is settled | Status |
|---|---|---|
| 01, 02 | #507 changed the lines; rows above | FIXED |
| 08 | #401 changed the lines; row above | FIXED |
| 09 | #401 changed the line, proof from #509; row above | FIXED, PROVEN |
| 10 | #509; the lesson now states p as retention and the setting | PROVEN |
| 12 | `mdx:56`. The theorem is proved for local stochastic noise in [batch-19-threshold.md](../proofs/batch-19-threshold.md) and Gottesman Theorem 10. **The lesson sentence does not name the noise model.** | **OPEN, blocker** |

**Finding, not fixed here (suggested P2: a theorem without its assumption).** `mdx:56` says "below threshold, error correction can reach any target error $\epsilon$ with qubit and time overhead $\mathrm{polylog}(|C|/\epsilon)$". This is not proved for every noise model. Proposed words: "below threshold, for local stochastic noise, error correction can reach any target error $\epsilon$ ...".

**Smaller note.** The inline link for Kim et al. at `mdx:56` points at PMC, which answers a script with a reCAPTCHA page. The publisher PDF (row in the table below) opens without it.

### Sources

Each reading-list row and inline link of the lesson, fetched logged out on 2026-12-22 with one script, 15 seconds between arXiv requests. Downloaded bodies are kept outside Git.

| Source | URL | Version | HTTP | Fetched (UTC) | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---:|---|---|---|---|
| ibm-course-useqc | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context | - | 200 | 2026-12-22 | `fa9cf7d7cfb3fb33bb2b78f6cd75ea1338695daa4d3bddfa73d0e3fda18e4e63` | not established | HTTP 200 (403 in the earlier audit), anchor present, section on error correction against mitigation read. Supports. |
| ibm-course-toolsadvantage | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation | - | 200 | 2026-12-22 | `2c4d40a11991e408f9973cb69ae61dab16bfe6b80c4c699b79b2ad77847574c2` | not established | HTTP 200 (403 earlier), anchor present, overview of mitigation techniques read. Supports. |
| cai-2023-mitigation | https://arxiv.org/pdf/2210.00921v3 | v3 | 200 | 2026-12-22 | `0e503485ad9d16c55e2880c0672315bf325711e0c7de9cbad7e62a7bf92957fe` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | §II.A (PDF p.3); §III.D, symmetry constraints, from p.11, encoded stabiliser checks on p.13; §IV.D, comparison with error correction, pp.25–26. Supports. |
| gottesman-2009-intro | https://arxiv.org/pdf/0904.2557v1 | v1 | 200 | 2026-12-22 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Theorem 10, PDF p.41 (local stochastic model). Supports only with that model; see row 12. |
| li-2017-zne | https://arxiv.org/pdf/1611.09301v5 | v5 | 200 | 2026-12-22 | `da22e24754fe8215ce95e0ba9b9002155bf573d790feb5a174a8356be231a3c8` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Zero-noise extrapolation. Supports. |
| endo-2018-practical | https://arxiv.org/pdf/1712.09271v2 | v2 | 200 | 2026-12-22 | `6911d403c4bf7ec58c8dade31dfb949dd3b31bdeee17d4a1f85bb8f80e504bb7` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Quasi-probability cancellation. Supports. |
| vandenberg-2023-pec | https://arxiv.org/pdf/2201.09866v2 | v2 | 200 | 2026-12-22 | `8d2592b60d8ad60cd7f0845210cc4b2f8ba882af8e70277145aea4ee90ae0632` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Sparse Pauli–Lindblad model, correlated noise, superconducting processor. Supports. |
| wallman-2016-twirling | https://arxiv.org/pdf/1512.01098v3 | v3 | 200 | 2026-12-22 | `3523cd63a507d09ae4c3ef49674b216e2fe5c26f7e4e841b76288e9e8b8509fb` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Pauli tailoring. The words "process fidelity" were not found by text search; row 05 rests on its own proof. |
| takagi-2022-limits | https://arxiv.org/pdf/2109.04457v5 | v5 | 200 | 2026-12-22 | `44266677a90d898c4af2c45998ed2dfe006726774fa7d2b12d781460261d7def` | http://creativecommons.org/licenses/by/4.0/ | Theorem 3, PDF p.6 (lower bound on maximum spread). Supports. |
| quek-2024-limits | https://arxiv.org/pdf/2210.11505v3 | v3 | 200 | 2026-12-22 | `de6ce80ffdedca13a02eb958b84e74529eb05759f1f40be5dff6bed4967446e0` | http://creativecommons.org/licenses/by/4.0/ | Theorem 1, PDF p.3; input-state agnostic, collective measurements, 2-designs. Supports. |
| temme-2017-mitigation | https://arxiv.org/pdf/1612.02058v3 | v3 | 200 | 2026-12-22 | `1bb069492859f97df6674a403f0f1bbc0b7d979ad5cbb3483ac2eded787886e2` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Extrapolation and quasi-probability methods. Supports. |
| Kim et al. 2023 (inline) | https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/ | - | 200 | 2026-12-22 | `5bea89c8c52f6f1e5f6ff91d8f82998dc034cbf1a9ea2ea9eefa0a6c6acd3190` | not established | BLOCKED for scripted reading: the body is a "Checking your browser - reCAPTCHA" page. Not worked around. Claim checked in the publisher PDF below. |
| tindall-2024-kicked | https://arxiv.org/pdf/2306.14887v3 | v3 | 200 | 2026-12-22 | `eb93b5d42ffb80173fe618b431e35521be8feab2615800eb34113f8cc8d150a5` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Tensor-network simulation of the 127-qubit experiment. Supports. |
| Kim et al. 2023, publisher PDF | https://www.nature.com/articles/s41586-023-06096-3.pdf | published | 200 | 2026-12-22 | `029c31154909275d84d7dff8d8c63adef50ae31c846583c40b3fc496ceeea2e2` | CC BY 4.0 (stated in the PDF) | Title and abstract: 127-qubit superconducting processor, utility before fault tolerance; Fig. 2: zero-noise extrapolation with probabilistic error amplification of a learned noise model. Supports. |

### Lab, numbers and browser

- `node --test src/lib/sims/error-mitigation.test.ts`: 12 of 12 pass.
- The batch checker `batch-19-check.mjs` from commit `04c61739`, run against current code (only its import paths changed): pass, 30 valid settings for this stop.
- Recomputed: 0.81, 0.531441, 0.348678; extrapolated 0.985203 (error −0.0148, unmitigated −0.19); sum of squared weights 334/64; γ(0.1)=1.16667, γ⁴=1.8526; budget factors 1.825, 20.24, 409.6 at L = 20, 100, 200; at 100 layers noisy 0.36603, extrapolated 0.62747.
- Real browser (Playwright Chromium, preview of a fresh build of `main` at `43ad07bb`; the later commits up to this revision touch only the map): 320, 390, 768 and 1280px, light and dark, reduced motion. All three levels, the right Guess answer, every lab choice, Calculate and Reset, no overflow, no console errors. Axe 4.14.1 flags the 20px radio dot of the Guess (rule target-size) at 768px, dark. Each dot sits inside its label, which is at least 188 by 44 px, so the clickable target meets 24 px. Reported for the reviewer, not changed.
- Not run: screen reader (see #587); Safari and Firefox; the full live link replay (#7, #9).

## Repair results, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. The rows above stay as they were found. Each finding below was checked at its source and repaired in the lesson. Line numbers are `src/content/stops/error-mitigation.mdx` at this revision. Review pending.

| Row | Words now in the lesson | Commit | Proof or source | Status now |
|---|---|---|---|---|
| error-mitigation-12 | "for local stochastic noise, error correction" (line 56) | `0be64281` | Gottesman 0904.2557v1, Theorem 10, pp. 38 to 41; batch 19 proof `../proofs/batch-19-threshold.md` | SOURCE-VERIFIED |

## Link change, 2026-12-23, revision 6df2a9027f507a14bb2ebb59ceae66073bbfdebe

Ticket #9. One link changed: the inline link for Kim et al. (2023) at line 56. The words of the lesson did not change. PubMed Central showed a reCAPTCHA page. It was not worked around. The rows above stay as they were. Review pending.

| Source | URL | Version | HTTP | Fetched | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---|---|---|---|---|
| Kim et al. 2023 (inline) | https://www.nature.com/articles/s41586-023-06096-3.pdf | published, Nature 618, 500 | 200, logged out | 2026-12-23 | `029c31154909275d84d7dff8d8c63adef50ae31c846583c40b3fc496ceeea2e2` | CC BY 4.0 (stated in the PDF) | Title on p1. 127-qubit processor and utility before fault tolerance, p1; zero-noise extrapolation, p2; probabilistic error amplification of a sparse Pauli–Lindblad model, p3. Supports. |

Identity: title and authors on p1, and the same hash as the publisher PDF in the table above. The working copy is kept outside Git; fetch it again from the URL.
