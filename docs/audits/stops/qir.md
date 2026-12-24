# qir: lesson build (#229)

[Issue #229](https://github.com/alinademi/quantum-computing-central/issues/229). Writer evidence for a new lesson. Audited 2026-12-24 at commit d1214120de8e23bbc729c7e62b3cf776573ff062. Line numbers refer to `src/content/stops/qir.mdx` at that commit.

**Scope:** LLVM- and MLIR-based middle formats that let many languages target many machines. **Needs:** openqasm, transpilation. Reading OpenQASM stays with openqasm, fitting a chip with transpilation, where tools sit with software-stack.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qir-01 | An intermediate representation is a shared form; QIR writes programs in LLVM IR with agreed names and rules; profiles; myth | Report | SOURCE-VERIFIED | Microsoft Learn page (updated 29 September 2025); spec README, section Profiles | none |
| qir-02 | Many languages, one middle language (kid) | Picture | PEDAGOGICAL | - | break said |
| qir-03 | QIR needs no extension or change to LLVM; a gate is a function call | Report | SOURCE-VERIFIED | Microsoft Learn page | none |
| qir-04 | Base Profile is the minimal one: gates, then measurements at the end | Report | SOURCE-VERIFIED | Base_Profile.md, section Base Profile | none |
| qir-05 | 4 languages and 5 machines: 20 translators against 9 | Arithmetic | PROVEN | 4 x 5 and 4 + 5 | said to be an idealized case |
| qir-06 | The text describes QIR 2.0, Base_Profile.md at commit b1dd5be | Scope | SOURCE-VERIFIED | module flags in section Program Structure: major 2, minor 0 | dated |
| qir-07 | The listing | Artifact | CHECKED: LLVM syntax and types only | Apple clang 21.0.0 (clang-2100.5.3.3), clang -c on the page listing; a copy with a wrong return type is rejected; P1 | written by our generator, not copied; the page does not say it runs |
| qir-08 | Opaque pointers from QIR v2 (the spec writes its examples with LLVM 17) | Report | SOURCE-VERIFIED | section Program Structure; README, Version Compatibility (LLVM 16 and above) | the LLVM version is not stated on the page |
| qir-09 | Qubits and results named by an integer passed as a pointer; entry point without parameters returning an exit code; four blocks | Report | SOURCE-VERIFIED | sections Data Types and Values, Entry Point Definition | none |
| qir-10 | Branches unconditional; no use of a qubit after an irreversible step | Report | SOURCE-VERIFIED | sections Classical Instructions and Qubit and Result Usage | said of the Base Profile only |
| qir-11 | The Adaptive Profile has forward branching on results and allows use after measurement | Report | SOURCE-VERIFIED | Adaptive_Profile.md, section Bullet 3: Forward Branching | none |
| qir-12 | MLIR is under the LLVM project; one published route lowers a quantum dialect to QIR (January 2021) | Report | SOURCE-VERIFIED | McCaskey and Nguyen p.1 | called one route; dated |
| qir-13 | Lab and guess | Demonstration | CHECKED | tests; both accepted presets compile with clang | not a QIR checker; `notShown` said |

## Proofs

**P1.** The listing is produced by `listing` in `src/lib/sims/qir.ts`; a test asserts the lesson prints exactly that. Tests assert the four blocks, three unconditional branches, no `br i1`, every called function declared, and the qubit and result counts. The profile rules were compared line by line with the sections above. clang checks LLVM syntax and types, not QIR rules.

## Source errors and errata

None found in the parts read. The specification is a moving document; the page pins one commit.

## Registry changes

Added qir-spec (commit pinned in the note and in the reading pick). The listing is our own, not copied: License.md gives the Community Specification License for the specification and MIT for sample code, and says the former wins in a conflict, so nothing was copied.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| qir-spec | specification/profiles/Base_Profile.md at b1dd5bef | 30030 | `cba60ee92fae2217abbce3b17e38b814fc1d108744405cbd33c35b39a520a30c` | sections named above |
| qir-spec | specification/profiles/Adaptive_Profile.md at b1dd5bef | 65631 | `44dae60e823708f30aa975d25932777719926301e777c4bfb37e071fa6f8e4a7` | Bullet 3 |
| qir-spec | specification/README.md at b1dd5bef | 3816 | `18cbf774c494fbcfbda287620ba0de4a9310bc7928b02d689b216f8c7217154f` | Profiles, Version Compatibility |
| qdk-docs | https://learn.microsoft.com/en-us/azure/quantum/concepts-qir | 57113 | `bb8a05e34e8f87e77f0ffc6062316ab4e601dd09a12c4aecfbd7584f55287c40` | whole page |
| mccaskey-2021-mlir | https://arxiv.org/pdf/2101.11365v1 | 568783 | `bb4d86586006a9e86004287804d90c3e020a71bcc64891715278ca2bd11746e3` | 1 |

**Not checked:** whether any tool or machine accepts the file; QIR profile rules by any tool; MLIR itself; the rest of the Adaptive Profile; screen readers (#587).

**Join:** software-stack or openqasm could link `/learn/qir/` in a later link batch.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#229](https://github.com/alinademi/quantum-computing-central/issues/229).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
