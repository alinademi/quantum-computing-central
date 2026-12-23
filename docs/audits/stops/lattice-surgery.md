# Lattice surgery (#106): Batch 21 proof and audit

Pinned `9900a05529e32cf134fd66b57f45181ec5eb1f60`, 2026-12-04 Pacific. Candidate #522. Curriculum 505: surface code built; local merge/split, CNOT/braiding contrast. [Shared evidence](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

- **LS1 PROVEN (2–6,16–22,28–35,42–44).** Rotated 3×3 patches each rank8, n9 (proof #101). In 3×7 geometry 12 internal plaquettes (six of each), 6 boundary X tiles (3 top,3 bottom), 2 boundary Z tiles (one per side) => 20 checks. Adjacent same-type checks form diagonal connected graph; boundary singleton witnesses force zero in any vanishing combination, so rank20 and k=1; distance≥3 because conjugate nontrivial strings intersect all 3 disjoint rows or 7 disjoint columns, representatives homologous via products of strips, shorter X column realizes 3. Of joint checks 14 old, 2 updated Z from old seam-side Z times seam Z (certain +1), 4 new X. Multiply the four X supports: seam qubits each occur twice, outer facing columns once, hence product X̄_AX̄_B modulo old stabilizers. Each individual X check anticommutes with some initial seam Z; only whole product commutes with every initial seam Z. Products over proper subsets have expectation 0; moment inversion gives joint outcomes uniform conditioned on their product, or all 16 outcomes equally likely when joint logical sign random. For ZZ merge transpose X↔Z and rows↔columns.
- **LS2 PROVEN in ideal model (4–6,33–39,44–46, Guess).** Logical measurement of P=X_AX_B implements projectors Π_s=(I+sP)/2. On arbitrary product input unnormalized |ψφ⟩+s X|ψ⟩X|φ⟩ divided by 2, probability (1+s⟨P⟩)/2. Rank of parity sector 2 within four logical dimensions, not a two-qubit unitary. X_m=X_A equivalent to s X_B; Z_m=Z_AZ_B, physical row includes seam Z. For |00⟩ parity outcomes each 1/2, giving (|00⟩+s|11⟩)/√2, with XX=s, ZZ=1, all individual X/Z expectations zero. For |++⟩ XX=+1 deterministic (requested −1 impossible); mixed |0+⟩ or |+0⟩ random. ZZ dual cases. Split measures seam Z (X dual): original facing-edge Z check equals new Z check times seam Z outcomes, so signs are known; X joint product persists because it avoids seam. X-signed merges change phase frame; preserve long-row Z up to seam-product sign. Projected Bell-state example in tracked frame; arbitrary input collapse is irreversible, so original “nothing is lost” narrowed. Z-preserving split is isometry |0⟩→|00⟩, |1⟩→|11⟩ with sign frame, follows common Z parity +1 and merged logical Z/X action. Existing state-vector regression on 21 qubits compares chosen branches, not all physical seam outcomes. Full arbitrary branch frame equivalence proof above fixes parity rather than every syndrome outcome.
- **LS3 PROVEN (38,48).** Start |c⟩|+⟩_a|t⟩. First ZZ parity outcome m1 fixes a=c⊕m1 with amplitude 1/√2. Project (I+(-1)^m2 X_a X_t)/2 and read a=m3: unique term with flip f=c⊕m1⊕m3 gives amplitude (-1)^(m2 f)/(2√2), target t⊕f. Apply X_t^(m1⊕m3) Z_c^m2 → t⊕c and phase (-1)^(m2(m1⊕m3)), independent of c,t. Therefore each of eight branch Kraus operators equals global phase×CNOT/√8 for all coherent inputs (linearity); probabilities 1/8 independent of input. All 32 basis-column/branch pairs checked. Lab itself is one merge and split, not CNOT protocol simulation; text fixed misleading "three-merge recipe."
- **LS4 SOURCE-VERIFIED, resource qualifications (20–22,40,48–54).** Horsman et al. 1111.4022v3 Sec3.1 pp8–9, Eqs2–5; split Sec3.2 pp10–11 Eq8; CNOT Sec4.1 pp11–12; §6 pp16–17: schedule repeated d rounds for separated operations; preprepared d×2d control avoids first merge and split + second merge concurrent, yielding d rounds for cited arrangement (not general all layouts guarantee). Defect double qubit area ∼6d² vs planar ∼2d² per cited estimate; 53 physical qubits d3 CNOT for rotated layout (p22 33 data+20 syndrome), historical “half” claim only known then. Resource proof for arbitrary faulty circuits or all layouts not independently established. Litinski 1808.02892v3 Sec1–2 patch operations and Table1 p14: 121d³ vs 750d³ data-qubit cycles of 15→1 factory, time step d cycles model, one T-state consumed per ideal T rotation, not measured numbers. Terhal 1302.3428 §III.B.3 pp30–31.
- **LS5 SOURCE-VERIFIED (56–58).** Lacroix et al. 2412.14256v1 p7 Fig5 reports teleportation fidelities 86.5(1)%–90.7(1)% on d3 color codes; not surface-code FT gate. Erhard et al. 2006.03071 pp2–4 Fig2/3 10-qubit ion processor, entanglement and teleportation. Wang et al. 2606.06598 pp4–5 Fig4, d3, logical Bell/algorithm and gate-teleported R_X(π/4), 0.943 conditional detected-error-free fidelity; not unconditional. Lin et al. 2607.01473 pp2–5 Fig1–4 107-qubit processor, d3 local surgery operations CNOT/H/S with multi-round syndrome neural decoding and no post-selection. Both 2026 arXiv preprints as of checked date. Not proof of a full scalable FT computer.

All 2 merge modes × 4 inputs × 2 requested parity outcomes (16 settings): independent chance, followed branch, rank/check counts, pair expectations, distance, parity product and restored checks compared. Exact checks, not noisy circuit evidence. Guess Bell pair. No approval while remaining independent fault-tolerant resource proof and common verification gates open.

**Checker coverage limit:** the finite pair-state parity expectations were checked independently; the observer subsequently derived and checked all 16 menu rows for per-patch after expectations, before/during joint, random/other/seam counts and merged conjugate. Those assertions are preserved in the extended shared checker.

**Observer correction:** answer and kid round requirement now limited to the separated layout, as in student/engineer. It is not a universal lower bound for every schedule.

## 2026-12-05 proof and source follow-up

[Independent proof reconstruction and remaining obligations](https://github.com/alinademi/quantum-algos/blob/e70dda085fdb34d2232638e2ae961e865c890ace/docs/audits/batch-21-proof-followup.md). Exact repaired candidate [82f5e83](https://github.com/alinademi/quantum-algos/commit/82f5e839171e778e3b55075a9a00212376bca694). P4 gives the phenomenological check-history distance argument and identifies the precise remaining circuit-level hook/order and mixed-boundary deformation proof; no circuit-distance certification. The original ledger remains as historical evidence. No approval while any required gate is unresolved.

## 2026-12-05 remaining mathematical proof follow-up

LS4: explicit verified-cat local circuit proof for odd d, R>=d, ideal syndrome endpoints. Every physical Pauli fault yields at most one spatial/time step per CSS sector, with same-check diagonal edges and seam boundary classes; fewer than d faults cannot cause undetected logical failure. Not a proof for arbitrary order or the optimized standard single-ancilla schedule. Lesson clarifies d syndrome rounds vs primitive ticks and hook-safe extraction.

Review: independent observer /root/observer21 — scientific PASS within the explicitly stated hypotheses, release FAIL/HOLD. Replayed proof computations and lesson qualification diff. Scoped 121 source bodies and canonical links passed; npm test, build, type check, independent checks and 80 browser visits passed. Full registry live checker and remaining manual accessibility/AT checks not certified. Do not close as complete, approve, merge, or advance coverage. Exact repair candidate [fe02bca](https://github.com/alinademi/quantum-algos/commit/fe02bcac167177c8289ad709f7c9c821b82214c3); [proof](https://github.com/alinademi/quantum-algos/blob/e0562fd62c3ea732e9ecf002fb25a21a38820f51/docs/audits/batch-21-remaining-proofs.md); [replay](https://github.com/alinademi/quantum-algos/blob/e0562fd62c3ea732e9ecf002fb25a21a38820f51/docs/audits/batch-21-remaining-proofs.log).

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet, ticket #417 (builder B). Lesson `src/content/stops/lattice-surgery.mdx` (`mdx`). The text above is the old record from `489caef5`, left as written. Changed since pin `9900a055`: the #522 scope wording. "LS1" to "LS5" are the derivations above.

| Claim ID | Claim and line | Status | Proof or source | Finding |
|---|---|---|---|---|
| lattice-01 | `mdx:2,3,18,30`, curriculum row: merge measures a joint logical Pauli with nearby checks, split separates again | PROVEN | LS1, LS2 | - |
| lattice-02 | `mdx:3,22,42,56`: about d rounds per merge or split in the separated layout | SOURCE-VERIFIED | Horsman 1111.4022v3 p.9 (§3.1), p.10 (§3.2) | - |
| lattice-03 | `mdx:3,38`: CNOT from two joint measurements, ancilla Z measurement, Pauli corrections | PROVEN | LS3; own run 2026-12-22: 8 outcome patterns × 4 basis inputs give CNOT, one common phase per pattern, each weight 1/8 | - |
| lattice-04 | `mdx:3,58`: introduced by Horsman et al. 2012 to avoid transversal gates and braiding | SOURCE-VERIFIED | Horsman p.1 abstract | - |
| lattice-05 | `mdx:5-6` myth, `mdx:30,34`: merge is not unitary, two in one out, random outcome, Bell pair from two zeros | PROVEN | LS2; Horsman p.9 (not unitary) | - |
| lattice-06 | `mdx:16-20` kid: joining and cutting, only agreement is learned, neighbor-only, no moving | PROVEN in ideal model | LS2; history part lattice-18 | - |
| lattice-07 | `mdx:22` kid: seam guards each random, only combined answer means something; join alone is not a gate | PROVEN for the four new X-type checks | LS1 | P3: two other new seam checks (Z type) give a sure +1, so not every guard across the strip is random |
| lattice-08 | `mdx:28`: 3×3 patch, 8 checks, one logical qubit; Z̄ a row, X̄ a column; which edges chains end on | PROVEN | LS1 | - |
| lattice-09 | `mdx:30,50`: 3×7 merge: 14 old checks, 2 new Z checks of weight 4, 4 new X checks, 20 checks on 21 qubits, k = 1; product of the four is X̄_A X̄_B | PROVEN | LS1; own run: rank 20, 14 old, 4 new X, 2 new Z (weight 4), product = facing columns | - |
| lattice-10 | `mdx:32,50`: each new X check random, product fixed by the state, record kept in software | PROVEN | LS1 (moment argument) | - |
| lattice-11 | `mdx:34,52`: split restores all 16 patch checks up to known signs; X̄X̄ = merge result, Z̄Z̄ = +1, each qubit random; plus states give a sure +1 | PROVEN | LS2; sim tests pass | - |
| lattice-12 | `mdx:36,50`: Z merge puts patches vertically, seam in \|+⟩, measures Z̄Z̄ (Horsman smooth merge); X merge is the rough merge | SOURCE-VERIFIED | Horsman p.7 (rough, \|0⟩, XLXL), p.9 (smooth, \|+⟩); LS1 by symmetry | - |
| lattice-13 | `mdx:50`: X̄_m = X̄_A ≡ (−1)^M X̄_B, Z̄_m the long row; state ∝ \|ψφ⟩ + (−1)^M X̄ψ X̄φ | PROVEN; SOURCE-VERIFIED | LS2; Horsman Eqs. 2-5, pp.8-9 | - |
| lattice-14 | `mdx:52`: seam read in Z for the X merge; "the split ... gives α\|00⟩+β\|11⟩ for the Z-preserving split (Eq. 8)" | FALSE in context (misleading) | The split that follows an X merge measures the seam in Z and keeps the X basis: a\|+⟩+b\|−⟩ → a\|++⟩+b\|−−⟩ (Horsman Eq. 9, p.11). Eq. 8 is the smooth split, seam read in X, which belongs to the Z merge (pp.9-11). Counterexample: merged \|0⟩ split by Z seam readout with X̄X̄=+1 gives (\|00⟩+\|11⟩)/√2, not \|00⟩ | P2: replace words, see below |
| lattice-15 | `mdx:52,34`: merge then split on two zeros gives a Bell state; 21-qubit state-vector test agrees | PROVEN | LS2; `lattice-surgery.test.ts` passes | - |
| lattice-16 | `mdx:54`: Horsman CNOT construction (§4.1); §6: only d rounds with a prepared d×2d control, split and second merge together | SOURCE-VERIFIED | Horsman pp.11-12, p.16 | - |
| lattice-17 | `mdx:42,56`: merged patch keeps distance 3; splitting a square halves distance, so d×2d | PROVEN (distance 3); SOURCE-VERIFIED | Own brute force: merged code distance min(dX 3, dZ 7) = 3; Horsman pp.9-10 | - |
| lattice-18 | `mdx:20,40,58`: older routes were transversal CNOT between stacked layers, or braiding defects; surgery replaces both | SOURCE-VERIFIED | Horsman p.6 (§2) | - |
| lattice-19 | `mdx:56`: d rounds give matching its space-time volume; counts syndrome rounds, not ticks; extraction must also stop correlated faults | SOURCE-VERIFIED; last part PROVEN | Horsman p.9; hook example in the fault-tolerance lesson and the local circuit note in "remaining proof" link above | - |
| lattice-20 | `mdx:58`: about 6d² against 2d² qubits per logical qubit; distance-3 CNOT with 53 qubits, half of any other 2D construction then | SOURCE-VERIFIED | Horsman pp.17, 22; abstract p.1 | - |
| lattice-21 | `mdx:60`: Litinski: multi-qubit Pauli measurements, time step about d cycles, one magic state per T rotation; 121d³ against 750d³; design estimate | SOURCE-VERIFIED | 1808.02892v3 pp.1-4, Table 1 p.14 | - |
| lattice-22 | `mdx:62`: Lacroix et al.: color-code teleportation by lattice surgery, 86.5(1)% to 90.7(1)%, d=3 | SOURCE-VERIFIED | 2412.14256v1 abstract; Nature 645, 614 (2025) on abs page | - |
| lattice-23 | `mdx:64`: Erhard et al. 2021, 10-qubit ion trap, entanglement and teleportation | SOURCE-VERIFIED | 2006.03071v1 abstract; Nature 589, 220 | - |
| lattice-24 | `mdx:64`: Wang et al. preprint, d=3, Bell state, two-qubit algorithm, R_X(π/4) 0.943 given no detected errors | SOURCE-VERIFIED (preprint) | 2606.06598v1 abstract | - |
| lattice-25 | `mdx:64`: Lin et al. preprint, 107 qubits, merge, split, CNOT, H, S, no post-selection, d=3 | SOURCE-VERIFIED (preprint) | 2607.01473v1 abstract | - |
| lattice-26 | `mdx:68-70` lab, sim rows and Guess (Bell pair) | PROVEN in ideal model | LS1, LS2; `lattice-surgery.test.ts` passes; sim read | - |

**Proposed words for lattice-14** (`mdx:52`, replace the second and third sentences up to "(Horsman, Eq. 8, page 11)"): "The outcomes of the seam qubits are random, and they determine a Pauli frame, tracked in software. This split keeps the X basis: it turns α\|+⟩+β\|−⟩ of the merged qubit into α\|++⟩+β\|−−⟩ (Horsman, Eq. 9, page 11). The split that goes with the Z merge, with the seam measured in X, turns α\|0⟩+β\|1⟩ into α\|00⟩+β\|11⟩ (Eq. 8)."

Terhal §III.B.3 (Learn more) starts at p.30 and is on topic.

Result on this text: one P2 (lattice-14), one P3 (lattice-07). Not fixed here. Not a PASS.

### Sources opened

Fetched logged out by the batch download job. Bodies are kept outside Git; re-fetch from the URL.

| Source (place checked) | URL fetched | Version | HTTP | Date | SHA-256 | Licence |
|---|---|---|---|---|---|---|
| 1111.4022: pp.1, 6-12, 16-18, 22 | https://arxiv.org/pdf/1111.4022v3 | v3 | 200 | 2026-12-22 | `7537e1195587924c5e1ddbbd92987f32a81aa6a191b1463feb29880419d0687a` | not established |
| 1808.02892: pp.1-4, 14 | https://arxiv.org/pdf/1808.02892v3 | v3 | 200 | 2026-12-22 | `070462c00e77585e477ce7277ef0d29b3aed37e9d36323888082fed7803f1a61` | not established |
| 1302.3428: §III.B.3 p.30 | https://arxiv.org/pdf/1302.3428v7 | v7 | 200 | 2026-12-22 | `527ad18f17e6b85eb6dfc8e69403c77448e7eafbdadadcc386a7f1caa3984b2c` | not established |
| litinski-2019-game: Learn more PDF | https://quantum-journal.org/papers/q-2019-03-05-128/pdf/ | - | 200 | 2026-12-22 | `65f52538428cb4a4bbae6a7ec8379edc9327f1ea4df2024a7104794fe6acee29` | not established |
| 2412.14256: abstract, p.7 | https://arxiv.org/pdf/2412.14256v1 | v1 | 200 | 2026-12-22 | `a915eb99101de7846b09388e309450b6a45f611ab9275b6ddc28b5bc7a2f8ad6` | not established |
| 2006.03071: abstract | https://arxiv.org/pdf/2006.03071v1 | v1 | 200 | 2026-12-22 | `30a765d6536c3d9e16fb1cd2d102c48fa9d57c2ffa4c613ab814958995b6c114` | not established |
| 2606.06598: abstract | https://arxiv.org/pdf/2606.06598v1 | v1 | 200 | 2026-12-22 | `8da16dba1eefc23c544f3b192715ad1b7a82ca83692ed5bb7c55bbf1e45e0b24` | not established |
| 2607.01473: abstract | https://arxiv.org/pdf/2607.01473v1 | v1 | 200 | 2026-12-22 | `e1a4a57ee5a9184778a5a478e6e7225150e448d46b434deb6e667484992dcf7f` | not established |

## Repair results, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. The rows above stay as they were found. Each finding below was checked at its source and repaired in the lesson. Line numbers are `src/content/stops/lattice-surgery.mdx` at this revision. Review pending.

| Row | Words now in the lesson | Commit | Proof or source | Status now |
|---|---|---|---|---|
| lattice-07 | "In this layout, four new guards across the strip each give a random answer, and only their combined answer means something. Two other new guards give an answer that is known in advance." (line 22) | `04a3d00b` | 3×7 merge: 4 new X checks (random) and 2 grown Z checks (sure), LS1 and row 09 | PROVEN |
| lattice-14 | "This split keeps the X basis: it turns $\alpha\|+\rangle+\beta\|-\rangle$ of the merged qubit into $\alpha\|{+}{+}\rangle+\beta\|{-}{-}\rangle$ (Horsman, Eq. 9," "The split that goes with the Z merge, with the seam measured in X, turns $\alpha\|0\rangle+\beta\|1\rangle$ into $\alpha\|00\rangle+\beta\|11\rangle$ (Eq. 8)." (line 52) | `04a3d00b` | Horsman and others 1111.4022v3, Eqs. 8 and 9, p. 11 | SOURCE-VERIFIED |
