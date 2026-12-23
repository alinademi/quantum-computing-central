# Transversal gates and Eastin–Knill (#108): Batch 21 proof

Original `9900a05529e32cf134fd66b57f45181ec5eb1f60`, 2026-12-04 Pacific, repair #522. Curriculum 504; fault-tolerance, CSS built. [Shared evidence](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

- **TG1 PROVEN (2–6,16–22,28,42).** A product unitary on disjoint parts conjugates any error supported on one part to one on same part; one qubit per block, fault support cannot grow within any block from that fault. Multiple faults may accumulate across parts, EC needed. Local detectability PEP=c_E P for arbitrary single-site E iff each Pauli basis error has scalar compression (for stabilizer code d≥2). Expand arbitrary error linearly. This is exact detectability, not a theorem for approximate codes or leakage.
- **TG2 PROVEN, original proof precision repaired (3,6,20–22,34,44–46).** Let physical transversal group G be the subgroup of the compact product ∏U(d_j) that maps code projector P onto itself. Inverse exists, group closed as preimage of P under continuous conjugation. Closed subgroup is compact Lie (standard closed subgroup theorem). Lie algebra generator H=Σ H_j satisfies [H,P]=0 since e^(itH) preserves P; by detection P H_j P=c_jP, hence H restricted to code scalar. Every connected identity-component element is a product of exponentials of Lie generators; it acts by scalar phase. Compact Lie components open; finite subcover of open components => finitely many of them. Projective logical image is therefore finite, cannot be dense in PU(D) for nontrivial D≥2. Original "finitely many gates" was false literally with continuous global phases; corrected projective image and physical group vs logical group. For a fixed number of blocks, tensor-product code projector and arbitrary operator on a part decomposed into products of one-site block operators imply scalar compression on each part; same proof works. Not a bound for arbitrary changing encodings or nonunitary measurement. Eastin–Knill 0811.4262v2 pp2–3 Theorem1 and Corollary1; Zeng–Cross–Chuang 0706.1382 §§II–IV prior additive-code result, not proof of general theorem.
- **TG3 PROVEN (6,30–34,48–63).** For a CSS coset W_j and diagonal D^⊗n, projection overlap is |W_j|^-1 sum exp(iφ wt(w)); cross overlaps zero because disjoint supports. Steane simplex weights (0:1,4:7), complemented (7:1,3:7), hence T overlaps −3/4 and (3/4)e^(3iπ/4), leakage 1−9/16=7/16 both, S phases 1 and −i. RM simplex 4D (0:1,8:15), complementary 15:1,7:15 yields T phases 1,e^(−iπ/4), i.e. logical T†; S phases 1,−i. H Fourier transform of uniform subgroup state: sum over all binary strings turns character sum zero off orthogonal complement and constant within it. Steane H swaps X/Z and logical X/Z, so logical H. RM inner Hamming space has 2048 words, only 32 supported in two logical kets; on W0 image uniform, projection prob 32/2048=1/64; for W1 use character (-1)^wt on complement (constant sign on logical cosets), same leakage. Matching block CNOT sends CSS checks to products, logical X/Z to CNOT (see CSS). Five-qubit XZZXI maps on target X-check support XIIXI by control CNOT; weight2 nontrivial and not stabilizer (distance3, original stabilizer weights4), fails stabilizer preservation.
- **TG4 FINITE PROVEN/NUMERIC CHECK (38,58–65).** For 5-qubit projector use +1 stabilizers on |0^5⟩: normalized sum of their action; |1_L⟩ obtained by all-X. Matrix every gate as direct tensor product via 2×2 pair updates; all 27 code/gate combinations compared with precomputed leak (absolute <2e−9). Clifford-only efficient simulation requires stabilizer preparations and Pauli measurements; this qualification is added in candidate. Code preservation table: 5 code X,Z,SH,(SH)†; Steane X,Z,H,S,S†,SH,(SH)†; RM X,Z,S,S†,T,T†. For Clifford gates conjugate stabilizers using X↔Z under H and X→Y under S, check phase and span; T leakage via the discrete phase sum above, and for 5-qubit uniform signed support use finite exact eighth-root phases. The direct numerical check verifies the menu and projected matrix entries up to global phase, not arbitrary gate families. No claims about all nonuniform site gates beyond TG2.
- **TG5 SOURCE-VERIFIED and independent gate identity (30,34,67–73).** T injection: after CNOT data→magic |T⟩, Z result 0 gives T data, result1 gives T† up to phase, S corrects. Not unitary on block alone. Gottesman 0904.2557v1 §§4.3,4.5 pp22–23,30–32; BK quant-ph/0403025; Anderson–Duclos-Cianci–Poulin 1403.2734v1 pp1–4 code switching as two gauges, Clifford from Steane and non-Clifford π/8/controlled-controlled phase from RM. Full switching fault-tolerance gadget proof not independently reconstructed. Postler et al. 2111.12654v3 pp3–6 actual trapped-ion two logical blocks and teleportation. Book Watrous 2507.11536v1 p477 instead of failed IBM reader.

