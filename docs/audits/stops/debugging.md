# debugging: lesson build (#277)

[Issue #277](https://github.com/alinademi/quantum-computing-central/issues/277). Writer evidence for a new lesson. Written 2026-12-24 for commit c607a0bb6f0b7b99a72e2091af8ade322a2e70d4. Line numbers refer to `src/content/stops/debugging.mdx` at that commit.

**Scope:** testing and debugging quantum programs: simulators, statistical tests, assertions, inverse tests. **Needs:** hello-quantum, simulators. Statistics and shots are linked, not repeated.

## Claim ledger

Sources: H = Huang and Martonosi (arXiv:1905.09721v1), Z = Zhao (2007.07047v2). PDF page numbers.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | looking mid-run gives a bit and in general changes the state; a simulator keeps amplitudes (3, 26) | math | PROVEN | measurement rule; H p. 1 | - |
| C2 | missing CNOT: half the shots 10; missed with (1/2)^N (28) | math | PROVEN | P1, tests 1 and 2 | ideal qubits |
| C3 | minus instead of plus: same Z counts, every shot 01 or 10 after H H (6, 30) | math | PROVEN | P1, test 1 | - |
| C4 | run, then the correct circuit backwards: ends in 00; says nothing about other inputs (32, 46) | math | PROVEN | P2 | - |
| C5 | 20 shots, 6 to 14: false alarm 4.14%, miss at 3/4 38% (34) | math | PROVEN | P3, test 3 | - |
| C6 | 20 checks at 5%: 64% (36) | math | PROVEN | 1 - 0.95^20 = 0.6415, test 5 | independent checks |
| C7 | a Bell pair cannot show a reversed reading order (38) | math | PROVEN | 00 and 11 read the same reversed | - |
| C8 | forbidden outcomes: miss (1-q)^N; noisy devices need a share rule (44) | math | PROVEN | P1 | - |
| C9 | all basis inputs plus all-plus prove U = V up to phase (48) | math | PROVEN | P4 | exact probabilities |
| C10 | total probability 1 catches no wrong gate (50) | math | PROVEN | unitaries keep length | - |
| C11 | chi-square assertions at marked points; one-basis correlation is not entanglement (52) | source | SOURCE-VERIFIED | H pp. 3, 4; Z p. 12 | - |

## Proofs

**P1.** If each shot lands on a forbidden outcome with chance q, independently, then N shots all miss it with chance (1-q)^N. A correct ideal program has q = 0. The per-shot values for the five bugs (Z counts, X counts, inverse) are: no H (0, 1/2, 1/2), no CNOT (1/2, 1/2, 3/4), extra Z (0, 1, 1), extra X (1, 0, 1), reversed reading (0, 0, 0).

**P2.** All zeros with certainty means |<0|V† U|0>| = 1. By Cauchy-Schwarz this holds exactly when U|0> = e^(i phi) V|0>.

**P3.** A fair qubit fails when the count of ones is outside 6 to 14: 43400 of 1048576 records. At chance 3/4 the chance of 6 to 14 is 0.3828.

**P4.** Passing on every basis input gives V†U|x> = e^(i phi_x)|x> by P2, so V†U is diagonal. Passing on the all-plus state gives that this state is an eigenvector, so all e^(i phi_x) are equal.

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Curriculum: "You cannot peek mid-run" becomes "Looking mid-run in general changes the state"; the arXiv id of Huang and Martonosi was added. No new sources. The two Learn more links now point at pinned pages: Huang and Martonosi p. 3 and Zhao p. 12.

## Source manifest

| Key | Work | Version read | URL | Pages used | Bytes | SHA-256 |
|---|---|---|---|---|---|---|
| H | Huang, Martonosi: Statistical assertions for validating patterns and finding bugs in quantum programs | arXiv v1, 20 May 2019 | https://arxiv.org/pdf/1905.09721v1 | 1, 3, 4 | 1502270 | 6e05179ff353fa5552cb72584ee121808d6b2a0b33f4f4b0c581884c671db802 |
| Z | Zhao: Quantum software engineering: landscapes and horizons | arXiv v2, 31 December 2021 | https://arxiv.org/pdf/2007.07047v2 | 12, 13 | 1082784 | aa890364376796e8cb7b755aba6bca4aabdaacc5c9cfbf9472be86e03a98dc3a |

Not checked: journal versions, live link replay, the full browser suite, screen readers (#587). No listing was run.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#277](https://github.com/alinademi/quantum-computing-central/issues/277).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
