# Surface code (#101): Batch 21 proof and audit

Original `9900a05529e32cf134fd66b57f45181ec5eb1f60`; checked 2026-12-04 Pacific. Scope row 496, syndrome/code-distance built. Original MDX locations. [Shared evidence](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

- **SC1 PROVEN (2–6,16–22,28–44,50–68).** Vertex/face (unrotated) and alternate tile (rotated) X,Z checks are local. For chosen 3×3 rotated patch exact supports X: 0134,4578,12,67; Z:1245,3467,03,58. Binary dot product even for every pair. X row independence via unique witnesses q0,q8,q2,q6; Z via q1,q6,q0,q8. Independent X and Z supports jointly rank8, code projector trace 2^(9−8)=2. One check ancilla each means 17 physical in this extraction scheme, 9 data. Z parity circuit computes XOR onto |0⟩, projecting onto even/odd eigenspace without individual data measurement. H conjugation yields X circuit with |+⟩ control and X measurement. Propagation schedule matters, see #104.
- **SC2 PROVEN (18,31–43,59–71).** Pauli anticommutation sign is (-1)^(check support dot error's opposite component); Y has both, modulo phase. Syndrome bits mod 2 (0↔+1). Z4 gives 1100, Z3Z4 gives 0100, Z3Z4Z5 gives zero. X1X4X7 similarly zero and anticommutes with row Z at q4, so neither stabilizer. Every single error has nonzero appropriate syndrome. A pair with zero syndrome must repeat its syndrome column: for X only 1,2 or 6,7, precisely X boundary checks; Z only 0,3 or 5,8, Z boundary checks. Mixed support at most two implies each pure component harmless if both commute. This proves lower bound 3, exhibited row/column upper bound. More generally, for the regular odd rotated square family, successive row Z logical strings differ by the product of Z tiles between the two rows including edge checks; column X strings analogous. A nontrivial conjugate logical must intersect **every** representative oddly and therefore meet at least one site in each disjoint row/column. For the one-logical-qubit square family this gives distance = side length. For finite patches nearest-neighbor graph linking same-type checks across each shared qubit forces equal coefficients in any zero support product; a boundary qubit incident on just one selected-type check forces its coefficient zero. Each connected check component meets such a boundary, establishing independence in the regular square layout. This explains the chain/boundary story; not a theorem for arbitrary damaged/deformed geometries. d=3 corrects wt1 arbitrary errors (Pauli expansion and distance argument); cannot guarantee wt2 because any wt3 logical can split into wt1 and wt2 equal-syndrome errors. Zero syndrome may also be a stabilizer and harmless. Decoder selects equivalent residual check, not necessarily true microscopic chain.
- **SC3 SOURCE-VERIFIED (22, 44, 72–74).** Fowler et al. arXiv:1208.0928 §VII Fig.4, PDF pp12–13, 0.57% per circuit step (including wait/measure/prep/gates with their independent noise and matching decoder). Simulated finite-size crossover not proof of an asymptotic threshold for arbitrary devices. Google arXiv:2408.13687 §II pp2–3 Fig.1: 49 data+48 measurement+4 leakage-removal=101 of 105 qubits at d7; d3 average over 9 subgrids, d5 over 4, fits up to 250 cycles averaged X/Z bases; off-line NN 1.43±0.03 ×10^-3 per cycle =0.143±0.003%, Λ2.14±0.02 per +2d. Ensembled matching synthesis separately reported. A memory, not full algorithm. "Leading" describes architecture, not optimality. Bravyi–Kitaev quant-ph/9811052 pp3–5 derives nontrivial relative homology cycles as logical chains. Watrous 2507.11536v1 pp465–466 rotated patch definition (original IBM link 403; replacement book verified).

27 legal X/Z/Y pattern combinations independently checked, including empty, single, pair, logical row/col, squares, all sites; exact syndrome bits, class, weights and strings, 512 masks traversed for d=3, with syndrome/coset assertions on 45 nonzero weight-one/two supports per error type. Guess center Z flags two. All reading levels distinguish memory and hardware simulation. No approval: common required release and metadata/source gates remain and original threshold proof/model claims must not inherit a PASS.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

By Claude Sonnet writer for [#417](https://github.com/alinademi/quantum-computing-central/issues/417). The text above is the old ledger, copied unchanged from `36cd4f85`; its "no approval" notes describe that date. This section is a full claim table on the current lesson, sim and tests. Review pending.

**Changed since the audit pin `9900a055`.** Nothing: the MDX, sim and tests are byte-identical to the pin. Only the reading row changed (curriculum/registry). Rows below are a full table of the current text.

### Claim ledger

Line numbers are `src/content/stops/surface-code.mdx` unless stated. Old bullet names (for example "old SC1") point to the derivations above. "Recomputed" means the script described under Method.

| Claim ID | Claim / location | Status | Proof or source | Finding |
|---|---|---|---|---|
| surface-code-01 | Description and answer: local checks, chains, commuting X and Z checks, high threshold under stated noise and decoding (2–3) | PROVEN | Old SC1, SC2; threshold part source rows below | - |
| surface-code-02 | Myth and truth: silent checks do not mean safe; a crossing chain is a logical error (5–6) | PROVEN | Old SC2: Z3Z4Z5 has zero syndrome, is logical | - |
| surface-code-03 | Kid: two kinds of checks; an inner fault sounds two alarms, an edge fault maybe one; touching faults cancel alarms (16) | PROVEN | Old SC2; syndrome columns recomputed | - |
| surface-code-04 | Kid: a crossing trail is silent; three faults on the middle row can change the secret; wider is harder but has more places to fail (18) | PROVEN | Old SC2 (Z type; the text says "in the right direction") | - |
| surface-code-05 | Kid: leading plan, nearby links, relatively high tolerated fault rate; larger helps only if faults are rare and repair works (20) | SOURCE-VERIFIED | Fowler p. 2 (about 1% per operation, nearest neighbour), p. 11–12 | - |
| surface-code-06 | Kid: 2024 patches of width 3, 5, 7; with the neural-network decoder, two more in width cut errors per cycle to a little under half; memory only (20) | SOURCE-VERIFIED | Google v1 pp. 1–3; 1/2.14 = 0.467 | - |
| surface-code-07 | Student: data on a grid, check qubits touch about four (fewer at the edge), read X or Z products, not the state (26) | PROVEN | Old SC1 | - |
| surface-code-08 | Student: nine-qubit layout, eight checks, all +1 at the start (28–36) | PROVEN | Old SC1 | - |
| surface-code-09 | Student: Z4 flips two X checks; adding Z3 one; adding Z5 none; row is logical Z; column of X faults can be logical X (36) | PROVEN | Old SC2; recomputed syndromes 1100, 0100, 0000; column q1q4q7 silent | - |
| surface-code-10 | Student: d = 3; corrects any one data error with ideal checks, not every two; larger patch, longer logical chain; real checks repeated (38) | PROVEN | Old SC2 | - |
| surface-code-11 | Student: Fowler Fig. 4 threshold about 0.57% per circuit step in their model; larger d helps below it; not universal (40) | SOURCE-VERIFIED | Fowler p. 11 text, p. 12 Fig. 4 | - |
| surface-code-12 | Student: Google d = 3, 5, 7 on a 105-qubit chip; offline neural decoder Λ = 2.14 ± 0.02; d = 7 with 101 qubits 0.143% ± 0.003% per cycle; memory only (40) | SOURCE-VERIFIED | Google v1 pp. 1–3, Fig. 1; Nature 638, 920 per arXiv page | - |
| surface-code-13 | Engineer: Bravyi–Kitaev: qubits on edges, X on vertices, Z on faces; rotated layout with weight-2 boundary checks (46) | SOURCE-VERIFIED | BK pp. 1–3; Watrous pp. 465–466 | - |
| surface-code-14 | Engineer: parity can be collected on a helper by CNOTs (\|0⟩ target for Z, \|+⟩ control for X); schedule matters (46) | PROVEN | Old SC1 | - |
| surface-code-15 | Engineer: eight listed generators commute; independent by the named witness qubits; dimension 2; 17 physical qubits, 9 data (48–59) | PROVEN | Old SC1; recomputed ranks 4 and 4 | - |
| surface-code-16 | Engineer: syndrome formulas; Z4 → 1100, Z3Z4 → 0100, Z3Z4Z5 → zero; X1X4X7 commutes and meets the row once (61–68) | PROVEN | Old SC2; recomputed | - |
| surface-code-17 | Engineer: distance 3 argument, duplicate columns are checks; [[9,1,3]]; harmless large errors; zero syndrome is ambiguous (70) | PROVEN | Old SC2; recomputed: dX = dZ = 3, duplicate X columns (1,2), (6,7), Z columns (0,3), (5,8) | - |
| surface-code-18 | Engineer: repeated extraction and decoding; correction up to a stabilizer; no guarantee for high weight (72) | PROVEN | Old SC2 | - |
| surface-code-19 | Engineer: Fowler §VII, p_th ≈ 0.0057, independent stochastic errors on gates, idle, preparation, measurement, matching decoder; model-dependent (72) | SOURCE-VERIFIED | Fowler p. 11 (error list 1–5, matching, 0.57%) | - |
| surface-code-20 | Engineer: Google §II numbers, decoder-specific memory results; leading architecture, not proven optimal (72) | SOURCE-VERIFIED | Google v1 pp. 2–3 | - |
| surface-code-21 | Lab intro, badge "Math calculation", notShown (76) | PROVEN | Matches sim: ideal syndromes only | - |
| surface-code-22 | Lab readouts (surface-code.ts, mathLab) | PROVEN | All 27 settings: syndromes and effect equal the recomputed values; tests 4/4 | - |
| surface-code-23 | Guess: Z on q4 changes 2 check bits (surface-code.ts, guess) | PROVEN | Recomputed | - |
| surface-code-24 | Scope: 2D grid, data and check qubits, neighbour links, high threshold, leading plan, at all levels; Needs syndrome, code-distance | PROVEN | curriculum.md:496; lines 16–20, 26–40, 46–72 | - |
| surface-code-25 | Reading rows: Watrous surface codes p. 465; Fowler §§III, VII, Fig. 4; Bravyi–Kitaev boundaries (references.md:2156–2158) | SOURCE-VERIFIED | Bodies read at those places | - |

### Method and recomputed numbers

Own Python script: check supports as bit masks; every X/Z overlap even; ranks 4 and 4; exhaustive minimum over 511 masks for dX and dZ (both 3); own syndrome and class for each of the 27 lab settings, equal to the sim. 1/2.14 = 0.467, so "a little under half" holds.

`node --test src/lib/sims/surface-code.test.ts` (Node v24.18.0) on 68a25e54: 4/4 pass.

### Sources (scoped)

Downloaded once, logged out, on 2026-12-22 into scratch; bodies are not committed. Re-fetch from the URL and compare the SHA-256. For arXiv ids the reader link may be the abstract page; the body read is the PDF of that version. Text read with `pdftotext -layout`; page numbers are PDF pages.

| Key | Body URL | Version | Date | SHA-256 | Licence | HTTP | Places checked |
|---|---|---|---|---|---|---|---|
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | v1 | 2026-12-22 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | http://creativecommons.org/licenses/by/4.0/ | 200 | pp. 1–3: abstract, §II, Fig. 1 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | 2026-12-22 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | http://creativecommons.org/licenses/by-sa/4.0/ | 200 | pp. 465–466 |
| fowler-2012-surface | https://arxiv.org/pdf/1208.0928v2 | v2 | 2026-12-22 | `eaeb6b9d1283fc0fe1040aebb8248a6ea2e7f514ed3981cd8bbfa9e1fb4d4000` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | p. 2; p. 11 error model and threshold; p. 12 Fig. 4 |
| bravyi-1998-lattice | https://arxiv.org/pdf/quant-ph/9811052v1 | v1 | 2026-12-22 | `7c1aceff806cbc7ac9d1e8226d18c88bc967e1e513a04d375d119d86663576e8` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | pp. 1–3 definitions and boundaries |

Reader links of this lesson (inline and reading rows) resolve to these bodies or their abstract pages: all HTTP 200; every `#page=` is inside the page count and no other anchor is used except as listed.

**Disposition.** No finding. No open claim. Not run here: build, browser check of the page, full `npm test`, full registry `--links` replay (#9). Screen-reader and manual contrast: not run, see #587.

## Current revision, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611 changed no finding here. The section above was written on `68a25e542b2ee9f94699f630f20fa1272588b980`; the lesson, its sim and its tests are the same at this revision. This page was opened in a real browser at 320, 390, 768 and 1280px. Review pending.
