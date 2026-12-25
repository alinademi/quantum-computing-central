# spectral-theorem: adversarial re-audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/spectral-theorem.mdx`, S is `src/lib/sims/spectral-theorem.ts`, T is `src/lib/sims/spectral-theorem.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX, two P2 findings, both repaired by commit `aa81a6bfaff856cb0e38296d49cf297e7d916937`.

Checks ran in Python 3.12 with exact Gaussian integers, or complex floats where a root, sine or exponential is needed. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| st-01 | A is normal exactly when it has an orthonormal eigenbasis, exactly when A = UDU† (L:3, 24, 34; S:104) | Theorem; complex, square, finite n ≥ 1 | PROVEN | All 6561 matrices with entries in {−1,0,1}+i{−1,0,1}, plus 6000 random ones: AA† = A†A held exactly when the squared entries sum to the squared eigenvalue sizes. No break | P1; de Wolf PDF p. 207 (printed 195); Zwiebach 5, p. 13; Watrous PDF p. 192 (printed 186) |
| st-02 | A is the sum of λ P_λ, with the listed projector rules (L:24, 36-43) | Theorem; A normal | PROVEN | Repeated, zero and complex eigenvalues tried. No break | P2 |
| st-03 | "It is the sum of its distinct eigenvalues times the orthogonal projectors" (L:3) | Answer; no condition on "It" | FALSE as written | A = (1 1; 0 2): the orthogonal projectors onto its eigenlines are (1 0; 0 0) and (1/2)(1 1; 1 1), and 1·P + 2·Q = (2 1; 1 1), not A | F2, repaired |
| st-04 | For every rule that passes the test "you can turn the coordinate lines to find directions along which the action only stretches, shrinks or reverses arrows" (L:16) | Universal claim over normal rules, in the arrow picture | FALSE | The quarter turn R = (0 −1; 1 0) is real, RR† = R†R = I, and R² = −I. A real direction would need λ² = −1 | F1, repaired |
| st-05 | "The picture breaks for complex numbers" (L:18) | Limit of the picture | FALSE as a full warning | The quarter turn has only real numbers, and the picture still breaks | F1, repaired |
| st-06 | A complete set of perpendicular directions: split, scale, add gives the rule (L:16, 24) | Theorem | PROVEN | Scale numbers 0 and complex tried. No break | P2 |
| st-07 | Swap example: directions, eigenvalues, P₊ − P₋ = X, unitary with these columns (L:18, 26) | Worked example | PROVEN | Recomputed exactly | P3 |
| st-08 | (1 1; 0 2): eigenvectors (1,0) and (1,1), not perpendicular, not normal, still diagonalizable (L:5-6, 47) | Counterexample | PROVEN | Rescaling and repeated eigenvalue tried: the eigenlines are fixed, so no other choice helps | P3; de Wolf PDF p. 207 (printed 195) has the same matrix |
| st-09 | N = (0 1; 0 0): N² = 0, one eigenline, no eigenbasis, not normal (L:18, 28, 47) | Counterexample | PROVEN | Complex eigenvectors tried: Nv = λv gives λ²v = 0 | P3; de Wolf PDF p. 208 (printed 196) |
| st-10 | The projector for a repeated eigenvalue is unique; for λI it is I (L:24, 45) | Theorem | PROVEN | Other bases of the eigenspace give the same projector | P2 |
| st-11 | Hermitian and unitary matrices are normal (L:34) | Theorem | PROVEN | None can fail: both products are A², or both are I | Definition |
| st-12 | Phase estimation uses the eigenbasis of the unitary (L:51) | Use | SOURCE-VERIFIED | Looked for a promise about accuracy: none is made | Watrous PDF pp. 191-195 (printed 185-189) |
| st-13 | Lab text, readouts, limits and Guess (L:53-56; S:95-131) | Model output, 2 by 2, parts from −100 to 100 | PROVEN for the exact rows; numeric rows within the printed tolerance | 12561 inputs and hostile text | Lab comparison; T |

