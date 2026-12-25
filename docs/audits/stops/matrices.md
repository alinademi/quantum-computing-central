# matrices: adversarial check of the lesson (#646)

[Issue #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/matrices.mdx`, `S` is `src/lib/sims/matrices.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 16, read only after the attack.

**Scope:** multiply a matrix by a vector and by another matrix, and use identity, transpose and inverse. **Needs:** vectors.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| ma-01 | "A matrix is a rectangular table over a number field" (L:3) | Definition | FALSE | in algebra a number field has finite degree over the rationals. The real numbers do not, so this excludes the matrices of the lesson. Another lesson of this site uses the usual meaning (pell-number-fields) | finding 1 |
| ma-02 | It acts on a column by weighted row sums; as many columns as entries (L:3, 16, 26, 28, 38) | Definition | SOURCE-VERIFIED | wrong sizes | OpenStax 9.5; de Wolf A.2 |
| ma-03 | Rows (1,1), (0,1) send (2,3) to (5,3) (L:16, 28) | Example | PROVEN | recomputed | direct |
| ma-04 | AB means B first, then A; entry rule; left columns equal right rows (L:18, 30, 38) | Theorem | PROVEN | rectangular shapes; order swapped | proof 1 |
| ma-05 | Myth: the top-left entries of AB and BA are 2 and 1 (L:5, 6, 30) | Counterexample | PROVEN | AB = (2,1; 1,1), BA = (1,1; 1,2) | direct |
| ma-06 | The identity changes nothing: I_m A = A I_n = A (L:18, 32, 40) | Theorem | PROVEN | non-square A | proof 1 |
| ma-07 | Transpose swaps rows and columns, no conjugation; A gives (1,0), (1,1) (L:18, 32, 40) | Definition | SOURCE-VERIFIED | complex entries | de Wolf A.2 |
| ma-08 | Inverse of A has rows (1,-1), (0,1) (L:32) | Example | PROVEN | both products are I | direct |
| ma-09 | A square matrix has an inverse only when its action is reversible; both rows (1,1) send (1,-1) to 0 (L:3, 20, 32, 51) | Theorem and example | PROVEN | recomputed; 0 and (1,-1) have the same image | proof 2 |
| ma-10 | 2 by 2: inverse exists exactly when ad - bc is not 0, with the given formula (L:42-51) | Equivalence, real or complex | PROVEN | all 6561 matrices with parts -1, 0, 1: 5888 have the inverse, and each of the 673 others has a nonzero vector sent to 0 | proof 2; OpenStax 9.7 |
| ma-11 | A non-square matrix has no two-sided inverse but can have a one-sided one (L:51) | Theorem | PROVEN | looked for a 1 by 2 case: (1,0)(1,0)ᵀ = 1, the other order is diag(1,0) | proof 3 |
| ma-12 | A table can only scale and add: no squares, no fixed amount (L:20) | Theorem | PROVEN | an extra input fixed to 1 can add a constant, but then the input list is not the same | A0 = 0 rules out a fixed amount; A(2v) = 2Av rules out squares |
| ma-13 | An ideal gate acts on amplitudes by matrix multiplication (L:55) | Model | SOURCE-VERIFIED | none | de Wolf 1.2, A.2 |
| ma-14 | Lab rows, "exact, including fractions" (L:57, S:67-89) and Guess: (5,3) (S:91-98) | Exact calculation | PROVEN | see Lab | Lab |

## Proofs

1. (A(Bv))_i is the sum over k and j of A_ik B_kj v_j, so the matrix of "B, then A" has entries the sum over k of A_ik B_kj. With the entries of I (one on the diagonal, else zero) the sum picks one term and leaves A.
2. Let C = (d, -b; -c, a). Multiplying out gives AC = CA = ΔI. For Δ not 0, C/Δ is the inverse. For Δ = 0, CA = 0; if A had an inverse, C = CAA⁻¹ = 0, so A = 0, which has no inverse. An inverse also makes the action reversible: A⁻¹(Av) = v. If the action of a square matrix is reversible, its columns are independent, so they are a basis, and the columns of the inverse are the solutions of Ax = e_j.
3. If AB = I_m and BA = I_n, then m = tr(AB) = tr(BA) = n, as both traces are the sum of all A_ik B_ki.

## Lab

A separate Python program with its own Gaussian-integer arithmetic and its own parser of the printed rows compared 3904 settings: every matrix A with entries from -3 to 3 (2401), 1500 random at up to nine digits and 3 near-singular or singular at the limit, each with a random B and v. No difference. With a wrong sign planted in a copy of the code, the same program fails on 3361 of them, so it can fail. Each inverse is multiplied back on both sides, and each fraction is in lowest terms. Refused with a message: 2 by 3, i, 1/2, empty. Browser, served page: every control used, each printed row as computed, Reset works, all three Guess choices give the right verdict, no console error. Extreme nine-digit input at 320, 390, 768 and 1280 px: no overflow and no cut value.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations | web page served on 2026-12-25 | 200 | 9476b9fd6f8e078a8dec3ed86e04c15e2aa1cfe100a0962ef44e2c069319b92e | matrix, product rule, size rule, not commutative |
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/9-7-solving-systems-with-inverses | web page served on 2026-12-25 | 200 | 6e354679c4ad9224f0a29c13e9f7e135e15096aaf5c65921862ae6c6839ef1fd | identity, inverse, 2 by 2 formula and its condition, square only |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF pp. 205-206, A.2: transpose, identity, inverse; Section 1.2 (operations on states) |
| none (ledger only) | https://www.dpmms.cam.ac.uk/~pv270/NumberFields.pdf | Varjú, Number Fields, Lent 2025 | 200 | b2d2b5df5990cbe1f33a23e8278fb45f88d5c9062ac8cf99a9a71293a2fed12a | Definition 1: a number field is a subfield of C of finite degree over Q |

Retrieved 2026-12-25 without login. Title, author and version were read in each body. Working copies are outside Git; the URLs above re-fetch them. OpenStax states CC BY-NC-SA 4.0.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: ma-01b. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Findings

1. **P2, fixed in dbe7669b1632872610ac4edc77a0afd831e126a2.** The answer (L:3) said "over a number field". A finite-degree extension of the rationals is countable and the real numbers are not, so neither the real nor the complex numbers are a number field. The answer must be true when read alone. It now says "of real or complex numbers", as the student level does.

P3, fixed in `08b2590f953b5acc77865c0a2bf4ca1f5769749e`: L:32 and L:40 spoke of conjugation, which no needed lesson defines. L:51 used "one-sided inverse" without a definition. The reading picks need no change: the two OpenStax picks do not cover the transpose, but the third pick, de Wolf A.2, does.

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ma-01b | A matrix is a rectangular table of real or complex numbers (answer) | SOURCE-VERIFIED | OpenStax 9.5: a matrix is a rectangular array of numbers; de Wolf A.2, PDF p. 206, for complex entries; same definition as L:26 and L:38 |
| ma-07b | Transposing only moves the numbers and changes none, complex entries included (L:32, L:40) | PROVEN | The definition, entry by entry |
| ma-11b | A non-square A has no inverse. It can have a one-sided inverse, a B with BA = I or AB = I, but not both (L:51) | PROVEN | proof 3; with A = (1,0)ᵀ and B = (1,0), BA = (1) and AB = diag(1,0) |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay. No search for errata of the texts beyond the served versions; each used statement is proved above.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included singular matrices.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `matrices.test.ts` and, because they use the same code, `linear-maps.test.ts`. A script changed the lab code in 135 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 48 changes passed (that count ran only `matrices.test.ts`), now 25 do. Of those left, 15 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 1 swap two arguments whose order does not matter; 9 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 556 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
