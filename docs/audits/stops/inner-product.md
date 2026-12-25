# inner-product: adversarial check of the lesson (#646)

[Issue #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/inner-product.mdx`, `S` is `src/lib/sims/inner-product.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 14, read only after the attack.

**Scope:** compute ⟨a|b⟩, norms and orthogonality, build orthonormal bases, and meet Cauchy-Schwarz. **Needs:** dirac-notation, vector-spaces.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| ip-01 | The inner product conjugates the first vector, multiplies matching entries and adds (L:3, 20, 26, 38-44) | Definition, finite equal length | SOURCE-VERIFIED | swapped the conjugate: some fields conjugate the second vector. The text and the site convention say the first | de Wolf A.3 and its footnote; Watrous PDF pp. 79-82 |
| ip-02 | Conjugate symmetry, linear in the second and conjugate-linear in the first (L:38-44) | Theorem | PROVEN | complex scalars in each slot | proof 1 |
| ip-03 | Self product is a sum of squared sizes, zero only for the zero vector; its root is the length (L:16, 28, 46) | Theorem | PROVEN | (1, i), whose plain square sum is 0 | proof 1 |
| ip-04 | Myth: without conjugation (1, i) times itself is 0; the true squared length is 2 (L:5, 6) | Counterexample | PROVEN | recomputed | 1 + i² = 0; 1 + 1 = 2 |
| ip-05 | Real arrows at right angles give zero (L:16) | Theorem, real arrows | PROVEN | complex phases: the text limits the picture to real arrows (L:20) | Pythagoras: \|a+b\|² = \|a\|² + \|b\|² exactly when a·b = 0 |
| ip-06 | u = (1,i), v = (i,1): inner product i - i = 0, lengths √2, normalized pair is an orthonormal basis (L:28) | Example | PROVEN | recomputed; also without conjugation: 2i | direct; proof 2 |
| ip-07 | An orthonormal list is independent (L:46) | Theorem | PROVEN | empty list, one vector | proof 2 |
| ip-08 | Gram-Schmidt gives an orthonormal basis of the span; skip zero remainders; independent input has none (L:18, 30, 48-55) | Theorem | PROVEN | 1000 random lists in dimension 1 to 5, shorter and longer than the dimension, with zero and dependent vectors: span and size always right | proof 3; Zwiebach Eq. 5.80 |
| ip-09 | The lab remainder is the true one times the squared length of u (L:55, S:12-16) | Identity, u not 0 | PROVEN | a complex factor would turn the phase; this factor is positive | proof 3 |
| ip-10 | Cauchy-Schwarz for all u, v in C^d; at most one for unit vectors (L:3, 20, 32, 57-63) | Theorem | PROVEN | all 6561 pairs in C² with parts -1, 0, 1, and 3000 random pairs: no failure | proof 4; Zwiebach Eq. 4.73 |
| ip-11 | Equality exactly for dependent vectors, a zero vector included (L:32, 63) | Equivalence | PROVEN | compared with the 2 by 2 minors in the same 9561 pairs | proof 4 |
| ip-12 | The form conj(a₁)b₁ - conj(a₂)b₂ breaks the bound for (1,1), (1,-1) (L:63) | Counterexample | PROVEN | recomputed: 0, 0 and 2 | direct |
| ip-13 | The squared size for unit kets is an ideal basis measurement probability (L:32, 67) | Postulate (Born rule) | SOURCE-VERIFIED | looked for a claim about real devices: "ideal" is stated | de Wolf 1.2 |
| ip-14 | Lab rows, "exact" (L:69, S:32-52) and Guess: 0 (S:54-61) | Exact calculation | PROVEN | see Lab | Lab |

## Proofs

1. Conjugating the sum of conj(u_j)v_j gives the sum of conj(v_j)u_j. Linearity in v is the distributive law; the symmetry then gives the conjugate rule in u. For u = v each term is |u_j|², at least 0, and the sum is 0 only if every entry is 0.
2. If the sum of a_k e_k is 0, the inner product with e_j gives a_j = 0. In C^d a list of d independent vectors is a basis.
3. Let e_1..e_m be orthonormal with the span of the inputs so far, and r = v minus the sum of e_j⟨e_j|v⟩. Then ⟨e_l|r⟩ = ⟨e_l|v⟩ - ⟨e_l|v⟩ = 0. If r = 0, v is in the span and is skipped. Otherwise add r over its norm; v = r + the sum, so the span is the same as with v. Independent input never gives r = 0. For two vectors with u not 0, multiply r by the positive number ‖u‖²: the unit vector does not change.
4. If u = 0 both sides are 0. Else put h = ⟨u|v⟩, m = ‖u‖², r = v - uh/m. Then 0 ≤ ‖r‖² = ‖v‖² - |h|²/m, which is the bound. Equality means r = 0, so v is a multiple of u. If v = cu, then |h| = |c|m = ‖u‖‖v‖.

## Lab

A separate Python program with its own Gaussian-integer arithmetic and its own parser of the printed rows compared 9561 settings: all 6561 pairs in C² with parts -1, 0, 1, and 3000 random pairs with 1 to 6 entries, parts up to 999999999, a quarter of the smaller ones dependent. It reads each radical back and compares exact squares. No difference. With a wrong sign planted in a copy of the code, the same program fails on 8697 of them, so it can fail. The basis is compared with a separate Gram-Schmidt over fractions. Refused with a message: empty, a double comma, seven entries, unequal sizes. Two zero vectors give the empty basis. Browser, served page: every control used, each printed row as computed, Reset works, all three Guess choices give the right verdict, no console error. Extreme nine-digit input at 320, 390, 768 and 1280 px: no overflow and no cut value.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=79 | v1 | 200 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | PDF pp. 79-83: definition, norm, conjugate symmetry, linearity, Cauchy-Schwarz, orthonormal sets |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=14 | PDF made 21 October 2013 | 200 | 5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf | Section 4, pp. 14-17, Eq. 4.73 with its equality case; Section 5, pp. 18-19, Eq. 5.80 (Gram-Schmidt) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 206, A.3: inner product, norm, orthonormal, Cauchy-Schwarz; Section 1.2 (measurement rule) |

Retrieved 2026-12-25 without login. Title, author and version were read in each body. Working copies are outside Git; the URLs above re-fetch them.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

None of severity P1 or P2. The strongest attacks were the equality case with zero vectors (ip-11) and Gram-Schmidt on dependent lists (ip-08). Both hold.

P3, fixed in `7ef00b094d7ccc0ef3d059019792c915eefe3f76`: L:63 said "cross-product 2" for the value of the form on two different vectors, which a reader may take for the 3D cross product. The Zwiebach reading pick opened only Section 4; Gram-Schmidt is in Section 5, so the pick now opens that page. A lesson has three picks at most. Section 4 starts four pages earlier in the same file, and the Watrous and de Wolf picks also cover the inner product and Cauchy-Schwarz.

## Changed claims, 2026-12-25, revision 4f7fc30894216fdcfcd6db42100edd855e1895c4

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ip-20 | B(a,a) = B(b,b) = 0 but B(a,b) = 2 for a = (1,1) and b = (1,-1) (L:63) | PROVEN | 1 - 1 = 0, 1 - 1 = 0, 1 + 1 = 2 |
| ip-21 | The Zwiebach pick opens Section 5, Gram-Schmidt, PDF p. 18 | SOURCE-VERIFIED | Same file and SHA-256 as in the manifest; Section 5 and the Gram-Schmidt paragraph both start on that page |
| ip-22 | Section 4 of the notes has the inequality and Section 5 has Gram-Schmidt (L:63) | SOURCE-VERIFIED | Eq. 4.73, PDF p. 17; Eq. 5.80, pp. 18-19 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay. No search for errata of the lecture notes beyond the served versions; each used statement is proved above.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included zero vectors and dependent pairs.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `inner-product.test.ts` only. A script changed the lab code in 81 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 39 changes passed, now 18 do. Of those left, 11 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 3 swap two arguments whose order does not matter; 4 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,290 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
