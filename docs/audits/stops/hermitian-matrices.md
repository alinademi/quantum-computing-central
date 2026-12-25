# hermitian-matrices: claim records for changed claims

The lesson's audit of record is [batch 01](../batch-01.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Break the claim": `src/components/tools/BreakClaim.astro`, `src/lib/learn/hermitian-matrices.ts`, and one tag in `src/content/stops/hermitian-matrices.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| hermitian-matrices-r01 | "If A and B are Hermitian, then AB is Hermitian" is false; a pair breaks it exactly when AB ≠ BA | PROVEN | (AB)† = B†A† = BA. So (AB)† = AB exactly when BA = AB. X and Z do not commute. 16 of the 36 menu pairs break it |
| hermitian-matrices-r02 | "If all eigenvalues of A are real, then A is Hermitian" is false | PROVEN | T = (1 1; 0 2) is triangular, so its eigenvalues are 1 and 2, and T† ≠ T |
| hermitian-matrices-r03 | "If A and B are Hermitian, then A + B is Hermitian" is true | PROVEN | (A + B)† = A† + B† = A + B |
| hermitian-matrices-r04 | Each product and sum that a message shows | PROVEN | Exact Gaussian integer arithmetic over all pairs |

`src/lib/learn/hermitian-matrices.test.ts` checks every pair again with the matrices of `src/lib/quantum.ts`.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Komatsu, Sakamaki 2014, [PME 38, vol. 4, printed pp. 17-24](https://files.eric.ed.gov/fulltext/ED599910.pdf) (printed pp. 17-20, PDF 1-4, read): counterexample tasks in one class. It measures no learning gain. Body read on 2026-12-24, SHA-256 `7458917ffef3fdd581da5b0b0e1c47b4cd8e5c65dce049a147565aff2dfb9c7c`, not committed.

The evidence for this tool is weak. It is kept as a trial.

# Adversarial audit of the whole lesson (#646)

[Ticket #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Earlier audit: [batch 01](../batch-01.md), section 21, and the records above.

Line numbers are for `src/content/stops/hermitian-matrices.mdx` at the audited commit unless a file is named. Sim: `src/lib/sims/hermitian-matrices.ts`.

**Scope (curriculum):** H = H† has real eigenvalues, and orthogonal eigenvectors for distinct eigenvalues. **Needs:** conjugate-transpose, eigen, inner-product (built).

**Setting for every row:** complex n by n matrices, n at least 1, with ⟨u\|v⟩ = u†v.

## Claim ledger

| ID | Claim (lines) | Type | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| hm-01 | Hermitian means H = H†, that is H_jk = conj(H_kj); the diagonal is real (3, 18, 28, 40) | Definition and consequence | SOURCE-VERIFIED, PROVEN | Symmetric without conjugation fails: (i) is symmetric, eigenvalue i | At j = k the entry equals its conjugate. Zwiebach p. 24 |
| hm-02 | Eigenvalues are real (2, 3, 20, 32, 42-49) | Theorem | PROVEN | 9,562 Hermitian matrices per seed checked exactly, none breaks it | P1 |
| hm-03 | Eigenvectors with different eigenvalues are orthogonal (3, 6, 20, 32, 49-57) | Theorem | PROVEN | Same matrices, inner product exactly 0 | P1 |
| hm-04 | With equal eigenvalues they need not be: I with (1,0), (1,1), inner product 1 (4-6, 20, 32, 57) | Counterexample | PROVEN | A 3 by 3 case with eigenvalues 3, 3, 1 also has non-orthogonal pairs for 3 | conj(1)·1 + conj(0)·1 = 1 |
| hm-05 | Orthogonal unit vectors can be chosen inside a repeated eigenspace (57) | Theorem | PROVEN | The eigenspace is a subspace, so sums and multiples stay inside | Gram-Schmidt in ker(H - λI) |
| hm-06 | [[2,1],[1,2]]: (1,1) with 3, (1,-1) with 1, inner product 0 (22, 30) | Worked example | PROVEN | Recomputed by hand and in the live lab | (3,3) and (1,-1) |
| hm-07 | 2 by 2 formula for λ±, vectors (b, λ± - a) for b ≠ 0, coordinate vectors for b = 0, equal only if b = 0 and a = d (59-65) | Theorem | PROVEN | Tried b = 0 in the first formula: it gives a zero vector for λ = a, and the lesson excludes it. All 6,561 cases with parts -4 to 4 hold | P2 |
| hm-08 | [[2,i],[-i,2]]: 3 and 1, (i,1) and (i,-1), inner product 0 (65) | Worked example | PROVEN | Conjugating the wrong factor gives the same 0 here, so the general check in hm-07 used complex b | (3i,3), (i,-1); conj(i)·i - 1 = 0 |
| hm-09 | [[i,1],[0,0]]: eigenvalues i and 0, vectors (1,0) and (1,-i), inner product 1; both conclusions fail (67) | Counterexample | PROVEN | Eigenspaces found by elimination agree | (i,0) and (i-i,0) |
| hm-10 | An ordinary mirror cannot switch imaginary signs (22) | Limit of the picture | PROVEN | Transpose alone keeps i as i | hm-01 |
| hm-11 | A Hermitian observable has real possible outcomes; Hermitian matrices describe observables and Hamiltonians (34, 73) | Physical model | SOURCE-VERIFIED | Only the ideal model is claimed | Watrous, "Hermitian matrix observables", PDF pp. 410-411: the outcomes are the distinct eigenvalues of A, which are real. Hamiltonians are not there: Aaronson notes, PDF p. 209, "Hamiltonians are described by Hermitian matrices" |
| hm-12 | Lab: every row, the Guess (0), "exact" (75-78; sim 46-70) | Lab output | PROVEN (exact comparison) | 11,062 inputs per seed, two seeds, 0 mismatches; 15 inputs in the browser | Lab section |
| hm-13 | Break the claim: the three verdicts and each message (80; `src/lib/learn/hermitian-matrices.ts`) | Exercise | PROVEN | All 79 picks made in the browser against separately computed products and sums: 16 of 36 pairs break claim 1, only T breaks claim 2, none breaks claim 3 | r01 and the other records above |

No claim is UNRESOLVED.

## Proofs

**P1.** H = H† gives ⟨u\|Hv⟩ = u†Hv = (Hu)†v = ⟨Hu\|v⟩. If Hv = λv with v ≠ 0, then λ⟨v\|v⟩ = ⟨v\|Hv⟩ = ⟨Hv\|v⟩ = conj(λ)⟨v\|v⟩, and ⟨v\|v⟩ > 0, so λ is real. If also Hu = μu, then λ⟨u\|v⟩ = ⟨Hu\|v⟩ = conj(μ)⟨u\|v⟩ = μ⟨u\|v⟩, because μ is real by the first part. So (λ - μ)⟨u\|v⟩ = 0. When λ = μ this says nothing, and hm-04 shows that it cannot.

**P2.** The characteristic polynomial is λ² - (a+d)λ + ad - \|b\|². Its discriminant is (a+d)² - 4ad + 4\|b\|² = (a-d)² + 4\|b\|², which is at least 0, and is 0 exactly when a = d and b = 0; then H = aI. For b ≠ 0 and v = (b, λ-a): the first entry of Hv is ab + b(λ-a) = λb. The second is \|b\|² + d(λ-a), which equals λ(λ-a) by the characteristic equation. v is not zero, because b is not. For b = 0, H is diagonal and the coordinate vectors are eigenvectors.

## Lab

- An independent Python program parsed each displayed eigenvalue and vector, square roots included, and checked Hv = λv and the zero inner product exactly, with the rational and square-root parts apart. Which root is which was checked to a relative 1e-9 in floating point. Per seed: all 6,561 Hermitian matrices with parts -4 to 4, 3,001 with parts up to 1000, and 1,500 random matrices with parts in {-1, 0, 1}, most of them not Hermitian. Seeds 1 and 2: 0 mismatches.
- Browser, `http://127.0.0.1:4650/learn/hermitian-matrices/`: the same values were shown, with no console error. Empty, 1 by 1, 3 by 3, uneven rows, NaN, decimals, parts over 1000: each gives a clear message.
- Four deliberate errors in the sim (sign of the mirror rule, conjugated b, wrong discriminant, no conjugate in the inner product) were all caught by the existing tests.

## Sources

| Key | URL opened | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=24 | Lecture Notes 3, 28 pages | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | Section 7, Theorems 1 and 2, PDF pp. 24-26 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=207 | 239 pages, server date 2026-09-08 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.5, PDF pp. 207-208 |
| watrous-2025-understanding (proof source, not a link on the page) | https://arxiv.org/pdf/2507.11536v1#page=410 | arXiv v1, the only version | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | "Hermitian matrix observables", PDF pp. 410-411 |

Retrieved 2026-12-25 without a login. Titles and authors match the registry. Copies are kept outside Git; no right to redistribute was checked. Fetch them again from the URLs above.

For hm-11, not cited in the lesson: https://www.scottaaronson.com/qclec.pdf, section 25.2, PDF p. 209, SHA-256 `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f`.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: hm-11. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Findings

No P1 or P2 in this audit. The P3s were fixed later, in `731ce6be590e11dca081466bc93d552da901cd02`.

- P3, line 20: the kid level uses "eigenvectors" and "inner product" without plain words for them. The example in line 22 shows the meaning. Fixed.
- P3, Learn more: the de Wolf link opens where A.5 starts (PDF p. 207). Hermitian matrices come on the next page. Fixed: it opens PDF p. 208.
- P3, lines 49 to 55: the last step needs μ real, and the text did not say so. Fixed.
- P3, line 34: "The distinction" pointed at the sentence before, which is about something else. Fixed.

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | Claim | Status | Evidence |
|---|---|---|---|
| hm-20 | Kid level: special arrows are only multiplied by a number, always real; two with different numbers are at right angles, so neither has any part along the other | PROVEN | P1 of this audit; the part of v along u is u⟨u\|v⟩/⟨u\|u⟩, which is 0 |
| hm-21 | μ is real too, so ⟨Hu\|v⟩ = μ⟨u\|v⟩ | PROVEN | The first slot gives the conjugate of μ, which is μ |
| hm-22 | The de Wolf notes treat Hermitian matrices on PDF p. 208 | SOURCE-VERIFIED | Same copy as in Sources: "An important class of normal ... matrices are the Hermitian matrices", printed p. 196 |
| hm-23 | Lab: a comma is refused, and the size message says 2 rows and 2 columns | PROVEN | `src/lib/sims/gaussian-matrix-labs.test.ts`, fixed in `3784795ebec2c000c31ba6f82f08c10dba1719ee` |

## Not checked

Screen readers (#587). Observables on hardware: the lesson claims only the ideal model.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included scalar matrices and irrational roots.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `hermitian-matrices.test.ts` and, because they use the same code, `gaussian-matrix-labs.test.ts`. A script changed the lab code in 124 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 41 changes passed, now 23 do. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 12 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,334 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. The error for a nonzero inner product can never show, because the product is always 0; for the same reason dividing it by 4 or multiplying by 4 gives the same row. Expected values come from a separate calculation. |
