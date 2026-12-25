# circuit-languages: adversarial audit

Ticket [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 07](../batch-07.md). It was read only after the attack and the lab run below.

L = `src/content/stops/circuit-languages.mdx`, S = `src/lib/sims/circuit-languages.ts`, C = `src/components/tools/CircuitCode.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| cl-01 | Circuit languages and libraries describe operations, measurement and sometimes classical control in different forms (L3, L17, L23) | Definition | SOURCE-VERIFIED | None found | Official pages of the four tools |
| cl-02 | Qiskit prints q0 rightmost; Cirq measurement columns and this lab put q0 first (L6, L23, L29) | Convention, for the measurement mapping of this example | SOURCE-VERIFIED | X on q0: Qiskit 01, lab 10 | Qiskit "Bit-ordering in the Qiskit SDK"; Cirq `Result.measurements`; recorded SDK run in `docs/audits/sdk-6/output.txt` |
| cl-03 | The Bell program gives (\|00⟩ + \|11⟩)/√2, so 00 and 11 with chance 1/2 each (L23, L29) | Example, ideal | PROVEN | By hand and in the lab | Proof 1 |
| cl-04 | OpenQASM template: `include "stdgates.inc"`, `qubit[2] q`, `reset q`, `c = measure q` (S3) | Program text | SOURCE-VERIFIED | Each line against the specification; no SDK here | OpenQASM 3.0 pages; Cross et al., PDF p. 14 (stdgates.inc) |
| cl-05 | Qiskit and Cirq templates build the circuit (S4, S5) | Program text | SOURCE-VERIFIED | Each call against the official docs. They build a circuit and do not run it | Qiskit "Construct circuits"; Cirq "Circuits", `cirq.measure` |
| cl-06 | C says that the button gives a "Complete program"; for Q# it is `operation Example()`, and the template is `operation Bell()` (S6, S48, C) | Program text | FALSE | "Every Q# program must have an entry point". Neither name is `Main` and neither has `@EntryPoint()` | F1; Q# overview |
| cl-07 | Q# allocates with `use`, resets before release, returns `Result` values (S6, L31) | Program text | SOURCE-VERIFIED | "allocates" and "returns" are now "can": an operation needs neither | Q# overview; `ResetAll` |
| cl-08 | `qc.draw()`, `print(circuit)`, `qasm3.dumps(qc)` (L31) | API | SOURCE-VERIFIED | None found | Qiskit "Construct circuits" and `qasm3`; Cirq "Circuits" |
| cl-09 | OpenQASM 3 has real-time classical control, loops and timing (L31) | Capability of the language, not of each device | SOURCE-VERIFIED | The form `if (c[0] == 1)` is in the paper | Cross et al., PDF pp. 19 to 23, 26 |
| cl-10 | The lab parses only H, X, Z and CNOT on two qubits (L23, L29, C) | Restricted parser | PROVEN | 43 typed inputs, 4 languages | See Lab |
| cl-11 | The Scope item "teaching parser, not an SDK" at each level | Scope | FALSE at the kid and student levels | The kid level did not have it and the student level never said SDK | F2 |
| cl-12 | Every unreadable line gets the same error text (S39) | Error text | FALSE as help | A comment, a missing semicolon and `cx q[0], q[0]` gave the same words, which did not say what was wrong | F3 |
| cl-13 | Guess: X on q0 gives 10 in this lab (S) | Exact simulation | PROVEN | X on q0 of \|00⟩ is \|10⟩, q0 first | Proof 1 |

## Proofs

1. H on q0 of \|00⟩ gives (\|00⟩ + \|10⟩)/√2 with q0 first. CNOT from q0 to q1 maps \|10⟩ to \|11⟩ and keeps \|00⟩. Each outcome has squared amplitude 1/2. X on q0 gives \|10⟩ with q0 first, which Qiskit prints as 01.
2. Z between two H on q0 is HZH = X, so the result is 10 with certainty. Without the two H, Z on \|0⟩ changes no chance: the old advice "try adding Z" could show nothing.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. A web page has the date it was read; its SHA-256 can change with each visit. No SDK was run in this audit. The recorded run of 328 programs (`docs/audits/sdk-6`, qiskit 2.6.3, cirq-core 1.8.0, qdk 1.35.0) covers the same program text except the new Q# operation name. Its script calls `Example()` and `Bell()` by name, so it did not see F1, and it needs `Main()` before it can run again. It was left as it is, as a record.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722v2 | v2, 60 pages | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | PDF p. 14: stdgates.inc; p. 19, Section 4.4: classical computing; p. 20: `if` and loops; p. 21: `if (c[0] == 1)` and a `for` loop; p. 23: a `while` loop; p. 26, Section 5.1: timing |
| OpenQASM 3.0 specification | https://openqasm.com/versions/3.0/language/gates.html | 3.0 | `e84f1870cec23554aac937a1cc4449cdb863eaaa3e158cd6777e365fe7b0a7d4` | Gate calls, `cx` |
| same, types | https://openqasm.com/versions/3.0/language/types.html | 3.0 | `a0931bdb82c43467922532beafe4b39bfe85e616d5c28488a607aca489299b75` | `qubit[2] q`, `bit[2] c` |
| same, instructions | https://openqasm.com/versions/3.0/language/insts.html | 3.0 | `5039398fefebefd3c3210256b1c54f90d8f56078dbe8343b0b43916e3676fc49` | `reset`, `measure` |
| same, classical | https://openqasm.com/versions/3.0/language/classical.html | 3.0 | `d93a3fb2ff3379db3469cfa4a17dba9b914bf7be76036cf5d79d1deb42e3176a` | `if`, loops |
| Qiskit, Construct circuits | https://quantum.cloud.ibm.com/docs/en/qiskit/construct-circuits | page of that day | `ce63f7484914ec5433a9bb7cec6f674d2142d13c0b2664494d61a3b1f33cdede` | `QuantumCircuit`, `measure`, `draw` |
| Qiskit, bit ordering | https://quantum.cloud.ibm.com/docs/en/qiskit/bit-ordering | page of that day | `6f943a6e2f3160c8cd59eba926af1dfcbdcf58ee8144a95c3031ac730175dd03` | Section "Strings" |
| Qiskit, qasm3 | the `qasm3` page of the Qiskit API | latest that day | `59b1db15088810c8bb488db4d1f645d0911d4a569eb518abc4627d46ac42450d` | `dumps` |
| cirq-docs | https://quantumai.google/cirq/build/circuits | page of that day | `378a9f92516fe33bf7d4d0078ac196de0a0fd498000762a7fa29face8ee169bf` | `Circuit`, `print`, `cirq.measure` with `key` |
| Cirq, LineQubit | https://quantumai.google/reference/python/cirq/LineQubit | page of that day | `03504705a702251ef72a9a20681732f014a46579a3a2e1aafae5288f37963b94` | `range` |
| Cirq, Result | https://quantumai.google/reference/python/cirq/Result | page of that day | `02f0fba3aec49673aafeb0f1d32bddd1d652f0c5f4e276b54e7c9d072618a641` | `measurements`: columns in the order of the measured qubits |
| Cirq, measure | https://quantumai.google/reference/python/cirq/M | page of that day | `5e2fe54fd99d408d0d2de24579326172a262474ab99c3fc078d47fdebd54e267` | `key` |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview | page of that day | `225d53b4494787faef2afd2e73d30422399cae86a3da05e5a86338912b6a3578` | Entry point, `Main()`, `@EntryPoint()`, qubits in \|0⟩ at release |
| Q#, ResetAll | https://learn.microsoft.com/en-us/qsharp/api/qsharp-lang/std.intrinsic/resetall | page of that day | `f574442138d3b954a936215679aeb091b9c8d39c879a3ca3137b3724b27a7bee` | "such that they can be safely released" |

## Lab

The page was driven in Chromium before and after the fixes: 4 languages × 4 examples, and 43 typed inputs, most of them wrong (comment, blank lines, wrong register, `q[2]`, same wire twice, missing semicolon, upper case, a semicolon in Q#, more than 12 lines, HTML text, a line of 200,000 characters). Each valid program gave the right picture, code and chances. HTML text is shown as text. The longest line was answered in less than 50 ms. No console error.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test files: 265 changes, 11 not seen. Six are only the first letters of error texts (five that no visitor can reach) or of a step note in the export `lab`, which no page shows. Each of the 11 was then run over the 4 languages, 4 examples, 15 typed inputs for each language, 7 direct calls with wrong arguments, the draws 0, 1/2, 1 − 2⁻⁵³ and 100 pseudo-random ones. Five changed only the error of a direct call with wrong arguments, one changed only the notes of the export `lab`, and five changed nothing in that run. Five are inside the calculation of the Guess answer: two spare choices, a zero that no answer needs, and two ways to look for the one amplitude that is not 0, which is exactly 1 here. The Guess text, choices and answer are tested in full.

## Findings

- F1, P2, S6, S48, C: cl-06. Both are now `Main`. Fixed in 69669ac11aae256fbbf87aa057f88349352e2c80.
- F2, P2, L17, L23: cl-11, and kid level jargon ("wire ordering", "mathematical circuit is equivalent"). Fixed in the same commit.
- F3, P2, S39: cl-12. The error now also shows the text of the line (at most 40 characters), the allowed qubits and two statements that work. CNOT on one qubit has its own message. Fixed in the same commit.
- F4, P3: "1 gates"; "c1c0" in the readout; the Guess reason did not name the control; "register ownership" was not explained; the help text called the rewritten circuit "a valid program"; "adding Z" changes nothing on its own (Proof 2); the Qiskit link was a redirect; the bit order claims had no link; two links opened the start of a long paper. Fixed in the same commit.

The strongest attack that failed: a text that the parser accepts and the real language refuses, or reads in another way, among the four statement forms.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed.
- The four programs were not run on the SDKs after the change of the Q# operation name.
- `src/lib/sims/circuit-languages.ts` also exports a `lab` that no page shows. The shared tests list it, so it stays.

## Changed claims, 2026-12-25, revision 69669ac11aae256fbbf87aa057f88349352e2c80

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| cl-14 | The lab is a teaching parser, not an SDK (kid, student) | PROVEN | S: only four statement forms |
| cl-15 | The same CNOT in the four languages (student) | SOURCE-VERIFIED | cl-04, cl-05, cl-07 |
| cl-16 | A Q# program starts at `Main()` unless another operation is marked `@EntryPoint()` | SOURCE-VERIFIED | Q# overview |
| cl-17 | Each qubit must be back in \|0⟩ when it is released, so the example calls `ResetAll` | SOURCE-VERIFIED | Q# overview and `ResetAll` |
| cl-18 | Cirq results list the qubits in the order given to `cirq.measure` | SOURCE-VERIFIED | Cirq `Result` |
| cl-19 | One kit writes the first result on the left, another on the right (kid) | SOURCE-VERIFIED | cl-02 |
| cl-20 | Z between two H on q0 shows an effect (lab intro) | PROVEN | Proof 2 |

## Changed claims, 2026-12-25, revision f5fc02a4aa1b4bac02b0aca2208b017a8a7c8d69

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| A parser is a small program that reads code (student) | Definition | S: `parseStatements` |
| Kid: the lab is like a cook who knows four words | Picture | "Helper" now means a helper qubit in all ten lessons |
| The Q# template, line by line: `import Std.Intrinsic.*;` is allowed and not needed; no namespace is needed, the file name is used; `Main()` is the default entry point; `use q = Qubit[2]`; `M` returns `Result`, stored with `let`; `ResetAll` puts the qubits back so that they can be released | SOURCE-VERIFIED | Q# overview, sections on namespaces, entry points, types, allocation and reset; `ResetAll` page |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried: 37 typed inputs in the lab and all presets in the four languages. The saved copies of the language docs were read again.
