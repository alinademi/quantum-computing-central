# qiskit: lesson build (#266)

[Issue #266](https://github.com/alinademi/quantum-computing-central/issues/266). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/qiskit.mdx` at commit 831f7c76db7526c55d41f418a97d26e0e60a2243. Sim `src/lib/sims/qiskit.ts`, tests `qiskit.test.ts`.

**Scope:** IBM's open-source SDK: circuits, transpiler, primitives, runtime; v2.0 removed pulse control. **Needs:** hello-quantum (built).

**Model:** The lab routes on the site's own state vector with the plain method (swap the control towards the target), not Qiskit's router. It draws no shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qk-01 | Qiskit is IBM's open-source Python kit: circuits, a transpiler and the primitives Sampler (counts) and Estimator (averages) (3, 16) | Description | SOURCE-VERIFIED | Paper pp. 1-2; primitives guide | none |
| qk-02 | Routing swaps qubits and need not swap them back; the result records where each one ends (6, 18) | Theorem and mechanism | PROVEN | P1; the first listing; `final_index_layout` docstring | none |
| qk-03 | IBM's computers are reached through qiskit-ibm-runtime, now called IBM Quantum Compute, with an account (20, 104) | Description | SOURCE-VERIFIED | The package README (Account setup); the API page title | none |
| qk-04 | Qiskit 2.0 removed the pulse module (20, 106) | Description | SOURCE-VERIFIED | 2.0 release notes: "Qiskit Pulse has been completely removed in this release" | none |
| qk-05 | A swap is three gates that exchange two qubits' states; on real chips each gate adds errors (22) | Theorem and physics | PROVEN | P1; noise is the standard gate error, taught in /learn/noise-channels/ | none |
| qk-06 | First listing and output: CNOT count 1 to 4, final wires [1, 0, 2], equivalent True (59, 64, 65, 66) | Recorded run | SOURCE-VERIFIED | "The run"; a test hashes the listing and checks the count and wires against our simulator | none |
| qk-07 | Second listing: ZZ, XX, YY, ZI averages on the Bell pair are 1, 1, -1, 0 (87, 90) | Theorem and recorded run | PROVEN | P2; test | none |
| qk-08 | Figure 1 shows circuits, the transpiler stages and the Estimator in one software stack (96) | Description | SOURCE-VERIFIED | arXiv:2405.08810v3, Fig. 1, p. 2 | none |
| qk-09 | coupling_map, initial_layout, routing method, optimization level, final_index_layout, and Operator.from_circuit using the layout (98) | Description | SOURCE-VERIFIED | `transpiler.py` lines 116, 150, 177; `layout.py` line 629; `operator.py` line 389 | none |
| qk-10 | Plain method, wires d apart: 3d-2 CNOTs without swapping back, 6d-5 with; the H is not counted (100) | Theorem | PROVEN | P1; test runs every basis input for d = 1 to 4 | none |
| qk-11 | StatevectorEstimator gives an exact result for a circuit of gates only (102) | Description | SOURCE-VERIFIED | `statevector_estimator.py` line 46 | none |
| qk-12 | Install line and versions (31, 108) | Recorded run | SOURCE-VERIFIED | Install guide; "The run" | none |
| qk-13 | Lab rows, Guess, badge and not-shown list (112, 113) | Model output | PROVEN | P1; test | none |

## Proofs

**P1.** A SWAP is three CNOTs and exchanges the states of two wires (on a basis state |a, b>: |a, a+b>, |b, a+b>, |b, a>; by linearity on every state). To bring the control of a CNOT from wire 0 next to wire d takes d-1 swaps along the line, then one CNOT: 3(d-1) + 1 = 3d - 2 CNOTs. Swapping back takes another d-1 swaps: 6d - 5. Without swapping back, the control sits on wire d-1 and each qubit 1 to d-1 has moved down one wire. At d = 2: qubit 0 on wire 1, qubit 1 on wire 0, qubit 2 on wire 2.

**P2.** For (|00> + |11>)/sqrt2: Z on both gives +1 on each term, so <ZZ> = 1. X on both swaps the two terms, so <XX> = 1. Y|0> = i|1> and Y|1> = -i|0>, so Y on both sends |00> to -|11> and |11> to -|00>: <YY> = -1. Z on qubit 0 gives +1 and -1 on the two equal terms: <ZI> = 0.

## The run

Python 3.12.13, qiskit 2.6.3, NumPy 2.5.5, macOS, 24 December 2026, in a virtual environment made once for these builds. The listings were saved as files exactly as on the page and run with `python -I -B <file>`, with all network access denied (`sandbox-exec`, `(deny network*)`).

| File | SHA-256 | Printed |
|---|---|---|
| `transpile.py` (line 39) | `68ed378f0b09b774867e52faa77e6de7de8395ac90c6b53237a5276db5eff7d6` | `1 4`, `[1, 0, 2]`, `True` |
| `estimator.py` (line 74) | `10c5d093b8349fcce8616caeceefaeac1eac92bb67a044986135af5fd1b7a59b` | `[1.0, 1.0, -1.0, 0.0]` |

## What goes out of date

Version, gate counts, wire order (router and seed), method names, the name of the IBM service.

## Source errors and errata

- None found in the parts used.
- The paper (June 2024) is older than version 2.0; the pulse claim rests on the release notes.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`; arXiv PDF by pinned version. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/compiler/transpiler.py | 19903 | `ee2ea88a0b052c79206f2d6bd96a031881fc1cc2028ba2382c714a5df0f09a45` | lines 116, 150, 177 |
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/transpiler/layout.py | 40720 | `8e30d59489694cd1b6e28009149361e9528358d81f780ee1d2d9ef9005fb1934` | line 629 |
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/quantum_info/operators/operator.py | 35037 | `45ccc994f579615a913e5b15264ceb2e674fd5113fe6c682a5ed00bcca3d62b7` | line 389 |
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/primitives/statevector_estimator.py | 7155 | `a108e7ef675ca7602b4cfd70c903ebb952bbd2af99bf515c7791c2b112fa76c4` | line 46 |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0 | 1880368 | `94fa964dbbfb12becfe4ac54c3382b87b884effd774c3a70f0bb6798632c8f82` | pulse removal |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime | 312186 | `dba83656bb1b314cfa1aff56eb3f17633ab98fdf72d23cc924f0683913400cc4` | page title |
| qiskit-docs | https://raw.githubusercontent.com/Qiskit/qiskit-ibm-runtime/main/README.md | 9671 | `da0da44f5819ffe296784f7b6ac7974430fa98453b6fc45e77683c6becb5e9fa` | service and account setup |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/install-qiskit | 398421 | `874ca00b1235557c446baf95bff4c32b822e395daf93769f2749c05437a7a5c1` | install command, virtual environment |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/primitives | 365716 | `2188540afd9e5d2961a83a8e4e18d7056a7ed86e4c5038c9e0f8a0be6d1c66a0` | Sampler and Estimator |
| javadiabhari-2024-qiskit | https://arxiv.org/pdf/2405.08810v3 | 16947706 | `bf5f0f6c168ed97cd2af4dac19e0418571b9356b646a8c8001be942e0d89862d` | pp. 1-2, Fig. 1 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#266](https://github.com/alinademi/quantum-computing-central/issues/266).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
