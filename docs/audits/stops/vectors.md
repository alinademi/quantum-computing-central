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
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 205, A.1; p. 206, A.3 (norm); pp. 15-16 (norm 1, global phase) |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane | web page served on 2026-12-25 | 200 | 791c441fae32903392b9eea627f3a5804248b1d9e077c3fcbd69f6a9c064285c | equal vectors with other start points, triangle method, magnitude, zero vector |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/2-2-vectors-in-three-dimensions | web page served on 2026-12-25 | 200 | b6e3ce7213d4e7a676ddce5d85584fe939833c8692ac6f1e8bea8f5fb6de1d62 | three entries, operations, magnitude |

Retrieved 2026-12-25 without login. OpenStax states CC BY-NC-SA 4.0. Working copies are outside Git; the URLs above re-fetch them.

## Findings

1. **P2, fixed in 6ebf586a14e4d965f65fb8a1d575bd1780d4144d.** L:6, 30, 44 use i and the magnitude of a complex number, and the lab takes entries such as 3-2i. The lesson has no Needs and did not define them. The student level now says it and works out (1, i).

P3, not changed: the last reading pick opens de Wolf A.1 (p. 205); the complex length is in A.3, one page later.

## Changed claims, 2026-12-25, revision 0d22c0d647818f4bc923ba1df34159cd5a6cb061

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ve-06b | x+iy, with x, y real and i² = -1, has squared magnitude x²+y²; so (1,i)ᵀ has length √(1+1) = √2 (student level) | PROVEN | definition of the modulus, as in the complex-numbers lesson; \|1\|² = 1 and \|i\|² = 0²+1² = 1 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.
