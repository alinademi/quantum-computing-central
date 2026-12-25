# native-gates: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/native-gates.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md).

**Verdict:** all matrix formulas hold. Eight P2: rounding noise was shown as an error, the engineer text listed the four gates that the Guess asked for, no device, link or direction was named, U was not on the page, the count for U looked like the needed number, phase under control was missing, the myth had no counterexample, and lab words were not explained for kids. One P3. All fixed.

**Scope (curriculum):** how a device basis, its links and its instruction set constrain synthesis; ideal RZ, SX and ECR or CZ. Links and direction were only named; now explained.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ng-01 | SX = HSH, SX² = X; RZ(π/2) SX RZ(π/2) = e^(−iπ/4) H (22, 28) | RZ(α) = diag(e^(−iα/2), e^(iα/2)) | PROVEN | Own matrices: gap about 1e−16 | P1 | none |
| ng-02 | RZ(φ+π) SX RZ(θ+π) SX RZ(λ) = e^(−i(π+φ+λ)/2) U(θ,φ,λ) (28) | All real angles | PROVEN; pattern SOURCE-VERIFIED | 20,000 random angle sets, and θ = 0: worst gap 2.9e−15 | P2; McKay p. 3 | F4: U not on the page |
| ng-03 | Two SX gates are needed for every one-qubit gate (reading of 22 and of the lab count 5) | RZ and SX only | FALSE | θ = 0 needs no SX, θ = π/2 needs one | P3 | F5 |
| ng-04 | CZ between H on the target is CX; native CX carries e^(−iπ/2) (28) | q0 control | PROVEN | Own matrices | P4 | none |
| ng-05 | X on q0, ECR, RZ(π/2) on q0, SX on q1 is CX with no phase (28) | ECR = (XI − YX)/√2, q0 left | PROVEN | Own matrices, gap about 1e−16; the other wire order gives a different gate | P4; Qiskit ECRGate page | none |
| ng-06 | Either basis is universal (22, 28) | One-qubit gates and CNOT, exact, up to phase | PROVEN from ng-02, ng-04, ng-05 and the universal lesson | none broke | [universal](/learn/universal/) | none |
| ng-07 | Virtual Z needs no added pulse (22) | Phase-tracked drive | SOURCE-VERIFIED | "Every Z is virtual" would be false; the page says "many superconducting chips" and "IBM's chips" | Krantz p. 30; IBM QPU information | F3 |
| ng-08 | Devices differ in basis (5, 6, 28) | Dated | SOURCE-VERIFIED on 2026-12-25 | Eagle: ECR, retired. Heron, Nighthawk: CZ | IBM pages | F3, F7 |
| ng-09 | "Their overall phase may differ without changing the observed results" (16) | Finished circuit | FALSE if the block is controlled | Controlled native H = T† on the control times controlled H | P5 | F6 |
| ng-10 | Lab: states, counts, phase, gap | 2,592 settings | States PROVEN against own numbers; the shown gap was FALSE as an error | Worst state gap 7.9e−16; the page showed noise of 1.11e−16 to 8.08e−16 as "max entry error" | Lab | F1, F8, F9 |
| ng-11 | New: the Guess, ECR makes CNOT with fewer operations | This lab's recipes | PROVEN | 4 against 7 | Lab, ng-04, ng-05 | F2 |

## Proofs

**P1.** SX = HSH has diagonal (1+i)/2 and off-diagonal (1−i)/2; (HSH)² = H Z H = X. Multiply by diag(e^(−iπ/4), e^(iπ/4)) on both sides: entry 00 is e^(−iπ/2)(1+i)/2 = e^(−iπ/4)/√2, entries 01 and 10 are (1−i)/2 = e^(−iπ/4)/√2, entry 11 is e^(iπ/2)(1+i)/2 = −e^(−iπ/4)/√2.

**P2.** With a = e^(−i(θ+π)/2) and its conjugate b, entry 00 of SX RZ(θ+π) SX is (i/2)a + (−i/2)b = sin((θ+π)/2) = cos(θ/2); entry 11 is −cos(θ/2); the off-diagonal entries are (a + b)/2 = cos((θ+π)/2) = −sin(θ/2). So the middle is cos(θ/2) Z − sin(θ/2) X. The outer factors multiply entry 00 by e^(−i(φ+π+λ)/2), 01 by e^(−i(φ+π−λ)/2), 10 by e^(i(φ+π−λ)/2), 11 by e^(i(φ+π+λ)/2). Take out e^(−i(π+φ+λ)/2): the entries are cos, −e^(iλ) sin, −e^(i(φ+π)) sin = e^(iφ) sin, −e^(i(φ+π+λ)) cos = e^(i(φ+λ)) cos. That is U, for every θ.

**P3.** RZ is diagonal with entries of size 1. With no SX the 00 entry has size 1; with one SX it has size |1+i|/2 = 1/√2. U has size cos(θ/2) for θ in [0, π]: 1 only at θ = 0, 1/√2 only at θ = π/2. For the others two SX are needed, and P2 shows that two are enough. For θ = 0 U is diagonal, one RZ up to phase. For θ = π/2, RZ(α) SX RZ(β) has all entries of size 1/√2, and the two angles set the two free relative phases.

**P4.** On control 0 the target gets HH = I, on control 1 HZH = X. Two native H give e^(−iπ/2). For ECR: YX = −iZ on q0, so ECR after X on q0 is (I + i Z⊗X)/√2 = e^(iπ/4 Z⊗X). That is e^(iπX/4) on the target for control 0 and e^(−iπX/4) for control 1. SX = e^(iπ/4) e^(−iπX/4) turns these into e^(iπ/4) I and e^(iπ/4)(−iX) = e^(−iπ/4) X. RZ(π/2) on the control removes e^(iπ/4) and e^(−iπ/4). What is left is I on control 0 and X on control 1, with no phase.

