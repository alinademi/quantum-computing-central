# software-stack: lesson build (#152)

[Issue #152](https://github.com/alinademi/quantum-algos/issues/152). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5ba5433883fc42ca1479b94cdd63bf6a982a1e2f. Line numbers refer to `src/content/stops/software-stack.mdx` at that commit. Sim `src/lib/sims/software-stack.ts`, tests `software-stack.test.ts`.

**Scope:** layers from app to algorithm, circuit, compiler, pulses and chip, and where each tool sits. **Needs:** circuits (built).

**Model:** a made-up chip with RZ (done in software), SX (one pulse) and one two-qubit gate, CX or CZ (drawn as one pulse). The program is H on q0, then CX from q0 to q1, then measure both. The compiler is two rewrite rules.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ss-01 | A program passes through application, algorithm, circuit, compiled circuit, pulses, chip; one common picture, not a standard (3, 26-37, 43) | Description | SOURCE-VERIFIED | Javadi-Abhari and others, Section II and Figure 1, PDF pp. 1-2, for problem to controller code; McKay and others for pulses | The six-layer cut is this page's own, and it says so |
| ss-02 | A compiler rewrites a circuit into the gates the chip has (6, 31) | Definition | SOURCE-VERIFIED | Javadi-Abhari and others, Section II | none |
| ss-03 | CNOT is CZ with H on the target before and after (35, 45) | Theorem | PROVEN | P1; test | none |
| ss-04 | RZ(90°) SX RZ(90°) is H times e^(−iπ/4); compiled circuits equal the source up to e^(−iπ/4) with CX and e^(−3iπ/4) with CZ; an overall phase changes no result (45) | Theorem | PROVEN | P2; test with both gates | none |
| ss-05 | RZ can be done in software by shifting the phase of later pulses, on real hardware too (45) | Mechanism | SOURCE-VERIFIED | McKay and others, Section I, PDF pp. 1-3 | One pulse per two-qubit gate is called a simplification |
| ss-06 | In this example only the compiled circuit, pulses and chip change with the two-qubit gate (35) | Model output | PROVEN | Test compares all six layers for both gates | "In this example" |
| ss-07 | The myth: on a CZ chip one H and one CX become nine one-qubit steps and one CZ (5, 6) | Calculation | PROVEN | P2: three H of three steps each, and one CZ; test counts 10 | none |
| ss-08 | What each named tool is, by its own documentation on 24 December 2026 (47-68) | Dated description | SOURCE-VERIFIED | The page at each link, manifest below | No ranking, no version, no claim of completeness |
| ss-09 | Kid picture and its break (16-20) | Picture | PROVEN | Results of a measurement are random, and measuring halfway changes the state | none |
| ss-10 | Lab rows, Guess, badges, not-shown list (72-74) | Model output | PROVEN | Tests `software-stack.test.ts` | none |

## Proofs

**P1.** H Z H = X. CZ applies Z to the target when the control is 1 and nothing when it is 0. With H on the target before and after, the target gets H Z H = X when the control is 1, and H H = I when it is 0. That is CNOT.

**P2.** SX = e^(iπ/4) R_X(π/2). R_Z(π/2) R_X(π/2) R_Z(π/2) = −i H, by multiplying the three 2 by 2 matrices. So R_Z(π/2) SX R_Z(π/2) = e^(−iπ/4) H. The CX chip uses this once; the CZ chip uses it three times, so the phases multiply to e^(−3iπ/4). A common phase cancels in every squared amplitude.

## What goes out of date

Product names, features (above all who may program pulses), and whether the OpenPulse grammar is still changing. The list is dated on the page, states no version and names no machine.

## Source errors and errata

- None found in the parts used.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/PhysRevA.96.022330 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| javadiabhari-2024-qiskit | https://arxiv.org/pdf/2405.08810v3 | arXiv v3 | 16947706 | `bf5f0f6c168ed97cd2af4dac19e0418571b9356b646a8c8001be942e0d89862d` | Title, authors | Section II and Figure 1, PDF pp. 1-2 |
| mckay-2017-virtual-z | https://arxiv.org/pdf/1612.00858v2 | arXiv v2 | 1073610 | `65788992f7c55ba4f009243cf36922709e24ea2715744ccccfa0a34b7003fd89` | Title, authors | Introduction and Section I, PDF pp. 1-3 |
| ibm-course-practice | https://quantum.cloud.ibm.com/learning/en/courses/quantum-computing-in-practice/running-quantum-circuits | page as served | 391704 | `f6fc4ac8287e72003f0e28afbc1ba1de3d3567a736eae1d18ad4553da64dd5be` | Course page | Anchor on software |
| ibm-course-useqc | https://quantum.cloud.ibm.com/learning/en/courses/use-a-qc-today/quantum-computing-context | page as served | 358930 | `06a0f721e39fc85e6691205b127f5d629a3cd2d7ea00c0ade78448aba8e65008` | Course page | Anchor on components |
| CUDA-Q documentation | https://nvidia.github.io/cuda-quantum/latest/ | latest | 132500 | `45b05b4e2a41c72d54ca65aeb14c750c81d108d623de943a8e39c764055c6e02` | Project's own site | Welcome text |
| PennyLane documentation | https://docs.pennylane.ai/en/stable/ | stable | 189343 | `41aa7c158ee3344a1fd3d2aac60b628bad166f1da5470bde6c86cfc9173fe8c3` | Project's own site | First paragraph |
| Cirq | https://quantumai.google/cirq | page as served | 161346 | `42192fadf4ef10d25939abc465b7891dcd3a5275c67d30d34fa716460ac48804` | Project's own site | First paragraph |
| Qiskit documentation | https://quantum.cloud.ibm.com/docs/en/guides | page as served | 319257 | `821a7c512be39de6a9132cbcfb342710a6b8e9434d5f94f148e4affcf3a91dd9` | Project's own site | Introduction and optimization card |
| TKET documentation | https://docs.quantinuum.com/tket/ | page as served | 172087 | `c75d93b6b7692fc2a2a57adf69594b483fd78c7e6a03ea91777583e31a84263a` | Project's own site | First paragraph |
| OpenQASM introduction | https://openqasm.com/intro.html | live specification | 14644 | `e958a17ac988eb18dfe78a742717392e4ae681d97fff11eae26f40a7bafa747e` | Project's own site | Introduction |
| QIR specification repository | https://github.com/qir-alliance/qir-spec | default branch | 249143 | `d31ea377433a6e00f788103d79b4d9bb12c02cea0576f7bcb4a2524fd1d682c7` | QIR Alliance's repository | README, first paragraph |
| Amazon Braket, pulse control | https://docs.aws.amazon.com/braket/latest/developerguide/braket-pulse-control.html | latest | 17637 | `3128e2ef4c7ef5164a2965b1d7be238fa84f36276415c6f0dded687c19c4403f` | Vendor's own documentation | First paragraphs |
| OpenPulse grammar | https://openqasm.com/language/openpulse.html | live specification | 129889 | `192278bb93b4f6cc256eba3987aa4395048e44764e8eda432fc7a0c26747eaaf` | Project's own site | Opening note |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#152](https://github.com/alinademi/quantum-algos/issues/152).
