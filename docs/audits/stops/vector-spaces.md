# vector-spaces: adversarial check of the lesson (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/vector-spaces.mdx`, `S` is `src/lib/sims/vector-spaces.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 12.

**Scope:** linear combinations, span, linear independence, basis and dimension over the complex numbers. **Needs:** vectors, complex-numbers (built).

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| vs-01 | A basis is an independent set that spans; coordinates in it are unique (L:2, 3, 18, 30, 45) | Definition, theorem | PROVEN | zero space with the empty list; a dependent spanning list, where uniqueness fails as it should | proof 1 |
| vs-02 | Every finite-dimensional space has a basis, and all its bases have the same size (L:3, 18, 30, 45) | Theorem, finite spanning list | PROVEN; SOURCE-VERIFIED | zero space; spanning lists with repeats and zeros | proofs 2, 3; Zwiebach Section 1 |
| vs-03 | The source for vs-02 is de Wolf, Appendix A.1 (L:45) | Citation | FALSE for the first half | read all of A.1: it says all bases have the same size, and nowhere says that a basis exists | finding 1 |
| vs-04 | Myth: (1,i) and (2,2i) differ but span dimension one (L:5, 6) | Counterexample | PROVEN | 2(1,i) = (2,2i) | direct |
| vs-05 | Kid: the span of two arrows on one line is that line; right and up reach every point once; C² needs more than a flat map (L:16-20) | Picture | PROVEN | two zero arrows: the picture needs arrows that point somewhere, and the text says "point" | C² has four real coordinates |
| vs-06 | Student: iu+2v = (i,1); u, v is a basis; u, 2u spans one dimension; two zero vectors give dimension 0 (L:28, 30) | Example | PROVEN | i·i + 2 = 1 | proof 4 |
| vs-07 | A complex vector space is an abelian group under addition, and scaling obeys identity, associativity and both distributive laws (L:26, 36) | Definition | PROVEN consistent | compared with the full axiom list: none missing | Zwiebach Section 1 |
| vs-08 | A subspace contains 0 and every au+bv (L:36); the definition of span (L:38-43) | Definition | PROVEN consistent | the empty set is closed under au+bv but is ruled out by "0 belongs to W" | direct |
| vs-09 | (x,y) = xu + (y-ix)v, uniquely (L:47) | Identity | PROVEN | sign of ix | proof 4 |
| vs-10 | (1,0) and (i,0) are dependent over C but not with real weights (L:47) | Example | PROVEN | i(1,0) - (i,0) = 0; a+bi = 0 with real a, b forces a = b = 0 | direct |
| vs-11 | Determinant not 0: basis. Determinant 0: dimension one, or zero if both columns are zero (L:49) | Equivalence | PROVEN | one zero column; first entries both zero; columns that differ by a complex factor; all 625 pairs with entries in 0, ±1, ±i | proof 5 |
| vs-12 | A qubit state is a combination of basis states (L:53) | Postulate | SOURCE-VERIFIED | none | de Wolf PDF pp. 15-16 |
| vs-13 | Lab rows: sum, determinant, dimension, basis, relation (L:55, S:14-46) | Exact calculation | PROVEN | see Lab | Lab; proof 5 |
| vs-14 | Guess: dimension 2, determinant 1 (S:48-55) | Example | PROVEN | 1·1 - i·0 = 1 | direct |

## Proofs