**P5.** Controlled-(e^(iα)W) is I on control 0 and e^(iα)W on control 1: controlled-W times diag(1, e^(iα)) on the control. With α = −π/4 this is T†.

## Lab comparison

Own Python against the lab output: 2,592 settings, 9,720 gate steps, worst gap 7.9e−16. After the fixes, all states and drawings are the same as before. The browser: 702 settings, 4,122 steps, every title, note, row, outcome and chance as in the lab file, no console error. Planted changes in the lab file: 147 tried, 10 not caught. Over all settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 pseudo-random), these 10 changed no text, number or draw.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Copies are kept outside Git.

| Key | URL and version | SHA-256 | Places opened |
|---|---|---|---|
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/qpu-information | 5b60f477ce456ed2fe3189e579f55e2ee16c14d3884565ca84c3968fd9190281 | 2Q error; RZ error; Supported instructions |
| IBM, retired QPUs (inline link) | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-platform/retired-qpus | 41f514204c12afcac33518698f74daafc45c432df5a36925061854d97a9d0168 | Retired processor families: Eagle |
| IBM, processor types (evidence only) | https://quantum.cloud.ibm.com/docs/en/ibm-quantum-compute/processor-types | 76234d6febb0b095149308e1dcd11848b65f11bc424377f34a5fc17ca1859b7f | Nighthawk, Heron |
| Qiskit ECRGate, UGate (evidence only) | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.ECRGate and UGate | f72a15d4276606bec8c9dfb169140865b942eb80f7ef1c1afe09e659fe1cabcf and 6d78649a1c533886151ab80e900ff24851db4530619b286dda04b33092704808 | Matrices |
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | 7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d | PDF pp. 26, 27 and 30; Eqs. (65), (100) |
| mckay-2017-virtual-z | https://arxiv.org/pdf/1612.00858v2 | 65788992f7c55ba4f009243cf36922709e24ea2715744ccccfa0a34b7003fd89 | PDF p. 3, Eqs. (16) to (19) |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lab, last step | "Phase-adjusted max entry error ≈ 4.44 × 10⁻¹⁶": rounding shown as an error | d88cc771d97ec95156c2be953b636951de1c0154: "0, apart from computer rounding below 10⁻¹²" |
| F2 | P2 | line 28, Guess | The Guess asked how many operations ECR needs; the text listed the four | d88cc771d97ec95156c2be953b636951de1c0154: which basis needs fewer |
| F3 | P2 | lines 22, 28 | No device, date, link or direction | d88cc771d97ec95156c2be953b636951de1c0154 |
| F4 | P2 | line 28 | U(θ,φ,λ) used but not shown | d88cc771d97ec95156c2be953b636951de1c0154; dd1221e7712f4fed052cdfd8c1f346f46bb05647 names the other U of McKay et al. |
| F5 | P2 | line 22, lab note | ng-03 | d88cc771d97ec95156c2be953b636951de1c0154, 482a17689f4a03869752c5508085e81cdf9d3a62 |
| F6 | P2 | lines 16, 28 | ng-09 | d88cc771d97ec95156c2be953b636951de1c0154 |
| F7 | P2 | line 6 | The myth had no counterexample | d88cc771d97ec95156c2be953b636951de1c0154 |
| F8 | P2 | line 16 | Lab words not explained at the kid level | d88cc771d97ec95156c2be953b636951de1c0154 |
| F9 | P3 | `docs/references.md` | Two picks opened at an abstract page, not at the place named | 5d5dcb20a4c4e343c8d1f9620842f8a9370cb62b |

## Not checked

- Basis or direction of single IBM machines, and other makers' native gates: the page names none.
- Shared files (`gate-lab.ts`, `quantum.ts`, `draw.ts`) only through this lab. They were not changed.
- Screen readers by hand: tracked in #587.

## Changed claims, 2026-12-25, revision dd1221e7712f4fed052cdfd8c1f346f46bb05647

| Claim | New wording, in short | Evidence |
|---|---|---|
| ng-02 | U and the middle product shown; same pattern as McKay et al., whose U has an extra −i off the diagonal | P2; McKay p. 3, checked on 500 random angle sets |
| ng-03 | One RZ for θ = 0, one SX for θ = π/2, two SX otherwise | P3 |
| ng-07, ng-08 | Eagle ECR and retired; Heron and Nighthawk CZ; RZ virtual; on 25 December 2026 | IBM pages |
| ng-09 | A phase counts under control: native H leaves T† on the control | P5 |
| New | H on both qubits before and after turns CNOT around | Own matrices, gap about 1e−16 |
| ng-11 | New Guess: the ECR basis | Lab |

## Changed claims, 2026-12-25, revision 8475078866515c501a1deb4b01d58909cb138de1

| New or changed claim | Status | Evidence |
|---|---|---|
| ng-02, ng-06: "up to a global phase" also in the answer and in the student text on both bases (P3) | PROVEN | P2: the RZ, SX pattern gives U times e^(−i(π+φ+λ)/2). The words are needed: RZ has determinant 1 and SX has determinant i, so a one-qubit chain has determinant 1, i, −1 or −i, and T (determinant e^(iπ/4)) cannot be made with its exact phase |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: 2,000 random angle sets, the SX counts and the ECR recipe for CNOT. IBM's pages were read again.
