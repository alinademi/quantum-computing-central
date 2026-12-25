# conjugate-transpose: adversarial audit

Ticket [#646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit; the fix moves no line. The earlier audit is [batch 01](../batch-01.md), section 18. It was read only after the attack below.

L = `src/content/stops/conjugate-transpose.mdx`, S = `src/lib/sims/conjugate-transpose.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ct-01 | The dagger swaps rows and columns and conjugates every entry (L2, L3, L16, L26, L36) | Definition; finite complex matrix | PROVEN | Consistent for every shape m by n | de Wolf A.2; Zwiebach eq. 2.64 |
| ct-02 | In orthonormal bases it is the matrix of the adjoint (L3, L26); ⟨u∣Av⟩ = ⟨A†u∣v⟩ (L36) | Theorem; standard inner product, conjugate-linear in the first entry | PROVEN | Dropping "orthonormal" breaks it (Proof 2), so the condition is needed, and it is there | Proof 1; Zwiebach eqs. 2.57 and 2.64 |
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

## Lab

A separate Python script with integer pairs built A†, B†, AB, (AB)† and B†A† and compared them with the printed text of 11,241 random legal inputs, shapes 1 to 3, parts up to ±1000. All were equal. 759 pairs with the wrong shapes were refused.

In Chromium: defaults, comma input, wrong shapes, empty, zero, `2 - i`, `j`, 1001, a decimal, unequal rows, four columns, the typographic minus sign and a full 3×3 case. Apart from comma input, each gave the right numbers or a clear message. The three Guess choices gave the right verdicts. No console errors.

## Findings

- **F1, P2, S58, fixed in `e774bacfdec66d862bc4d4c5969ba661b6a0fc2c`.** Typing `1,2` for A and `3,4` for B gave AB = −5+10i with no message, because each was read as one complex number. The hint did not say so. The hint now says it. The new test failed before the fix. The reading rule itself is shared by other labs and was not changed.
- P3, L49: "cannot be multiplied in that order" hints that the other order works. Both orders fail. "in either order" is better. Not fixed.
- P3, S54: the readout puts each row in its own brackets, and the page does not say so. Not fixed.

## Changed claims, 2026-12-25, revision d74d4c3c407983c69d44bcafa8c348050e399f50

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ct-15 | "A comma does not separate entries: 1,2 means 1+2i." (S58) | PROVEN | Lab run: A = `1,2` prints A† = 1−2i. Test in `src/lib/sims/conjugate-transpose.test.ts` |

## Not checked

Screen reader (#587). Nielsen and Chuang 2.1.6 and the Microsoft Katas, named in the curriculum row, were not opened; no claim on the page leans on them.
