# qubo: lesson build (#161)

[Issue #161](https://github.com/alinademi/quantum-algos/issues/161). Writer evidence for a new lesson. Audited 2026-12-24 at commit a841b1dde886124ac565902904e9c3b86696b3bd. Line numbers refer to `src/content/stops/qubo.mdx` at that commit. Sim `src/lib/sims/qubo.ts`, tests `qubo.test.ts`.

**Scope:** write a problem as QUBO or Ising, embed it on the chip graph, sample answers. **Needs:** annealing (built).

**Model:** three items with costs 1, 2, 3 and a squared penalty; a toy chip of four qubits in a square with item 1 on two of them. Every state is tried. Nothing anneals, and no claim is made about what an annealer returns.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qu-01 | An annealer takes a number per variable and per pair and looks for a small total; QUBO and Ising forms (3, 26) | Definition | SOURCE-VERIFIED | D-Wave models page | none |
| qu-02 | x = (1 + s)/2, spin +1 means 1; the annealing lesson uses the opposite (26, 46) | Convention | SOURCE-VERIFIED | Lucas Eq. 12 p. 7; dimod qubo_to_ising; `annealing.mdx` | Said at the first use |
| qu-03 | "Lowest" means found by trying every state; an annealer gives samples with no guarantee (28) | Limit | PROVEN | The lab enumerates 8 and 16 states | none |
| qu-04 | Costs at least 0, k at least 1: every lowest answer obeys the rule exactly when P is above the k-th smallest cost; a tie at equality (30-32, 52-54) | Theorem | PROVEN | P2; brute-force test up to five items; Lucas §4.1 Eq. 28 for the form | none |
| qu-05 | Costs 1, 2, 3, exactly two: P = 1.5 breaks the rule, P = 4 keeps it (5-6, 34) | Exact numbers | PROVEN | P2; tests | none |
| qu-06 | A missing link needs a chain; five all-joined variables took six qubits on Advantage (36) | Documentation | SOURCE-VERIFIED | D-Wave minor embedding page | Their example |
| qu-07 | The toy chip is not a D-Wave graph; Pegasus would hold three all-joined variables with no chain (36) | Documentation | SOURCE-VERIFIED | D-Wave topologies page: Pegasus has native K4 | none |
| qu-08 | D-Wave's run: 1000 reads on Advantage, default strength 2.828 over 90% lowest, strength 1 about 10% (38) | Reported result | SOURCE-VERIFIED | D-Wave minor embedding page, Chain Strength | Their run, not reproduced. The page names no solver version |
| qu-09 | Answers come with totals and counts (40) | Documentation | SOURCE-VERIFIED | Same page, printed sample sets | none |
| qu-10 | The QUBO to Ising map with its constant (46-50) | Theorem | PROVEN | P1; test on every assignment; dimod code agrees | none |
| qu-11 | A whole chain adds nothing, a broken one 2λ; every lowest state keeps the chain exactly when λ is above half the gap (56-60) | Theorem | PROVEN | P3; test above, at and below; D-Wave transforms.py | One two-qubit chain only |
| qu-12 | Worked example: h, J, constant 7, total 10, threshold 1.25 (62) | Exact numbers | PROVEN | P1, P3; test | none |
| qu-13 | Default chain strength formula; majority vote; one common rescaling factor (64) | Documentation | SOURCE-VERIFIED | chain_strength.py, chain_breaks.py, solver parameters page; test reproduces 2.828 | The code takes the couplings of the model passed in. The page says nothing about QUBO input; the lab says "from the Ising couplings" |
| qu-14 | Lab, guess and labels, "Math calculation" (68-71) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. Map.** Put x_i = (1 + s_i)/2. A linear term Q_ii x_i becomes Q_ii/2 + (Q_ii/2) s_i. A pair term Q_ij x_i x_j becomes (Q_ij/4)(1 + s_i + s_j + s_i s_j). Collect the terms.

**P2. Penalty.** S_m is the sum of the m smallest costs, c(k) the k-th smallest. The lowest answer with exactly k items totals S_k. Let P > c(k) ≥ 0. With j ≥ 1 items too few the total is at least S_(k−j) + Pj², and S_k − S_(k−j) ≤ j c(k) < jP ≤ Pj². With j ≥ 1 too many it is at least S_(k+j) + Pj² > S_k. So only answers with k items are lowest. Let P ≤ c(k). The k − 1 cheapest items total S_(k−1) + P ≤ S_(k−1) + c(k) = S_k, so an answer that breaks the rule is at least as low: strictly lower if P < c(k), tied if P = c(k).

**P3. Chain.** A whole chain has a chain term λ(1 − 1) = 0 and the logical total. A broken one has the term λ(1 + 1) = 2λ on top of its other total B(s). All lowest states are whole exactly when min whole < min B + 2λ.

## Reported results

D-Wave's sampling run (qu-08) is quoted as theirs.

## Source errors and errata

None found. Documentation pages can change. The D-Wave host was listed as blocked and now answers.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL` or `gh api`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| lucas-2014-ising | https://arxiv.org/pdf/1302.5843v3 | arXiv v3 | 200, 330061 | `0dcc99f213558cd297ebfaaf46e094e4b78319a3ec4b175f5c57c778f38e9dae` | arXiv stamp and title | PDF pp. 7, 10 |
| dwave-models | https://docs.dwavequantum.com/en/latest/concepts/models.html | Ocean SDK 9.7.0 docs | 200, 41270 | `a946aca22730182011622530b0d77742e0df02fb5b6cac76dac1fdf518d82a6f` | Page title | Ising, QUBO |
| dwave-embedding-intro | https://docs.dwavequantum.com/en/latest/quantum_research/embedding_intro.html | Ocean SDK 9.7.0 docs | 200, 44024 | `d4d92d896ae1193dbc6c47a9a4b07844f64d7eb8430866cbb934ba876e8cf8b3` | Page title | Chains, Chain Strength |
| dwave-topologies | https://docs.dwavequantum.com/en/latest/quantum_research/topologies.html | live | 200, 52474 | `1a337c382adec1fbb07cfbaaddc58d5f7e1b6efbeef6f0ba96f6131ec6efb8b8` | Page title | Pegasus, Zephyr |
| dwave-solver-parameters | https://docs.dwavequantum.com/en/latest/quantum_research/solver_parameters.html | live | 200, 232599 | `3de45299663dc9a7605a8894ed60abfee99a70966d9a47cd1dc10d72fc4a3f6e` | Page title | auto_scale |
| dwave-transforms | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/transforms.py | 1.37.0 | 200, 28082 | `c66555d7650f7b8fb6408c70fd2cdec146142bf26fcfb01595f842338e1a4dc0` | Path at the tag | embed_bqm, unembed_sampleset |
| dwave-chain-strength | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/chain_strength.py | 1.37.0 | 200, 6494 | `813faf08fe3a6a89f391fae43939d89a185b2444af48cb33014aec006240b958` | Path at the tag | uniform_torque_compensation |
| dwave-chain-breaks | https://github.com/dwavesystems/dwave-system/blob/1.37.0/dwave/embedding/chain_breaks.py | 1.37.0 | 200, 15457 | `6c802c0af70d119929fd47b414e3d2d2071907c3de17a65a0b853ea20b9905be` | Path at the tag | majority_vote |
| dimod-qubo-to-ising | https://github.com/dwavesystems/dimod/blob/0.12.24/dimod/utilities.py | 0.12.24 | 200, 19502 | `e131487405a10449b0ff3467241182494c441bbae1784c34a36683e638db8625` | Path at the tag | qubo_to_ising |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#161](https://github.com/alinademi/quantum-algos/issues/161).
