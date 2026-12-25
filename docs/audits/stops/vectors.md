# vectors: adversarial check of the lesson (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/vectors.mdx`, `S` is `src/lib/sims/vectors.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 11.

**Scope:** write a list of numbers as a column, add and scale vectors, and find their length. **Needs:** none.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| ve-01 | A vector in a finite coordinate space is a column of real or complex numbers; addition and scaling work entry by entry (L:2, 3, 26, 28, 36) | Definition | PROVEN consistent | unequal sizes and a scalar outside the field: both are excluded in the text (L:28, 36) | proof 1; de Wolf A.1 |
| ve-02 | Length is the square root of the sum of the squared entry sizes (L:3, 20, 30, 38-42) | Definition | SOURCE-VERIFIED | complex, zero and one-entry vectors | de Wolf A.3 |
| ve-03 | Myth: (1, i) has length √2, not 0 (L:5, 6) | Counterexample | PROVEN | 1 + i² = 0 but 1 + 1 = 2 | direct |
| ve-04 | Kid: tip to start adds arrows; 3,4 plus 1,2 is 4,6; doubling 3,4 gives 6,8; length 5; the start point does not matter (L:16-20) | Example | PROVEN | recomputed each number | proof 1 |
| ve-05 | Student: v+w = (4,6), 2v = (6,8), length of v is 5 (L:28, 30) | Example | PROVEN | recomputed | 9 + 16 = 25 |
| ve-06 | The complex length rule is usable from this page (L:6, 30, 44) | Bridge | FALSE | the page has no Needs, yet neither i nor the magnitude of a complex number is defined anywhere on it; a reader cannot get √2 from the text | finding 1 |
| ve-07 | The norm is zero exactly for the zero vector (L:30, 44) | Equivalence | PROVEN | complex entries whose plain squares cancel | proof 2 |
| ve-08 | Norm of sv is \|s\| times the norm of v, complex s too (L:44) | Theorem | PROVEN | 20000 random exact cases, 1 to 6 entries, parts up to 999999999: no failure | proof 3 |
| ve-09 | v over its norm has norm one for v not 0; the zero vector cannot be scaled to length one (L:30, 44) | Theorem | PROVEN | s·0 = 0 for every s | proof 3 with s = 1/norm |
| ve-10 | A pure state is represented by a complex vector of length one, up to an overall phase (L:48) | Postulate | SOURCE-VERIFIED | looked for a claim about mixed states: none is made | de Wolf PDF pp. 15-16 |
| ve-11 | Lab rows are exact; entries are integers or have integer parts (L:50, S:78-96) | Exact calculation | PROVEN | see Lab | Lab; proof 4 |
| ve-12 | Guess: (3,4) scaled by 2 has length 10 (S:98-105) | Example | PROVEN | √(36+64) = 10 | direct |

## Proofs

1. Coordinates of an arrow are end minus start. Joining (a,b) and then (c,d) from (x,y) ends at (x+a+c, y+b+d), so the change is the entrywise sum and does not depend on (x,y). The field laws hold in each entry, so they hold for columns.
2. Each |v_j|² is at least 0. A sum of such terms is 0 only if each is 0, and |x+iy|² = x²+y² is 0 only for x = y = 0.
3. |ab|² = (a₁b₁-a₂b₂)² + (a₁b₂+a₂b₁)² = (a₁²+a₂²)(b₁²+b₂²). Sum over the entries and take the nonnegative root: the norm of sv is |s| times the norm of v. Put s = 1/norm(v) for a nonzero v.
4. `sqrtExact`: each step keeps n = outside² · rest, so outside·√rest is √n exactly. The loop tries square factors up to 3500, so the radical can be exact but not in lowest form: (3511, 3511) prints √24654242, which is 3511√2.

## Lab

