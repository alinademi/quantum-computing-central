# positive-matrices: adversarial audit

Ticket [#647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit. The earlier audit is [batch 02](../batch-02.md), rows PM1 to PM8. It was read only after the attack below, except that a file search showed short extracts of its findings table (B02-B2, B02-B3, B02-B5) early on.

L = `src/content/stops/positive-matrices.mdx`, S = `src/lib/sims/positive-matrices.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pm-01 | PSD means Hermitian with every eigenvalue ≥ 0 (L3, L16, L26, L36) | Definition; finite square complex, n ≥ 1 | PROVEN | Dropped Hermitian: (0 1; 0 0) has only eigenvalue 0 and fails, so the word is needed, and it is there | Watrous TQI PDF p. 28 (printed 20), item 3 |
| pm-02 | The same as: v†Av is real and ≥ 0 for every complex v (L3, L30, L36) | Theorem, both directions | PROVEN | 1,250 integer matrices, Hermitian or not, against 2,401 vectors and then the exact bad direction; no mismatch | Proof 1; TQI PDF p. 28 (printed 20), item 4 |
| pm-03 | The same as: A = B†B with B n by n (L36) | Theorem, both directions | PROVEN | Zero and singular A give a singular B, still n by n | Proof 2; TQI eq. 1.95 |
| pm-04 | K = (A−A†)/(2i) is Hermitian; real forms force K = 0 (L36) | Proof step | PROVEN | Checked the sign: v†Kv is the imaginary part of v†Av | Proof 1 |
| pm-05 | (1 −1; −1 1) has eigenvalues 2 and 0: PSD, not positive definite (L6, L18, L28) | Example | PROVEN | (1,1) to 0, (1,−1) to (2,−2) | Direct |
| pm-06 | (1 2; 2 1) has eigenvalues 3 and −1; the form is −2 on (1,−1) (L18, L28, L30) | Example | PROVEN | (1,1) to (3,3), (1,−1) to (−1,1); 1 − 2 − 2 + 1 | Direct |
| pm-07 | Positive definite means every eigenvalue > 0; zero is PSD but not that (L26, L36) | Definition | PROVEN | n = 0 would break it; n ≥ 1 is stated | TQI PDF p. 29 (printed 21) |
| pm-08 | Hermitian 2 by 2: PSD if and only if a, b ≥ 0 and ab − ∣z∣² ≥ 0 (L38 to L46) | Theorem; 2 by 2 only | PROVEN | Dropped a, b ≥ 0: −I has determinant 1. 6,425 Hermitian inputs against eigenvalues at 60 digits | Proof 3 |
| pm-09 | Real vectors are not enough: (1 1; −1 1) gives x1² + x2², yet 2+2i on (1,i) (L46) | Counterexample | PROVEN | Redone by hand: (1+i) + (−i)(−1+i) | Direct |
| pm-10 | (0 1; 0 0) gives i on (1,i) (L46) | Counterexample | PROVEN | 1·i | Direct |
| pm-11 | A state is PSD with trace 1; a nonzero PSD matrix over its trace is one (L20, L30, L48) | Definition; theorem | PROVEN | Zero trace needs all eigenvalues 0, so A = 0, which is excluded | Proof 4; Watrous PDF p. 263 (printed 257); TQI eq. 1.97 |
| pm-12 | Effects are PSD and add to I, so E ≤ I and I − E is PSD (L20, L30, L48) | Definition; theorem | PROVEN | The reverse holds too: E and I − E make a measurement | Proof 4; TQI Def. 2.34 |
| pm-13 | 2I gives tr(ρ 2I) = 2, so PSD alone is not enough (L48) | Counterexample | PROVEN | 2 tr ρ | Direct |
| pm-14 | Kid picture: perpendicular directions that only scale; the picture breaks for complex numbers (L16 to L20) | Analogy | PROVEN | Real symmetric grids do have such directions | Spectral theorem |
| pm-15 | Lab: exact form and tests, eigenvalues near; Guess No (L54 to L57, S35 to S76) | Exact and numerical calculation | PROVEN | See Lab | Lab |

## Proofs

The spectral theorem for Hermitian matrices is the one imported result. It is the needed lesson before this one and is proved in batch 02, PM1.

1. Let A be Hermitian with orthonormal eigenvectors e_j and v = Σ c_j e_j. Then v†Av = Σ λ_j |c_j|². It is ≥ 0 for all v if and only if every λ_j ≥ 0 (take v = e_j). Now let A be any square matrix with v†Av real for all v. K = (A−A†)/(2i) has K† = K, and v†Kv = (z − z*)/(2i) = Im z = 0 for z = v†Av. On a unit eigenvector of K this is the eigenvalue. So all eigenvalues of K are 0, K = 0, and A = A†.
2. If A is PSD, take B = Σ √λ_j e_j e_j†. Then B†B = B² = A. If A = B†B, then A† = A and v†Av = ‖Bv‖² ≥ 0.
3. The eigenvalues are real, with sum a+b and product ab−|z|². If both are ≥ 0, the product is ≥ 0, and a and b are the forms on (1,0) and (0,1). If a, b and the product are ≥ 0 and one eigenvalue were negative, the other would be ≤ 0 and the sum would be negative. This contradicts a+b ≥ 0.
4. The trace is the sum of the eigenvalues, so it is > 0 for a nonzero PSD A. Dividing by it keeps the signs. For effects, I − E_j is the sum of the other effects. A sum of PSD matrices is PSD by proof 1.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv:2507.11536v1, 15 Jul 2025; v1 is the only version listed | 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | PDF pp. 263 and 264: density matrix, trace, and the two other forms of PSD; reader link `#page=263` |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | Author's free copy of the 2018 book | 2026-12-25 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | 200 | PDF pp. 25 and 26 (eqs. 1.95 to 1.97), 28 and 29 (lists of equal conditions), 109 (Definition 2.34); reader link `#page=25` |
| watrous-tqi errata | https://cs.uwaterloo.ca/~watrous/TQI/TQI.errata.pdf | 21 Jun 2021 | 2026-12-25 | `53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054` | 200 | All 15 items; the first is for printed page 107, so none touches Section 1.1 |

Title and author on each body match the registry. Not committed: no license to redistribute was checked. Fetch them again from the URLs.

Section 1.1.3 starts on PDF p. 32, so the lesson's "Section 1.1.2" covers PDF p. 28 too.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab

7,901 inputs: every Hermitian matrix with parts from −3 to 3, 4,000 more with parts up to 100 (half of them with determinant 0 by design), and 1,500 not made Hermitian. A Python script used 60-digit decimals and the closed form (a + d ± √((a−d)² + 4|z|²))/2. All exact rows were equal. Shown eigenvalues were within 5.0e-10, and the sign of each shown value, zero included, always agreed with the PSD and positive definite rows. The effect row agreed with 0 ≤ λ ≤ 1 each time.

In Chromium: defaults, the four matrices of the text, 2I, zero, largest parts, empty, wrong shapes, 101, decimals, vector part 1001. Each gave the right numbers or a clear message. Both Guess choices gave the right verdicts. No console errors.

## Findings

No P1 or P2. The strongest attack was the search in pm-02: a non-Hermitian matrix that passes the form test, or a Hermitian one that passes the minors and fails the form.

- P3, S60: with whole numbers the only effects are the four diagonal 0 or 1 matrices, so this row says No for almost every input. (A diagonal entry of an effect is 0 or 1 here. Then one of E and I − E has a 0 on that diagonal place, which forces z = 0.) The row is true.
- P3, S38: the hint gives no range for v. The message does (−1000 to 1000).
- P3, shared parser: an empty or bad entry in A gets "parts from -1000 to 1000", but A allows only −100 to 100.
- P3, L48: E ⪯ I is used without saying that it means I − E ⪰ 0.

## Not checked

- Screen reader (#587).
- The Nielsen and Chuang sections and the Microsoft Katas named in the curriculum row were not opened.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 26d4989ee71597f14f0ff65100e1cafdd152884c.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| pm-16 | Student: in a state given by a unit column v, the result of effect E has probability v†Ev | SOURCE-VERIFIED (postulate) and PROVEN | Watrous, arXiv:2507.11536v1, PDF p. 330: probability Tr(Pρ). With ρ = vv† this is v†Ev |
| pm-17 | Engineer: in state ρ, result j has probability tr(ρE_j) | SOURCE-VERIFIED (postulate) | The same page; the order inside the trace does not matter |
| pm-18 | E ⪯ I means I − E ⪰ 0 | PROVEN | Definition of the order |
| pm-19 | A Hermitian matrix has an orthonormal eigenbasis; eigenvalues replaced by their nonnegative square roots in that basis give B with B†B = A | PROVEN | B = U√D U†, so B†B = UDU† = A |
| pm-20 | Lab hint: each part of v is between -1000 and 1000 | PROVEN | Test of the limits in `gaussian-matrix-labs.test.ts` |

- The points on the hint for v, on the shared message and on E ⪯ I are closed.
- S60 stays: the row is true.
- F1, P2, found and fixed here: the page asked for E and I − E to be positive without the probability rule that needs it.
- A planted wrong value passed the old tests in 8 of 10 computed lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (98 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 38 of 98 changes passed. Found by this: "Yes" for every semidefinite row passed, and so did leaving out each test of a diagonal entry or of the sign of an imaginary part (F2, P2). Fixed in 9ae37fcc.
- Now: 14 of 98 pass. Nine are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). The other five cannot change a result: with a positive determinant, one positive diagonal entry forces the other (four), and the reader never gives v more than one row (one).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (149 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 15 of 149 passed. Taking the trace from the first diagonal entry twice, and showing the diagonal entries in the wrong order, passed (F3, P2). Fixed in bee57744fc4044c9598fc314260ae3eb6f2f80ac.
- Now: 15 of 149 pass. Nine are text that no input changes (control labels, hints, quiz text, the precision note). One gives the same distance in the other order. Four are in the test for a definite matrix: with a positive determinant, one positive diagonal entry forces the other. In the last, the reader never gives v more than one row.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, direct arithmetic.
