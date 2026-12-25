# trace: adversarial re-audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/trace.mdx`, S is `src/lib/sims/trace.ts`, T is `src/lib/sims/trace.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: PASS. No P1 or P2. The lesson text did not change.

Checks ran in Python 3.12 with exact Gaussian integers, or complex floats where a root, sine or exponential is needed. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| tr-01 | The trace is the sum of the diagonal of a square matrix; it can be complex, as for diag(i,1) (L:3, 16, 26, 43) | Definition; finite n ≥ 1 | PROVEN | Sum over j from 0 to n−1 checked for n = 1 | Definition; de Wolf PDF p. 209 (printed 197); Watrous PDF p. 263 (printed 257) |
| tr-02 | tr(AB) = tr(BA) when A is m×n and B is n×m (L:3, 35, 43-48) | Theorem | PROVEN | Rectangular, complex and zero cases tried. No break | P1; de Wolf PDF p. 209 (printed 197) |
| tr-03 | tr(AB) = tr(A)tr(B) is false: A = B = I gives 2 and 4 (L:5-6) | Counterexample | PROVEN | Exact | 2 ≠ 4 |
| tr-04 | Worked A and B: AB, BA, diagonals 0, 3 and 3, 0 (L:18, 26-35) | Worked example | PROVEN | Recomputed exactly | P3 |
| tr-05 | tr(S⁻¹AS) = tr(A) for invertible S (L:3, 20, 37, 52) | Theorem | PROVEN | Tilts 0, ±1, 7 and ±999999999 with complex A. No break | P2; Zwiebach 3, pp. 9-11, eqs. 2.33, 2.46-2.47 |
| tr-06 | With S = (1 1; 0 1), S⁻¹AS = (−2 −4; 3 7), trace 5 (L:20, 37) | Worked example | PROVEN | Recomputed exactly | P3 |
| tr-07 | S must be invertible to be a basis change; a random edit can change the trace (L:20, 37, 52) | Fact | PROVEN | Adding 1 to a diagonal entry changes the trace | Columns form a basis exactly when S is invertible |
| tr-08 | Longer products may be rotated, not reordered: E₁₂E₂₁E₁₁ has trace 1 and E₁₂E₁₁E₂₁ has trace 0 (L:50) | Theorem and counterexample | PROVEN | Recomputed exactly | P1, with BC as one factor |
| tr-09 | S† in place of S⁻¹ is not valid in general; the two are equal for unitary S (L:52) | Fact | PROVEN | The default tilt gives tr(S†AS) = 11, not 5 | P3 |
| tr-10 | Density matrices have trace one; expectation values use the trace with no chosen basis (L:56) | Use | PROVEN | tr(ρA) keeps its value under a basis change by tr-05 | P2; Watrous PDF p. 263 (printed 257) |
| tr-11 | Lab text, readouts and Guess (L:58-61; S:22-54) | Exact model output, 2 by 2, parts from −1000 to 1000 | PROVEN | 5400 inputs and hostile text | Lab comparison; T |

## Proofs

**P1.** tr(AB) = Σ_j Σ_k A_jk B_kj = Σ_k Σ_j B_kj A_jk = tr(BA). The sums are finite and the entries are complex numbers, so both swaps are allowed. For ABC with matching sizes, put BC in place of B: tr(ABC) = tr(BCA).

**P2.** If x = Sx' and y = Ax = Sy', then y' = S⁻¹ASx'. By P1 with factors S⁻¹ and AS, tr(S⁻¹AS) = tr(ASS⁻¹) = tr(A).

**P3.** For A = (1 2; 3 4) and B = (0 1; 0 0): AB = (0 1; 0 3) and BA = (3 4; 0 0). AS = (1 3; 3 7) for S = (1 1; 0 1), and S⁻¹ = (1 −1; 0 1) gives (−2 −4; 3 7). S†AS = (1 3; 4 10) has trace 11.

## Lab comparison

5400 inputs: complex A and B with parts up to 1, 5 or 1000, and tilts 0, 1, −1, 7, 999999999 and −999999999. All eight rows matched exact arithmetic.

In a browser, on a build of main, 416 runs were typed into the page and compared with the same rows. All agreed. Reset, every Guess choice and the shown answer were used. No console error.

Hostile text (1 by 1, empty tilt, 1.5, ten digits, letters) gives a plain message.

## Findings

| ID | Severity | Place | Note |
|---|---|---|---|
| F1 | P3 | L:52 | "the nonunitary tilt in the lab" is unitary at t = 0, where S = I. The default and every other tilt are not unitary |
| F2 | P3 | L:18 | The kid level shows equal traces for two orders in one example and does not say that this always holds |
| F3 | P3 | L:35 | "whenever both products are defined and square": if both are defined, both are square. Not wrong |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out. All answered HTTP 200. Pages are PDF pages. Title and author on the page match the registry. Copies are kept outside Git because redistribution was not checked; fetch the same URL and compare the hash. These are textbook facts, so a search for later results does not apply. No erratum was looked for beyond the version listing.

| Key | URL | Version | SHA-256 | Pages read and what they say |
|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy; the file carries the stamp arXiv:1907.09415v6, 27 Aug 2026; 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 209: Appendix A.7 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf | MIT OCW, Lecture Notes 3, file date 2014-03-10 | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 9-11: Section 2, Changing basis |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only version listed on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 263: The trace of a matrix |

No row of this ledger has the status SOURCE-VERIFIED, so the check of cited pages on 2026-12-25 opened none.

## Not checked

- Nielsen and Chuang, named in the curriculum row, was not read: no free lawful copy is linked. No claim rests on it alone.
- Screen readers: tracked in #587.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 4ddbe9fbd02c3492054d42e27fb52f45b42a0c89.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| trace-r01 | Kid: for any two such rules (square grids) the two sums are equal; the trace is the same for every valid set of direction markers | PROVEN | tr(AB) = tr(BA) and tr(S⁻¹AS) = tr(A), proved in this file |
| trace-r02 | Student: tr(AB) = tr(BA) whenever both products are defined, even if A and B are not square | PROVEN | A is m by n and B is n by m, so both products are square |
| trace-r03 | Student: in the new coordinates the rule is S⁻¹AS, because S turns new coordinates into old ones | PROVEN | The old vector is Sx, its image is ASx, whose new coordinates are S⁻¹ASx |
| trace-r04 | Engineer: S⁻¹ = S† exactly when S is unitary; the tilt matrix is unitary only at t = 0 | PROVEN | Columns (1, 0) and (t, 1) have inner product t |

- F1, F2 and F3 are closed by these rows.
- A planted wrong value passed the old tests in 6 of 8 lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (45 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 23 of 45 changes passed. Found by this: no test read the text of the shape messages (F4, P2). Fixed in b201c1e1.
- Now: 10 of 45 pass. All 10 are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (54 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 11 of 54 passed. No gap of a wrong result was found; one row label was not read before. An uneven example now checks all eight rows. Tests: 55a651d6a93feefb2e7241c6e74d648713d48215.
- Now: 10 of 54 pass. Nine are text that no input changes (control labels, hints, quiz text, the precision note). One gives the same sum in the other order. By hand: showing tr(AB) in the row for tr(BA) also passes, because the two are always equal.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, direct arithmetic.