A separate Python program with integer arithmetic checked 20000 random settings (1 to 6 entries, parts up to 999999999, any scalar). Columns, squared lengths and radicals all agree; every radical was squared and compared with the exact integer. Browser: 151 of these settings typed into the served page give the checked rows. Refused with a message: empty, a trailing or double comma, brackets, 1.5, 1+-2i, i3, 7 entries, 10 digits, unequal sizes, an empty scalar. Zero vectors give length 0. No console errors.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 205, A.1; PDF p. 206, A.3 (norm); PDF pp. 15-16 (norm 1, global phase) |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane | web page served on 2026-12-25 | 200 | 791c441fae32903392b9eea627f3a5804248b1d9e077c3fcbd69f6a9c064285c | equal vectors with other start points, triangle method, magnitude, zero vector |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions | web page served on 2026-12-25 | 200 | b6e3ce7213d4e7a676ddce5d85584fe939833c8692ac6f1e8bea8f5fb6de1d62 | three entries, operations, magnitude |

Retrieved 2026-12-25 without login. OpenStax states CC BY-NC-SA 4.0. Working copies are outside Git; the URLs above re-fetch them. License of dewolf-notes: arXiv non-exclusive distribution license 1.0 (arXiv:1907.09415), not free to redistribute.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

1. **P2, fixed in 6ebf586a14e4d965f65fb8a1d575bd1780d4144d.** L:6, 30, 44 use i and the magnitude of a complex number, and the lab takes entries such as 3-2i. The lesson has no Needs and did not define them. The student level now says it and works out (1, i).

P3, fixed later: the last reading pick opens de Wolf A.1 (PDF p. 205); the complex length is in A.3, one page later.

## Changed claims, 2026-12-25, revision 0d22c0d647818f4bc923ba1df34159cd5a6cb061

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ve-06b | x+iy, with x, y real and i² = -1, has squared magnitude x²+y²; so (1,i)ᵀ has length √(1+1) = √2 (student level) | PROVEN | definition of the modulus, as in the complex-numbers lesson; \|1\|² = 1 and \|i\|² = 0²+1² = 1 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P2, fixed in 1eafbfccb4067af0c4ad0f9c2df9da0d803b2ab7 (line 28): "their number field". A number field is a finite extension of the rationals, so the real and the complex numbers are not number fields. The line now names the scalars.
- P3, fixed in 286e2f68a13ea0c848b380d9c414d1a8e5a18932: the kid level (line 20) says that a complex number is made of two ordinary numbers. The de Wolf reading link now opens A.3, PDF p. 206, with the length for complex entries. It replaces A.1, because a lesson has at most three links and vector-spaces keeps A.1.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ve-01b | A real vector takes real scalars; a complex vector takes real or complex ones (line 28) | PROVEN | Real times real is real, and complex times real or complex is complex, in each entry; i times (1, 0) leaves the real columns |
| ve-02b | The arrow picture breaks for longer lists and for complex entries, each made of two ordinary numbers (line 20) | PROVEN | x + iy is fixed by the real pair (x, y) |

## Changed claims, 2026-12-25, revision a014618cf4477b571b6179dc36a98b10e10cd241

P3 found by the second review, fixed in a014618cf4477b571b6179dc36a98b10e10cd241 (line 28). "A real vector takes real scalars" (ve-01b) clashed with the lab, which accepts the scalar i on (3, 4).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ve-01c | A real scalar keeps a real vector real; a complex scalar can make its entries complex | PROVEN | Real times real is real; i(3, 4) = (3i, 4i). "Can", because i times the zero vector is still real |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, and the sentence on scalars was tried with the scalar i on (3, 4) and on the zero vector. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `vectors.test.ts` and, because they use the same code, `dirac-notation.test.ts`, `inner-product.test.ts`, `matrices.test.ts`. A script changed the lab code in 124 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 73 changes passed (that count ran only `vectors.test.ts`), now 32 do. 3 more make the lab run without end (a square root loop or a common divisor loop), so the test run hangs. Of those left, 11 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 5 swap two arguments whose order does not matter; 16 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,220 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
