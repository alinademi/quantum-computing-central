# otoc-echoes: claim records for changed claims

The lesson's audit of record is [batch 12](../batch-12.md), section "Independent claim audit: otoc-echoes, simon-attacks, state-prep, qram". This file holds only the claims changed later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. Lesson `src/content/stops/otoc-echoes.mdx`, commit `9c540cc6`. Review pending.

| ID | Claim (line) | Status | Proof or source |
|---|---|---|---|
| otoc-echoes-r01 | "That estimate is for one tensor-network method" and "not today's best classical time" (answer 3, student, engineer 37, lab text 43) | SOURCE-VERIFIED | Abanin et al. 2506.10191v1, p. 5 and Table SIV p. 48 (checked in batch 12); the two preprints below report much cheaper approximate methods |
| otoc-echoes-r02 | "In December 2026, two preprints reported approximate classical simulations of these 65-qubit circuits ... 2.24 ... about 2.6 ... Neither is peer reviewed, and neither has an exact classical reference at that size." (37) | SOURCE-VERIFIED (preprints) | Table below |
| otoc-echoes-r03 | The same result in short at answer, kid and student level: much cheaper approximate simulations that agree closely with, or get close to, the measured results | SOURCE-VERIFIED (preprints) | Correlation about 0.90 and 0.925 with the measured signals, table below |
| otoc-echoes-r04 | "Its authors leave the extension to two dimensions open." (Liu et al., engineer) | SOURCE-VERIFIED | Liu et al. 2611.12773v1, as read in batch 12. It replaces "Extending it ... and resolving advantage there remain open", which the two preprints made out of date |

Both are preprints. They agree with the noisy experiment, not with an exact result: no exact classical value exists at 65 qubits, so their error there is an estimate. This is not a claim that either is exact, or that Google's experiment is wrong.

### Sources for these rows

Downloaded once, logged out, on 2026-12-22 into scratch; bodies are not committed. Page numbers are PDF pages.

| Body URL | Version | SHA-256 | Licence | HTTP | Places checked |
|---|---|---|---|---|---|
| https://arxiv.org/pdf/2612.17283v1 | v1, 10 December 2026 | `29df746046d5e634d6343e9ef1132d74d49b08a6baaa8a377b3cffc9d35bc9a6` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | p. 1 abstract (SNR 2.24); p. 5 Table I; p. 7 (SNR 2.24, correlation about 0.90, under ten minutes per circuit on four CPU threads, no classical reference values at this size) |
| https://arxiv.org/pdf/2612.25068v1 | v1, 15 December 2026 | `32b06a9dc6eae67259a7210eff0c288f6a5477a7a5897ffe9c1f7827a53cd5b1` | http://creativecommons.org/licenses/by/4.0/ | 200 | p. 3 (correlation about 0.925, SNR about 2.6 at 34 register qubits; processor's projected SNR 2 to 3); p. 4 (a few seconds per circuit on four GPUs); p. 10 (Google released exact values only up to 40 qubits) |

2612.11329v1 covers averaged echoes and a gate-learning task, not this single-circuit benchmark, so it is not cited.
