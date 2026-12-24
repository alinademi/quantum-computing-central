# gpu-sim: lesson build (#276)

[Issue #276](https://github.com/alinademi/quantum-computing-central/issues/276). Writer evidence for a new lesson. Audited 2026-12-24 at commit b833555799a9f7b926a73f60b4b5af1d291e9164. Line numbers refer to `src/content/stops/gpu-sim.mdx` at that commit.

**Scope:** Speeding simulators with GPUs and clusters (cuQuantum, qsim).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| gs-01 | Large simulators split 2^n amplitudes over devices; local gates need no data; some device-qubit gates do (description, answer, kid, student) | Definition and theorem | PROVEN (P1); SOURCE-VERIFIED | P1; Haner and Steiger p. 5 | none |
| gs-02 | Memory: 16 or 8 bytes an amplitude, 2^(n-k) on each of 2^k devices; one more qubit doubles the list, so twice the devices hold one more qubit (myth) | Arithmetic | PROVEN (P1) | P1; test against qsim hardware guide and Willsch p. 2 | only the list is counted, said on page and lab |
| gs-03 | A gate on a qubit inside a device and a diagonal gate need nothing sent; a flip of a device qubit can be done by renaming devices | Theorem | PROVEN (P2); test | P2; test | none |
| gs-04 | In the swap scheme one device qubit costs half a piece; m at once in one all-to-all cost 1 - 2^-m, in equal parts | Theorem | PROVEN (P3); test | P3; Haner and Steiger p. 5 | said to be what this scheme sends, not a minimum |
| gs-05 | The scheme without swapping takes two exchanges of half the piece per gate | Report | SOURCE-VERIFIED, reported | Haner and Steiger p. 5 | their description of another work |
| gs-06 | qsim: full state-vector simulator in C++, gate fusion, vector instructions, threads; 8 2^N bytes; 32 qubits on one 40 GB GPU, 36 on eight of 80 GB; cuQuantum Appliance for several GPUs; 40 qubits on a 90-core workstation (8.8 TB by the rule) | Vendor statement | SOURCE-VERIFIED, named as vendor | qsim overview and hardware guide (updated 2026-10-21), read 2026-12-24 | no speed claim quoted |
| gs-07 | cuQuantum: cuStateVec for state vectors from one GPU to many computers; cuTensorNet for tensor networks | Vendor statement | SOURCE-VERIFIED | NVIDIA documentation, version 26.12.0, read 2026-12-24 | none |
| gs-08 | April 2017: 45 qubits, double precision, 8,192 nodes, random circuit of depth 25 | Run | SOURCE-VERIFIED | Haner and Steiger p. 8; date from the v1 stamp (4 April 2017) | none |
| gs-09 | February 2021: 42 qubits, double precision, 2,048 A100 GPUs, Hadamard on every qubit 11 times; 149.4 s total, 122.1 s communication, both divided by 1.31 | Run | SOURCE-VERIFIED | Willsch and others pp. 3-5, Table I | precision follows from their memory figures (2,048 x 8 GiB for 40 qubits, 31 local qubits on 40 GiB); the share of communication is said to be this benchmark only |
| gs-10 | November 2025: 50 qubits, 16,384 GH200, 2 bytes an amplitude, Hadamard gates then measurement; loses precision in general, not for these gates | Run | SOURCE-VERIFIED | De Raedt and others pp. 5, 9; date from the v1 stamp (5 November 2025) | none |
| gs-11 | Lab, guess (half, in the swap scheme), badge Math calculation, three picks | Model output | PROVEN | tests | time is arithmetic at a supposed speed, said on page |

## Proofs

**P1.** A list for n qubits has 2^n entries. Number them by n bits. Give each of 2^k devices the entries with one value of the top k bits: 2^(n-k) each. A gate on a qubit among the low n-k bits combines entries whose indices differ only in that bit, so both sit on one device. Adding one qubit doubles 2^n, so the same piece size needs twice the devices. 1 GB is 10^9 bytes.

**P2.** A diagonal gate sends entry i to a multiple of itself, so nothing moves. X on a device bit sends entry i to i with that bit flipped: every entry of one device goes to one other device, in the same order, so renaming the two devices gives the same state with nothing sent.

**P3.** Swap m device bits with m low bits. Entry (device d, low value j of the swapped bits, rest r) goes to (device with those m bits equal to j, low value equal to the old m device bits, rest r). It stays on d only when j equals the m bits of d: 1 of 2^m values, each holding the same number of entries. So the share sent is 1 - 2^-m, and each of the other 2^m - 1 devices of the group gets 2^-m of the piece. For m = 1 this is half.

## Source errors and errata

None found.

## Registry changes

Added willsch-2022-juqcsg (DOI checked at Crossref) and cuquantum-docs. The PennyLane pick is replaced by the cuStateVec documentation and the Haner and Steiger page, since the Scope names cuQuantum and qsim.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| haner-2017-45qubit | https://arxiv.org/pdf/1704.01127v2 | 901276 | `2df4bd25e179f3136fce55aea1b7565a0cc86706c57b07811a26cabb19ede951` | 5, 6, 8 |
| willsch-2022-juqcsg | https://arxiv.org/pdf/2104.03293v2 | 1665322 | `09d5ec2245cec41671be5cd7b4e31f02fc4de9437fcc3a3f441b29b7c1525728` | 2-5 |
| deraedt-2025-juqcs50 | https://arxiv.org/pdf/2511.03359v3 | 815449 | `1f722d712cf93820a52af6eff781607867a1eba65a690f6fc1bb63d0387677a2` | 5, 7, 9, 17 |
| qsim-docs | https://quantumai.google/qsim | 2665 | `0634a9f3d72925484ea47c9082c71bcebd58ed95b0de8a4a57377352b609219d` | overview |
| qsim-docs | https://quantumai.google/qsim/choose_hw | 14731 | `2cb8e91d510e4f214d69d3fd3543fb42f1de8d98a7624a1a39f7b5b023dead03` | hardware guide |
| cuquantum-docs | https://docs.nvidia.com/cuda/cuquantum/latest/custatevec/index.html | 2503 | `95be9522ba3f53354e3b66ca89e603439d64c272b332c2ede32593bb62ecbf65` | index |
| cuquantum-docs | https://docs.nvidia.com/cuda/cuquantum/latest/cutensornet/index.html | 3393 | `b4197d68afacc9e8ac1ee3e2db2a43a6bdb1229477cd6be9e12d7f6520cb2990` | index |

**Not checked:** journal versions; the runs were not repeated; qsim and cuQuantum were not installed or run; screen readers (#587).

**Join:** statevector-sim could link `/learn/gpu-sim/` at its paragraph on several machines.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#276](https://github.com/alinademi/quantum-computing-central/issues/276).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
