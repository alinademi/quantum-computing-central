# qsharp: lesson build (#268)

[Issue #268](https://github.com/alinademi/quantum-computing-central/issues/268). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/qsharp.mdx` at commit 305b3eea4018f3de5bb21b0596a04e380683765c. Sim `src/lib/sims/qsharp.ts`, tests `qsharp.test.ts`.

**Scope:** Microsoft's quantum language and kit, with a resource estimator and Azure Quantum access. **Needs:** hello-quantum (built).

**Model:** Lab: one qubit on the site's own state vector; two gates from H, S, T, X and their inverses in either order. No shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qs-01 | Q# is Microsoft's language for quantum programs, used through the Quantum Development Kit, which can estimate machine size and send jobs to quantum computers (3, 16) | Description | SOURCE-VERIFIED | Svore et al. pp. 1, 11; overview page; qdk README line 22 | none |
| qs-02 | A program is undone by the inverse steps in reverse order: (SH)^dagger = H^dagger S^dagger; with H then S the wrong order reads 0 half the time (5, 6, 18, 82) | Theorem | PROVEN | P1; test | none |
| qs-03 | In general, reading a qubit cannot be undone (20) | Theorem | PROVEN | P2 | none |
| qs-04 | The qdk package sends anonymous usage data unless QDK_PYTHON_TELEMETRY is none (26) | Description | SOURCE-VERIFIED | README lines 14, 732-737 | none |
| qs-05 | Install lines, the PowerShell form, versions (31, 32, 35, 125) | Description and recorded run | SOURCE-VERIFIED | README; about_Environment_Variables; "The run" | none |
| qs-06 | is Adj declares that an operation can be reversed; the compiler can generate the adjoint from the body, with limits (37, 82) | Description | SOURCE-VERIFIED | Specialization declarations page | none |
| qs-07 | First listing: reversed order reads 0 in all 1000 shots, same order in about half (72, 73, 76) | Recorded run | SOURCE-VERIFIED | "The run"; test | none |
| qs-08 | logical_counts reads the resource counts of a program (84) | Description | SOURCE-VERIFIED | `_interpreter.py` lines 491-496 | none |
| qs-09 | Second listing: 3 qubits, 1 T, 1 CCZ (the kit counts a CCNOT as a CCZ), 3 measurements from MResetEachZ, no H line (106, 115, 116, 117, 118, 119) | Recorded run | SOURCE-VERIFIED | `counts.rs` lines 527-531; "The run" | none |
| qs-10 | Logical counts are not physical costs; error correction needs many physical qubits per logical one; the estimator gives physical qubits and run time (121) | Description | SOURCE-VERIFIED | Introduction to the resource estimator | none |
| qs-11 | With an optional extra the kit sends jobs to Azure Quantum, which needs an account (123) | Description | SOURCE-VERIFIED | qdk README line 22; how to submit jobs | none |
| qs-12 | Lab rows, Guess, badge and not-shown list (129, 130) | Model output | PROVEN | P1; test | none |

## Proofs

**P1.** For unitaries, (AB)^dagger = B^dagger A^dagger, so undoing H then S needs S^dagger then H^dagger. In the same order instead: from |0>, H gives |+>, S gives |+i>, then H^dagger and S^dagger: H|+i> = ((1+i)|0> + (1-i)|1>)/2, and S^dagger only changes the phase of |1>. Both chances are 1/2.

**P2.** A measurement of (|0> + |1>)/sqrt2 and of |0> can give the same result 0 and leave the same state |0>, so no map after it can bring both inputs back.

## The run

Python 3.12.13, qdk 1.35.0, macOS, 24 December 2026, in a virtual environment made once for these builds, with `QDK_PYTHON_TELEMETRY=none`. The listings were saved as files exactly as on the page and run with `python -I -B <file>`, with all network access denied (`sandbox-exec`, `(deny network*)`).

| File | SHA-256 | Printed |
|---|---|---|
| `adjoint.py` (line 45) | `decc55d002549a9d5563e89d14b8602be2582484ec28b28b5f787be11d846bf7` | `ReverseOrder() [('Zero', 1000)]`, `SameOrder() [('One', 499), ('Zero', 501)]` |
| `counts.py` (line 90) | `419324099da84f0c5fe855251f918a454e571052ef01c67e6e11793b4b91c9eb` | `ccixCount 0`, `cczCount 1`, `measurementCount 3`, `numQubits 3`, `rotationCount 0`, `rotationDepth 0`, `tCount 1` |

## What goes out of date

Version, the telemetry setting, count names, how CCNOT is counted, Azure Quantum steps.

## Source errors and errata

- None found in the parts used. The paper (2018) is older than the present kit; Azure Quantum rests on the kit and Microsoft Learn.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`; arXiv PDF by pinned version. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| qdk-source-1-35-0 | https://raw.githubusercontent.com/microsoft/qdk/v1.35.0/source/qdk_package/README.md | 41203 | `10eff09538045f4fcf1b02f97cd9e01936296fb41b2ee56616a93ae245bfd90a` | lines 14, 22, 732-737 |
| qdk-source-1-35-0 | https://raw.githubusercontent.com/microsoft/qdk/v1.35.0/source/qdk_package/qdk/telemetry.py | 11528 | `7849128d7ca460790e7194b9edb302c2665dc4336811bb667caff190ecf9d9ed` | line 14 |
| qdk-source-1-35-0 | https://raw.githubusercontent.com/microsoft/qdk/v1.35.0/source/qdk_package/qdk/_interpreter.py | 23554 | `2bbcef1351afcd875b75a6d3abec5f92f043f179280d2af542aa0c088d64a08c` | lines 491-496 |
| qdk-source-1-35-0 | https://raw.githubusercontent.com/microsoft/qdk/v1.35.0/source/resource_estimator/src/counts.rs | 28327 | `b0065767ac06509636d19d6b05595b12fff4f221dcb4b53b7a60b86ba3cd6034` | lines 527-531 |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/user-guide/language/programstructure/specializationdeclarations | 56145 | `2baf48bdbfb029f000c57b79de1410f82621b98cb8a800e73398127b53da82b2` | adjoint generation and its restrictions |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview | 66873 | `1a8a8adf16af8547ce736aa235b2801184bf7cbc2fdd01d8310472ba2ec04315` | what Q# is |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/how-to-submit-jobs | 52770 | `7191877313ccfeb6bfd90662dfb6cc4d951a515ad95517fd20e869c9666d6c90` | account and workspace |
| azure-estimator-docs | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation | 54878 | `4c4409dd798fc1c8e516eb6a123950827179787e5a638383fc4082ee7012cd22` | physical qubits and run time |
| powershell-environment-variables | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables | 77513 | `f9e50996d7e41649cba17799961f763b1557a0f0c64010018993d6a29c034195` | the $Env: form |
| svore-2018-qsharp | https://arxiv.org/pdf/1803.00652v1 | 179521 | `8b1598a4c813a387c880fc2697f8b354c3c8a23192a25171c4d480113668bac6` | pp. 1, 11 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#268](https://github.com/alinademi/quantum-computing-central/issues/268).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
