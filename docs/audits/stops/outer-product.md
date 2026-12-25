# outer-product: adversarial check of the lesson (#646)

[Issue #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/outer-product.mdx`, `S` is `src/lib/sims/outer-product.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 15, read only after the attack.

**Scope:** build matrices as |a⟩⟨b|, and write the identity as a sum over any orthonormal basis. **Needs:** inner-product, matrices.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| op-01 | The outer product is the matrix with entries a_j conj(b_k); it sends x to a times ⟨b\|x⟩ (L:3, 16, 26, 43-47) | Definition and theorem, any sizes m, n | PROVEN | rectangular shapes, zero vectors, complex phases in 4000 random cases | proof 1; Zwiebach Eq. 2.36, 2.37; de Wolf A.3 |
| op-02 | Myth: (1,0) and (0,1) are orthogonal, yet their outer product sends (0,1) to (1,0) (L:5, 6, 16) | Counterexample | PROVEN | recomputed | direct |
| op-03 | a = (1,i), b = (i,1): matrix (-i, 1; 1, i); x = (1,-i) gives -2i and (-2i, 2) (L:28-35) | Example | PROVEN | recomputed with and without conjugation (without: 0) | direct |
| op-04 | Range inside the span of a; rank one if both are nonzero, else zero (L:49) | Theorem | PROVEN | a = 0 and b = 0 tried apart | proof 1 |
| op-05 | The adjoint of ab† is ba† (L:49) | Identity | PROVEN | rectangular, complex | proof 1 |
| op-06 | The self outer products of an orthonormal basis of C^d add to the identity (L:2, 3, 18, 37, 51-57) | Theorem | PROVEN | 1000 random orthonormal lists, d = 1 to 5, exact fractions: the sum is I exactly when the list is full | proof 2; Zwiebach Eq. 2.54 |
| op-07 | de Wolf, Appendix A.10, states completeness (L:57) | Source citation | FALSE | read all of A.10 (PDF p. 210): five points on notation, no completeness relation. It has the spectral form of a diagonalizable matrix "for some orthonormal set of eigenvectors", which is another statement | finding 1 |
| op-08 | (1,i)/√2 and (i,1)/√2 give half of (uu† + vv†) = I (L:57) | Example | PROVEN | uu† = (1,-i; i,1), vv† = (1,i; -i,1) | direct |
| op-09 | Without an orthonormal full basis the sum need not be I: diag(4,1); off-diagonal (1-i)/2; diag(1,0) (L:18, 37, 59) | Counterexamples | PROVEN | tried to break "not guaranteed" from the other side: (1,0), (0,1)/√2, (0,i)/√2 is not an orthonormal basis, yet it adds to I. The text says "not guaranteed" and "need not", so it holds | direct |
| op-10 | Used for basis projectors and a change of basis (L:63) | Use | SOURCE-VERIFIED; change of basis PROVEN | none | Projectors: Zwiebach Eq. 2.47-2.54, pp. 6-7. Change of basis is not there: for orthonormal bases e_j and b_j, the sum of the outer products of b_j with e_j sends e_k to b_k |
| op-11 | Lab rows (L:65, S:42-64), "No. The chosen columns are not an orthonormal basis" and Guess: -2i (S:66-73) | Exact calculation | PROVEN | see Lab | Lab; proof 3 |

## Proofs

1. (ab†x)_j is the sum over k of a_j conj(b_k)x_k = a_j⟨b|x⟩, so the range is inside the span of a. For a and b not 0, x = b gives ‖b‖²a, not 0, so the rank is one. If a or b is 0 every entry is 0. The (k, j) entry of the adjoint is conj(a_j conj(b_k)) = b_k conj(a_j), the entry of ba†.
2. Write x as the sum of c_j e_j. The inner product with e_k gives c_k = ⟨e_k|x⟩. So the sum of e_j⟨e_j|x⟩ is x for every x. A matrix that fixes every column is I.
3. By proof 2, a sum other than I shows that the columns are not an orthonormal basis, so the "No" row is right in each case. The two "Yes" cases are orthonormal: checked directly.

## Lab

A separate Python program with its own Gaussian-integer arithmetic and its own parser of the printed rows compared 4000 random settings (1 to 6 entries each, parts up to 999999999, zero vectors, each of the four column sets). No difference. With a wrong sign planted in a copy of the code, the same program fails on 3486 of them, so it can fail. The sum is also rebuilt from the printed columns. Refused with a message: letters, unequal sizes of b and x. Browser, served page: every control used, each printed row as computed, Reset works, all three Guess choices give the right verdict, no console error. Extreme nine-digit input at 320, 390, 768 and 1280 px: no overflow and no cut value.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf#page=6 | PDF made 7 October 2013 | 200 | 4007226073cb08b8bfec8fac67f37b20c65778531ef2e135c13327ab374bc49a | p. 5, Eq. 2.36-2.37; Section 2.1, pp. 6-7, Eq. 2.47-2.55 (completeness relation) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 210, all of A.10; PDF p. 206, A.3 (outer product). The whole text was also searched for a completeness relation: none in Appendix A |

Retrieved 2026-12-25 without login. Title, author and version were read in each body. Working copies are outside Git; the URLs above re-fetch them.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: op-10. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Findings

1. **P2, fixed in 903510bf1694ffa3788aaa5bb85616bd22629f52.** L:57 cited de Wolf, Appendix A.10, for completeness. A.10 does not state it. The lesson now cites only Zwiebach, Eq. 2.54, which does. The reading pick for A.10 stays: it is about bra-ket notation. The batch-01 record lists A.10 as covering outer products; it does show |v⟩⟨v|, but not this relation.

P3, fixed in `c83fc86a2bf19dab05c31722c2c652ecdce8faeb`: the description (L:2) said "the outer products of any orthonormal basis" and meant each vector with itself. The Guess choices printed a hyphen for minus and the question a minus sign.

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| op-07b | Completeness is Eq. 2.54 in Section 2.1 of the Zwiebach bra-ket notes | SOURCE-VERIFIED | PDF p. 7: "This is the completeness relation for the chosen orthonormal basis"; the theorem itself is proof 2 |
| op-06b | The outer products of each vector with itself, over any orthonormal basis, add to the identity (description) | PROVEN | proof 2 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay. No search for errata of the lecture notes beyond the served versions; each used statement is proved above.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included zero vectors and dependent pairs.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `outer-product.test.ts` only. A script changed the lab code in 97 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 49 changes passed, now 23 do. Of those left, 13 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 8 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,201 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