## Proofs

**P1.** Let A be normal and Av = λv with |v| = 1 (a root of the characteristic polynomial exists over C). M = A − λI is normal, so |M†v|² = v†MM†v = v†M†Mv = 0, and A†v = λ*v. If w is perpendicular to v, then v†Aw = (A†v)†w = λ v†w = 0 and v†A†w = (Av)†w = 0. So A and A† keep the perpendicular space, and are normal there. Induction on n gives an orthonormal eigenbasis. With these vectors as columns, AU = UD. Conversely, if A = UDU†, then AA† = UDD†U† = UD†DU† = A†A.

**P2.** Let u_j be the basis from P1 with eigenvalues λ_j, and P_λ the sum of u_j u_j† over λ_j = λ. Orthonormality gives P_λ² = P_λ = P_λ†, P_λP_μ = 0 for λ ≠ μ, and the sum of all P_λ is I. Then A = AI is the sum of λP_λ. P_λ is the orthogonal projector onto the whole eigenspace, so it does not depend on the basis chosen in it.

**P3.** X(1,1) = (1,1) and X(1,−1) = −(1,−1). (1/2)(1 1; 1 1) − (1/2)(1 −1; −1 1) = X. For A = (1 1; 0 2): AA† = (2 2; 2 4) and A†A = (1 1; 1 5), and the inner product of (1,0) and (1,1) is 1. For N: NN† = diag(1,0), N†N = diag(0,1), and Nv = 0 only on the line of (1,0).

**P4 (new text).** Take a normal rule whose eigenvalues are real and whose special directions can be drawn, so they are n real perpendicular lines. Choose a unit vector on each; flip one if needed. That is a turn of the coordinate lines, and along each line the rule multiplies by a real number. For the quarter turn, R(1, −i) = i(1, −i) and R(1, i) = −i(1, i), so both scale numbers square to −1, and no real arrow stays on its line.

## Lab comparison

12561 inputs: 6317 normal and 6244 not. The two products matched exactly. The normal verdict matched the independent size test in st-01. Eigenvalues matched the quadratic formula, and the shown projectors, U and D passed P = P² = P†, AP = λP, sum I, U†U = I and AU = UD within rounding. Both error rows always said Yes.

In a browser, on a build of main, 406 runs were typed into the page and compared with the same rows. All agreed. Reset, every Guess choice and the shown answer were used. No console error.

Hostile text (empty, one entry, 3 by 3, uneven rows, 101, 1.5, 1e2, NaN, markup, 250 digits) gives a plain message and clears the old result.

## Findings

| ID | Severity | Place | What was wrong | Fix |
|---|---|---|---|---|
| F1 | P2 | L:16, 18 | The kid level said every rule that passes the test has directions you can find by turning drawn lines, and warned only about complex numbers. A quarter turn passes, uses only real numbers and has no such direction. Batch 02 accepted this (ST1: "Kid real-arrow picture limits itself when phases become complex"); the quarter turn is the new evidence | `d6cf5928` |
| F2 | P2 | L:3 | The second sentence of the answer had no condition. Read for any A, it is false (st-03) | `8f3bcbff` |
| F3 | P3 | S:29, shared `conjugate-transpose.ts` | For a bad entry the message says "parts from -1000 to 1000", but this lab takes −100 to 100 | listed only; shared file |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out. All answered HTTP 200. Pages are PDF pages. Title and author on the page match the registry. Copies are kept outside Git because redistribution was not checked; fetch the same URL and compare the hash. These are textbook facts, so a search for later results does not apply. No erratum was looked for beyond the version listing.

