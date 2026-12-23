# Fault-tolerant circuits (#104): Batch 21 audit

Original `9900a05529e32cf134fd66b57f45181ec5eb1f60`; 2026-12-04 Pacific. Curriculum row 503, stabilizers/syndrome built. One check model, flags/cat states; [shared evidence](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

- **FT1 DEFINITION CHECKED (2–6,16–22,28,40).** Gottesman 0904.2557v1 pp19–21 Defs1–5: t-error-correcting code, r-filter span of all weight≤r Pauli errors on code space. EC conditions A: s≤t faults output within s errors of a codeword regardless of input; B: r+s≤t preserves logical under ideal decoding. Gate conditions with summed incoming errors and s faults limit each output block and give intended gate under ideal decode. Independent: state-only membership does not ensure correctness (fault-free logical X maps to code but fails identity); multiplying error by stabilizer on right changes no action on codeword, allowing reduced effective weight. Distinguish physical location fault from resulting weight.
- **FT2 PROVEN (16–22,28–36,42–46).** CNOT sends |c,t⟩→|c,t⊕c⟩, self inverse. Conjugation yields X_c→X_cX_t, Z_t→Z_cZ_t, X_t→X_t, Z_c→Z_c. Candidate #522 explicitly qualifies the propagation example as Z-type target-ancilla extraction. In Z-check circuit target ancilla Z between gates propagates to every later control. Before all gates yields full Z-check (harmless); suffix can have high weight. Steane rows 4567,2367,1357, Hamming columns 1–7; weight3 logical = line of three whose labels XOR zero and odd parity. Z_a after gate 2 lands q6,q7, syndrome 6⊕7=1 (001) → recovery Z1 leaves Z1Z6Z7 (not even simplex check). Y_a same Z spread plus ancilla reading flip. Exactly these two of 15 single ancilla Pauli faults fail; weights zero/one or weight3/4 suffixes are harmless after recovery (weight3 equivalent to omitted q4; weight4 check).
- **FT3 PROVEN in one-check model (36,44–46).** Flag sequence controls [4,f,5,6,f,7] all targeting a. For Z/Y on a, flag is raised iff odd number of remaining f CNOTs; data is Z on remaining data controls. Thus raised hook support ∅,567,67,7 with syndromes 0,4,1,7 respectively; distinct. Flag Z/Y on f flips its X reading and leaves no Z on data; X/Y on f propagates X to a if odd number of f CNOTs remain; never spreads to data because a target X commutes. X/Y on a flips ancilla Z reading; ancilla errors do not alter full ideal recovery's syndrome. Enumerate 7 slots×2 helpers×3 types=42 flag faults, all recovered to a stabilizer; 5×1×3=15 plain, two fail. Independently derived suffix rule compared error masks, flag, ancilla bit, correction and residual/verdict for all 57. Existing tests additionally simulate actual 9-qubit gates and Pauli errors. No arbitrary CNOT, data, preparation or measurement faults modeled. Chao–Reichardt 1705.02329 Fig3b p3 and Table I p2: flag circuit and 2-extra-qubit full FT protocol with subsequent syndrome round. Yoder–Kim 1612.04795 §V and their Table I credit; Chamberland–Beverland 1708.02246 SecIII flags at greater distances. Full arbitrary-distance circuit theorem not independently derived here.
- **FT4 PROVEN as specified (38,48).** Cat controlled-Pauli transversal interaction gives (|0^w⟩|ψ⟩+|1^w⟩S|ψ⟩)/√2. For X outcome string y, overlap with |1^w⟩ differs from |0^w⟩ by (-1)^wt(y); unnormalized data (I+sS)|ψ⟩/2^((w+1)/2), summing 2^(w−1) parities gives projector (I+sS)/2 per outcome sign. No individual bit read. One cat bit touches one data qubit; prep errors can affect multiple. Adjacent parity verification accepts only constant bit-flip patterns (global cat X equivalent on cat state). One verifier target X cannot back-propagate, Z can cause only cat phases; single two-qubit verification fault can corrupt at most one data-control cat X (other control unaffected by target X). Thus single prep fault checked, or single verification fault leaves ≤1 cat bit flip; phases/syndrome must be handled separately. No claim this alone is full correction. Shor quant-ph/9605011 pp3–6 and Gottesman §4.4/fig2 verified.
- **FT5 SOURCE-VERIFIED/conditional (2–3,48–50).** Eastin–Knill proof in #108; T injection #107; threshold recursion #103/#105. Gottesman Thm10 p41 conditional universal-circuit threshold, not logical inference from this lab. Postler et al. 2111.12654 pp3–6 Fig2–4: 2 logical seven-qubit color-code blocks, FT CNOT, state preparation and T teleportation; observed FT protocol outperforms non-FT comparison on tested task. Not all-dimension gadget existence proof. Reference Watrous 2507.11536v1 p474 “Fault-tolerant circuit implementations” replaces 403 IBM page; Chao and Reichardt primary body and Gottesman available.

Plain guess Yes. 57 legal cases checked plus menu invalid plain+flag/slots>4 handled by explanatory rows. All levels teach spread and constraints, cat verification toy vs full gadget. No approval until full theorem dependencies and common native release checks.

## 2026-12-05 proof and source follow-up

[Independent proof reconstruction and remaining obligations](https://github.com/alinademi/quantum-algos/blob/e70dda085fdb34d2232638e2ae961e865c890ace/docs/audits/batch-21-proof-followup.md). Exact repaired candidate [82f5e83](https://github.com/alinademi/quantum-algos/commit/82f5e839171e778e3b55075a9a00212376bca694). P1 constructs verified-cat syndrome extraction and universal one-fault gadgets and establishes the local-stochastic recursion; P3 gives explicit distance-three gauge-switching proof. Common gates remain. The original ledger remains as historical evidence. No approval while any required gate is unresolved.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

By Claude Sonnet writer for [#417](https://github.com/alinademi/quantum-computing-central/issues/417). The text above is the old ledger, copied unchanged from `62f80afd`; its "no approval" notes describe that date. This section is a full claim table on the current lesson, sim and tests. Review pending.

**Changed since the audit pin `9900a055`.** One line of the MDX (#522): line 46 (the propagation example is for a Z-type check with a target ancilla). Sim and tests unchanged.

### Claim ledger

Line numbers are `src/content/stops/fault-tolerance.mdx` unless stated. Old bullet names (for example "old FT1") point to the derivations above. "Recomputed" means the script described under Method.

| Claim ID | Claim / location | Status | Proof or source | Finding |
|---|---|---|---|---|
| fault-tolerance-01 | Description and answer: the two EC rules and the gate rules; checks can spread an ancilla fault; transversal gates, cat states and flags limit it (2–3) | PROVEN | Old FT1–FT4; definitions: Gottesman pp. 21–22 | - |
| fault-tolerance-02 | Answer: below threshold, computation of any length; a code detecting any single-qubit error has no universal transversal set (3) | SOURCE-VERIFIED | Gottesman Theorem 10 p. 41; Eastin–Knill Theorem 1 p. 2 | - |
| fault-tolerance-03 | Myth and truth: 2 of 15 faults fail in the plain circuit, 0 of 42 with a flag (5–6) | PROVEN | Old FT2, FT3; recomputed | - |
| fault-tolerance-04 | Kid: seven cooks fix one mistake, not two (16) | PROVEN | Analogy for a distance-3 code (old FT2) | - |
| fault-tolerance-05 | Kid: an early germ spreads to two or three dishes; the team can no longer repair (18) | PROVEN | True of the analogy. In the code a three-qubit spread equals one error up to a stabilizer | P3: "can no longer" should be "may no longer" |
| fault-tolerance-06 | Kid: plan checks so mistakes stay within reach; cat team (verified) and flag alarm (20) | PROVEN | Old FT3, FT4 | - |
| fault-tolerance-07 | Kid: two limits of the analogy: errors travel both ways; checks can fail; needs rare faults (22) | PROVEN | Old FT2 | - |
| fault-tolerance-08 | Student: CNOT spreading; rules for s faults and r + s ≤ t; gate gadget; a gadget that flips the bit is not fault tolerant (28) | PROVEN | Old FT1, FT2; Gottesman pp. 21–22 | - |
| fault-tolerance-09 | Student: Steane worked example: Z on a after gate 2 → q6, q7; syndrome 001; fix q1 leaves logical Z (30) | PROVEN | Old FT2; recomputed | - |
| fault-tolerance-10 | Student: lab fault count and what is not tried (32) | PROVEN | Recomputed; faultKinds and allFaults in the sim | - |
| fault-tolerance-11 | Student: flag circuit; harmful fault between the flag CNOTs is flagged; short list of patterns; 0 of 42; fault before the first flag CNOT is harmless (34) | PROVEN | Old FT3; recomputed: Z5Z6Z7 = Z4 times Z4567 | - |
| fault-tolerance-12 | Student: cat state, four controlled-Z, product of X readings, one data qubit per cat qubit (36) | PROVEN | Old FT4 | - |
| fault-tolerance-13 | Student: preparation can leave two flips; adjacent-pair verification; single-fault guarantees; phases need repeated syndromes (36) | PROVEN | Old FT4; recomputed by trying every single Pauli fault (two preparation circuits) | - |
| fault-tolerance-14 | Student: limits: two faults beat d = 3; flag costs a qubit and a second round; needs threshold and safe gates (38) | PROVEN | Old FT3; Chao–Reichardt pp. 2–3 | - |
| fault-tolerance-15 | Engineer: Definitions 1–5 as stated; effective weight up to stabilizers (44) | SOURCE-VERIFIED | Gottesman pp. 19–22; old FT1 | - |
| fault-tolerance-16 | Engineer: propagation rules; Z-type check can spread to w qubits, later faults to at most w − 1 (46) | PROVEN | Old FT2 (changed line) | - |
| fault-tolerance-17 | Engineer: lab model: generators, CSS from [7,4,3], logicals, both circuits, table Z567, Z67, Z7, empty; 2 of 15; 0 of 42; decoding without the flag fails (48) | PROVEN | Old FT2, FT3; recomputed | - |
| fault-tolerance-18 | Flag circuit is Chao–Reichardt Fig. 3(b) (48) | SOURCE-VERIFIED | C–R p. 3 figure viewed: q4, f, q5, q6, f, q7 | - |
| fault-tolerance-19 | Tests check the algebra and all 57 faults against a nine-qubit state vector (50) | PROVEN | fault-tolerance.test.ts read and run, 11/11 | - |
| fault-tolerance-20 | "A full gadget measures all six checks, and a flag that rings triggers an extra round that is itself designed fault tolerantly" (50) | FALSE | C–R pp. 2–3: the extra round uses unflagged circuits, which are not fault tolerant alone (p. 2, Fig. 2(b)). It is safe because the one allowed fault already happened. A nontrivial syndrome also triggers it | P2. Words below |
| fault-tolerance-21 | C–R: two extra qubits for distance-3 codes including [[5,1,3]], [[7,1,3]], [[15,7,3]] (50) | SOURCE-VERIFIED | C–R p. 1 abstract, Table I p. 2 | - |
| fault-tolerance-22 | The two-extra-qubit Steane scheme "was first given by Yoder and Kim (2016), as their Table I credits" (50) | FALSE | C–R p. 1 and Table I p. 2 say it was "observed" or given by Yoder–Kim; no source read says "first". "their" reads as Yoder–Kim, but the table is Chao–Reichardt's | P2: unsupported priority claim. The registry note of yoder-2016-twist in docs/references.md says "first" too |
| fault-tolerance-23 | Chamberland–Beverland "give flag constructions for arbitrary-distance codes with more flags" (50) | FALSE | C–B p. 1 abstract: codes of arbitrary distance "which satisfy a set of conditions" | P2: the condition is dropped |
| fault-tolerance-24 | Engineer: Shor method, cat state, controlled-Q_i, projector (I + sS)/2 (52) | PROVEN | Old FT4; Shor p. 6; Gottesman pp. 24–25, Fig. 2 | - |
| fault-tolerance-25 | Engineer: verification of pairs and its single-fault guarantee; repeat the syndrome (52) | PROVEN | Old FT4; recomputed; Gottesman p. 25 | - |
| fault-tolerance-26 | Transversal gates do not spread within a block; Eastin–Knill; T from magic states or code switching (52) | SOURCE-VERIFIED | Gottesman §4.3 p. 22; Eastin–Knill pp. 1–2; Bravyi–Kitaev p. 1 | - |
| fault-tolerance-27 | Postler et al.: universal fault-tolerant gates on two seven-qubit color-code qubits, trapped ions, flags, better than non-fault-tolerant (52) | SOURCE-VERIFIED | Postler p. 1 abstract, p. 3 | - |
| fault-tolerance-28 | "The threshold theorem needs exactly this: ... circuits built from good extended rectangles (at most t faults) give any desired accuracy" (54) | FALSE | Gottesman pp. 38–41: a rectangle is good or bad by the random faults; accuracy comes from concatenating the gadgets (Theorems 9 and 10), not from building with good rectangles | P2: wrong mechanism, concatenation missing |
| fault-tolerance-29 | A worst-case rule for few faults is not a device error rate (54) | PROVEN | Old FT1 | - |
| fault-tolerance-30 | Lab intro, badge "Exact simulation", notShown (58) | PROVEN | Exact Pauli propagation, checked against state vectors by the test | - |
| fault-tolerance-31 | Lab readouts (fault-tolerance.ts, mathLab) | PROVEN | 57 real settings equal an own propagation; the other 27 of 84 show the "no such slot or flag" text | - |
| fault-tolerance-32 | Guess: one fault can cause a logical error; why names Z after gate 2 (fault-tolerance.ts, guess) | PROVEN | Recomputed | - |
| fault-tolerance-33 | Scope: one fault must not spread beyond repair; cat and flag ancillas; all levels; Needs stabilizers, syndrome | PROVEN | curriculum.md:503; lines 18–20, 30–36, 44–52 | - |
| fault-tolerance-34 | Reading rows: Watrous p. 474; Gottesman §4.2; Chao–Reichardt (references.md:2175–2177) | SOURCE-VERIFIED | Watrous pp. 474–475; Gottesman p. 19 | - |

### Method and recomputed numbers

Own Python Pauli-frame simulation (CNOT rules, data syndrome, the same recovery rules written again): plain circuit 15 faults, 2 logical (Y and Z after gate 2, error IIIIIZZ, after recovery ZIIIIZZ); flag circuit 42 faults, 0 logical; 57 lab settings equal. Cat check: chain and fan preparation, three adjacent-pair verifiers, every one- and two-qubit Pauli after every gate: with a preparation fault no accepted state has bit flips; with a verification fault at most one.

**Proposed words.**

- Line 50 (extra round): "A full gadget measures all six checks. When a flag rings, or a syndrome is not trivial, Chao and Reichardt measure all checks again with plain circuits. That is safe because the one allowed fault has already happened."
- Line 50 (history): "For the Steane code, [Yoder and Kim (2016)](https://arxiv.org/abs/1612.04795) had already given a scheme with two extra qubits; Chao and Reichardt credit it in their Table I."
- Line 50 (larger distance): "[Chamberland and Beverland (2018)](https://arxiv.org/abs/1708.02246) give a flag protocol for codes of any distance that meet certain conditions, using more flags."
- Line 54: "**Why it matters.** The threshold theorem is built on gadgets like these: an extended rectangle with at most $t$ faults behaves correctly. With local stochastic noise below a threshold, concatenating such gadgets gives any desired accuracy with polylogarithmic overhead (...)."
- Line 18 (P3): "... becomes two or three bad dishes. The team may no longer be able to repair the damage."

`node --test src/lib/sims/fault-tolerance.test.ts` (Node v24.18.0) on 68a25e54: 11/11 pass.

### Sources (scoped)

Downloaded once, logged out, on 2026-12-22 into scratch; bodies are not committed. Re-fetch from the URL and compare the SHA-256. For arXiv ids the reader link may be the abstract page; the body read is the PDF of that version. Text read with `pdftotext -layout`; page numbers are PDF pages.

| Key | Body URL | Version | Date | SHA-256 | Licence | HTTP | Places checked |
|---|---|---|---|---|---|---|---|
| gottesman-2009-intro | https://arxiv.org/pdf/0904.2557v1 | v1 | 2026-12-22 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | pp. 19–25 (§§4.2–4.4, Defs 1–5, Fig. 2), pp. 38–41 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | 2026-12-22 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | http://creativecommons.org/licenses/by-sa/4.0/ | 200 | pp. 474–475 |
| chao-2018-flag | https://arxiv.org/pdf/1705.02329v1 | v1 | 2026-12-22 | `c9bbc30740914db0c626f95addcde6fb84e3e648b9ae0a22b64432a2686c6fd9` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | pp. 1–3, Table I, Figs 2–3 |
| eastin-2009-transversal | https://arxiv.org/pdf/0811.4262v2 | v2 | 2026-12-22 | `7b08440c2cbda17452eb4eac8b6e786379b498eec3de361331a04aaff71e3ef6` | http://creativecommons.org/licenses/publicdomain/ | 200 | pp. 1–2, Theorem 1 |
| bravyi-2005-magic | https://arxiv.org/pdf/quant-ph/0403025v2 | v2 | 2026-12-22 | `10f50c4d23b916068cb5e0de5e77db100bbaf33b8355da61dfaddcd4d61f2a59` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1 |
| yoder-2016-twist | https://arxiv.org/pdf/1612.04795v2 | v2 | 2026-12-22 | `211f7a3199370d606e0b158d9a0ca8ec8b114e575ff8c3667d801a78a7afc8db` | http://creativecommons.org/licenses/by/4.0/ | 200 | pp. 1, 15–16 |
| chamberland-2018-flag | https://arxiv.org/pdf/1708.02246v3 | v3 | 2026-12-22 | `ce668900d255a2927ea2375bb29f797eef101751b6056f98814c2ec11273e625` | http://creativecommons.org/licenses/by/4.0/ | 200 | p. 1, p. 8 |
| shor-1996-ft | https://arxiv.org/pdf/quant-ph/9605011v2 | v2 | 2026-12-22 | `9d50bd8990925757b4f8b87016af419d3afa467434fe687771d3a2b9d7eb2707` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1, p. 6 |
| postler-2022-ft | https://arxiv.org/pdf/2111.12654v3 | v3 | 2026-12-22 | `26310517d606b0c43d49a74a5c446715e57f81f989220d99e9ef9041795e5a08` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | pp. 1, 3 |

Reader links of this lesson (inline and reading rows) resolve to these bodies or their abstract pages: all HTTP 200; every `#page=` is inside the page count and no other anchor is used except as listed.

**Disposition.** FIX: four P2 (rows 20, 22, 23, 28), one P3 (row 05). The lesson is not certified until lines 50 and 54 are repaired and reviewed. Not run here: build, browser check of the page, full `npm test`, full registry `--links` replay (#9). Screen-reader and manual contrast: not run, see #587.

## Repair results, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. The rows above stay as they were found. Each finding below was checked at its source and repaired in the lesson. Line numbers are `src/content/stops/fault-tolerance.mdx` at this revision. Review pending.

| Row | Words now in the lesson | Commit | Proof or source | Status now |
|---|---|---|---|---|
| fault-tolerance-05 | "The team may no longer be able to repair the damage." (line 18) | `abd7384e` | Old FT2: two or three errors can, but need not, exceed what the code repairs | PROVEN |
| fault-tolerance-20 | "When a flag rings, or a syndrome is not trivial, Chao and Reichardt measure all checks again with plain circuits. That is safe because the one allowed fault has already happened." (line 52) | `abd7384e` | Chao and Reichardt 1705.02329v1, pp. 2 and 3 | SOURCE-VERIFIED |
| fault-tolerance-22 | "had already given a scheme with two extra qubits; Chao and Reichardt credit it in their Table I." (line 52) | `abd7384e` | Chao and Reichardt, p. 1 and Table I, p. 2. The "first" claim is removed, also from the yoder-2016-twist note in `docs/references.md` | SOURCE-VERIFIED |
| fault-tolerance-23 | "give a flag protocol for codes of any distance that meet certain conditions, using more flags." (line 52) | `abd7384e` | Chamberland and Beverland 1708.02246v3, abstract, p. 1 | SOURCE-VERIFIED |
| fault-tolerance-28 | "an extended rectangle (a gate together with the error correction before and after it) with at most $t$ faults behaves correctly. With local stochastic noise below a threshold, concatenating such gadgets gives any desired accuracy with polylogarithmic overhead" (line 56) | `abd7384e` | Gottesman 0904.2557v1, Sec. 5, Theorems 9 and 10, pp. 38 to 41 | SOURCE-VERIFIED |
