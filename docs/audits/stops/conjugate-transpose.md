# conjugate-transpose: adversarial audit

Ticket [#646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit; later fixes move lines. The earlier audit is [batch 01](../batch-01.md), section 18. It was read only after the attack below.

L = `src/content/stops/conjugate-transpose.mdx`, S = `src/lib/sims/conjugate-transpose.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ct-01 | The dagger swaps rows and columns and conjugates every entry (L2, L3, L16, L26, L36) | Definition; finite complex matrix | PROVEN | Consistent for every shape m by n | de Wolf A.2; Zwiebach eq. 2.64 |
| ct-02 | In orthonormal bases it is the matrix of the adjoint (L3, L26); ⟨u∣Av⟩ = ⟨A†u∣v⟩ (L36) | Theorem; standard inner product, conjugate-linear in the first entry | PROVEN | Dropping "orthonormal" breaks it (Proof 2), so the condition is needed, and it is there | Proof 1; Zwiebach eqs. 2.57 and 2.64 |
| ct-02a | "the adjoint" as a term the reader knows (L2, L3, L6, L26) | Definition on first use; Scope item at every level | FALSE | It is defined nowhere on the page, in the needed lessons or in the word list. The kid level leaves it out. L6 uses it as another word for dagger | Finding F2 |
| ct-03 | (A†)† = A (L36) | Theorem | PROVEN | 6,000 exact random cases, no break | Swap twice, conjugate twice |
| ct-04 | (AB)† = B†A† (L2, L3, L18, L30, L38 to L49) | Theorem; columns of A = rows of B | PROVEN | 6,000 exact random cases, sizes 1 to 4, zero and singular included: no break. With transpose alone in place of dagger it fails in 3,550 | Proof 3 |
| ct-05 | A = (i,2), B = (3,i)ᵀ: A† = (−i,2)ᵀ, B† = (3,−i), AB = 5i, (AB)† = −5i = B†A† (L18, L28, L49) | Example | PROVEN | 3i + 2i = 5i; 3(−i) + (−i)2 = −5i | By hand |
| ct-06 | A†B† has a different shape (L28) | Example | PROVEN | 2×1 times 1×2 is 2×2, not 1×1 | Shapes |
| ct-07 | For a real matrix the dagger is the transpose (L30) | Theorem | PROVEN | Conjugation fixes real numbers | Definition |
| ct-08 | The dagger does not always undo a matrix: [2]† = [2], and [2]⁻¹ = [1/2] (L5, L6, L20, L30, L49) | Counterexample | PROVEN | 2 · 2 = 4 | By hand |
| ct-09 | Being equal to the inverse is special to unitary matrices (L6) | Definition | PROVEN | A† = A⁻¹ is the definition of unitary | de Wolf A.4 |
| ct-10 | Two 1×2 matrices cannot be multiplied (L49) | Shapes | PROVEN | 2 columns, 1 row | P3 on the words, below |
| ct-11 | Zwiebach, bra-ket notes, §2.2, gives the adjoint rule with this convention (L51) | Source | SOURCE-VERIFIED | Eq. 2.57, p. 8, has ⟨Ω†u∣v⟩ = ⟨u∣Ωv⟩. It treats operators on one space; de Wolf A.2 covers non-square matrices | Manifest |
| ct-12 | Used in uncomputation, density matrices and observables (L55) | Pointer | PROVEN | All three use an inverse unitary or a Hermitian matrix | Pages open |
| ct-13 | Lab: compare (AB)† with B†A†, exact; Guess −5i (L57 to L60, S56 to S82) | Exact calculation | PROVEN | See Lab | Lab |
| ct-14 | Lab hints tell the reader how to type a matrix (S58, S59) | Lab text | FALSE | `1,2` is read as the one entry 1+2i, with no message. The matrices and linear-maps labs use a comma between columns | Finding F1 |

## Proofs

1. ⟨u∣Av⟩ = Σₖ uₖ* Σⱼ Aₖⱼvⱼ = Σⱼ (Σₖ Aₖⱼ* uₖ)* vⱼ = Σⱼ ((A†u)ⱼ)* vⱼ = ⟨A†u∣v⟩. The adjoint is unique: if ⟨w∣v⟩ = ⟨w'∣v⟩ for all v, take v = w − w'. In orthonormal bases, ⟨u∣v⟩ is the sum of uⱼ*vⱼ over coordinates, so the same steps hold.
2. In the basis with columns of P = (1 1; 0 1), the operator diag(2,1) has matrix A' = P⁻¹ diag(2,1) P = (2 1; 0 1). diag(2,1) is its own adjoint, so the adjoint also has matrix A'. But A'† = (2 0; 1 1) ≠ A'.
3. ((AB)†)ⱼₖ = (Σₗ AₖₗBₗⱼ)* = Σₗ Bₗⱼ* Aₖₗ* = Σₗ (B†)ⱼₗ(A†)ₗₖ = (B†A†)ⱼₖ. The shapes are p×n times n×m.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/4de6d044fa9d7e5b8998c5f8ca984a42_MIT8_05F13_Chap_04.pdf | MIT OpenCourseWare, 8.05, Fall 2013 | 2026-12-25 | `4007226073cb08b8bfec8fac67f37b20c65778531ef2e135c13327ab374bc49a` | 200 | §2.2, pp. 8 and 9; reader link `#page=8` |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf | same | 2026-12-25 | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | §6, pp. 20 to 22: (ST)† = T†S† and (S†)† = S; reader link `#page=20` |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp, 27 Aug 2026 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.2 to A.4, printed pp. 193 and 194; reader link `#page=205` |

Not committed. Fetch them again from the URLs. The OCW lecture notes page lists no errata, and one web search for errata of the Zwiebach notes found none.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab

A separate Python script with integer pairs built A†, B†, AB, (AB)† and B†A† and compared them with the printed text of 11,241 random legal inputs, shapes 1 to 3, parts up to ±1000. All were equal. 759 pairs with the wrong shapes were refused.

In Chromium: defaults, comma input, wrong shapes, empty, zero, `2 - i`, `j`, 1001, a decimal, unequal rows, four columns, the typographic minus sign and a full 3×3 case. Apart from comma input, each gave the right numbers or a clear message. The three Guess choices gave the right verdicts. No console errors.

## Findings

- **F1, P2, S19 to S29, fixed in `3784795ebec2c000c31ba6f82f08c10dba1719ee`.** Typing `1,2` for A and `3,4` for B gave AB = −5+10i with no message, because each was read as one complex number. In projectors, v = `1,1` and x = `3,1` gave P = [1]. A first fix (`e774bacfdec66d862bc4d4c5969ba661b6a0fc2c`) only changed this lab's hint; it is gone again. `parseGaussianMatrix` now refuses a comma, in every lab that uses it. It also takes the largest part and size from the lab, so that its messages name the limits that lab has. Before, labs for 2 by 2 matrices or parts up to 100 printed "three rows" or "-1000 to 1000".
- **F2, P2, L2, L3, L6, L26, L36 and the kid level, fixed in `3cf06a219da3aedd4e5a4f407513b82ebfb53e42`.** The adjoint was used and never defined. Each level now says what it is, and the page keeps it apart from the dagger.
- P3, L49 "in that order", and row brackets with no explanation: fixed in `2c638b9344a1e62b42c7d27c464130fb7cc5bfca`.

## Changed claims, 2026-12-25, revision f2faadeab1cae02da3d3dd3030707adfaa07066d

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ct-15 | The adjoint takes u to the one vector w with ⟨u∣Av⟩ = ⟨w∣v⟩ for every v; the map with ⟨u∣Av⟩ = ⟨(adjoint of A)u∣v⟩ for all u and v is unique (answer, student, engineer) | PROVEN | Proof 1; Zwiebach eq. 2.57, and ch. 3, eqs. 6.7 and 6.8 |
| ct-16 | In orthonormal bases of both spaces its matrix is the dagger of the matrix of A; in other bases it need not be (kid, student, engineer) | PROVEN | Proofs 1 and 2 |
| ct-17 | Kid level: the overlap after a table changes the second arrow can also be had by changing the first arrow with another table; that rule is the adjoint, and its table is the dagger when the step arrows have length one and are at right angles | PROVEN | Proof 1 (exists and is unique), ct-16 |
| ct-17a | An earlier kid text in `3cf06a219da3aedd4e5a4f407513b82ebfb53e42`: "You get the same overlap if the dagger changes the first arrow instead", with the condition only two sentences later | FALSE | Table A = (0 1; 0 0) with step arrows (1,0) and (1,1). Overlaps of the step arrows are G = (1 1; 1 2). The dagger does the job only if GA = AG, but GA = (0 1; 0 1) and AG = (1 2; 0 0). Fixed in `f2faadeab1cae02da3d3dd3030707adfaa07066d` |
| ct-18 | u = (1), v = B: ⟨u∣Av⟩ = 5i and ⟨A†u∣v⟩ = i·3 + 2·i = 5i (student) | PROVEN | A†u = (−i, 2)ᵀ; conjugate it, multiply by (3, i) and add |
| ct-19 | Two 1×2 matrices cannot be multiplied in either order (engineer) | PROVEN | Both orders are 1×2 times 1×2 |
| ct-20 | Lab: a comma is refused, and each message names the limits of the lab | PROVEN | `src/lib/sims/gaussian-matrix-labs.test.ts`, 22 inputs in 11 labs, plus the comma in svd-polar and eigen. Both tests failed before the fix. The same inputs were typed into all 13 labs in Chromium at 320 px. Exception: svd-polar takes only 2 by 2, but its size message still says 3 rows and 3 columns; ticket #647 solves it. The comma message first said only "put a space", which is wrong for a column; fixed in `4f158016eb268656edc4f856bbe47bf4d3fd4f28` with a test |

## Not checked

Screen reader (#587). Nielsen and Chuang 2.1.6 and the Microsoft Katas, named in the curriculum row, were not opened; no claim on the page leans on them.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; the lesson was sent back twice (the adjoint was not defined, then a kid sentence lacked its condition, shown by a counterexample in a slanted basis), and 100,000 random inputs to the shared matrix reader, old against new, differed only where there was a comma.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `conjugate-transpose.test.ts` and, because they use the same code, `gaussian-matrix-labs.test.ts`, `unitary-matrices.test.ts`, `projectors.test.ts`. A script changed the lab code in 169 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 36 changes passed (that count ran `conjugate-transpose.test.ts` and `gaussian-matrix-labs.test.ts`), now 22 do. Of those left, 10 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 4 swap two arguments whose order does not matter; 8 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,257 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