1. Coordinates exist because the list spans. If two lists of weights give the same vector, their difference gives 0, so independence makes them equal. For the empty list the only sum is 0.
2. Go through a finite spanning list and keep a vector only if it is not in the span of those kept. The kept ones span. They are independent: in a zero sum with a weight not 0, solve for the last vector with such a weight. It would be in the span of earlier ones (or be 0), so it was not kept.
3. Let a₁..a_k be independent and b₁..b_l span. Swap a₁, a₂, ... in for b's one at a time and keep a spanning list. Write a_j in the present list. Some b still there has a weight not 0, or the a's would be dependent. Solve for that b and replace it by a_j. So k ≤ l. Two bases give k ≤ l and l ≤ k.
4. With u = (1,i), v = (0,1), au+bv = (a, ia+b). This equals (x,y) only for a = x, b = y-ix. For (0,0) it gives a = b = 0.
5. Let d = u₁v₂-u₂v₁. If au+bv = 0, then ad = 0 and bd = 0, so d not 0 gives independence; and (x,y) = ((xv₂-yv₁)u + (yu₁-xu₂)v)/d, so the pair spans. If d = 0 and u_j is not 0, then v_j u - u_j v = 0 (entry j cancels, the other is ±d), so v is a multiple of u and the dimension is one. If u = 0, the span is that of v: one, or zero if v = 0. These are the branches of S:14-24, and each relation printed has a weight that is not 0.

## Lab

A separate Python program checked 20625 settings: 20000 random ones, many forced to be dependent, with parts up to 999999999, and all 625 pairs with entries in 0, ±1, ±i. It finds the rank by exact fraction elimination, not from the determinant. Rank 2, 1 and 0 came up 12584, 7764 and 277 times. Every sum, determinant, dimension and yes/no row agrees, and every printed relation gives zero with weights not both zero. Browser: 151 of these settings typed into the served page give the checked rows. Refused with a message: empty, one or three entries, 1.5, NaN, a tag, 12 digits, an empty weight. No console errors.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=1 | notes dated 21 October 2013 | 200 | 5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf | Section 1, PDF pp. 1-5; p. 4: a basis exists, all bases have the same length |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 205, all of A.1; PDF pp. 15-16 |

Retrieved 2026-12-25 without login. Working copies are outside Git; the URLs above re-fetch them. Licenses: zwiebach-2013-805, CC BY-NC-SA 4.0 (MIT OpenCourseWare course page); dewolf-notes, arXiv non-exclusive distribution license 1.0 (arXiv:1907.09415), not free to redistribute.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

1. **P2, fixed in 0d22c0d647818f4bc923ba1df34159cd5a6cb061.** L:45 rests two facts on de Wolf A.1, which states only one. The mathematics was right. The lesson now names Zwiebach, Section 1, which states both. That source is already in the registry and in this lesson's reading list.

P3, fixed later: L:3 says "set" and the rest says "list". For a repeated vector the two differ: the list (u, u) is dependent, the set holds u once. The lab and the engineer level use lists.

## Changed claims, 2026-12-25, revision 0d22c0d647818f4bc923ba1df34159cd5a6cb061

| ID | New claim | Status | Evidence |
|---|---|---|---|
| vs-03b | Every finite-dimensional space has a basis and all its bases have the same number of vectors (Zwiebach, MIT 8.05 linear algebra notes, Section 1) (engineer level) | SOURCE-VERIFIED; PROVEN | PDF p. 4 states both; proofs 2, 3 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, all fixed in 847d8f241c5d83a0b1ad3663638e8a21f15047a9: line 3 says "list", as the rest of the page does; line 49 no longer uses an invertible matrix, which is in no lesson it needs; the lab text (line 55) says what the determinant row means, for every level.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| vs-01b | A basis is a linearly independent list that spans (line 3) | PROVEN consistent | (u, u) is dependent as a list; proof 1 |
| vs-11b | If the determinant is not zero, the weights for any column can be solved for in exactly one way, so the pair is a basis (line 49) | PROVEN | proof 5 gives the weights; independence makes them unique |
| vs-11c | The determinant u₁v₂ - u₂v₁ is zero exactly when the two columns do not span C² (line 55) | PROVEN | proof 5, both directions |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, and the determinant test was checked with Cramer's rule. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `vector-spaces.test.ts` only. A script changed the lab code in 77 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 40 changes passed, now 15 do. Of those left, 12 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 3 swap two arguments whose order does not matter. Each change left was also run over 1,500 inputs from a fixed random list, 1,146 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
