# circuit-cost: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/circuit-cost.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md).

**Verdict:** no false formula. Seven P2: the lab opened on the answer of the Guess, the depth claim had no proof, T and its cost were unexplained and undated, no counterexample to the myth, no full worked example, depth and time had no numbers, and lab words were not explained for kids. One P3. All fixed.

**Scope (curriculum):** width, layers of gates on disjoint wires in order, CNOT and T/T† counts; depth is not physical time. All present.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cc-01 | Width is all allocated wires, helpers included (22, 28) | Definition | SOURCE-VERIFIED | Qiskit's `width` also adds classical bits, so the convention must be named | Qiskit API page | F6 |
| cc-02 | Greedy earliest layers reach the smallest depth (28) | Fixed list, nonempty wire sets, unit layers | PROVEN | 1,500 random circuits: greedy = longest chain = brute-force minimum. Empty circuit 0; one wire = gate count; far wires share a layer | P1; Watrous, circuit size and depth | F2 |
| cc-03 | Depth equals the total gate count (5, myth) | Any circuit | FALSE | H on each of two wires: 2 gates, depth 1 | Count | F4 |
| cc-04 | A serial schedule may have more layers; width and gate count stay (22, 28) | Same list | PROVEN | Lab circuits: 5, 4, 5 serial layers against depth 3, 4, 3 | Hand count | none |
| cc-05 | A rewrite can change depth (28) | Same unitary | PROVEN | CNOT twice: depth 2, or nothing | CNOT is its own inverse | none |
| cc-06 | T count and T depth measure expensive magic-state resources "in many fault-tolerant architectures" (28) | Error-corrected machine | SOURCE-VERIFIED for a dated model only | The gap is not fixed: a 2024 preprint estimates a T state at roughly the physical gate count of one lattice surgery CNOT of equivalent reliability, down to logical error rates of 2 · 10⁻⁹ at 10⁻³ uniform depolarizing circuit noise and 4 · 10⁻¹¹ at 5 · 10⁻⁴ | Amy et al. p. 7; Gidney et al. p. 1 | F3 |
| cc-07 | Earliest layers need not give the fewest T layers (28) | Fixed list | PROVEN | T on q0; H, T on q1: greedy 2 T layers, delayed 1, depth 2 both ways | P2 | F2: no example |
| cc-08 | Fewer layers do not always mean less time (16, 22) | Gates with different times | PROVEN | Two CNOTs of 10 units: depth 2, time 20. Five T of 1 unit: depth 5, time 5 | Arithmetic | F5 |
| cc-09 | Lab: width, depth, layers, gate, CNOT, T counts, T layers | 3 circuits, 2 schedules | PROVEN against hand values | All 6 settings match | Lab | F1, F7, F8 |
| cc-10 | New: the Guess, three CNOTs on one pair and T, T† on a third wire need 3 layers | Order on each wire kept | PROVEN | Every legal schedule tried by the test: none below 3 | P1 | F1 |

## Proofs

**P1.** The greedy layer of a gate is 1 plus the last layer used on any of its wires. So two gates that share a wire keep their order: the schedule is legal. A gate in greedy layer k > 1 shares a wire with an earlier gate in layer k − 1. Go back until layer 1: a chain of k gates, each sharing a wire with the next. Layers must strictly grow along a chain in every legal schedule, so gate k is never earlier than layer k. The last greedy layer is therefore the minimum, and equals the longest chain.

**P2.** Greedy puts T(q0) in layer 1, H(q1) in 1, T(q1) in 2: T in two layers. Put T(q0) in layer 2: still legal, one T layer, last layer 2.

## Lab comparison

Own Python (no import from the site) against the lab output: 6 settings, all rows equal. The browser showed the same six rows. Depth 3, 4, 3; serial layers 5, 4, 5. Planted changes in the lab file: 84 tried, 9 not caught. Of these, 4 are in the old `guess` export, which no page uses now, and 5 changed no text, control or circuit over the 6 settings. In the new Guess file 8 were tried and 1 was not caught; it changed nothing shown.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Copies are kept outside Git.

