# simulators: lesson build (#155)

[Issue #155](https://github.com/alinademi/quantum-algos/issues/155). Writer evidence for a new lesson. Audited 2026-12-24 at commit fd6c408f9f6f681bed6c5c1109aa9f2fb098751d. Line numbers refer to `src/content/stops/simulators.mdx` at that commit. Sim `src/lib/sims/simulators.ts`, tests `simulators.test.ts`.

**Scope:** why memory doubles with each qubit, so storing every amplitude stops near 30 qubits on a laptop and near 50 on the largest supercomputers. The curriculum row said "normal computers stop near 50 qubits", which was wrong for a normal computer, and is changed here. **Needs:** multi-qubit (built). The memory lab and the structured descriptions stay in classical-simulation.

**Model:** a list of 2^n amplitudes at 16 bytes each and one-qubit gates that update it in pairs, qubit 0 the rightmost bit. No buffers, operating system, compression or run time.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| si-01 | A simulator works out what a circuit does; the plain kind keeps one amplitude for each bit pattern (3, 16, 26) | Definition | SOURCE-VERIFIED | De Raedt et al. 2025 p. 2 | Kid text is the writer's plain words |
| si-02 | One more qubit doubles the list; twice the memory holds one more qubit (5-6) | Theorem | PROVEN | P1; tests | none |
| si-03 | A one-qubit gate updates 2^(n-1) pairs (26) | Theorem | PROVEN and SOURCE-VERIFIED | P2; tests; De Raedt et al. 2025 p. 2 | none |
| si-04 | 30, 40, 45, 50 qubits: 16 GiB, 16 TiB, 512 TiB, 16 PiB in double precision (28-34) | Exact numbers | PROVEN | P1; tests | 30 qubits fill a 16 GiB laptop with the list alone |
| si-05 | 2017: 45 qubits, 0.5 petabytes, 8,192 nodes (37) | Record | SOURCE-VERIFIED | Häner and Steiger p. 1 | Their rounding of 2^49 bytes |
| si-06 | 2018: 45 in double precision, 48 at 2 bytes per amplitude (38) | Record | SOURCE-VERIFIED | De Raedt et al. 2019 pp. 1-2 | none |
| si-07 | 2025: 50 at 2 bytes per amplitude, precision lost in general but not for the timed circuits; 47 in double precision (39) | Record | SOURCE-VERIFIED | De Raedt et al. 2025 pp. 5, 8 | Latest found on 2026-12-24 by arXiv search |
| si-08 | In 2018 Preskill called 50 qubits beyond brute force (41) | History | SOURCE-VERIFIED | Preskill p. 5 | none |
| si-09 | Full lists stop near 30 on a laptop (16 bytes) and near 50 on supercomputers (2 bytes) (43) | Consequence | PROVEN and SOURCE-VERIFIED | P1; si-07 | Not a limit for every circuit, said so |
| si-10 | State vector 16·2^n bytes; density matrix 16·4^n, the size of 2n qubits (51-52) | Exact | PROVEN | P1; 4^n = 2^(2n) | none |
| si-11 | Stabilizer: n(2n+1) bits describe the state, the faster method keeps about twice that (53) | Source statement | SOURCE-VERIFIED | Aaronson and Gottesman pp. 3, 4 | Only Clifford circuits from all zeros |
| si-12 | Tensor network: at most T^O(1) exp[O(w)] time by one method (54) | Upper bound | SOURCE-VERIFIED | Markov and Shi p. 3, Theorem 1.1 | Not a lower bound |
| si-13 | Matrix product state: about (2D²+D)n numbers; D up to 2^(n/2) (55) | Source statement | SOURCE-VERIFIED | Vidal pp. 2, 4 | D is his χ |
| si-14 | Decision diagram: small for repeating states; worst case 2^n nodes, about twice the plain list (56) | Source statement | SOURCE-VERIFIED | Zulehner and Wille p. 9 | none |
| si-15 | 49 qubits, depth 27, all amplitudes with just over 4.5 TB against 8 PB (58) | Experiment | SOURCE-VERIFIED | Pednault et al. p. 2 | 2017 classical computation |
| si-16 | A gate can change every number; some gates move data between chips, 16,384 GiB in a 40-qubit example (60) | Source statement | SOURCE-VERIFIED | De Raedt et al. 2025 p. 2 | none |
| si-17 | Lab: 1 to 50 qubits, H, X or Z, pairs listed up to 4 qubits, "Math calculation" (64-67) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. The list.** n qubits have 2^n bit patterns, so a state vector has 2^n amplitudes; 2^(n+1) = 2·2^n. At 16 bytes each it takes 2^(n+4) bytes: n = 30 gives 2^34 = 16 GiB, n = 50 gives 2^54 = 16 PiB.

**P2. Pairs.** A gate on qubit k is I ⊗ … ⊗ G ⊗ … ⊗ I. It maps a basis state only to basis states that agree on every other bit. So it acts on each pair of places i and i + 2^k, where bit k of i is 0, by the 2 × 2 matrix G. There are 2^(n-1) such pairs and they cover every place once. The tests compare this with the full matrix for up to 5 qubits.

## Reported results

The records and the Pednault computation are their authors' reports and were not repeated here.

## Source errors and errata

None found in the parts used. Journal versions were not compared with the arXiv versions read. Preskill's 2018 sentence was true when written and is dated on the page.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| deraedt-2025-juqcs50 | https://arxiv.org/pdf/2511.03359v3 | v3 | 200, 815449 | `1f722d712cf93820a52af6eff781607867a1eba65a690f6fc1bb63d0387677a2` | Title and authors | PDF pp. 1-2, 5, 8 |
| haner-2017-45qubit | https://arxiv.org/pdf/1704.01127v2 | v2 | 200, 901276 | `2df4bd25e179f3136fce55aea1b7565a0cc86706c57b07811a26cabb19ede951` | Title and authors | PDF p. 1 |
| deraedt-2019-simulator | https://arxiv.org/pdf/1805.04708v2 | v2 | 200, 331050 | `b4c04b9bf7df054e713e3a7e0aa395eb3971a0aaa50ea0807e3ff6120fddcaa5` | Title and authors | PDF pp. 1-2 |
| preskill-nisq | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/ | published | 200, 474551 | `06fd0388985b6b9903ba585b07fb145b9ffe43a53f4e723f85e43fab93843d3b` | Title and authors | PDF pp. 4-5, Section 4.1 |
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | v5 | 200, 314174 | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | Title and authors | PDF pp. 1, 3-4 |
| markov-2008-tensor | https://arxiv.org/pdf/quant-ph/0511069v7 | v7 | 200, 245766 | `026852e582f63832e83599b700a070f56350af0da3a0c4460eec7736915f4f50` | Title and authors | PDF pp. 1, 3 |
| vidal-2003-simulation | https://arxiv.org/pdf/quant-ph/0301063v2 | v2 | 200, 131943 | `2ca9960857b61c588c27e6c1f317b054306e374974295da4f5d1bf5590482e6b` | Title and authors | PDF pp. 1-4 |
| zulehner-2017-dd | https://arxiv.org/pdf/1707.00865v3 | v3 | 200, 3300258 | `573c6644b6db958a194680dcd9785b268eb9e03e66a8a947e26e82294ca5abca` | Title and authors | PDF pp. 1, 9 |
| pednault-2017-deferral | https://arxiv.org/pdf/1710.05867v4 | v4 | 200, 1637762 | `26a5d1c12fd5869553caee59ebae90ba5f3b5ebe5311872fb68b6fed995e4043` | Title and authors | PDF pp. 1-3 |
| ibm-course-business | https://quantum.cloud.ibm.com/learning/en/courses/quantum-business-foundations/how-to-become-quantum-ready | live | 200, 421778 | `b5f1677f9ec00418caa27963fd07ec25def7b6f90b688333a5c9c274cba68bca` | Title and authors | Reading pick: Simulators |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#155](https://github.com/alinademi/quantum-algos/issues/155).
