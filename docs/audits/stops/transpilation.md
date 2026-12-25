# transpilation: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/transpilation.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md).

**Verdict:** every lab step keeps the matrix. Eight P2: rounding noise was shown as a gap, the student text gave the Guess answer, the cost of a SWAP was missing, "generally impractical" had no exact statement, the lab's order was not compared with Qiskit's, the final permutation was only named, there were no worked numbers, and the myth had no reason. One P3. All fixed.

**Scope (curriculum):** placement, routing, translation, optimization, scheduling in an ideal model; real order depends on the target. All present.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| tr-01 | Placing, routing with restore and translating keep the circuit up to one global phase (22, 28) | Lab's 12 settings, noiseless | PROVEN against own matrices | 48 routed steps, state gap 0; native matrix equal up to phase, gap below 1e−12 | P1; Lab | F1 |
| tr-02 | A far CNOT is SWAP, CNOT, SWAP (22) | Line of three | PROVEN | As "the needed route" it would be FALSE: four CNOTs and no SWAP also work | P2 | F3 |
| tr-03 | A SWAP is three CNOTs (missing) | Alternating direction | PROVEN; SOURCE-VERIFIED | All 4 basis states | P2; Li p. 4; Qiskit stages | F3 |
| tr-04 | Real tools may keep a final permutation (22, 28) | No restore | PROVEN | Reading results without the record gives the wrong qubit | P1 | F6 |
| tr-05 | "Searching every layout and route is generally impractical" (28) | Not stated | UNRESOLVED as written; replaced | Exact statement proved: "a placement without SWAP exists" is NP-complete | P3, with the undirected step proved there. Directed Hamiltonian cycle: proved in Erickson, Section 12.11, PDF pp. 20 to 22; the undirected case is only stated on PDF p. 24. Also stated, citing others: Li pp. 1, 4; Sivarajah p. 21; Qiskit stages | F4 |
| tr-06 | A transpiler finds the globally best circuit (5, myth) | Any input | FALSE | SABRE and SabreSwap are heuristic, the latter random | Li p. 5; Qiskit stages | F8 |
| tr-07 | Stages (28) | Qiskit on 2026-12-25 | SOURCE-VERIFIED | Qiskit order: init, layout, routing, translation, optimization, scheduling. The lab cancels first and does not optimize after translation | Qiskit stages | F5 |
| tr-08 | Passes cancel inverses, merge turns, rebuild blocks (28) | Typical | SOURCE-VERIFIED | none broke | Qiskit stages; Sivarajah p. 13 | none |
| tr-09 | Lab counts: operations, depth, CNOTs | See table | PROVEN against own numbers | All settings | Lab | F2, F7 |
| tr-10 | New: the Guess, 7 CNOTs for the routed far CNOT | Lab's route, SWAP as 3 CNOTs | PROVEN | 3 + 1 + 3 | P2 | F2 |

## Proofs

**P1.** Let the site permutations at the start and end be P_in and P_out. Site state at the start is P_in ψ. The compiled circuit must give P_out U ψ for all ψ, up to one phase, so V P_in = e^(iα) P_out U. With P_out = P_in it is the same matrix in the site order. If P_out differs, a result read from site s belongs to the qubit that P_out sends to s.

**P2.** (a, b) → (a, a⊕b) → (b, a⊕b) → (b, a). For the far CNOT with sites 0, 1, 2: (a,b,c) → (a,a⊕b,c) → (a,a⊕b,a⊕b⊕c) → (a,b,a⊕b⊕c) → (a,b,a⊕c). Both hold for all bits, so for all states by linearity.

**P3.** In NP: a placement is checked gate by gate. Hard: for a graph G with n ≥ 3 sites, links in both directions, take the circuit CNOT(0,1), …, CNOT(n−1,0) on n qubits. A placement puts one qubit on each site. No SWAP is needed exactly if each neighboring pair of the ring sits on a link, that is, if the ring is a closed tour through all sites of G. That is the undirected Hamiltonian cycle problem, NP-hard by P4. A method for the fewest SWAPs would tell if zero is enough, so it is NP-hard. Attack: all 1,096 labeled graphs on 3, 4 and 5 sites, a placement search against a separate path search for the tour: they agree on every graph.

**P4.** The undirected Hamiltonian cycle problem is NP-hard. Erickson, Section 12.11 (PDF pp. 20 to 22), proves this for directed graphs. Take a directed graph D with at least two vertices and no arc from a vertex to itself. Build an undirected graph H: each vertex v becomes a path v_in, v_mid, v_out with two edges, and each arc u→v becomes the edge between u_out and v_in. H has 3 times as many vertices, so building it is fast.
A tour of D gives a tour of H: replace each v by v_in, v_mid, v_out, and each arc by its edge. Now take a tour of H. v_mid has only two neighbors, v_in and v_out, so the tour passes the three in a row. Walk the tour so that one vertex is passed as in, mid, out. From v_out the walk cannot go back to v_mid, and the only other neighbors of v_out are vertices w_in, with an arc v→w. At w_in one tour neighbor is v_out and the other must be w_mid, so the walk goes on to w_mid and w_out. So every vertex is passed as in, mid, out, and the arcs used, in this order, are a tour of D. So D has a tour exactly if H has one.
Attack: all 4,164 directed graphs on 2, 3 and 4 labeled vertices, a search over orders in D against a path search in H with 6, 9 and 12 vertices. They agree on every graph; 1,210 have a tour.

