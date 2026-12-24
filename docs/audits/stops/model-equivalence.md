# Models of quantum computing: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #28](https://github.com/alinademi/quantum-algos/issues/28), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Circuit, adiabatic, measurement-based, topological and walk models all have the same power (BQP).

Needs: bqp, adiabatic-optimization, quantum-walks. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/model-equivalence.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/model-equivalence.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/model-equivalence.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Original MDX | Claim and assumptions | Status |
|---|---|---|
| 2–6,16,22,28: circuits, suitably specified adiabatic, measurement-based, topological and walk models polynomially equivalent for BQP | Uniform descriptions, polynomial resource bounds/accuracy; not arbitrary physical device/path | MBQC PROVEN P2; circuit reverse simulation of local Hamiltonian PROVEN P1; other universality constructions SOURCE-VERIFIED with remaining P3 dependencies #434. |
| 6,22,28: not all annealers/paths universal; constructed local paths inverse-polynomial gap including non-stoquastic interactions; stoquastic transverse field restricted family not known universal | Unrestricted universal model not identical to restricted annealing; open claim not a separation theorem | SOURCE-VERIFIED Aharonov et al. Theorem 1.1, §§1,3; precise efficient smoothness/norm assumptions P1. Do not infer no stoquastic universal model from paper. |
| 22,28: one MBQC step with outcome m entails X^m Hψ, both probabilities 1/2, correction, amplitudes | Arbitrary normalized complex α,β, CZ onto second | PROVEN P2. |
| 22: |+> gives raw |0> or |1>, corrected |0> | Same | PROVEN P2 exactly. |
| 34,38–41 and sim:6–18 | Ideal conditional probabilities, selectable outcome not sampled; not universal implementation | PROVEN P2 and all 8 settings, Guess 1. |

## P1. Circuit simulation of bounded local evolution

Given H(t)=Σ_j H_j(t), polynomial many efficiently described constant-locality terms with polynomial norm and Lipschitz bounds, on time interval T=poly(n), approximate by piecewise constant time steps Δ. Duhamel using unitary propagators gives operator norm error ≤L T Δ/2 for replacing H(t) by left endpoint (L global Lipschitz constant). For each step first-order product of local exponentials has norm error at most Δ² Σ_{i<j}||[H_i,H_j]||/2, derived by differentiating product and integrating commutator conjugations; telescope across steps. Choose Δ inverse-polynomial for inverse-poly error. Each constant-size local gate decomposable to polynomial accuracy in a fixed universal gate set (e.g. finite-dimensional gate approximation, not arbitrary real input); total gate and classical compilation effort polynomial given efficient coefficients. Initial state and final measurement also must be efficiently prepared/read. Thus specified adiabatic model and sparse engineered walks with efficient access can be simulated; for general exponentially large sparse matrices, need sparse-neighbor oracle plus sparse-Hamiltonian simulation theorem, not this local-term proof. Arbitrary H, exponentially slow path, tiny gaps, exponentially precise input or unbounded-degree graphs not covered.

## P2. MBQC identity and universality

CZ on ψ⊗|+> gives α|0>|+>+β|1>|−>. Project first onto (|0>+(-1)^m|1>)/√2: unnormalized remaining (α|+>+(-1)^mβ|−>)/√2; squared norm 1/2 since signs orthogonal. Normalize to H Z^m ψ=X^m Hψ. Expanding coordinates gives exactly lesson amplitudes. For equatorial measurement |m_φ>=(|0>+(-1)^m exp(iφ)|1>)/√2, same derivation gives X^m H diag(1,exp(−iφ))ψ, i.e. X^m H Rz(−φ)ψ up to phase. Feed-forward known Pauli byproducts: conjugate through H (X↔Z) and through Rz (X changes angle sign), track corrections; H and arbitrary Rz give arbitrary rotations via Euler decomposition; CZ between wires plus single-qubit gates is universal. Build polynomial graph wires with CZ edges, attach vertical CZ at desired gate locations; measurements consume old qubits, remaining-qubit CZ commutes with prior disjoint measurements, and Pauli byproducts propagate (CZ conjugates X on one wire to XZ on both) with adaptive basis signs. Bounded-time circuit with classical adaptivity simulates reverse direction by graph prep, one-qubit basis changes and measurements; coherent deferral if desired. No need to claim every graph or nonadaptive measurement scheme universal.

