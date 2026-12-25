# svd-polar: adversarial audit

Ticket [#647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit; the fixes move no line of the lesson. The earlier audit is [batch 02](../batch-02.md), rows SV1 to SV9 and finding B02-B5. It was read only after the attack below, except that a file search showed short extracts of its findings table (B02-B2, B02-B3, B02-B5) early on.

L = `src/content/stops/svd-polar.mdx`, S = `src/lib/sims/svd-polar.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sv-01 | Every finite complex matrix is UΣV†, with U m by m and V n by n unitary and Σ rectangular, nonnegative, diagonal (L3, L16, L26, L45) | Theorem; m, n ≥ 1 | PROVEN | 552 matrices of sizes 1 to 4 by 1 to 4 and every rank, zero included; worst error 4.6e-12 | Proof 1; de Wolf A.5 |
| sv-02 | That full form is "Watrous, Section 1.1.3" (L45) | Source | FALSE | Theorem 1.6 there needs a nonzero A, keeps only r positive values and gives no square unitaries. The next page says 0 "is not formally considered" a singular value | Finding F1 |
| sv-03 | min(m,n) singular values, the square roots of the eigenvalues of A†A, extra zeros dropped if n > m (L26, L45) | Theorem | PROVEN | A†A is n by n with rank ≤ min(m,n), so the dropped ones are zeros | Proof 1 |
| sv-04 | u_j = Av_j/s_j are orthonormal; Av_j = 0 if s_j = 0; complete the left basis (L47) | Proof step | PROVEN | de Wolf divides by every σ, zero too; the lesson does not | Proof 1 |
| sv-05 | Rank = number of positive singular values (L35, L47) | Theorem | PROVEN | Rank 0, 1 and 2 and near-singular inputs | Proof 1 |
| sv-06 | "The singular values are unique in sorted order, but the singular vectors in a repeated eigenspace are not" (L47) | Theorem | FALSE as a full account | diag(3,1) has two different values, yet (e^(iθ)u, e^(iθ)v) works for every θ | Finding F2 |
| sv-07 | (0 2; 0 0) = I·diag(2,0)·X; values 2 and 0; only eigenvalue 0; not diagonalizable (L6, L18, L28 to L35) | Example | PROVEN | Redone by hand; A² = 0 | Proof 2 |
| sv-08 | A = WP with P = √(A†A), W = UJV†, W†W the projector onto (ker A)^⊥ (L3, L20, L37, L49 to L57) | Theorem, any shape | PROVEN | Same 552 matrices: WP = A, P² = A†A, (W†W)² = W†W, trace = rank | Proof 3 |
| sv-09 | The example has P = (0 0; 0 2), W = (0 1; 0 0) (L37) | Example | PROVEN | WP by hand | Direct |
| sv-10 | Square invertible: W = AP⁻¹ is the only unitary factor. Square singular: W extends to a unitary, never uniquely; for zero any unitary works (L37, L57) | Theorem | PROVEN | Tried 1 by 1 zero: every phase works, so still not unique | Proof 3 |
| sv-11 | A PSD matrix has one PSD square root (L57) | Theorem | PROVEN | Tried the zero matrix, with nilpotent roots: not PSD | Proof 3; TQI PDF p. 35 (printed 27) |
| sv-12 | A = U√(A†A), positive factor on the right, is called the left polar decomposition (L57) | Naming | SOURCE-VERIFIED | Other texts call this form "right" (sv-21) | Wilde, Theorem A.0.1, PDF p. 740. Before 2026-12-25 the row named Nielsen and Chuang, Theorem 2.3, from batch 02; that paid book was not opened again |
| sv-13 | A state with coefficient matrix A is Σ s_k u_k ⊗ conj(v_k), with Σ s_k² = 1 (L20, L39, L59 to L65, L69) | Theorem; unit state | PROVEN | Left out the conjugate: wrong in 307 of 552 matrices, so the bar is needed | Proof 4; TQI eqs. 1.162 to 1.164 |
| sv-14 | Kid picture: turn, stretch, turn; a phase is not a turn of arrows (L16 to L20) | Analogy | PROVEN | Different slot counts are covered in the text | Proof 1 |
| sv-15 | Lab: 2 by 2 SVD, polar factors, exact rank; Guess 2, 0 (L71 to L74, S66 to S119) | Numerical calculation | PROVEN | See Lab | Lab |
| sv-16 | Lab error for a 3 by 3 input: "Use one to three rows and columns, with at most two in the smaller dimension" (S13) | Lab text | FALSE | Follow it with a 2 by 3 matrix and the lab refuses that too | Finding F3 |

## Proofs

The spectral theorem for Hermitian matrices is the one imported result (batch 02, PM1).

1. G = A†A is Hermitian and v†Gv = ‖Av‖² ≥ 0. Take orthonormal eigenvectors v_j with eigenvalues s_j², sorted down. ⟨Av_j|Av_k⟩ = s_k² δ_jk. So Av_j = 0 if s_j = 0, and the r vectors u_j = Av_j/s_j with s_j > 0 are orthonormal in m dimensions. They span the image of A, so r is the rank and r ≤ min(m,n). Complete them to m orthonormal columns of U. AV = UΣ holds column by column, so A = UΣV†. This includes A = 0. If A = UΣV† is any such form, A†A = VΣ†ΣV†, so the sorted values are fixed. For s_j > 0, u_j = Av_j/s_j, so a phase on v_j goes to u_j as well. A repeated value has an eigenspace with many orthonormal bases, and each works by the steps above.
2. diag(2,0)·X has rows (0,2), (0,0). A² = 0 forces every eigenvalue to 0. A diagonalizable matrix with only eigenvalue 0 is S0S⁻¹ = 0, but A is not zero.
3. P = V(Σ†Σ)^½V† is PSD with P² = A†A. If C is PSD with C² = H, each eigenvector of C with value c is one of H with value c², and c = √(c²), so C is fixed on each eigenspace of H. J(Σ†Σ)^½ = Σ, so WP = UΣV† = A. W†W = VJ†JV† projects onto the span of v_j with s_j > 0, the complement of ker A. If A is square and invertible, so is P, and A = WP forces W = AP⁻¹; then W†W = P⁻¹P²P⁻¹ = I. If A is square and singular, ker A and the complement of the image have the same dimension d ≥ 1. Any unitary between them extends W, and P is zero on ker A, so the product does not change. Since d ≥ 1, there are at least all phases to choose from.
4. A_ij = Σ_k s_k (u_k)_i conj((v_k)_j). Put this in Σ A_ij |i⟩|j⟩. The conjugated v_k are still orthonormal, so the squared norm is Σ s_k².

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp, 27 Aug 2026 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.5, PDF pp. 207 and 208: the SVD for any m by n matrix with U m by m and V n by n; reader link `#page=207` |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | Author's free copy of the 2018 book | 2026-12-25 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | 200 | PDF p. 35 (square root), 36 and 37 (Theorem 1.6, eq. 1.153, Corollary 1.7), 38 (eqs. 1.157 and 1.158), 39 (Schmidt); reader links `#page=36`, `#page=38` |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=740 | v8, 14 July 2019 | 2026-12-25 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 200 | Appendix A, PDF p. 740: Theorem A.0.1, left A = U√(A†A) and right A = √(AA†)V; reader link in the text of L57 |
| watrous-tqi errata | https://cs.uwaterloo.ca/~watrous/TQI/TQI.errata.pdf | 21 Jun 2021 | 2026-12-25 | `53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054` | 200 | All 15 items; the first is for printed page 107, so none touches Section 1.1 |

Title and author on each body match the registry. Not committed: no license to redistribute was checked. Fetch them again from the URLs.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: sv-12. It named a paid book that was not opened; the row and the lesson now name Wilde, Theorem A.0.1, PDF p. 740.

## Lab

8,162 inputs: small matrices with entries 0, ±1 and i, random complex parts up to 100, near-singular ones such as (100 99; 99 98), near-equal singular values, and rank 1 by design. A Python script used 60-digit decimals and formulas the lab does not use: s1 ± s2 = √(‖A‖² ± 2|det A|) with ‖A‖² the sum of the squared entry sizes, P = (A†A + |det A| I)/(s1 + s2), W = AP⁻¹ or A/s1. Worst gaps: singular values 5.0e-10, P 6.9e-10, W 7.1e-10, and UΣV† and WP print A exactly. Rank was right each time. Run again after F3, with the same result.

In Chromium: defaults, zero, X, Y, all ones, (3 0; 4 0), near-singular, empty, letters, decimals, 101 and wrong shapes. The three Guess choices gave the right verdicts. No console errors.

## Findings

- **F1, P2, L45, fixed in `6d396bfd32acc8358dd6398965c0dd61fd37201e`.** The full SVD was credited to Watrous, Section 1.1.3, which states another form and does not count 0 as a singular value, against this page's "singular values are 2 and 0". It is now credited to de Wolf, Appendix A.5, and the page says what Watrous states. Batch 02, SV5, read the same theorem and let the difference pass; the quoted line on PDF p. 36 is the new evidence. The mathematics was right.
- **F2, P2, L47, fixed in `0039baadd5e4f0dcf5122400e011a95d07abd22e`.** Only a repeated value was named as a cause of non-unique vectors. A common phase is always free. The student level already said so (L35).
- **F3, P2, S13, fixed in `1ee4bd2a0aaa061f8d29bbe500894a19d68bafab`.** The lab takes 2 by 2 only, but told a reader with a 3 by 3 matrix that other shapes work. Now each other shape up to 3 by 3 gets the 2 by 2 message. The new test failed before the fix.
- P3, shared parser: a 4 by 4 input still gets "use at most three rows and three columns", and a bad entry gets "parts from -1000 to 1000", though this lab allows 2 by 2 and 100.
- P3, L57: many texts call A = WP the right polar decomposition. The page gives only the book's "left".

## Changed claims, 2026-12-25, revision 1ee4bd2a0aaa061f8d29bbe500894a19d68bafab

| ID | Claim | Status | Evidence |
|---|---|---|---|
| sv-17 | The full form is in de Wolf, Appendix A.5 (L45) | SOURCE-VERIFIED | PDF p. 208: U is m by m unitary, Σ is m by n, V is n by n unitary, for any m by n matrix. Its derivation divides by zero values; Proof 1 closes that step |
| sv-18 | Watrous, Section 1.1.3, states the compact form for nonzero A, with only the positive values, and does not count 0 as one (L45) | SOURCE-VERIFIED | PDF p. 36, Theorem 1.6 and the paragraph after it |
| sv-19 | For s_j > 0 a matched pair can take a common phase; a repeated value allows any orthonormal basis of its eigenspace of A†A (L47) | PROVEN | Proof 1 |
| sv-20 | The lab answers every other shape up to 3 by 3 with "needs a 2 by 2 matrix" (S66 to S69) | PROVEN | Test "invalid inputs; lab returns the actual matrix products" |

## Not checked

- Screen reader (#587).
- The Nielsen and Chuang sections and the Microsoft Katas named in the curriculum row were not opened. No row above rests on them.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 021cb049361a1d4cb5a2c27b6dbf0c2e92de75b8.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| sv-21 | The names left and right are not fixed: SciPy calls A = WP, positive factor on the right, the right form (L57) | SOURCE-VERIFIED | SciPy v1.18.0 manual, scipy.linalg.polar: "a = up (if side is “right”)". Fetched 2026-12-25, HTTP 200, SHA-256 `7497b5c1b619c957cff5e343a86fb64a67f3739d6cf45538be49d0b3860fe74b` |
| sv-22 | Student: with a basis of eigenvectors, a matrix whose eigenvalues are all zero sends every vector to zero; this A does not | PROVEN | Every vector is a sum of eigenvectors, each sent to zero; A(0, 1)ᵀ = (2, 0)ᵀ |
| sv-23 | A partial isometry keeps the length of every direction that survives and sends the rest to zero; (ker A)^⊥ is all vectors orthogonal to what A sends to zero | PROVEN | Definitions; W†W is the projector onto that subspace |
| sv-24 | Student: A_ij is the amplitude of the label pair i, j | PROVEN | Definition of the coefficient matrix |
| sv-25 | Lab messages name its own limits: a shape over 2 by 2 gets "use at most 2 rows and 2 columns", a bad entry gets "parts from -100 to 100", and smaller shapes get "needs a 2 by 2 matrix". This replaces sv-20 | PROVEN | Tests in `svd-polar.test.ts` and `gaussian-matrix-labs.test.ts`; they failed before e1aad2a7 |

- Both P3 points (shared reader, L57) are closed.
- `parseSvdMatrix` keeps its limit of 3 rows and 3 columns, because the matrix-norms lab uses it and takes up to 3.
- A planted wrong value passed the old tests in 6 of 9 computed lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (111 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 46 of 111 changes passed. Found by this: for `1 1; 0 0` or `1 i; 0 0`, whose columns have equal length, giving two equal singular values passed. So did the wrong product for 2 by 3 and 3 by 2 shapes (F4, P2). Fixed in fbe921ac.
- Now: 21 of 111 pass. Eight are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). Six are three internal guards and their texts; a Gram matrix of this kind cannot reach them. Three change nothing beyond the stated tolerance: a shape test that another part repeats, and two shortcuts for zero and equal values. Four do change the shown U and V: two ties, and the choice between two formulas for the first singular vector (two). They give another valid choice of singular vectors, which the page allows.
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (204 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 25 of 204 passed. Leaving out the complex conjugate in the V† used by the rows passed, because every example read from the rows was real (F5, P2). Fixed in 9485eb51a9a92b73009a0673dcc6fb11a8507070.
- Now: 24 of 204 pass. Eight are text that no input changes (control labels, hints, quiz text, the precision note). Six are three internal guards and their texts, which no accepted matrix reaches. Three give the same value with the two inputs in the other order. Three change nothing: a shape test that another part repeats, and two shortcuts for zero and for equal values (equal up to rounding). The last four do change the shown U and V: two ties and the choice between two formulas for the first singular vector. They give another valid choice of singular vectors, which the page allows, with the same Σ, P and W.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, Newton iteration.

## Changed claims, 2026-12-25, revision 4c203de00c81f58294dffec52c50c6052f8578d3

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| sv-12b | For a square A, Wilde calls A = U√(A†A) the left polar decomposition; the lesson linked no source it had opened for this name before (L57) | SOURCE-VERIFIED | Wilde, arXiv:1106.1445v8, Theorem A.0.1, PDF p. 740: "a left polar decomposition" |

The lesson already has its three reading picks, the most the reference check allows, so Wilde is linked in the text only, like SciPy. Its source row is wilde-qit.