| Key | URL and version | SHA-256 | Places opened |
|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost | 3d18d2b282686de7a42840a5ef9863ce91b69c8201c6f4b2a7749fdeb5ba1dd8 | Circuit size and depth; Assigning costs to different gates |
| qiskit-docs (inline link) | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit | 323a52321097d55132da0a23f33be89ed2034e3f3709d05626510a30dca837e0 | `depth`, `width` |
| amy-2013-mitm | https://arxiv.org/pdf/1206.0758v3 | b9224111682cd16035c7658be05e1b47004bc1123ca74eca113f6016b6e2b3ea | PDF p. 7, Section 3.1 |
| Gidney, Shutty, Jones 2024 (inline link) | https://arxiv.org/pdf/2409.17595v1, preprint | e29b4dce5dc71f492abde2620e6d77910e053d8113683f1036567e642f0ac5f0 | PDF p. 1, abstract |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lab start, Guess | The opening readout showed Depth 3 and 3 layers for the very circuit of the Guess (answer 3) | 6fe879eb5403a39c3fe833654ac26f1ff40055eb: new Guess on another circuit, in its own file |
| F2 | P2 | line 28 | The depth rule was stated without proof, the T-layer remark without an example | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F3 | P2 | lines 22, 28 | T and "magic-state resources" not explained, cost not dated or sourced | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F4 | P2 | line 6 | The myth had no counterexample | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F5 | P2 | line 22 | No full worked example; no numbers for depth against time | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F6 | P2 | line 28 | Barriers and classical bits: other tools count differently, not said | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F7 | P2 | line 16 | Lab words (layer, T, CNOT) not explained at the kid level | 6fe879eb5403a39c3fe833654ac26f1ff40055eb |
| F8 | P3 | `CircuitSchedule.astro` | Names of q1 and q2 were drawn too pale; C and X in the drawing were not explained | e5f17b7d19251dd4e63bf4361022698cde6f41d1 |

## Not checked

- Fan-out or parity in logarithmic depth: outside the curriculum scope, not on the page.
- The simulations behind the 2024 preprint: reported as its estimate only.
- Screen readers by hand: tracked in #587.

## Changed claims, 2026-12-25, revision e5f17b7d19251dd4e63bf4361022698cde6f41d1

| Claim | New wording, in short | Evidence |
|---|---|---|
| cc-02, cc-07 | Definition of depth, proof that greedy reaches it, T-layer example | P1, P2 |
| cc-06 | T cost as of 2013 in the Steane and surface codes, and the 2024 estimate | Amy et al. p. 7; Gidney et al. p. 1 |
| cc-01 | Qiskit leaves out barriers in depth by default and adds classical bits to width, as of 25 December 2026 | Qiskit API page |
| cc-08 | CNOT 10 units, T 1 unit: depth 2 takes 20, depth 5 takes 5 | Arithmetic |
| cc-10 | New Guess, answer 3 | P1 |

## Changed claims, 2026-12-25, revision b3e7901ebf35e97b652d2d70b61aa234d1cf509e

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| T depth is the number of layers with T or T† in the chosen schedule. It was called the smallest such number, against clifford-t | SOURCE-VERIFIED | Dalzell et al. 2310.03011v2, PDF p. 354 (printed the same): T depth 2, "since only 2 of the 6 layers contain T gates" |
| The greedy schedule does not always have the smallest T depth | PROVEN | P2 |

## Changed claims, 2026-12-25, revision 8f108c3f3a9cb796ddaf41ccb6998d34064e68f0

| New or changed claim | Status | Evidence |
|---|---|---|
| cc-06: the 2024 estimate compares with one error-corrected (lattice surgery) CNOT of the same reliability, and holds down to a logical error of about 2 · 10⁻⁹ at noise 10⁻³ and 4 · 10⁻¹¹ at 5 · 10⁻⁴. The first wording, "about as many physical gates as one CNOT", dropped these conditions (P2) | SOURCE-VERIFIED | Gidney, Shutty and Jones v1, PDF p. 1, abstract. It agrees with the magic-states lesson |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried: the schedule proof and the counterexample, with separate code. The 2013 and 2024 sources on the cost of T were read again.
