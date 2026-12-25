# unitary-matrices: adversarial audit (#646)

[Ticket #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Earlier audit: [batch 01](../batch-01.md), section 20.

Line numbers are for `src/content/stops/unitary-matrices.mdx` at the audited commit unless a file is named. Sim: `src/lib/sims/unitary-matrices.ts`.

**Scope (curriculum):** U†U = I keeps lengths and angles, so every unitary can be undone. **Needs:** conjugate-transpose, inner-product (built).

**Setting for every row:** complex n by n matrices, n at least 1, acting on columns, with ⟨x\|y⟩ = x†y.

## Claim ledger

| ID | Claim (lines) | Type | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| um-01 | Unitary means square and U†U = I (3, 18, 28, 45) | Definition | SOURCE-VERIFIED | Looked for a source that needs both products: Watrous writes both equations and says either gives the other | Watrous eq. 1.3, PDF pp. 24-25; de Wolf A.4 |
| um-02 | The inverse is U†, and UU† = I (3, 20, 45-49) | Theorem, square matrix | PROVEN | All 6,561 2 by 2 matrices with parts in {-1, 0, 1}: 32 have U†U = I, and all 32 have UU† = I | P1 |
| um-03 | Inner products are kept, so lengths too (3, 20, 39, 51-57) | Theorem | PROVEN | 1,636 exact rational unitaries (seed 1) with random complex x, y: none breaks it | P2 |
| um-04 | The real angle and the angle between complex lines are kept (3, 20, 39, 57) | Theorem, x and y nonzero | PROVEN | x = (1), y = (i): real angle 90 degrees, line angle 0. The two angles differ, and each is kept on its own | P2 |
| um-05 | "Both use ratios between lengths, so neither is defined for zero vectors" (57) | Reason given | FALSE | Re⟨x\|y⟩ can be negative and ‖x‖‖y‖ is a product, so the cosine is not a ratio between lengths. The formula divides by the product of the lengths, and that is why zero is excluded | Fixed, see Findings |
| um-06 | Unit-length columns are not enough; both columns (1,0) merge two right-angle unit vectors (4-6, 20, 39) | Counterexample | PROVEN | 64 of the same 6,561 matrices have unit columns; 32 of them are not unitary | A = [[1,1],[0,0]]: A†A = [[1,1],[1,1]], Ae0 = Ae1 = e0 |
| um-07 | U = diag(1, i): U†U = I, (3,4) goes to (3,4i), length 5, undone by U†; inner product with (1,0) stays 3 (30-37) | Worked example | PROVEN | Recomputed by hand and in the live lab | 9 + 16 = 25; conj(3)·1 + conj(4i)·0 = 3 |
| um-08 | Columns form an orthonormal basis (45) | Theorem | PROVEN | Entry (j,k) of U†U is ⟨u_j\|u_k⟩ | P1 |
| um-09 | A = (1,0)^T has A†A = (1), AA† = diag(1,0), keeps length, is not onto, has no two-sided inverse (59) | Counterexample | PROVEN | If AB = I_2 then A has rank 2; it has rank 1 | Direct product |
| um-10 | Turning or flipping a card keeps lengths and angles and can be undone; the picture lacks complex entries (16, 22) | Analogy | PROVEN | Turns and flips are the real 2 by 2 orthogonal matrices, a special case of um-03 | P2 with real entries |
| um-11 | Ideal gate matrices keep the state's length and are undone by their conjugate transpose (65) | Physical model | SOURCE-VERIFIED | "Ideal" is said, so noise and measurement are not claimed | Watrous, PDF pp. 24-25 |
| um-12 | Lab: every row, the Guess (25), "exact" (67-70; sim 40-67) | Lab output | PROVEN (exact comparison) | 9,625 inputs per seed, two seeds, 0 mismatches; 18 inputs in the browser | Lab section |

Description (2) is covered by um-01 to um-03. No claim is UNRESOLVED.

## Proofs

**P1. A left inverse of a square matrix is its inverse.** Let U be n by n with U†U = I. If Ux = 0 then x = U†Ux = 0, so U is injective. An injective linear map from C^n to itself is onto (rank plus nullity is n). So each y is Ux for some x, and UU†y = UU†Ux = Ux = y. Hence UU† = I. Entry (j,k) of U†U is ⟨u_j\|u_k⟩ for columns u_j, so U†U = I says exactly that the n columns are orthonormal. Orthonormal vectors are independent, and n independent vectors in C^n are a basis. The step "injective means onto" needs the same finite dimension on both sides. Without it, um-09 is the counterexample.

**P2. Inner products and angles.** ⟨Ux\|Uy⟩ = (Ux)†Uy = x†U†Uy = x†y. With y = x, ‖Ux‖² = ‖x‖², and lengths are not negative, so they agree. Write x = a + ib and y = c + id with real parts and imaginary parts. Then Re(x†y) = a·c + b·d, the dot product in R^(2n), so Re⟨x\|y⟩/(‖x‖‖y‖) is the usual real cosine. \|⟨x\|y⟩\|/(‖x‖‖y‖) does not change when x or y is multiplied by a nonzero complex number, so it belongs to the two complex lines, and by Cauchy-Schwarz it is at most 1. Both are built only from the kept inner product and the kept lengths. Both need ‖x‖‖y‖ ≠ 0.

## Lab

- An independent Python program with exact fractions built the inputs, computed each row, parsed the text the sim returned and compared exactly. Per seed: all 625 2 by 2 matrices with entries in {0, 1, -1, i, -i}; 3,000 with parts in {-1, 0, 1} and d in {1, 2, 3}; 4,500 random ones of size 1 to 3 with vector parts up to 1000 and d in {1, 2, 3, 5, 1000}; 1,500 rational unitaries I - 2vv†/v†v. Seeds 1 and 2: 0 mismatches.
- Browser, `http://127.0.0.1:4650/learn/unitary-matrices/`: the same values were shown, with no console error. Zero, negative, empty, huge and "1e3" d, empty and HTML text, decimal entries, parts over 1000, 4 by 4, a tall matrix, a row in place of a column: each gives a clear message and no stale result.
- Changing the sim on purpose showed four wrong readouts that no test caught: "Unitary? Yes" for [[1, i],[0, 0]] when only real parts are compared, a wrong denominator for ⟨Ux\|Uy⟩, Uy shown as Ux, and the old length shown as the new one. The new test catches all four.

## Sources

| Key | URL opened | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 | 239 pages, server date 2026-09-08 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.4, PDF pp. 206-207 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=24 | arXiv v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | Unitary operations, PDF pp. 24-26 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 | Lecture Notes 3, 28 pages | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | Section 7, PDF pp. 24-27 |

Retrieved 2026-12-25 without a login. Titles and authors match the registry. Copies are kept outside Git; no right to redistribute was checked. Fetch them again from the URLs above. The arXiv page lists v1 as the only version. Zwiebach defines unitary as onto and length keeping, then derives U†U = UU† = I (eq. 7.40). In finite dimension that is the lesson's definition.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

| Severity | Where | Problem | Fix |
|---|---|---|---|
| P2 | mdx 57 | Wrong reason for leaving out zero vectors (um-05). Batch 01 (UM2) had accepted the passage; its own proof divides by the product of lengths | `a0d1aa167f74c64fe172d6eacc4db525b4fdc7da` |
| P2 | `unitary-matrices.test.ts` | Four wrong lab readouts passed the tests | `291876a38b6c99d790784a8a7b55f420072bc295` |

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | Claim | Status | Proof |
|---|---|---|---|
| um-05b | "Both divide by the product of the two lengths, so neither is defined when a vector is zero." (57) | PROVEN | Both cosines have the denominator ‖x‖‖y‖, which is 0 exactly when x = 0 or y = 0 |
| um-20 | Lab: a comma is refused, and the size message for a vector says 3 rows and 1 column | PROVEN | `src/lib/sims/gaussian-matrix-labs.test.ts`, fixed in `3784795ebec2c000c31ba6f82f08c10dba1719ee`. Details: [conjugate-transpose](conjugate-transpose.md), F1 |

## Not checked

Screen readers (#587). Physical gates on hardware: the lesson claims only the ideal model.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; the lesson was sent back once, for a comma message that was wrong for columns, and then passed.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `unitary-matrices.test.ts` and, because they use the same code, `gaussian-matrix-labs.test.ts`. A script changed the lab code in 107 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 42 changes passed, now 19 do. 2 more make the lab run without end (the fraction code with swapped arguments), so the test run hangs. Of those left, 13 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 4 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 699 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
