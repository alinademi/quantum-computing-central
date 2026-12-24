# erasure: lesson build (#293)

[Issue #293](https://github.com/alinademi/quantum-computing-central/issues/293). Writer evidence for a new lesson. Written 2026-12-24 for commit 58483172fd9ad1181c173029a3227ec1c8fbb144. Line numbers refer to `src/content/stops/erasure.mdx` at that commit.

**Scope:** turn errors into erasures, errors at known places: for distance d of 3 or more, a code is sure to fix d-1 of them, at least twice as many as errors at unknown places. **Needs:** code-distance, leakage. **Neighbours:** code-distance owns the meaning of distance, leakage owns leaving the qubit levels, five-qubit-code and shor-code own those codes; this lesson owns known places.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| er-01 | A distance d code is sure to fix d-1 flagged qubits (3, 29 to 41, 51 to 53) | Theorem | PROVEN | P1 | ideal checks and repair, said |
| er-02 | Unknown places: (d-1)/2 rounded down; for d of 3 or more the flagged count is at least twice that, more for even d (41, 55) | Theorem and arithmetic | PROVEN | P2; unit test to d = 40 | none |
| er-03 | d flagged qubits are not always enough; some sets of d or more can be fixed (41, 57, 59) | Theorem and example | PROVEN | P3, P4; unit test on the Shor code | none |
| er-04 | Five-qubit code: two flags give 16 distinct results; X2 Z4 without flags reads as X1; three flags leave 4 candidates (43, 45, 87 to 89) | Finite computation | PROVEN | unit tests over all pairs, triples and errors | none |
| er-05 | A known qubit replaced by a fully random one acts as a random Pauli (61 to 65) | Theorem with conditions | PROVEN | P5 | conditions on the page |
| er-06 | Neutral ytterbium proposal: decays out of the qubit levels are detected by light; decays back into them are not (69) | Proposal | SOURCE-VERIFIED | Wu v1 p.3 | said as proposal |
| er-07 | Superconducting dual-rail proposal: energy loss detected; other errors, expected to be mostly dephasing, stay Pauli errors (70) | Proposal | SOURCE-VERIFIED | Kubica PRX pp.1, 3 | said as proposal |
| er-08 | Wu: threshold 0.937% to 4.15% with 98% of errors flagged (an assumption); errors in two-qubit gates only; the 0.937% case (74) | Simulation of a proposal | SOURCE-VERIFIED | Wu v1 pp.1, 3, 4; same numbers in the journal text | none |
| er-09 | Kubica: at 1% erasure rate, readout error 2p/3, below threshold up to p = 0.51%, 5.2 times the value without knowing places; flags never missed or false (72, 75) | Simulation of a proposal | SOURCE-VERIFIED | Kubica PRX p.3; same in arXiv v1 p.2 | none |
| er-10 | Ma: 56% of one-qubit and 33% of two-qubit gate errors detected mid-circuit; flagged runs left out (79) | Experiment | SOURCE-VERIFIED | Ma v1 pp.2, 3 | preprint |
| er-11 | Levine: 1.54% of checks on an erased pair raised no flag; 0.58% of checks on a pair without error raised one (about 0.8% for the superposition state) (80) | Experiment | SOURCE-VERIFIED | Levine v1 p.5 | preprint |
| er-12 | Scholl: at least 0.9971 with flagged runs discarded and final measurement errors corrected for, 0.9962 without that correction, 0.9985 also correcting undetected preparation errors; dark decays unflagged (81) | Experiment | SOURCE-VERIFIED | Scholl v2 pp.1, 2 | preprint; no share of discarded runs in the abstract (said on the page), and none found in a text search of the paper |
| er-13 | Lab rows and the guess (87 to 89) | Calculation | PROVEN | P1, P2; unit tests | none |

## Proofs

A code with projector P has distance d when P E P = c(E) P for every operator E on at most d-1 qubits, and fails this for some E on d qubits.

**P1.** Let the noise act only on a known set S with |S| <= d-1. Its Kraus operators E_a act on S, so each E_a^dag E_b acts on S and P E_a^dag E_b P = c_ab P. By the Knill-Laflamme condition a recovery for this set exists. It may depend on S, which is known.

**P2.** For noise on any unknown set of at most t qubits, E_a^dag E_b acts on at most 2t qubits, so 2t <= d-1 is enough. For d >= 3 let t = floor((d-1)/2) >= 1. Then d-1 >= 2t, with equality for odd d and d-1 = 2t+1 for even d. These are the guaranteed counts; particular codes and patterns can do better.

**P3.** Take E on d qubits T with P E P not a multiple of P. Erasure noise on T includes any operators on T, among them E_a = I and E_b = E. The condition fails for this pair, so T is not always recoverable.

**P4.** Shor code, stabilizers Z1Z2, Z2Z3, Z4Z5, Z5Z6, Z7Z8, Z8Z9, X1...X6, X4...X9, set {1, 2, 4}. Each of the 64 Pauli strings on the set either fails a check or is a product of stabilizers (unit test). Paulis on the set span all operators there, so P1's condition holds. For {1, 4, 7} it does not.

**P5.** For one qubit, rho = (I + aX + bY + cZ)/2. Conjugation by a Pauli keeps its own term and flips the other two, so the average of rho, X rho X, Y rho Y, Z rho Z is I/2. By linearity, on a joint state (1/4) sum_s s_q rho s_q = I/2 (at q) times Tr_q rho. Discarding q and putting I/2 there gives I/2 times Tr_q of the damaged state. If the damage is a trace preserving map on q alone, which is the case when the flag's chance does not depend on the qubit's state, Tr_q of the damaged state equals Tr_q rho. So the result is the uniform Pauli mixture on q. P1 does not need this assumption.

## Source errors and errata

None found in the passages used. The journal texts of Wu (PMC copy) and Kubica (APS open PDF) print the same 0.937%, 4.15%, 98%, 0.0051 and 5.2 as the arXiv v1 files. arXiv had no v2 of either on 2026-12-24.

## Registry changes

Added: levine-2023-dualrail, ma-2023-erasure, scholl-2023-erasure. Already listed: wu-2022-erasure, kubica-2023-erasure (the two reading picks, unchanged). The curriculum row now states the Scope as above and lists the three experiments. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out.

| Key | Version | Bytes | SHA-256 | Read |
|---|---|---|---|---|
| wu-2022-erasure | arXiv 2201.03540v1 | 1155279 | `dfeb1992ef89b60546423ce50954852590d8f726a8eae04ed360ef8fa41a65c4` | PDF pp. 1 to 4, 8 |
| wu-2022-erasure | journal text, PMC9363413 (NCBI efetch XML) | 129375 | `30914251dee3bd72a6e5fa7e5dd70762135ad27a05a24c05c8cd32aaee40a3c3` | the figures above and the simulation description |
| kubica-2023-erasure | arXiv 2208.05461v1 | 2649977 | `c038a7a6d830bcb3962c3fc7edfe5df2261bffe0cca6877f7884eb9e41e93848` | PDF pp. 1, 2 |
| kubica-2023-erasure | PRX 13, 041022 (journals.aps.org PDF) | 1521923 | `354408cd9db7ef52d74b7506720b221a35f8c1521100f1f66b8784ec67c43391` | PDF pp. 1, 3 |
| ma-2023-erasure | arXiv 2305.05493v1 | 5152170 | `605afdb1ef7d3e76004024c409cf44c34037305556aabdae5d2644ca7116ee7a` | PDF pp. 1 to 3 |
| levine-2023-dualrail | arXiv 2307.08737v1 | 4040718 | `cadbc39194b213722cdf60a3ab8567a4a15e63f58d5e0e9f5d1529fe47f9fbc6` | PDF pp. 1, 4, 5 |
| scholl-2023-erasure | arXiv 2305.03406v2 | 24836084 | `55046908e27fdd691602bdcba3ad58c4842b905b5df5659edff80c3d974bec9e` | PDF pp. 1, 2 and the erasure passage of Methods |

**Not checked:** journal versions of Ma, Levine and Scholl; later experiments; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#293](https://github.com/alinademi/quantum-computing-central/issues/293).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