Input ψ with θ∈{0,30,45,90} degrees; corrected zero probability (cosθ+sinθ)^2/2=(1+sin2θ)/2, raw zero same for m=0 and complementary for m=1, branch always 1/2. At θ=45 corrected 1 for either branch, m=1 raw zero 0; θ=0 or 90 corrected 1/2. Independent comparison of every row and Guess. Readout chooses branch, does not sample. Kid analogy covers five models with bounded-resource caveat, student and engineer name restrictions.

## P3. Remaining equivalence proofs and exact source scope

Aharonov et al. [arXiv:quant-ph/0405098v2](https://arxiv.org/abs/quant-ph/0405098v2), *Adiabatic quantum computation is equivalent to standard quantum computation*, journal 2007, Theorem 1.1, §§3–4: history-state clock on a local Hamiltonian path encodes gates; final ground state padded with identities gives output with high probability. Gauge-transform history sector by cumulative gates, so propagation operator becomes path Laplacian with gap Θ(1/L²) (eigenvectors cosine modes or discrete Poincare inequality). Source verifies full constructed path inverse-polynomial spectral gap and locality; proof still required on illegal clock/incorrect-input sectors and along interpolation, and quantitative adiabatic theorem with norms/derivatives, before independent certification. Inverse gap alone without smooth, polynomially controlled Hamiltonian is insufficient.

Childs, *Universal computation by quantum walk*, 2009, [v1](https://arxiv.org/abs/0806.1972v1), §§II–VIII: computational basis corresponds to 2^n wires in engineered degree-three graph, scattering widgets implement universal gates, finite wavepacket and polynomial propagation error bound. Efficient specification means succinct adjacency, not explicit exponentially many vertices. Need independent scattering matrix, momentum-filter and finite-size error analysis plus reverse sparse simulation gate proof (P1 handles local-term special case only).

Freedman, Larsen, Wang, *A modular functor which is universal for quantum computation*, 2002, [v2](https://arxiv.org/abs/quant-ph/0001108v2), Thms 2.1–2.3 and 4.1 (density of braid rep, approximation and algorithm encoding); Freedman, Kitaev, Wang, *Simulation of topological field theories by quantum computers*, 2002, [v3](https://arxiv.org/abs/quant-ph/0001071v3), Thm 2.2 (efficient gate approximation of suitable TQFT operations). Read construction, not blanket universal anyon claim; e.g. finite nonuniversal representations cannot substitute. Remaining exact density proof and efficient compilation details linked #434.

Raussendorf–Briegel, *A One-Way Quantum Computer*, 2001, [v1](https://arxiv.org/abs/quant-ph/0010033v1), pp.1–4 graph resource, measurement examples, universal rotations and two-qubit gates. P2 independently establishes core mechanism and both directions with graph gadgets. Sources 3 Learn More PDFs downloaded; registry links checked separately. 
   
## Disposition

One-bit teleportation gadget and all outputs proven; universal models distinguished from arbitrary devices. Source-backed statements remain unproven independently for AQC, sparse walk and topological constructions (#434); no lesson-level PASS.

## Checks and handoffs (pinned revision)

- Independently compared all 8 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#434](https://github.com/alinademi/quantum-algos/issues/434).

## Proof follow-up for #434, 2026-12-05

Reviewer: Claude. Observer: Fable sub-agent. Full record: [model-equivalence-434.md](../proofs/model-equivalence-434.md), with the adiabatic slice in [batch-19-adiabatic.md](../proofs/batch-19-adiabatic.md) (GPT). The original ledger above is unchanged.

| Claim | Status |
|---|---|
| Adiabatic: history-state path gap on all sectors, adiabatic error bound, reverse simulation | PROVEN (batch-19-adiabatic.md) |
| Walk: Childs widget coefficients Eqs. (15), (17)–(19), (26), (27); universal gate set; composition | PROVEN; bounds (35) and (39) need 1/(1 − δ₁δ₂) in place of (1 + δ₁δ₂), with the same conclusions |
| Walk: circuits simulate walks on graphs with a succinct neighbour function and O(1) edge colouring | PROVEN |
| Walk: rigorous finite-wavepacket, momentum-filter and bound-state error | UNRESOLVED; the source argues by stationary phase. Follow-up [#520](https://github.com/alinademi/quantum-algos/issues/520) |
| Topological: braids at k = 5 simulate circuits (AA 4-step encoding, B8 density on the 13-dimensional H_{8,5,1}, Solovay–Kitaev), and circuits simulate braiding (local path-model gates) | PROVEN for exact braiding with pair creation and a final pair-fusion test |
| FLW fault-tolerant CS5 (Theorem 2.2), FKW general surfaces (Theorem 2.2), FLW B6 density (Theorem 4.1) | SOURCE-VERIFIED; FLW 4.1 inputs checked exactly and two proof gaps patched |

## Full read for #631 (Claude Sonnet writer)

Date: 2026-12-24. Read at `0ad3dd3d` (main). Fix commits: `a767606a`, `9536d4b2`, `e2727b35`. Curriculum Scope: circuit, adiabatic, measurement-based, topological and walk models all have the same power (BQP). This section is the writer's work, not a review.

### Claims, with the lines of the fixed lesson

| Claim | Lines | Status | Evidence |
|---|---|---|---|
| Suitably built models and circuits simulate each other with polynomial overhead; all have the power of BQP | 2, 3, 28 | SOURCE-VERIFIED, earlier proofs #434 and #520 | Aharonov et al. Theorem 1.1; Raussendorf-Briegel; Childs; Freedman et al.; CGW Theorem 1 and Lemma 2 |
| Myth: not every annealer is universal; path needs an inverse-polynomial gap; stoquastic transverse-field annealers not established universal | 5, 6 | SOURCE-VERIFIED; the last part is the absence of an accepted proof, not a theorem | Aharonov et al.; see Newer work |
| Kid: five ways, each built the right way can do what the others can | 16 | PROVEN, SOURCE-VERIFIED | Plain form of the rows below |
| Five models described; input plus state gives 0 or 1 by outcome; X correction; not every walk or path is efficient | 22 | PROVEN | Own computation below |
| Adiabatic, cluster, braid and walk constructions; 2^n wires | 28 | SOURCE-VERIFIED, earlier proofs | As above |
| A 2026 preprint reports universality of a driven transverse-field Ising model | 28 | Reported in a preprint, proof not checked | Werner v1, abstract, introduction, related work |
| A preprint claims universal computation on a transverse-field annealer with time-dependent longitudinal fields added; X and controlled-X anneal into degenerate ground states and back; no running-time bound | 28 | Reported in a preprint, proof not checked | Imoto et al. v2, §§III to V; the whole text searched for a running-time bound |
| Measurement step: each outcome 1/2, state X^m H psi, the two amplitudes | 28 | PROVEN | Own computation |
| Lab rows, notShown, Guess 1 | 38-41 | PROVEN | All 8 settings recomputed |

### Findings

- **P2, fixed.** The kid level listed the five ways without saying they have the same power, which is the Scope.
- **P2, fixed (found in review).** The page reported Werner and not Imoto et al., which claims universality inside the annealing setup and so touches the myth sentence most. The engineer level now reports both, each as unchecked.
- **P2, reworded.** "Not known to be universal" did not fit a July 2026 preprint that claims universality for a driven transverse-field Ising model. It now says "not established", and the engineer level reports the preprint as unchecked. This is its own commit, for the reviewer to keep or drop.

### Sources read

All opened logged out on 2026-12-24, HTTP 200 unless noted. Working copies stay outside Git (licenses not checked); re-fetch from the URL.

| Key | URL | SHA-256 | Read at |
|---|---|---|---|
| aharonov-2007-adiabatic | https://arxiv.org/pdf/quant-ph/0405098 | `9591c674b14bdcbcf7722f4cdf0269b05777c041da56289a7d6ae91787e407dd` | v2, Theorem 1.1 |
| raussendorf-2001-oneway | https://arxiv.org/pdf/quant-ph/0010033 | `1e6915de7930c9471fb812c3eeb0b94fe13bdc8f27ca0447064f55e87fee839c` | v1, the cluster-state construction |
| childs-2008-universalwalk | https://arxiv.org/pdf/0806.1972 | `a80e285865284baad98a86c39e3829b25226e19c6e222974240bd6b03527d232` | v1, abstract and introduction |
| Childs-Gosset-Webb 2013 | https://arxiv.org/pdf/1205.3782v2 | `553c299b8d288b7b36ee136e8f831b607b0317550dfcbf0db5499a4a232119a1` | Theorem 1, Lemma 2 |
| Freedman-Kitaev-Wang 2002 | https://arxiv.org/pdf/quant-ph/0001071 | `9502743101d9b1f171a3213e754a507812c3dfe102d7fa294f0c482988f1f7c3` | v3, Theorem 2.2 |
| Freedman-Larsen-Wang 2002 | https://arxiv.org/pdf/quant-ph/0001108 | `81da2bc2c9c7a99f9449493854ab1a6114ad2d4d8594e0ab1fcd95b54d94311e` | v2, Theorems 2.1-2.2 |
| werner-2026-tfim | https://arxiv.org/pdf/2607.01227 | `161cd71daffece77aeb81b6f5254ae469ec5547bd429c394fa7390ace8c3560e` | v1, abstract, §§I, III |
| imoto-2024-tfim | https://arxiv.org/pdf/2402.19114 | `4ebcca6ee82c866b9d132b2c0385703c33debae4c56cfb1d92b2759102b3dfe2` | v2, abstract, introduction, §§III to VII; appendices not checked |

### Own computation

The measurement step as a two-qubit state vector (CZ, then projection): all 8 lab settings within 2e-10, and X^m H psi on 200 random complex inputs within 5e-16.

### Newer work

Two preprints claim universality for a transverse-field Ising model. The lesson reports both.

- Werner v1 (July 2026): a timed global field and static local control, polynomial overhead claimed.
- Imoto et al. v2 (March 2025): the idle state is the transverse field. X and controlled-X rotations anneal into a problem Hamiltonian with degenerate ground states and back, with a time-dependent longitudinal field. Z rotations use phase accumulation. Gate phases are estimated by simulation or experiment and then corrected. The paper states no bound on the running time. Its numerics are for one and two qubits. Its D-Wave runs cover only the forward half and only populations, and the authors say the device cannot control the longitudinal schedule qubit by qubit.

No journal version of either was found on 2026-12-24: the arXiv records have no journal reference and no DOI, and a Crossref search by title found none. Neither proof was checked here. So the myth sentence says "not established". The arXiv record showed no newer version of any paper above on 2026-12-24.

### Checks

`npm test` 3482 pass; audit log 0 differences; claim records 0 problems; build 372 pages. Real browser (Chromium, own preview port, fresh build) at 320, 390, 768 and 1280px, light and dark, reduced motion: every lab option, Guess, every level open, no console errors, no overflow, no axe WCAG A or AA violations.

Not checked: screen reader (#587); keyboard order by hand; the full link replay.

## Independent review, 2026-12-24, revision 37e0c7f5e0c7d2f37a3c41775042dd29aa473102

PASS. The review is the `Review:` line for this revision on [#631](https://github.com/alinademi/quantum-algos/issues/631).
