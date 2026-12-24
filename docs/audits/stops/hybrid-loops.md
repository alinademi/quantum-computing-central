# hybrid-loops: lesson build (#160)

[Issue #160](https://github.com/alinademi/quantum-algos/issues/160). Writer evidence for a new lesson. Audited 2026-12-24 at commit a841b1dde886124ac565902904e9c3b86696b3bd. Line numbers refer to `src/content/stops/hybrid-loops.mdx` at that commit. Sim `src/lib/sims/hybrid-loops.ts`, tests `hybrid-loops.test.ts`.

**Scope:** a classical optimizer calls the QPU for samples or expectation values (Sampler, Estimator). **Needs:** variational, shots (built).

**Model:** one ideal qubit, RY(θ), energy cos θ; gradient descent with step size 0.5; each shifted circuit measured with N independent shots. No device noise, queue or mitigation.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hl-01 | A classical computer picks settings, the quantum computer returns samples or averages (3-6, 26) | Description | SOURCE-VERIFIED | Cerezo et al. p. 1, Fig. 1 p. 2; IBM primitives page | none |
| hl-02 | Sampler returns measured bit strings; Estimator returns averages with standard deviations (28) | Documentation | SOURCE-VERIFIED | IBM primitives, Sampler inputs and outputs, Estimator inputs and outputs | Dated 2026-12-24 |
| hl-03 | Single jobs, batches for independent jobs, sessions; Open Plan users could not submit sessions (30) | Documentation | SOURCE-VERIFIED | IBM execution modes page | Dated; will change. Nothing on price |
| hl-04 | Each shot gives one 0 or 1; an average over N shots is an estimate (32) | Definition | PROVEN | P1 | none |
| hl-05 | From θ = 1 with 10 shots: average next angle 1.421, spread 0.060 (34) | Exact numbers | PROVEN | P1; test on mean and variance | none |
| hl-06 | At θ = 0 exact gradients never move; with shots θ moves; 20 steps at 10 shots give −0.982 (36) | Exact numbers | PROVEN | P1, P2; tests | none |
| hl-07 | From θ = 0: after 10 steps −0.812 (1 shot) and 0.290 (100); by 20 steps −0.967 (100) has passed −0.925 (1) (38) | Exact numbers | PROVEN | P2; tests | One shot is ahead only early. Said on the page, with the reason |
| hl-08 | From θ = 1, 20 steps: −0.927 (1 shot), −0.992 (10) (38) | Exact numbers | PROVEN | P2; tests | For this qubit and step size only |
| hl-09 | No speed-up claimed; a 2021 review says practical quantum advantage had yet to be realized (40) | Source statement | SOURCE-VERIFIED | Cerezo et al. p. 1 | none |
| hl-10 | g, its mean and variance (46-52) | Theorem | PROVEN | P1; test | none |
| hl-11 | θ = θ₀ + 0.5 m/N, so the spread is carried exactly (54) | Theorem | PROVEN | P2; test against every shot outcome | Computed in floating point |
| hl-12 | 2NK shots; 2p circuits a step for p angles with one Pauli rotation each (56) | Count | PROVEN | P3 | none |
| hl-13 | Optimizers that spend fewer shots are reviewed in §II.D (56) | Source statement | SOURCE-VERIFIED | Cerezo et al. §II.D, p. 6 | none |
| hl-14 | Guess: from θ = 0 with 10 shots the first step moves with chance 82% (lab) | Exact number | PROVEN | P4; test | none |
| hl-15 | Lab: three starts, shots 1, 10, 100, steps 1 to 20, "Math calculation" (60-63) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1.** RY(θ)|0⟩ gives 1 with chance sin²(θ/2). At θ + π/2 and θ − π/2 that is (1 ± sin θ)/2. With k± ones in N shots the averages are 1 − 2k±/N and g = (k₋ − k₊)/N. E[g] = (1 − sin θ)/2 − (1 + sin θ)/2 = −sin θ. The counts are independent and each has variance N(1 + sin θ)(1 − sin θ)/4 = N cos²θ/4, so Var(g) = cos²θ/(2N). The next angle θ − 0.5g therefore has mean θ + 0.5 sin θ and spread 0.5 |cos θ|/√(2N); at θ = 1, N = 10 these are 1.421 and 0.060.

**P2.** θ − 0.5g = θ + 0.5 (k₊ − k₋)/N, and k₊ − k₋ is a whole number. By induction θ = θ₀ + 0.5 m/N. The chance of m after a step is the sum, over the chances before it, of the chance of the difference k₊ − k₋ at that angle.

**P3.** One step measures two circuits N times each. The shift rule needs two circuits for each angle that enters one Pauli rotation.

**P4.** From θ = 0 both counts are binomial(N, 1/2). The step is zero exactly when k₊ = k₋, with chance Σ C(N,k)²/4^N = C(2N,N)/4^N, which is 0.1762 for N = 10.

## Reported results

None repeated.

## Source errors and errata

None found. The journal version of the review was not compared with arXiv v2. Documentation pages can change.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL` or `gh api`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| cerezo-2021-vqa | https://arxiv.org/pdf/2012.09265v2 | arXiv v2 | 200, 6345153 | `44b1cee70529aa9a54ec3da7a9b44661ace2bcf29978aa17c4973d289c9d4b84` | arXiv stamp and title | PDF pp. 1, 2, 6 |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives | live | 200, 365716 | `a50907c96aa6253e0fb50405aec78c0c7870d87be5c3528f3074f7339e8acdba` | Page title | Introduction to primitives |
| ibm-execution-modes | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/execution-modes | live | 200, 334534 | `18d02aaa5fa8f5764d5e1106f7f6887be0b95dbff04e23193732271f29dccd1d` | Page title | Job, batch, session |
| ibm-sampler-io | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/sampler-input-output | live | 200, 635432 | `b9e8fe1fc0e1ec8cb47b8805f983bb90226feb887133fa40d121ae319b2de348` | Page title | Inputs and outputs |
| ibm-estimator-io | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/estimator-input-output | live | 200, 571337 | `093e1c9b57084fe09d4892de74bc4514c7b2f344ec0d37ab0243246b5cd563d8` | Page title | Inputs and outputs |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#160](https://github.com/alinademi/quantum-algos/issues/160).
