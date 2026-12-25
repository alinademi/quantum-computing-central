# gf2: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/gf2.mdx`, S is `src/lib/sims/gf2.ts`, T is `src/lib/sims/gf2.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. The algebra holds. The page used stabilizer tables and Pauli bits without saying what they are, browsers did not draw the bar in the worked table, and the lab tests missed wrong readouts.

Checks ran in Python 3.12 with integers and exact fractions. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| gf-01 | GF(2) is the field {0,1} with XOR and AND; each bit is its own additive inverse (L:3, 16, 26, 44) | Definition | PROVEN | All four sums and products; 1 is its own inverse | Table of 2 by 2 cases |
| gf-02 | Myth: two copies of x XOR y = 0 have the solutions 00 and 11 (L:6) | Counterexample | PROVEN | Enumerated | Direct |
| gf-03 | x XOR y = 1, x XOR z = 0 has the solutions 010 and 101 (L:18, 28 to 36, 54) | Worked example | PROVEN | All 8 strings tried | z = x, y = 1 XOR x |
| gf-04 | Row swaps and row XORs keep the solution set; keeping the first clue loses nothing (L:3, 20, 36, 46) | Theorem | PROVEN | Tried XOR of a row with itself: it would destroy the row, and the lesson says "a different row" | P1 |
| gf-05 | A zero row with right side 1 means no solution, and otherwise there is one (L:36, 46, 48) | Theorem | PROVEN | All systems up to 3 by 3 | P2 |
| gf-06 | Consistent systems have 2^(n−r) solutions, x0 plus the span of the listed basis (L:48 to 54) | Theorem; m, n ≥ 1 | PROVEN | r = 0, r = n, zero matrix, more rows than columns, 1,500 random systems up to 12 by 12 | P2 |
| gf-07 | Simon: with f(x) = f(z) exactly when x = z or x XOR z = s, s not 0, ideal outcomes y obey y·s = 0 (L:56) | Theorem, ideal circuit | PROVEN | The promise is stated in full; without it (constant f) the claim on s fails | P3; de Wolf 3.2, PDF pages 35, 36; Watrous, PDF pages 158, 159 |
| gf-08 | n−1 independent rows leave exactly 0 and s; fewer do not fix s (L:56) | Theorem | PROVEN | Random rows orthogonal to s for every s, n ≤ 5; n = 1 needs zero rows and works | P3 |
| gf-09 | Stabilizer tables: X and Z bits combine by XOR, phase apart (L:20, 38, 56) | Theorem | PROVEN | All 16 Pauli pairs. XZ and ZX have the same bits and opposite phase | P4; Aaronson and Gottesman, Section III, rowsum, PDF page 4 |
| gf-10 | The page explains what the bits of a stabilizer table are (Scope: "stabilizer tables") | Scope fact | FALSE | Neither the page nor its Needs (binary, matrices) said what a stabilizer table or a Pauli operator is, or which bits stand for which matrix | P4; added |
| gf-11 | The worked table shows a bar between coefficients and right side (L:31, 33) | Figure | FALSE | The site writes MathML, and Chromium ignores the column line, so the table showed four equal columns | Bar is now a symbol; seen in the rendered page |
| gf-12 | Lab, Guess 2 and its reason (L:64; S) | Exact calculation | PROVEN | 6,536 settings, see below | Lab comparison |

## Proofs

**P1, row steps.** A swap is its own inverse. Replace row i by row i XOR row j, with i not j, on the whole augmented row. A solution of the old rows solves the new one, because the new row is their sum. Doing the step again gives back the old row, so no solution is gained either.

**P2, solutions.** After elimination each pivot column has a single 1. A row [0..0 | 1] says 0 = 1. If there is none, choose the n−r free bits freely; each pivot row then fixes its pivot bit. So solutions match choices of free bits one to one: 2^(n−r). With b = 0, setting one free bit to 1 and the others to 0 gives n−r vectors whose free parts are the unit vectors, so they are independent and span the kernel. Two solutions of Ax = b differ by a kernel vector.

**P3, Simon.** For an output value with inputs x and x XOR s, the amplitude of y after the last Hadamards is proportional to (−1)^(x·y) (1 + (−1)^(s·y)), which is 0 when s·y = 1. So every outcome has y·s = 0. If the outcomes seen have rank k, their kernel has 2^(n−k) vectors and contains 0 and s. It is exactly {0,s} when k = n−1. For k < n−1 it has at least 4 vectors, so at least 3 nonzero candidates.