Original engineer 320px table overflow corrected as short paragraphs with identical weight/phase claims; 80 visits including this stop now pass. Guess T leaks, not logical T/T†. All three levels cover impossibility and exits, not all code gates. No approval until switching proof and common required release gates.

**Checker coverage limit:** finite projected matrices with anchor states were compared, but codeInfo is from the simulator; the color-code S relative phase has not been independently asserted by the executable.

## 2026-12-05 proof and source follow-up

[Independent proof reconstruction and remaining obligations](https://github.com/alinademi/quantum-algos/blob/e70dda085fdb34d2232638e2ae961e865c890ace/docs/audits/batch-21-proof-followup.md). Exact repaired candidate [82f5e83](https://github.com/alinademi/quantum-algos/commit/82f5e839171e778e3b55075a9a00212376bca694). P3 supplies explicit Steane/15-qubit Reed–Muller binary gauge algebra and one-fault switching argument. It does not certify a general arbitrary-distance switching implementation. The original ledger remains as historical evidence. No approval while any required gate is unresolved.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet, ticket #417 (builder B). Lesson `src/content/stops/transversal-gates.mdx` (`mdx`). The text above is the old record from `c952e2f9`, left as written. Changed since pin `9900a055`: the #522, #405, #539 and #549 wording and table scrolling. "TG1" to "TG5" are the derivations above.

| Claim ID | Claim and line | Status | Proof or source | Finding |
|---|---|---|---|---|
| transversal-01 | `mdx:3,17,29`: acts qubit by qubit, or on matching qubits of two blocks; one fault cannot spread inside a block; it can copy to the partner | PROVEN | TG1 | - |
| transversal-02 | `mdx:3,21,37,45,47`: Eastin-Knill: a code detecting any single-subsystem error has no universal transversal logical set (Corollary 1) | SOURCE-VERIFIED; PROVEN | 0811.4262v2 p.2 (Theorem 1), p.3 (Corollary 1); TG2 | - |
| transversal-03 | `mdx:5-6` myth, `mdx:19,31`: Steane does H, S, CNOT this way, not T; 15-qubit code does T not H | PROVEN | TG3; own run 2026-12-22 | - |
| transversal-04 | `mdx:23` kid: not every change splits into pages; the theorem has conditions | PROVEN | TG2 hypotheses | - |
| transversal-05 | `mdx:29,45`: definitions of transversal and local error detection; d ≥ 2 for stabilizer codes; r + s bound | PROVEN | TG1; 0811.4262v2 p.1; Gottesman 0904.2557v1 pp.22-23 | - |
| transversal-06 | `mdx:31`: X, Z, H on all seven are logical; S gives S†; CNOT pairwise is logical CNOT; these generate Clifford | PROVEN | TG3; own run | - |
| transversal-07 | `mdx:31`: Clifford with stabilizer preparations and Pauli measurements is efficiently simulable, "so" not universal | PROVEN (non-universality: the Clifford group is finite) | Gottesman p.23; Gottesman-Knill lesson | P3: "so" rests non-universality on easy simulation, which alone proves it only if BPP ≠ BQP. Words: "These form a finite set of logical gates, so they are not universal. A classical computer can even simulate ..." |
| transversal-08 | `mdx:33`: T on seven: overlap −3/4, 9/16 stays, 7/16 = 0.4375 leaves | PROVEN | TG3; own run: overlap −0.75, leak 0.4375 on both logical states | - |
| transversal-09 | `mdx:35`: 15-qubit code: word weights 0/8 and 15/7; T on all is logical T†; H leaks 63/64 | PROVEN | TG3; own run: weights {0:1, 8:15}, {15:1, 7:15}; H inside 1/64 | - |
| transversal-10 | `mdx:39,66-70,74`: preserved and leaking gates for the five, Steane and 15-qubit codes; SH cycles X, Y, Z | PROVEN | TG3, TG4; own run: five-qubit H, S leak 0.9375, T 0.546875, X, Z, SH, (SH)† leak 0; `transversal-gates.test.ts` checks all 27 | - |
| transversal-11 | `mdx:37,78`: injection with logical CNOT, measurement, Clifford fix; not unitary; cost per T gate | SOURCE-VERIFIED; PROVEN | Gottesman pp.30, 32 (§4.5, Fig. 6); TG5 | - |
| transversal-12 | `mdx:37,78`: code switching Steane and 15-qubit: Clifford from one, T and CCZ from the other; same subsystem code in two gauges | SOURCE-VERIFIED | Anderson et al. 1403.2734v1 abstract p.1; PRL 113, 080501 | - |
| transversal-13 | `mdx:49`: Lie group proof: closed subgroup, identity component acts as a phase, finite projective image; same for a fixed number of blocks | PROVEN | TG2 | - |
| transversal-14 | `mdx:49`: proved first for GF(4)-additive codes by Zeng, Cross, Chuang (2007) | SOURCE-VERIFIED | 0706.1382v3 abstract p.1; 0811.4262v2 p.1 | - |
| transversal-15 | `mdx:49`: theorem does not forbid measurement with feed-forward, non-transversal gates, codes missing some errors, code change | PROVEN (hypotheses of TG2) | 0811.4262v2 pp.3-4 | - |
| transversal-16 | `mdx:51-60`: diagonal-gate closed form and table | PROVEN | TG3; own run: T: 3/4 size, leak 7/16; S: 1, −i; 15-qubit T: 1, e^(−iπ/4) | - |
| transversal-17 | `mdx:62`: H^⊗7 keeps the stabilizer group; H^⊗15 keeps 32 of 2048 words | PROVEN | TG3 | - |
| transversal-18 | `mdx:76`: CNOT maps X⊗I → X⊗X, I⊗Z → Z⊗Z; keeps any CSS code; five-qubit check XZZXI gives XIIXI, not a stabilizer | PROVEN | TG3; Gottesman p.23 | - |
| transversal-19 | `mdx:80`: Postler et al. 2022: logical CNOT on two seven-qubit color code blocks, magic state, T by teleportation | SOURCE-VERIFIED | 2111.12654v3 abstract p.1; Nature 605, 675 | - |
| transversal-20 | `mdx:84-86` lab, rows, badge, not-shown, Guess "leaves the code space" | PROVEN | TG3, TG4; test passes; sim read | - |

Learn more picks (Watrous PDF p.477 "Transversal gate implementations", Gottesman §4.3, Eastin-Knill abs) opened and on topic.

Result on this text: no P1 or P2. One P3 (transversal-07). No open row. Not a PASS.

### Sources opened

Fetched logged out by the batch download job. Bodies are kept outside Git; re-fetch from the URL.

| Source (place checked) | URL fetched | Version | HTTP | Date | SHA-256 | Licence |
|---|---|---|---|---|---|---|
| 0811.4262: pp.1-4 | https://arxiv.org/pdf/0811.4262v2 | v2 | 200 | 2026-12-22 | `7b08440c2cbda17452eb4eac8b6e786379b498eec3de361331a04aaff71e3ef6` | not established |
| 0904.2557: pp.22-23, 30, 32 | https://arxiv.org/pdf/0904.2557v1 | v1 | 200 | 2026-12-22 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | not established |
| 0706.1382: abstract | https://arxiv.org/pdf/0706.1382v3 | v3 | 200 | 2026-12-22 | `e039e5dd883b7d2af79e4af53fef4b234f05aba64f45006c1107de0c491f4231` | not established |
| 1403.2734: abstract p.1 | https://arxiv.org/pdf/1403.2734v1 | v1 | 200 | 2026-12-22 | `5957355aefc80c60fc17d97881ca3c73bee9dbc096d83db6fb15fc35779003a3` | not established |
| 2111.12654: abstract, pp.3-6 | https://arxiv.org/pdf/2111.12654v3 | v3 | 200 | 2026-12-22 | `26310517d606b0c43d49a74a5c446715e57f81f989220d99e9ef9041795e5a08` | not established |
| quant-ph/0403025: abstract | https://arxiv.org/pdf/quant-ph/0403025v2 | v2 | 200 | 2026-12-22 | `10f50c4d23b916068cb5e0de5e77db100bbaf33b8355da61dfaddcd4d61f2a59` | not established |
| 2507.11536: PDF p.477 | https://arxiv.org/pdf/2507.11536v1 | v1 | 200 | 2026-12-22 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | not established |

## Repair results, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. The rows above stay as they were found. Each finding below was checked at its source and repaired in the lesson. Line numbers are `src/content/stops/transversal-gates.mdx` at this revision. Review pending.

| Row | Words now in the lesson | Commit | Proof or source | Status now |
|---|---|---|---|---|
| transversal-07 | "These generate a finite group of logical gates, the [Clifford group](/learn/clifford-group/), so these gates alone are not universal. A classical computer can even simulate Clifford circuits" (line 31) | `afa7b1f5` | The Clifford group on a fixed number of qubits is finite (up to phase), so it cannot be dense; Gottesman 0904.2557v1, p. 23. Simulation is now a second, separate fact | PROVEN |