| Key | URL | Version | SHA-256 | Pages read and what they say |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only version listed on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 191-195: definition of normal, the N example, the theorem, the phase estimation problem |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf | MIT OCW, Lecture Notes 5, file date 2014-03-13 | `a23d810eaa01e7ed5fda352d9d3df5596f3e434bdc05bfe4e65e562ecd2b1d00` | 12-14: unitary diagonalization, Section 6, theorem 6.74 and proof |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy; the file carries the stamp arXiv:1907.09415v6, 27 Aug 2026; 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 207-208: A.5, normal iff unitarily diagonalizable, both counterexamples |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Not checked

- Nielsen and Chuang, named in the curriculum row, was not read: no free lawful copy is linked. No claim rests on it alone.
- Screen readers: tracked in #587.
- The accuracy of sine, cosine and square root in every browser. The lab prints its own error check instead.

## Changed claims, 2026-12-25, revision aa81a6bfaff856cb0e38296d49cf297e7d916937

| ID | Claim | Status | Proof |
|---|---|---|---|
| spectral-theorem-r01 | Every rule that passes the test has a full set of perpendicular special directions. If they can be drawn and the scale numbers are real, turning the coordinate lines finds them | PROVEN | P1, P4 |
| spectral-theorem-r02 | A quarter turn passes the test and moves every drawn arrow off its line; its two scale numbers square to −1 | PROVEN | P4; the lab shows i and −i for `0 -1; 1 0` |
| spectral-theorem-r03 | Answer: when A is normal, then it is the sum of its distinct eigenvalues times the orthogonal projectors | PROVEN | P2 |

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 03ced9b8b2debaf1975cafea977ea83e38ffd814.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| spectral-theorem-r04 | Kid: the page is about rules called normal; written along their special directions, the grid has numbers only on its main diagonal | PROVEN | P2: U†AU = D |
| spectral-theorem-r05 | Student: U†XU = D with 1 and −1 on the diagonal | PROVEN | Multiplied by hand; lab row "U†AU" for `0 1; 1 0` |
| spectral-theorem-r06 | Engineer: A = SDS⁻¹ with S invertible is ordinary diagonalization, and it exists for rows (1, 1), (0, 2) | PROVEN | Columns (1, 0) and (1, 1), D = diag(1, 2): SD has rows (1, 2), (0, 2), and AS is the same |
| spectral-theorem-r07 | Lab numbers are plain decimals with nine places, for tiny values too | PROVEN | Test "numbers show as plain decimals with nine places"; it failed before f87b7344 |

- F3 is closed: the shared reader now takes the limits of each lab, and the message here says -100 to 100 and at most 2 rows and 2 columns.
- A planted wrong value passed the old tests in 10 of 13 computed lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (127 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 41 of 127 changes passed. Found by this: no test read the answer for a matrix that is not normal, and the two printed checks could be a fixed 0 (F4, P2). Fixed in ec3d2914.
- Now: 18 of 127 pass. Eight are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). The other ten cannot change a result: zero prints the same on both paths; the message about a zero gap cannot occur, because equal eigenvalues are handled before (two); for a normal matrix the two off-diagonal entries have equal size, so any one of the four zero tests can be dropped (five); a zero imaginary part returns earlier (two).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (259 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 38 of 259 passed. Showing U† in the row for U passed. The row is now checked for `0 -1; 1 0` and for an uneven matrix (F5, P2). Fixed in 6ee78fad7ce3a8f48af030d70906dd241ff67b83.
- Now: 37 of 259 pass. Eight are text that no input changes (control labels, hints, quiz text, the precision note). Fourteen give the same value with the two inputs in the other order. The other fifteen: zero prints the same on both paths (one); the zero gap message cannot occur, because equal eigenvalues are handled before (two); a projector is Hermitian, so the step without the dagger gives the same columns, or the same eigenvectors times a phase when the two columns of a projector have equal length; D and U†AU do not change (one); a zero imaginary part returns earlier (two); and nine are in the test for a scalar matrix. A is normal there, so its two off-diagonal entries have equal size, and it is enough that one of them is fully tested. So any one of the four zero tests can be dropped.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, the characteristic polynomial.
