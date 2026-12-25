# projectors: adversarial audit (#646)

[Ticket #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Earlier audit: [batch 01](../batch-01.md), section 22.

Line numbers are for `src/content/stops/projectors.mdx` at the audited commit unless a file is named. Sim: `src/lib/sims/projectors.ts`.

**Scope (curriculum):** use P = P² = P† to keep only the part of a vector that lies in a subspace. **Needs:** outer-product, hermitian-matrices (built).

**Setting for every row:** complex n by n matrices, n at least 1, with ⟨x\|y⟩ = x†y. S⊥ is the set of vectors with zero inner product against all of S.

## Claim ledger

| ID | Claim (lines) | Type | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pj-01 | Orthogonal projector: square, P² = P = P† (3, 18, 28, 44) | Definition | SOURCE-VERIFIED | Watrous warns that some texts ask only for P² = P. The lesson always says "orthogonal" | Watrous, PDF p. 85; Zwiebach, notes 4, PDF p. 7 |
| pj-02 | It keeps the part in its range and removes the part orthogonal to it (2, 3, 16, 46-56) | Theorem | PROVEN | 400 random projectors of rank 1 to n in C^2 to C^4, exact: the split, the kernel and the nearest point all hold | P1 |
| pj-03 | The kernel is S⊥ (56) | Theorem | PROVEN | Kernel computed by elimination in the same 400 cases; dimension n minus rank, orthogonal to S | P1 |
| pj-04 | P² = P alone is not enough: [[1,1],[0,0]] sends (0,1) to (1,0) (4-6, 20, 65) | Counterexample | PROVEN | Of 124 idempotent 2 by 2 matrices found in a grid, 4 are Hermitian. "Hermitian" and "range orthogonal to kernel" agree in all 124 | Square equals itself; dagger is [[1,0],[1,0]] |
| pj-05 | 2I is Hermitian, not idempotent (65) | Counterexample | PROVEN | 4I = 2I would need n = 0 | Direct product |
| pj-06 | A shadow at an odd angle need not be the closest point; projecting it again changes nothing (20) | Consequence | PROVEN | pj-04: from (0,1) the closest point on the axis is (0,0), at distance 1; the skew image (1,0) is at distance √2 | P1, nearest point |
| pj-07 | Line through (1,1): P = ½[[1,1],[1,1]]; (3,1) gives (2,2) kept and (1,-1) removed; again changes nothing (30-36) | Worked example | PROVEN | Recomputed by hand and in the live lab | (3+1)/2 = 2; (2,2)·(1,-1) = 0 |
| pj-08 | Every subspace has exactly one orthogonal projector (38, 56) | Theorem, finite dimension | PROVEN | Zero subspace gives 0, whole space gives I. Zwiebach p. 19 says P_U is "not invertible"; that fails for U = V, and the lesson rightly keeps I | P2 |
| pj-09 | P = \|v⟩⟨v\|/⟨v\|v⟩ and Px = v⟨v\|x⟩/⟨v\|v⟩ for v ≠ 0; the denominator is 1 for a unit v; no line for v = 0 (56-63) | Formula | PROVEN | 5,620 inputs per seed. Replacing v by cv, c ≠ 0, changes nothing: \|c\|² cancels | P3 |
| pj-10 | An orthogonal projector can lose information (38) | Theorem | PROVEN | True for every P except I: a nonzero kernel sends two inputs to one output. The lesson says "can" | P1 |
| pj-11 | A subspace contains zero and is closed under addition and complex scaling (38) | Definition | PROVEN | Dropping zero would let the empty set in | Standard definition |
| pj-12 | Measurement uses the projector to select the part for an outcome before normalization (71) | Physical model | SOURCE-VERIFIED | "Possible outcome" rules out dividing by zero | Watrous, PDF p. 87 |
| pj-13 | Lab: every row, the Guess ([2] ; [2]), "exact", not-shown note (73-76; sim 44-68) | Lab output | PROVEN (exact comparison) | 5,620 inputs per seed, two seeds, 0 mismatches; 12 inputs in the browser | Lab section |

"In orthonormal coordinates" (44) is needed: with another inner product x†Gy, an orthogonal projector satisfies GP = P†G, and P = P† can fail. No claim is UNRESOLVED.

## Proofs

**P1. The split.** Let P² = P = P†, S = range P. For any a and x, ⟨Pa\|(I-P)x⟩ = a†P†(I-P)x = a†(P - P²)x = 0. So Px is in S and (I-P)x is in S⊥. S and S⊥ share only 0, since ⟨v\|v⟩ = 0 means v = 0; so the split is unique. If Px = 0 then x = (I-P)x is in S⊥. If x is in S⊥, then Px = x - (I-P)x lies in S and in S⊥, so Px = 0. Hence ker P = S⊥. For s in S, ‖x-s‖² = ‖(I-P)x‖² + ‖Px-s‖², so Px is the one nearest point.

**P2. One projector for each subspace.** Take an orthonormal basis e_1..e_k of S (Gram-Schmidt; empty when S = 0) and P = Σ e_j e_j†. Then P† = P, and P² = Σ e_j(e_j†e_k)e_k† = P. Its range lies in S and it fixes each e_j, so the range is S. If Q is another one, Qx is also the S part of the unique split of x, so Q = P. For S = 0, P = 0. For S = C^n, P = I.

**P3. A line.** Let v ≠ 0 and d = v†v > 0. With P = vv†/d: P† = P, P² = v(v†v)v†/d² = P, Px = v(v†x)/d is in span(v), and Pv = v. By P2 this is the projector onto span(v).

## Lab

- An independent Python program with exact fractions computed each row, parsed the text the sim returned and compared exactly. Per seed: all 81 directions in C^2 with parts in {-1, 0, 1}, each with 20 inputs x, and 4,000 random pairs of length 1 to 3 with parts up to 1000. Seeds 1 and 2: 0 mismatches. v = 0 always gave the message about a nonzero direction.
- Browser, `http://127.0.0.1:4650/learn/projectors/`: the same values were shown, with no console error. Zero direction, zero and perpendicular x, unequal lengths, a row, empty text, letters, four entries: correct values or a clear message.
- Changing the sim on purpose showed three wrong readouts that no test caught: P(Px) with the wrong denominator, the removed length with the wrong denominator, and the kept part shown as the removed part. The new test catches all three.

## Sources

| Key | URL opened | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=85 | arXiv v1, the only version | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | Projection matrices, PDF pp. 85-87 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=18 | Lecture Notes 3, 28 pages | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | Section 5, PDF pp. 18-20 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 | Lecture Notes 4, 15 pages | `4007226073cb08b8bfec8fac67f37b20c65778531ef2e135c13327ab374bc49a` | 200 | Section 2.1, PDF pp. 6-7 |

Retrieved 2026-12-25 without a login. Titles and authors match the registry. Copies are kept outside Git; no right to redistribute was checked. Fetch them again from the URLs above.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

| Severity | Where | Problem | Fix |
|---|---|---|---|
| P2 | `projectors.test.ts` | Three wrong lab readouts passed the tests | `291876a38b6c99d790784a8a7b55f420072bc295` |

No lesson text changed.

P2, lab, fixed in `3784795ebec2c000c31ba6f82f08c10dba1719ee`: v = `1,1` and x = `3,1` were read as 1+i and 3+i, so the lab gave P = [1] with no message.

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | Claim | Status | Evidence |
|---|---|---|---|
| pj-20 | Lab: a comma is refused, and the size message for a vector says 3 rows and 1 column | PROVEN | `src/lib/sims/gaussian-matrix-labs.test.ts`, fixed in `3784795ebec2c000c31ba6f82f08c10dba1719ee`. Details: [conjugate-transpose](conjugate-transpose.md), F1 |

## Not checked

Screen readers (#587). Measurement on hardware: the lesson claims only the ideal model.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; the lesson was sent back twice (a comma was read as one complex number, then the new message was wrong for columns), and then passed.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `projectors.test.ts` and, because they use the same code, `gaussian-matrix-labs.test.ts`. A script changed the lab code in 123 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 44 changes passed, now 26 do. 4 more make the lab run without end (the fraction code with swapped arguments), so the test run hangs. Of those left, 12 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 12 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,182 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. The two "No" answers can never show, because the lab only builds true projectors. Expected values come from a separate calculation. |
