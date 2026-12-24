# run-on-hardware: lesson build (#275)

[Issue #275](https://github.com/alinademi/quantum-computing-central/issues/275). Writer evidence for a new lesson. Written 2026-12-24 for commit ad0d16eac0fc33017d558ec40d848eb029e21fc4. Line numbers refer to `src/content/stops/run-on-hardware.mdx` at that commit.

**Scope:** from a simulator to a real device: accounts and keys, calibration data, picking qubits, queue and cost. **Needs:** hello-quantum, cloud. Jobs, compilation and readout are linked, not repeated.

## Claim ledger

Sources: official pages read 2026-12-24 with no account. IBM: quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information (Q), qiskit/transpiler-stages (T), ibm-quantum-platform/fair-share-scheduler (F), cloud-setup (S), plans-overview (P), manage-cost (C). AWS: braket-enable-overview (E), braket-task-when (W), aws.amazon.com/braket/pricing (R).

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | simulator-to-device steps (3, 28 to 35) | source | SOURCE-VERIFIED | S, E, T, F, W, P | - |
| C2 | IBM uses an IBM Cloud account and token, Braket an AWS account and permission (30) | source | SOURCE-VERIFIED | S; E | - |
| C3 | calibration values from regular benchmarking, each dated (37) | source | SOURCE-VERIFIED | Q | as of 2026-12-24 |
| C4 | one Qiskit step scores layouts by average error (39) | source | SOURCE-VERIFIED | T (VF2Layout) | only when it finds a fit |
| C5 | resource units, one per QPU minute; cost limit (41) | source | SOURCE-VERIFIED | P; C | Pay-As-You-Go limit |
| C6 | Braket: per task and per shot, or per reserved hour (41) | source | SOURCE-VERIFIED | R | no amounts on the page |
| C7 | readout error mean of the two; T2 from Hahn echo; 2Q from randomized benchmarking with a one-qubit layer (51) | source | SOURCE-VERIFIED | Q | - |
| C8 | queue time not guaranteed; Braket order received, status and queue depth (53) | source | SOURCE-VERIFIED | F; W | - |
| C9 | score (1-e2)^k (1-rA)(1-rB): B leads to 14 gates, A from 15 (6, 55) | math | PROVEN | P1, tests 1 and 2 | our rough formula, independent errors |

## Proofs

**P1.** A(k) = 0.997^k * 0.95 * 0.96 and B(k) = 0.992^k * 0.99 * 0.99. B(k)/A(k) = (0.9801/0.912) (0.992/0.997)^k falls with k. It is above 1 at k = 14 and below 1 at k = 15.

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Curriculum sources get the exact page names; scope unchanged. Added sources ibm-transpiler-stages, ibm-cloud-setup, ibm-manage-cost, aws-braket-enable and aws-braket-pricing. The other pages were registered already (aws-braket-queue; ibm-fair-share, ibm-qpu-information and ibm-quantum-plans under IBM's earlier /guides/ addresses). This stop's three Learn more links are now the IBM account setup page, View backend details and the Braket queue page.

## Source manifest

| Key | Work | Version read | URL | Pages used | Bytes | SHA-256 |
|---|---|---|---|---|---|---|
| Q | View backend details (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information | web page | 733274 | ee4385b6fd0d10e9c55fb2847e6780c6a8a1bbf82de9e603d0a60c459b022087 |
| T | Transpiler stages (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages | web page | 520975 | 16f5c26d824da7508c84bf13fb07cfb66ba2572996777650e5b081ee61c3cdd1 |
| F | Fair-share scheduler (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/fair-share-scheduler | web page | 312367 | 2e8cb261b38869794550d1c272cce381bbc86b4ff8c5e5ebb028dac23bedc33a |
| S | Set up your IBM Cloud account (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/cloud-setup | web page | 357230 | c7cbda72f17890b704118971def25a5adf93e9afebe641f43b4acf97137870c3 |
| P | Plans overview (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/plans-overview | web page | 356957 | df48747d3d63129dcc6fa4552c8be8be66e25ff756ec99cc92d8480ec0a0329f |
| C | Manage cost on the Pay-As-You-Go Plan (IBM Quantum) | read 24 December 2026 | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/manage-cost | web page | 371969 | fbbe63d4b3fddeb3d7ade86532569d7e0e20976131fd23f43499ba26397bf056 |
| E | Enable Amazon Braket (Amazon Braket) | read 24 December 2026 | https://docs.aws.amazon.com/braket/latest/developerguide/braket-enable-overview.html | web page | 16103 | f4434983db98c109d7fe408a39c6a208a845a74e744d28645446371dd3c1c36b |
| W | When will my quantum task run? (Amazon Braket) | read 24 December 2026 | https://docs.aws.amazon.com/braket/latest/developerguide/braket-task-when.html | web page | 21907 | 177bb59e05ec65f819ab427aaa7b6e7154a5c4964e100da391f955539ae6db9c |
| R | Amazon Braket Pricing | read 24 December 2026 | https://aws.amazon.com/braket/pricing/ | web page | 358381 | 12dd4d6a2f7c0f412a4d02fabb919714457d99a3977afa7d32f78dd2b49c2363 |

Not checked: live link replay, the full browser suite, screen readers (#587). Nothing was run on hardware and no account was made. Listings that read backend properties are to be run and need the owner's yes; the lesson does not use them.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#275](https://github.com/alinademi/quantum-computing-central/issues/275).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