**P4, Pauli bits.** Write a Pauli matrix, up to a phase, as X^x Z^z: I = 00, X = 10, Z = 01, and Y = iXZ = 11. Since ZX = −XZ, (X^x Z^z)(X^x' Z^z') = ± X^(x XOR x') Z^(z XOR z'). On n qubits this holds for each qubit. XZ = [[0,−1],[1,0]] = −iY. One sentence in the paper (PDF page 4) lists "01 means X" and "10 means Z"; its own update rules and starting table use x = 1, z = 0 for X, as here.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because no licence to redistribute was checked; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only version listed | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | 200 | Classical post-processing (PDF pages 158 to 160) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy, as served on 2026-12-25 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | 200 | Section 3.1, 3.2 (PDF pages 35, 36) |
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | arXiv v5, the latest listed | ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef | 200 | Section III, tableau and rowsum (PDF pages 4, 5) |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab comparison

The script `check.py` recomputed every row of the lab from its own formulas and compared the text exactly. 6,536 settings: every system up to 3 by 3 and 1,500 random ones up to 12 by 12. Solutions were found by trying all strings, and the reduced matrix was rebuilt from the row space. 0 differences. In a real browser at 320px, 14 settings, hostile input included (empty, zero, negative, too large, letters, commas, decimals), gave the same text as the calculation, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. Wrong results were planted in the lab one at a time: 5 of 7 at the audited commit went unnoticed by the tests. The first repair did not read "None" for the free columns nor the unique solution; the final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:38, 56 | Stabilizer table and Pauli bits used, defined nowhere on the page or in its Needs | [3b64feba](https://github.com/alinademi/quantum-computing-central/commit/3b64febacdccf847a47b97ead9bfd32b931aaf73) |
| P2 | T | The tests missed 5 of 7 wrong readouts planted in the lab | [066b7c09](https://github.com/alinademi/quantum-computing-central/commit/066b7c09fd454f81f2fcfd8c66a53e8a57ab652d) |
| P2 | L:31, 33 | The bar that marks the right side was not drawn, so the table did not show what the text says | [3e756455](https://github.com/alinademi/quantum-computing-central/commit/3e75645501f6a5b7c8d3897d399c1467bb8e9566) |
| P3 | L:20 | "Stabilizer tables" and "quantum operators" at kid level | [02b8b307](https://github.com/alinademi/quantum-computing-central/commit/02b8b307aaf0e169701f7e0e8a83e90677ff338b) |

## Changed claims, 2026-12-25, revision 3e75645501f6a5b7c8d3897d399c1467bb8e9566

Student and engineer levels now define the two bits of a Pauli matrix and show X times Z: 10 XOR 01 = 11, which is Y, with XZ = −iY (P4). The kid level names the use in plain words. The worked table draws its bar.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [75c19a85](https://github.com/alinademi/quantum-computing-central/commit/75c19a85bb5c344b505a761ef98faefa2385514e).

P2: field, rank, pivot, kernel and independent rows were used without a meaning, and the student level did not say how the equations of Simon's algorithm arise (lines 26, 36, 38, 48, 50, 58).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| gf-L1 | A solvable system with n unknowns and rank r has 2^(n−r) solutions; the example has 2^(3−2) = 2 (line 36) | PROVEN | Each choice of the n−r free bits fixes the pivot bits; 010 and 101 enumerated |
| gf-L2 | Column by column elimination with one unused pivot row clears every other 1 in that column (line 48) | PROVEN | Every nonzero entry is 1, so one XOR clears it; used rows have 0 there or are cleared too, and the pivot row has 0 in earlier pivot columns |
| gf-L3 | Rows over GF(2) are linearly independent exactly when none is zero or an XOR of others (line 58) | PROVEN | A nontrivial zero combination is an XOR of some rows equal to 0; move one row across |
| gf-L4 | Each run of Simon's algorithm gives one equation about the hidden string (lines 38, 58) | SOURCE-VERIFIED | de Wolf 3.2: each run gives y with y·s = 0 |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

No lesson text changed; the lab or its tests did.

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [fcc21e43](https://github.com/alinademi/quantum-computing-central/commit/fcc21e439f67b665e9761bf77e4da4c6e3e5a150).

P2: no test read the rows of a unique solution. P2: `110;101;` was refused with "must contain only bits"; a semicolon after the last row now adds no row, and the message says "one or more bits".

The final run changed the lab file in 143 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 139. Of these, 1 makes the lab run without end, so the test never finishes. The 4 that no test sees change nothing a reader can get: a check for zero rows that the check for zero columns repeats, two forms of a loop limit that only add a pass that finds no pivot, and a swapped XOR. The run does not cover faults of other kinds, such as two changes at once.

Second repair, [428de3e0](https://github.com/alinademi/quantum-computing-central/commit/428de3e09f17947015ddf02e276ab8ba1d6b170c). P3: no test read two semicolons at the end or one at the start; both are refused. The lab did not change.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed. Other lessons do not use a column line in a table; that was searched.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 242 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
