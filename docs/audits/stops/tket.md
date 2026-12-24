# tket: lesson build (#154)

[Issue #154](https://github.com/alinademi/quantum-algos/issues/154). Writer evidence for a new lesson. Audited 2026-12-24 at commit fd6c408f9f6f681bed6c5c1109aa9f2fb098751d. Line numbers refer to `src/content/stops/tket.mdx` at that commit. Sim `src/lib/sims/tket.ts`, tests `tket.test.ts`.

**Scope:** Quantinuum's platform-neutral compiler and SDK (pytket). **Needs:** transpilation (built).

**Model:** ideal CNOT and Rz gates, any pair of qubits may interact. The circuits are ours. pytket was not installed or run, so the lesson says nothing about its output beyond its documentation.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tk-01 | A software kit and optimising compiler from Quantinuum for many devices and simulators, used from Python (3, 26) | Documentation | SOURCE-VERIFIED | TKET documentation home; PyPI page | Read 2026-12-24 |
| tk-02 | pytket 2.18.6 released 16 December 2026 (26) | Release fact | SOURCE-VERIFIED | PyPI release page and JSON upload time | The documentation home still named 2.18.5 |
| tk-03 | Extension packages connect to devices from several makers, among them IBM, IQM and Amazon Braket (5-6, 26) | Documentation | SOURCE-VERIFIED | Extension packages page: "quantum devices from Quantinuum and IBM", IQMBackend, BraketBackend | The same page lists older Quantinuum device names |
| tk-04 | The compiler paper was written at Cambridge Quantum Computing (26) | History | SOURCE-VERIFIED | Sivarajah et al. p. 1 | none |
| tk-05 | Compiling makes a circuit fit the device and simplifies it (28) | Documentation | SOURCE-VERIFIED | User guide, Compilation | none |
| tk-06 | A phase gadget turns a phase by the parity of several qubits (30) | Definition | SOURCE-VERIFIED and PROVEN | Cowtan et al. p. 3; P1 | none |
| tk-07 | 4 qubits: 6 CNOTs both ways, 6 layers against 4; the Rz adds one (32) | Exact numbers | PROVEN | P2; tests | none |
| tk-08 | Fewer layers is not fewer gates; the tree needs other pairs (34) | Limit | PROVEN | P2 | none |
| tk-09 | The identity and its proof (40-46) | Theorem | PROVEN | P1; tests build the whole matrix for 2 to 8 qubits | none |
| tk-10 | 2(n-1) CNOTs; depth 2(n-1) or 2⌈log₂ n⌉, CNOT layers only (48) | Theorem | PROVEN | P2; tests for every n from 2 to 8; Cowtan et al. p. 4 | The two tie at 2 and 3 qubits, said on the page. Not claimed to be the best of all circuits |
| tk-11 | The chain form is easier to route on a line (48) | Documentation | SOURCE-VERIFIED | User guide, Optimisations | none |
| tk-12 | PauliExpBox defaults to the tree, OptimisePhaseGadgets to the chain; angles in half-turns (50) | Documentation | SOURCE-VERIFIED | API reference, circuit and passes pages | Dated 2026-12-24 |
| tk-13 | Other passes remove cancelling gates, merge rotations, drop diagonal rotations before measurement (52) | Source statement | SOURCE-VERIFIED | Sivarajah et al. p. 20 | none |
| tk-14 | Lab: 2 to 8 qubits, chain or tree, four angles, "Exact simulation" (56-59) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. The identity.** C is made of CNOT gates, so it sends each basis state |x⟩ to a basis state whose qubit 0 holds p = x₁ ⊕ … ⊕ xₙ. Rz(θ) = diag(e^(−iθ/2), e^(iθ/2)) multiplies it by e^(−i(−1)^p θ/2). C† is C backwards and returns |x⟩. Z⊗…⊗Z |x⟩ = (−1)^p |x⟩, so exp(−iθ Z⊗…⊗Z/2) gives the same number on every basis state. Both are linear, so they are equal.

**P2. Counts.** Say a qubit is active while it holds a part of the parity not yet passed on. Each CNOT in C passes one active qubit's part to another, so C uses n − 1 CNOTs and C† the same: 2(n − 1). Chain: CNOT (n−1→n−2), (n−2→n−3), …, (1→0). Each shares a qubit with the next, so the depth is n − 1 each way. Tree: in each layer the active qubits are paired, which leaves ⌈m/2⌉ of m. After k layers ⌈n/2ᵏ⌉ are left, which is 1 first when k = ⌈log₂ n⌉. Qubit 0 takes part in every one of these layers, both ways, so the CNOT depth is exactly 2⌈log₂ n⌉. The Rz sits between C and C† on qubit 0, which adds one layer.

## Reported results

Sivarajah and others compare tket with other compilers. No comparison or ranking is repeated here.

## Source errors and errata

None found. The journal version of the compiler paper (Quantum Sci. Technol. 6, 014003) was not compared with arXiv v3. The documentation pages name a current release and can change.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git. The PyPI release page answered curl with a bot check; it was read in a browser, and the release time comes from the JSON.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| cowtan-2019-gadgets | https://arxiv.org/pdf/1906.01734v1 | arXiv v1 | 200, 552777 | `6019083fcde59bb014a2e1c5e26243dddd39f87fd940f3b875fcc19fa1fb0676` | Title and authors | PDF pp. 1-4 |
| sivarajah-2020-tket | https://arxiv.org/pdf/2003.10611v3 | arXiv v3 | 200, 2331698 | `53af584314bf2a9b71716058f5ca981e559ae1ce3b5be0e9c53fd112c8197d9c` | Title and authors | PDF pp. 1, 18, 20 |
| tket-docs | https://docs.quantinuum.com/tket/ | live | 200, 172087 | `c75d93b6b7692fc2a2a57adf69594b483fd78c7e6a03ea91777583e31a84263a` | Page title | Home page |
| tket-docs | https://docs.quantinuum.com/tket/user-guide/manual/manual_compiler.html | pytket 2.18 | 200, 737923 | `09c4b8ab0af78b2895a29e9599c5926eb0930d209b9fd2e13c54efcf1c2a3edb` | Page title | Compilation, Optimisations |
| tket-docs | https://docs.quantinuum.com/tket/api-docs/passes.html | 2.18.6 | 200, 648528 | `9494459740bb5860320dcf053cd7ad8547d911f177e6013c001bb64e5501e0be` | Page title | OptimisePhaseGadgets, RemoveRedundancies |
| tket-docs | https://docs.quantinuum.com/tket/api-docs/circuit.html | 2.18.6 | 200, 1079523 | `92fec50a9751a7bb4b2c1d6092aa5f5e693199604cb591792a7c90a672577902` | Page title | PauliExpBox, angle units |
| tket-docs | https://docs.quantinuum.com/tket/api-docs/extensions.html | 2.18.6 | 200, 101994 | `1d99fe308e6924dd2d4e071d7469b8f460cd035a43004272985ff98d0b59ef6e` | Page title | Extension list and backends |
| pytket-pypi | https://pypi.org/pypi/pytket/json | 2.18.6 | 200, 1721100 | `8319b1fbad80bd3c7f0b88c35af270fb08f8f574de9dca6b14b88e7e80e35414` | Project name and version | Version, license, upload time |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#154](https://github.com/alinademi/quantum-algos/issues/154).
