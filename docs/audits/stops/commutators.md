# commutators: adversarial re-audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/commutators.mdx`, S is `src/lib/sims/commutators.ts`, T is `src/lib/sims/commutators.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: PASS. No P1 or P2. The lesson text did not change.

Checks ran in Python 3.12 with exact Gaussian integers, or complex floats where a root, sine or exponential is needed. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| co-01 | [A,B] = AB − BA is zero exactly when AB = BA; {A,B} = AB + BA is zero exactly when AB = −BA; neither has to be zero (L:3, 18, 26, 43) | Definitions; same size, square | PROVEN | Both zero at once (diag(1,0), diag(0,1)) and neither zero (diag(1,0), (1 1; 0 0)) both occur, as the text allows | Definition; Wilde p. 81, eqs. 3.55-3.56 |
| co-02 | Kid example: Z then X sends (1,0) to (0,1), X then Z to (0,−1); the commutator XZ − ZX gives (0,2) and the sum gives zero (L:16-18) | Worked example | PROVEN | Order of "first" and "then" checked against the matrix order | P1 |
| co-03 | XZ, ZX, [X,Z] and {X,Z} (L:30-35, 53) | Worked example | PROVEN | Recomputed exactly; [X,Z] = −2iY | P1 |
| co-04 | Pauli rules: squares are I, XY = iZ, YZ = iX, ZX = iY, reversed products change sign, commutators 2i times the third, {P,P} = 2I (L:18, 35, 53) | Theorem | PROVEN | All nine products recomputed exactly | P1; Zwiebach 2, pp. 12-14, eqs. 3.39-3.53 |
| co-05 | Two Hermitian matrices commute exactly when they have a common orthonormal eigenbasis (L:3, 20, 37, 55) | Theorem; same finite size | PROVEN | Repeated eigenvalues, A = I, zero matrices and n = 1 tried. No break | P2; Zwiebach 5, pp. 16-17 |
| co-06 | Commuting alone is not enough: I and N (L:5-6, 20, 37, 57) | Counterexample | PROVEN | N has one eigenline, so no basis can work | N² = 0 and N ≠ 0 |
| co-07 | X and Z have no complete shared basis (L:57) | Counterexample | PROVEN | A common eigenbasis would force XZ = ZX | P2, converse |
| co-08 | One shared eigenvector is not enough: 0⊕X and 0⊕Z share (1,0,0) but do not commute (L:37, 57) | Counterexample | PROVEN | Run in the lab: No, Yes for v, no complete basis | P2 |
| co-09 | I has every nonzero vector as an eigenvector, but most are not eigenvectors of X (L:55) | Fact | PROVEN | The eigenvectors of X fill two lines in the plane | X has two distinct eigenvalues |
| co-10 | An eigenvector is nonzero; its scale may be negative or zero (L:20, 55) | Definition | PROVEN | Hermitian matrices have real eigenvalues, so the kid list is complete | λ = v†Av/v†v is real |
| co-11 | Uses in Pauli strings, observables, uncertainty and Trotter formulas (L:61) | Use | PROVEN as a statement about order | Looked for a hidden error bound: none | co-01 |
| co-12 | Lab text, readouts and Guess (L:63-66; S:36-66) | Exact model output, up to 3 by 3, parts from −1000 to 1000 | PROVEN | 9561 inputs and hostile text | Lab comparison; T |

## Proofs

**P1.** X = (0 1; 1 0), Y = (0 −i; i 0), Z = diag(1, −1). XY = diag(i, −i) = iZ, YZ = (0 i; i 0) = iX, ZX = (0 1; −1 0) = iY. The reversed products are the adjoints of these, so they are −iZ, −iX, −iY. Then [X,Z] = −2iY = (0 −2; 2 0), which sends (1,0) to (0,2), and XZ + ZX = 0. XZ applies Z first.

**P2.** Let A and B be Hermitian with AB = BA. If Av = λv, then A(Bv) = B(Av) = λBv, so B maps each eigenspace of A into itself. These eigenspaces are perpendicular and fill the space. B restricted to one is Hermitian, so it has an orthonormal eigenbasis there. The union is a common orthonormal eigenbasis. Conversely, let v_1, ..., v_n be any common eigenbasis, perpendicular or not, with eigenvalues a_j and b_j. Then ABv_j = a_j b_j v_j = BAv_j for each j, so AB = BA. This proves the lab row "No complete common eigenbasis" for every pair that does not commute, Hermitian or not.

