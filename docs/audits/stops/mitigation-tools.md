# mitigation-tools: lesson build (#162)

[Issue #162](https://github.com/alinademi/quantum-algos/issues/162). Writer evidence for a new lesson. Audited 2026-12-24 at commit 72625e2f9e5b4405164435830e6d8adb1bb5272c. Line numbers refer to `src/content/stops/mitigation-tools.mdx` at that commit. Sim `src/lib/sims/mitigation-tools.ts`, tests `mitigation-tools.test.ts`.

**Scope:** using Mitiq or the IBM Estimator options to apply ZNE, PEC and readout fixes, with their defaults and costs. **Needs:** error-mitigation (built).

**Model:** one qubit, L layers (L even) of an X gate followed by three Pauli channels of equal rate. No tool was installed or run. The code blocks use names from documentation only, and the page says so.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| mt-01 | Mitiq and the IBM Estimator apply ZNE, PEC and readout correction (3, 30-39) | Documentation | SOURCE-VERIFIED | Mitiq user guide contents; IBM noise management page | none |
| mt-02 | Mitiq is an open-source Python package that takes a circuit and a function that runs circuits, and accepts circuits from several libraries (32) | Documentation | SOURCE-VERIFIED | LaRose et al. p. 1-2; Mitiq frontends page (braket, cirq, pennylane, pyquil, qibo, qiskit, openqasm) | none |
| mt-03 | Qiskit Runtime is now the IBM Quantum Compute Service (33) | Documentation | SOURCE-VERIFIED | Migration guide, Background: "(formerly Qiskit Runtime)" | Dated on the page |
| mt-04 | Each method changes or repeats circuits, estimates an average and repairs no single run (3, 24, 30) | Definition | SOURCE-VERIFIED | LaRose et al. p. 1-2; lesson `error-mitigation`, audited earlier | none |
| mt-05 | ZNE costs a few times more runs and can still be biased; PEC cost grows very fast with circuit size (37-38) | Limit | SOURCE-VERIFIED | IBM overview, ZNE ("not guaranteed to produce an unbiased result", "roughly 3x overhead"); LaRose et al. p. 24 | none |
| mt-06 | IBM's readout method is called TREX (39) | Documentation | SOURCE-VERIFIED | IBM overview, TREX | none |
| mt-07 | Levels 0, 1 (default, TREX), 2 (adds ZNE and gate twirling); no PEC listed; beta (51) | Documentation | SOURCE-VERIFIED | Noise management page, resilience level table and note | Dated on the page |
| mt-08 | ZNE defaults: gate folding of two-qubit gates, exponential then linear fit, factors 1, 3, 5 (52) | Documentation | SOURCE-VERIFIED | ZneOptions (`amplifier`, `extrapolator`); Estimator options page, `resilience.zne.noise_factors` | ZneOptions itself says `auto`; the values are on the options page |
| mt-09 | `max_overhead`, "The maximum circuit sampling overhead allowed", default 100 (53) | Documentation | SOURCE-VERIFIED | PecOptions | The words say circuit; the source sets it per pub |
| mt-10 | Share of noise kept g = clip(1 - ln M / ln γ², 0, 1) (53, 121) | Implementation | SOURCE-VERIFIED | PecOptions formula; `qiskit_mitigation/pec.py` 0.1.1 lines 252-261: `gain = min(1.0, max(0.0, gain))`, and line 285 "for this pub". qiskit-ibm-runtime 0.53.0 pins qiskit-mitigation==0.1.1 and passes `max_sampling_overhead` and `noise_gain` to it (`executor_estimator/prepare.py`) | Server-side Estimator not read |
| mt-11 | PEC cannot share a job with gate-folding ZNE or PEA (54) | Documentation | SOURCE-VERIFIED | Estimator options, Feature compatibility, client-side primitives | none |
| mt-12 | From 0.52.0 (9 November 2026) the default Estimator is the client-side one; PEC needs a separate noise-learning job; the server-side one is deprecated (55) | Release fact | SOURCE-VERIFIED | Release notes 0.52.0 and 0.50.0 (deprecation); migration guide, noise learning | none |
| mt-13 | The three code blocks (59-101) | Documentation | SOURCE-VERIFIED | Noise management example; migration guide, noise learning; Mitiq API signatures of `execute_with_zne`, `execute_with_pec`, `execute_with_rem` | Not run. Said on the page |
| mt-14 | Mitiq draws (γ/precision)² sampled circuits, precision 0.03 by default (105) | Documentation | SOURCE-VERIFIED | Mitiq API, `execute_with_pec`, `precision` | Docs showed Mitiq 1.1.0; PyPI had 1.2.0 |
| mt-15 | Representations of real gates usually need detailed measurement of each noisy gate (105) | Source statement | SOURCE-VERIFIED | LaRose et al. p. 24 ("full tomography of the noisy gates is typically necessary") | none |
| mt-16 | The learned model is a product of Pauli channels with weight (1 + e^(-2β))/2, with overhead γ = exp(Σ 2λ) (107) | Source statement | SOURCE-VERIFIED and PROVEN | van den Berg et al. Eq. 1 p. 2, p. 4; P1 | none |
| mt-17 | γ² = f^(-3L), and capped value f^L M^(1/3) (107-113) | Theorem | PROVEN | P1, P2; test by density-matrix evolution | none |
| mt-18 | This γ is a little larger than the direct inverse of the depolarizing channel (115) | Comparison | PROVEN | P3 | none |
| mt-19 | Conditions for an unbiased average (117) | Theorem | PROVEN | P4 | none |
| mt-20 | 100 layers at 2%: 0.13 without mitigation, γ² 429, 24% kept, 0.62 (41, Guess) | Exact numbers | PROVEN | P2; tests. 0.98^100 = 0.1326, 0.98^-300 = 428.7, g = 0.240, value 0.6156 | Toy under IBM's cap rule, said on the page |
| mt-21 | Lab rows, including 476,000 Mitiq samples (121-124) | Model output | PROVEN | Tests; browser pass | 476,359 shown to three digits |
| mt-22 | Myth: PEC switched on is not unbiased by itself (5-6) | Myth | PROVEN | mt-09, mt-10, P4 | none |

## Proofs

**P1. One layer.** A Pauli channel ρ → wρ + (1 − w)PρP with w = (1 + e^(−2β))/2 leaves ⟨P⟩ and multiplies the two other Pauli averages by 2w − 1 = e^(−2β). Over P = X, Y, Z, ⟨Z⟩ is multiplied by e^(−4β). Set f = e^(−4β). The inverse of one channel is vρ + (1 − v)PρP with v = (e^(2β) + 1)/2, since the product of the two has weight vw + (1 − v)(1 − w) = 1 on ρ. Its weights have total size |v| + |1 − v| = e^(2β). Three inversions give γ = e^(6β) = f^(−3/2) per layer, and L layers give γ² = f^(−3L). The X gate commutes with each Pauli channel and, for even L, the ideal ⟨Z⟩ is 1.

**P2. The cap.** Keeping a share g of every rate gives ⟨Z⟩ = f^(gL). The removed share costs γ^(2(1−g)) = f^(−3L(1−g)). If γ² > M, g = 1 − ln M / ln γ² makes that cost exactly M. Then f^(−LlnM/lnγ²) = exp(−L ln f · ln M / (−3L ln f)) = M^(1/3), so f^(gL) = f^L M^(1/3). If γ² ≤ M, g clips to 0 and the value is 1.

**P3. The other γ.** The direct inverse of depolarizing noise has γ = (3 − f)/(2f). With s = √f, f^(−3/2) − (3 − f)/(2f) = (2 − 3s + s³)/(2s³) = (1 − s)²(s + 2)/(2s³) ≥ 0, with equality only at f = 1.

**P4. Unbiased.** Let each noisy layer be exactly E∘U with E the learned Pauli channel and U ideal. PEC draws a Pauli before each noisy layer with chance |q|/γ and weights the outcome by γ·sign(q). Taking the average over the draws turns the weighted sum into E⁻¹ by linearity, so E∘E⁻¹ = identity and the layer is ideal. This needs the model to be exact when the job runs, the whole inverse (g = 0), inserted gates with no noise outside the model, and exact or absent readout error. One finite job is a sample of this average.

## Source errors and errata

The IBM options page gives the ZNE default factors, while the ZneOptions field says `auto`. Mitiq's stable documentation showed version 1.1.0 while PyPI listed 1.2.0 (21 December 2026). No claim depends on the difference. The journal version of van den Berg et al. was not compared with arXiv v2.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| ibm-client-migration | https://quantum.cloud.ibm.com/docs/en/guides/migrate-to-client-side-primitives | live | 200, 662654 | `e7c3dd24e3673ee720c6f6285c44f81e21be9ca578ecdd5a65483651d88f7685` | Page title | Background, changes, noise learning |
| ibm-estimator-noise | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-noise-management | live | 200, 400174 | `98eaf2800b432079936392cdeeac48dc3c7de6c6fb7cdad7730ca509748d233d` | Page title | Techniques, resilience level, examples |
| ibm-estimator-options | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-options | live | 200, 685429 | `79847b2815fe1710ec16ff42a6104cca8301d2e422bdd550b99208fbe3e8ca50` | Page title | Available options, Feature compatibility |
| ibm-mitigation-overview | https://quantum.cloud.ibm.com/docs/en/guides/error-mitigation-and-suppression-techniques | live | 200, 445318 | `93f5718297869d9800cee46f22343a9db595dff1d43662b341b3737122167986` | Page title | ZNE, TREX, PEC |
| ibm-pec-options | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-models-pec-options | live | 200, 326401 | `2ad01708095ef2930078828535037ba7cd62356fd899686441ab7f3f2a6e5593` | Page title | `max_overhead`, `noise_gain` |
| ibm-runtime-releases | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/release-notes | 0.52.1 at top | 200, 3352163 | `747660cbf6727778a4b7a35c013c2d5837ee5efbea979baad310e8f5ad404e9c` | Page title | 0.52.0, 0.50.0 |
| ibm-zne-options | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-models-zne-options | live | 200, 423706 | `1fa3060c4dcec4af13050e105f839b91057381aa974a0df5f384ab2f3e03485f` | Page title | `amplifier`, `extrapolator`, `noise_factors` |
| mitiq-docs | https://mitiq.readthedocs.io/en/stable/guide/guide.html | 1.1.0 | 200, 39204 | `3e2db719612f2cc77a47a0427f93e5abbdb453eb1e837a47442a9ac0a1e762bb` | Page title | Contents |
| mitiq-docs | https://mitiq.readthedocs.io/en/stable/guide/frontends-backends.html | 1.1.0 | 200, 38883 | `65e913d5afa568c49dd8331e5e6e2cb4adc93787b8d681cda04e77a89858eb1e` | Page title | Frontends |
| mitiq-docs | https://mitiq.readthedocs.io/en/stable/apidoc.html | 1.1.0 | 200, 1492441 | `ff92acc1f90daa34159034cecc49992e9f3cac63533cbdfec9ed33551d513f70` | Page title | The three `execute_with_` functions |
| larose-2022-mitiq | https://arxiv.org/pdf/2009.04417v4 | arXiv v4 | 200, 5776866 | `7543b87ee6988915ca7388664777572c6726451ee6ce9467ff331e37fe3f557d` | Title and authors | PDF pp. 1, 2, 24 |
| vandenberg-2023-pec | https://arxiv.org/pdf/2201.09866v2 | arXiv v2 | 200, 4196408 | `8d2592b60d8ad60cd7f0845210cc4b2f8ba882af8e70277145aea4ee90ae0632` | Title and authors | PDF pp. 1, 2, 4 |
| qiskit-mitigation-source | https://raw.githubusercontent.com/Qiskit/qiskit-mitigation/0.1.1/qiskit_mitigation/pec.py | tag 0.1.1 | 200, 34015 | `5866e02e8a03273e19535cceb1b2fd1a5994c0120d9473a2c995594d3665ea5b` | Official Qiskit repository | Lines 190-199, 236-295, 389-420 |
| (dependency of mt-10) | https://raw.githubusercontent.com/Qiskit/qiskit-ibm-runtime/0.53.0/qiskit_ibm_runtime/executor_estimator/prepare.py | tag 0.53.0 | 200, 13700 | `f374cd8e189ba7b85bcd4ec8022ccf02cdcfedf13e4776d989590ffd5e64c37f` | Official Qiskit repository | PEC arguments, lines 320-330 |

## Independent review

Pending.

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#162](https://github.com/alinademi/quantum-algos/issues/162).
