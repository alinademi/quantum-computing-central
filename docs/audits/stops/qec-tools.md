# qec-tools: lesson build (#279)

[Issue #279](https://github.com/alinademi/quantum-computing-central/issues/279). Writer evidence for a new lesson. Written 2026-12-24 for commit 532e14a0322b304b78b34f768385622231d90bae. Line numbers refer to `src/content/stops/qec-tools.mdx` at that commit.

**Scope:** build, simulate and decode codes with Stim, Sinter and PyMatching. **Needs:** stabilizer-sim, decoders. **Neighbours:** stabilizer-sim owns how Stim samples and its speed, decoders owns the decoding methods; this lesson owns how the three tools fit together.

**No program was run or installed.** The circuit, the error model and both Python listings were written from the documentation of the pinned releases and were not executed.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qt-01 | Stim simulates noisy circuits and lists error mechanisms and what they flip (3, 6, 29) | Documentation | SOURCE-VERIFIED | Stim README; api.md `detector_error_model`; dem format "Semantics" | none |
| qt-02 | PyMatching finds a most likely set of errors when errors are independent and each fires at most two detectors (30, 96, 128) | Documentation | SOURCE-VERIFIED | PyMatching README, introduction | the condition is said |
| qt-03 | Sinter samples, asks a decoder and records failures; no cloud compute, one machine's cores (31, 128) | Documentation | SOURCE-VERIFIED | Sinter README, "How it works" | none |
| qt-04 | Detector and observable (19, 33) | Definitions | SOURCE-VERIFIED | gates.md, DETECTOR and OBSERVABLE_INCLUDE | none |
| qt-05 | The noise model and the table of five errors (37 to 49) | Model | PROVEN | P1; unit tests run the printed circuit as bits | none |
| qt-06 | Reading errors are known exactly (53) | Theorem under the model | PROVEN | P2 | only with the model on line 37, said |
| qt-07 | Data bit 1 is guessed wrong exactly when 2 or 3 bits flip; 3p^2 - 2p^3 = 0.00725 at 0.05 (55 to 59) | Theorem | PROVEN | P3; unit tests over all 32 error cases | p below one half, said |
| qt-08 | With readings wrong in both rounds this fails (61) | Counterexample | PROVEN | P4 | none |
| qt-09 | The circuit and the error model (69 to 96) | Listing | SOURCE-VERIFIED | Tables below; unit tests match the model lines to each single error | not run |
| qt-10 | The two Python listings (98 to 126) | Listing | SOURCE-VERIFIED | Table below | not run |
| qt-11 | Stim: no non-Clifford gates, circuits take only Pauli noise (128) | Documentation | SOURCE-VERIFIED | Stim README, "main limitations" | none |
| qt-12 | Versions and dates (67) | Release facts | SOURCE-VERIFIED | release lists of the two repositories and the PyPI records | Stim and Sinter 1.16.0, 2026-05-22; PyMatching 2.3.1, 2025-09-25 |
| qt-13 | Lab rows and the guess (132 to 134) | Calculation | PROVEN | P1 to P3; unit tests | none |

## Proofs

Data bits d1, d2, d3 flip before round 1. Round 1 readings are r1a = d1 + d2 + ma and r1b = d2 + d3 + mb (sums mod 2), where ma and mb mark wrong readings. Round 2 readings are r2a = d1 + d2 and r2b = d2 + d3.

**P1.** The detectors are A1 = r1a, B1 = r1b, A2 = r1a + r2a = ma, B2 = r1b + r2b = mb. The observable is d1. Setting one of d1, d2, d3, ma, mb to 1 gives the five table rows.

**P2.** A2 = ma and B2 = mb, whatever d1, d2, d3 are. So every set of errors that gives the detectors has the same reading errors.

**P3.** With ma and mb known, A1 + A2 = d1 + d2 and B1 + B2 = d2 + d3. The map from (d1, d2, d3) to these two parities is linear with kernel {000, 111}, so exactly two sets of flips give them, a set F and its complement. Their sizes add to 3, so one has at most one bit. For p < 1/2 the chance p^k (1-p)^(3-k) falls as k grows, so the smaller set is the most likely one; the reading errors are the same in both and do not change the comparison. The guess is therefore wrong exactly when the true set has 2 or 3 bits, and then it is the complement, which differs on all three bits, data bit 1 included. The chance is 3p^2(1-p) + p^3 = 3p^2 - 2p^3. At p = 0.05: 0.0075 - 0.00025 = 0.00725.

**P4.** If check a is also read wrong in round 2, r1a = r2a = 1 with no data flip: A1 = 1, A2 = 0, B1 = B2 = 0. A flip of d1 alone gives the same four detectors.

The model has 2^5 = 32 error cases. The unit tests go through all of them.

## Each circuit instruction against the pinned gate reference

Read in `doc/gates.md` at tag v1.16.0 (line numbers of that file).

| Instruction | Arguments as written | Gate reference says | Line |
|---|---|---|---|
| R | qubits 0 to 4 | Z basis reset to 0; targets are qubits | 4018 |
| X_ERROR | (0.05), qubits 0 2 4 | one probability; applies X to each target | 3604 |
| CX | pairs 0 1, 2 1, 2 3, 4 3 | pairs of control then target | 1634 |
| MR | (0.02), qubits 1 3 | measure then reset; the argument is the chance of a wrong result and does not affect the reset | 3739 |
| MR | qubits 1 3 | without an argument the measurement is perfect | 3739 |
| M | qubits 0 2 4 | Z basis measurement | 3681 |
| DETECTOR | rec targets | a set of results whose parity should be deterministic | 4739 |
| OBSERVABLE_INCLUDE | (0), rec[-3] | adds results to logical observable 0 | 4842 |

`rec[-1]` is the most recent result (`doc/file_format_stim_circuit.md`, line 174). rec[-3] after `M 0 2 4` is qubit 0, data bit 1.

## Each Python call against the pinned documentation

| Call | Where | Line |
|---|---|---|
| `stim.Circuit(text)` | `doc/python_api_reference_vDev.md` at v1.16.0 | 687 |
| `circuit.detector_error_model(decompose_errors=True)` | same | 1582 |
| `circuit.compile_detector_sampler()` | same | 1067 |
| `sampler.sample(shots=1000, separate_observables=True)` | same | 6120 |
| `pymatching.Matching.from_detector_error_model(model)` | PyMatching README at v2.3.1 | 128 |
| `matching.decode_batch(detectors)` | same | 142 |
| `sinter.collect(num_workers=, tasks=, decoders=, max_shots=)` | `doc/sinter_api.md` at v1.16.0 | 926 |
| `sinter.Task(circuit=)` | same | 533 |
| `stats[0].errors`, `.shots` | same, `TaskStats` | 765 |

## Source errors and errata

None found in the passages used.

## Registry changes

Added: pymatching-readme-v2-3, sinter-readme-v1-16, stim-circuit-format-v1-16, stim-dem-format-v1-16, stim-gates-v1-16, stim-readme-v1-16, one reading pick. Already listed: gidney-2021-stim and higgott-2022-pymatching (existing picks, unchanged and not reread for this build). The curriculum row now also lists the tools' documentation. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out, from raw.githubusercontent.com at the release tags.

| File | Tag | Bytes | SHA-256 |
|---|---|---|---|
| Stim README.md | v1.16.0 | 7901 | `55af3b2b95cc654cc7b7b37e2a2c4b344c6b1619718e57f052ea06fce4c88199` |
| Stim doc/gates.md | v1.16.0 | 118471 | `706761aa1cd142489596cd62a7dedfb01db754b3edfb61a1edf6a17d58544dec` |
| Stim doc/file_format_stim_circuit.md | v1.16.0 | 21564 | `f40a561cc3660453ddd9b7c5145f797283ca1a9217123628dbe0c69f10148c17` |
| Stim doc/file_format_dem_detector_error_model.md | v1.16.0 | 27153 | `93cfa56a80a2066d4dc93b4f71f3b2abbda433f73cc153ce5ce687f0be53472e` |
| Stim doc/python_api_reference_vDev.md | v1.16.0 | 569575 | `7fa2899fb9658a638d35c5d70ef7339ed45647664be7e7f6314d014acb74a0a2` |
| Stim doc/sinter_api.md | v1.16.0 | 85299 | `e739592554579ef2e2678084f97d4090a268b72591e1bb56a9b7cf62467c9e56` |
| Sinter glue/sample/README.md | v1.16.0 | 14309 | `b4bf6f3f227c4afa773b012fb9fc9b1e9458a63505aae02076abf205c5649e84` |
| PyMatching README.md | v2.3.1 | 17307 | `1b61b585c437d062b5cdef04bc076b046b1db835d376490b80ec453e4617df6a` |

**Not checked:** running any of the listings; Stim's own error model output; later releases; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#279](https://github.com/alinademi/quantum-computing-central/issues/279).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