**P3.** For v with v_p ≠ 0, Av = λv for some λ exactly when (Av)_i v_p = v_i (Av)_p for all i. This is the lab's test, with no division.

## Lab comparison

9561 inputs: all 6561 pairs of 2 by 2 matrices with entries −1, 0, 1, and 3000 random complex pairs of size 1 to 3 with parts up to 1 or 1000. 7742 pairs do not commute, 310 commute and are Hermitian, 1509 commute and are not both Hermitian. All products, sums, differences and verdicts matched exactly. The eigenvector verdict matched a test of all 2 by 2 minors of (Av, v).

In a browser, on a build of main, 416 runs were typed into the page and compared with the same rows. All agreed. Reset, every Guess choice and the shown answer were used. No console error.

Hostile text (empty, not square, two sizes, zero vector, row vector, 1001, four columns) gives a plain message.

## Findings

| ID | Severity | Place | Note |
|---|---|---|---|
| F1 | P3 | L:20 | "matrices match their conjugate-transpose rows and columns" is hard to read at kid level. Not wrong |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out. All answered HTTP 200. Pages are PDF pages. Title and author on the page match the registry. Copies are kept outside Git because redistribution was not checked; fetch the same URL and compare the hash. These are textbook facts, so a search for later results does not apply. No erratum was looked for beyond the version listing.

| Key | URL | Version | SHA-256 | Pages read and what they say |
|---|---|---|---|---|
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | arXiv v8, the latest version listed on 2026-12-25 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 81: Section 3.3.2 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf | MIT OCW, Lecture Notes 2, file date 2014-03-10 | `ad1304a7c1aea96a536a723bad9a43db4b87334786e13680df49d2c767a39f40` | 12-14: Section 3 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf | MIT OCW, Lecture Notes 5, file date 2014-03-13 | `a23d810eaa01e7ed5fda352d9d3df5596f3e434bdc05bfe4e65e562ecd2b1d00` | 16-18: Section 7 |

No row of this ledger has the status SOURCE-VERIFIED, so the check of cited pages on 2026-12-25 opened none.

## Not checked

- Nielsen and Chuang, named in the curriculum row, was not read: no free lawful copy is linked. No claim rests on it alone.
- Screen readers: tracked in #587.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: d2776a719f99d1188c7fff85d31adb3bd3baf4c2.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| commutators-r01 | Kid: Hermitian means that swapping rows and columns and reversing every imaginary part leaves the table unchanged | PROVEN | Definition A = A† |
| commutators-r02 | Student: \|0⟩ = (1, 0)ᵀ, \|1⟩ = (0, 1)ᵀ; Y sends \|0⟩ to i\|1⟩ and \|1⟩ to −i\|0⟩ | PROVEN | Columns of Y |
| commutators-r03 | Engineer: eigenspaces of a Hermitian A are orthogonal and together span the space; B acts on each as a Hermitian matrix | PROVEN | Spectral theorem; B keeps each eigenspace because AB = BA |
| commutators-r04 | Engineer: N² = 0 makes 0 the only eigenvalue, with eigenvectors only the nonzero multiples of (1, 0)ᵀ | PROVEN | Nv = λv gives λ²v = 0; N(x, y) = (y, 0) is zero only for y = 0 |

- F1 is closed by the first row.
- F2, P2, found and fixed here: the engineer level used "direct sum" and "ker", which no needed lesson explains.
- A planted wrong value passed the old tests in 7 of 8 lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (80 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 32 of 80 changes passed. Found by this: showing "Yes, a common orthonormal eigenbasis exists." for I with N, the myth of this lesson, passed; so did testing v against A only (F3, P2). Fixed in ac6974e4.
- Now: 9 of 80 pass. All 9 are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (123 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 19 of 123 passed. Using the first entry of v in place of its first nonzero entry passed. Then v = (0, 1, 0) would be called an eigenvector of a matrix that moves it to (0, 0, 1) (F4, P2). Fixed in 53d4a5acc5b7988d8d258ae0d598a8c921806244.
- Now: 19 of 123 pass. Nine are text that no input changes (control labels, hints, quiz text, the precision note). Nine give the same value with the two inputs in the other order. In the last, all rows of a matrix have the same length, so looking at the first is enough.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, direct arithmetic.
