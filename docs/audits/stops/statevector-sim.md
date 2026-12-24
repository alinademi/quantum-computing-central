# statevector-sim: lesson build (#231)

[Issue #231](https://github.com/alinademi/quantum-computing-central/issues/231). Writer evidence for a new lesson. Audited 2026-12-24 at commit f4e37f7bbb09a69ddaad236abcf89e908a8e77bf. Line numbers refer to `src/content/stops/statevector-sim.mdx` at that commit.

**Scope:** store all 2^n amplitudes and apply gates as matrix steps; exact but hungry for memory. This lesson covers how the list is run: pairs and groups, gate fusion, rounding, splitting across machines and drawing shots. The memory limit by qubit count and the other methods are in [simulators](simulators.md), which the page links.

**Model:** three qubits, three fixed gate sets, run one gate at a time and as one fused block. A k-qubit block is applied as a dense matrix: 2^3 times 2^k complex multiplications. No cheaper handling of CNOT, no memory speed, cache or run time.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sv-01 | n qubits: a list of 2^n complex amplitudes; a gate changes them a few at a time (3, 16, 32, 44) | Definition | SOURCE-VERIFIED | De Raedt et al. 2019 pp. 2-3 | none |
| sv-02 | A one-qubit gate works on pairs, a two-qubit gate on groups of four (18, 32) | Theorem | PROVEN and SOURCE-VERIFIED | P1; De Raedt et al. 2019 pp. 3, 7 | none |
| sv-03 | Each added qubit doubles the memory and the work of one gate (22, 32) | Theorem | PROVEN | P1 | For a gate of fixed size |
| sv-04 | The list gives every chance; an ideal circuit measured at the end needs one run for any number of shots (6, 20, 52) | Theorem | PROVEN and SOURCE-VERIFIED | P2; Aer page, statevector method | Said only for no noise and end measurements |
| sv-05 | Noise or a measurement in the middle can force a new run per shot (6, 52) | Source statement and consequence | SOURCE-VERIFIED | Aer page; P2 | "Can", not "must" |
| sv-06 | A density matrix handles noise in one table of 4^n entries (6, 52) | Exact | PROVEN and SOURCE-VERIFIED | 2^n times 2^n; Aer page, density_matrix method | Owned by the density-matrix lesson, linked |
| sv-07 | Worked example: (1,0,0,0), H, CNOT gives (0.707, 0, 0, 0.707) (34) | Exact numbers | PROVEN | P3 | none |
| sv-08 | A k-qubit gate is 2^(n-k) matrix-vector products of size 2^k, in place: 2^n 2^k complex multiplications with dense blocks (44) | Theorem | PROVEN and SOURCE-VERIFIED | P4; Häner and Steiger p. 3 | none |
| sv-09 | CNOT only moves numbers and can be treated more cheaply (44) | Theorem and source statement | PROVEN and SOURCE-VERIFIED | It is a permutation matrix; De Raedt et al. 2019 p. 7 | none |
| sv-10 | Fusion means fewer passes; it does not always reduce the multiplications (24, 36, 46) | Theorem | PROVEN | P5; tests | none |
| sv-11 | A bigger block can take almost as long as a small one when memory is the limit (36) | Source statement | SOURCE-VERIFIED | Häner and Steiger p. 4 | Theirs, for memory-bound kernels |
| sv-12 | For a one-qubit gate, memory speed is the limit on most systems (46) | Source statement | SOURCE-VERIFIED | Häner and Steiger p. 3 | 2017 hardware |
| sv-13 | Aer 0.18.4: fusion on by default; statevector blocks up to 5 qubits from 14 qubits (46) | Product setting | SOURCE-VERIFIED | Aer page, fusion table | Version named |
| sv-14 | Exact apart from rounding; 16 bytes per amplitude in double precision, 8 in single (16, 38, 48) | Definition and exact | PROVEN | Two 8-byte or two 4-byte numbers | none |
| sv-15 | A 2-byte code: one byte for size, one for angle, 256 steps each; a factor of 8 less memory; not exact in general (48) | Source statement | SOURCE-VERIFIED | De Raedt et al. 2019 pp. 5, 8; De Raedt et al. 2025 p. 5 | none |
| sv-16 | Splitting across machines needs data exchange; one 42-qubit depth-25 circuit needed two swaps (50) | Source statement | SOURCE-VERIFIED | Häner and Steiger p. 6 | Their circuit and method |
| sv-17 | 2017: 45 qubits, 569 gates, depth 25, double precision, 8,192 nodes, 0.5 PB, 552.61 s (56) | Record | SOURCE-VERIFIED | Häner and Steiger p. 8, Table 2; Crossref 10.1145/3126908.3126947 | Venue from Crossref; arXiv v2 read |
| sv-18 | 2018: 48 qubits at 2 bytes, two 48-gate circuits, qubit averages equal to the exact ones (57) | Record | SOURCE-VERIFIED | De Raedt et al. 2019 pp. 7-8, Tables 2 and 3 | Gate counts: 48, and 1 + 47 |
| sv-19 | November 2025: 50 qubits at 2 bytes, Hadamard circuit, 55 gate operations with the measurement, 340 s, depth not stated (58) | Record | SOURCE-VERIFIED | De Raedt et al. 2025 p. 9 and p. 17, Table A.6 | Preprint; depth not given by the authors |
| sv-20 | Lab counts: 3 trips; 48, 48, 80 multiplications apart; 16, 64, 64 fused; same final list (62-65) | Model output | PROVEN | P4, P5; tests; browser pass | none |

## Proofs

**P1. Pairs and groups.** A gate on k of the n qubits is the identity on the other n-k. So it maps a basis state only to basis states with the same other bits. Fix those bits: the 2^k places that remain form one group, and there are 2^(n-k) groups. k = 1 gives pairs, k = 2 gives fours. One more qubit doubles the number of groups for the same gate.

**P2. Shots.** With only unitary gates and measurement of every qubit at the end, the final state is fixed, and the Born rule gives outcome x the chance |a_x|^2. Shots are independent draws from that fixed list, so one run is enough. A measurement in the middle has a random result, and the later state depends on it; noise modelled by random errors changes the gates from shot to shot. Both can make the final state differ between shots. (Some such circuits can be rewritten to need one run, so the page says "can".)

**P3. Worked example.** H on the right qubit takes (1,0) on the pair (00, 01) to (1,1)/sqrt 2 and leaves the pair (10, 11) at zero. CNOT controlled by the right qubit swaps places 01 and 11, giving (1,0,0,1)/sqrt 2.

**P4. Work.** Each of the 2^(n-k) products of a dense 2^k by 2^k matrix with a vector takes 4^k complex multiplications: 2^(n-k) 4^k = 2^n 2^k.

**P5. Fusion.** m gates applied one by one read and write the list m times; their product applied once does so once, and matrix multiplication is associative, so the final list is the same. Three one-qubit gates cost 3 * 2^n * 2 = 6 * 2^n. On one qubit their product is 2 by 2: 2 * 2^n, less. On three qubits the block is 8 by 8: 8 * 2^n, more. Building the block is not counted.

## Reported results

The three large runs and the two-swap schedule are their authors' reports and were not repeated here. No simulator such as Aer was run; its settings are read from its documentation.

## Source errors and errata

None found in the parts used. The journal and proceedings versions were not compared with the arXiv versions read.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| haner-2017-45qubit | https://arxiv.org/pdf/1704.01127v2 | v2 | 200, 901276 | `2df4bd25e179f3136fce55aea1b7565a0cc86706c57b07811a26cabb19ede951` | Title and authors; Crossref record | PDF pp. 1-4, 6-8 |
| deraedt-2019-simulator | https://arxiv.org/pdf/1805.04708v2 | v2 | 200, 331050 | `b4c04b9bf7df054e713e3a7e0aa395eb3971a0aaa50ea0807e3ff6120fddcaa5` | Title and authors | PDF pp. 2-3, 5, 7-8 |
| deraedt-2025-juqcs50 | https://arxiv.org/pdf/2511.03359v3 | v3 | 200, 815449 | `1f722d712cf93820a52af6eff781607867a1eba65a690f6fc1bb63d0387677a2` | Title and authors | PDF pp. 1, 5, 9, 12, 17-18 |
| qiskit-aer-simulator | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html | Qiskit Aer 0.18.4 | 200, 98125 | `f1e332fbbb5b8dd09ff45bf18310f21b8d49ca83ed1c8b5259c25360ad8b4bd0` | Page title | Method list, fusion options |

## Checks

Given/When/Then tests in `src/lib/sims/statevector-sim.test.ts`: the three final lists against hand calculations; fused against gate-by-gate from all eight starts, and for a pair of gates whose order matters; the multiplication counts; bad input; the guess. Multiplying the block in the wrong order made the order test fail, and it was restored.

Not checked: GPU speeds, noise models, Cirq and qsim, and any run of a real simulator.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#231](https://github.com/alinademi/quantum-computing-central/issues/231).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