## Lab comparison

Own Python against the lab output, 12 settings:

| Cancel | Placement | Native operations | Native depth | CNOTs with SWAP as 3 |
|---|---|---|---|---|
| Yes | q0 q1 q2 | 52 | 31 | 7 |
| Yes | q0 q2 q1 | 10 | 7 | 1 |
| No | q0 q1 q2 | 66 | 42 | 9 |
| No | q0 q2 q1 | 24 | 21 | 3 |

After the fixes, all states and drawings are the same as before. The browser: 12 settings, 120 steps, all texts as in the lab file, no console error. Planted changes in the lab file: 153 tried, 12 not caught. Over all settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 pseudo-random), these 12 changed no text, number or draw.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Copies are kept outside Git.

| Key | URL and version | SHA-256 | Places opened |
|---|---|---|---|
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages | 519f583a67aee955dba7bbb0e58234f78fa6d919acef0abeb61ba622e346e752 | All six stages |
| li-2019-sabre | https://arxiv.org/pdf/1809.02573v2 | c19502a06c680ceb4fa56bded6065596e4a49ec439c84aebfb3256e0490f9baa | PDF pp. 1, 4, 5, 6; Section IV.B, Algorithm 1 |
| sivarajah-2020-tket | https://arxiv.org/pdf/2003.10611v2 | 15bc29ac7b92d87c8252884252d18c53555fd19ae214d0fab402f61de83f753c | PDF pp. 13, 19, 21; Sections 5 and 7 |
| erickson-2019-algorithms (inline link) | https://jeffe.cs.illinois.edu/teaching/algorithms/book/12-nphard.pdf, 1st edition, June 2019, CC BY 4.0 | bda16393fa1bde29351dd1d483b496bf76fd39bedf3349431456cd1999f14925 | PDF pp. 20 to 24, printed 398 to 402, Section 12.11. PDF pp. 20 to 22: proof for directed graphs. PDF p. 24: the undirected case is stated and its reduction is left to the reader; P4 proves it |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lab, last step | "Native phase-adjusted matrix gap ≈ 3.00 × 10⁻¹⁵": rounding shown as a gap | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |
| F2 | P2 | line 22, Guess | The text said that this placement "avoids both swaps", the Guess answer | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b: new Guess on CNOTs |
| F3 | P2 | line 22 | SWAP = 3 CNOTs never said; the lab's route is not the cheapest | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |
| F4 | P2 | line 28 | tr-05 | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b; source in 991371478dede21a85efeb9d0bf9d2bcd46edd2a |
| F5 | P2 | line 28 | The lab's order differs from Qiskit's, not said | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |
| F6 | P2 | lines 22, 28 | No rule for the final permutation | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b, 482a17689f4a03869752c5508085e81cdf9d3a62 |
| F7 | P2 | line 22 | No worked example with numbers | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |
| F8 | P2 | line 6 | The myth had no reason | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |
| F9 | P3 | links | Li and Sivarajah opened at abstract pages | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |

## Not checked

- Qiskit and tket were not run; their behavior is taken from the pages above.
- The NP-completeness proofs cited inside Li et al. and Sivarajah et al.; P3 replaces them.
- Shared files (`gate-lab.ts`, `quantum.ts`, `draw.ts`) only through this lab. They were not changed.
- Screen readers by hand: tracked in #587.

## Changed claims, 2026-12-25, revision 991371478dede21a85efeb9d0bf9d2bcd46edd2a

| Claim | New wording, in short | Evidence |
|---|---|---|
| tr-02, tr-03 | SWAP is three CNOTs; the lab's route is legal, not cheapest; the four-CNOT route | P2 |
| tr-04 | V = e^(iα) P_out U P_in⁻¹ on the same number of sites; record P_out | P1 |
| tr-05 | A placement without SWAP is NP-complete to find; fewest SWAPs is NP-hard | P3 |
| tr-06 | Rules of thumb; Qiskit's router makes random choices | Qiskit stages; Li p. 5 |
| tr-07 | Qiskit's stage order as of 25 December 2026, tket's typical flow | Qiskit stages; Sivarajah p. 13 |
| tr-10 | New Guess, answer 7 | P2 |

## Changed claims, 2026-12-25, revision dc61d07cc1d8ae0f6b48865bdb66213a8ee27bea

| New or changed claim | Status | Evidence |
|---|---|---|
| Engineer: a universal native set makes translation possible for every gate, up to a global phase (P3) | PROVEN | The universal lesson; ledger of native-gates, ng-06 |
| tr-05: the step from directed to undirected graphs was called proved by the source, which only states it (P2). The page text did not change | PROVEN | P4 |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: the placement question against closed tours on 1,096 graphs, and the step from directed to undirected graphs on 4,164 small graphs and 3,000 larger random ones.
