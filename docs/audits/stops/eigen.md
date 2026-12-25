# eigen: adversarial audit

Ticket [#646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit; the fixes move no line. The earlier audit is [batch 01](../batch-01.md), section 19. It was read only after the attack below.

L = `src/content/stops/eigen.mdx`, S = `src/lib/sims/eigen.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ei-01 | Av = λv with v ≠ 0 (L3, L16, L20, L26, L32, L38) | Definition; square complex A | PROVEN | Zero v would make every λ an eigenvalue; λ = 0 is fine | de Wolf A.5 has the same definition |
| ei-02 | Every nonempty square complex matrix has an eigenvalue (L26, L38) | Theorem; n ≥ 1, over C | PROVEN | Over R the quarter turn has none, so C is needed, and it is there | Proofs 1 and 2 |
| ei-03 | λ is an eigenvalue if and only if det(A − λI) = 0 (L30, L38) | Theorem | PROVEN | Tried singular, scalar and defective A | Proof 1 |
| ei-04 | Student level uses det (L30) | Definition on first use | FALSE | det is not defined here. The needed lessons matrices and complex-numbers never use the word in their text, and the reason given stopped before the determinant | Finding F1 |
| ei-05 | The eigenspace is ker(A − λI) and includes zero (L38) | Definition | PROVEN | Kernel of a linear map | Direct |
| ei-06 | The characteristic polynomial has degree n (L38) and is λ² − (a+d)λ + ad − bc for n = 2 (L40 to L44) | Theorem | PROVEN | Checked the sign for odd n: the leading term is (−1)ⁿλⁿ, still degree n | Proof 2 |
| ei-07 | λ = (t ± √Δ)/2, with i√(−Δ) if Δ < 0 (L46) | Theorem; real entries | PROVEN | Δ = 0, Δ < 0 and squares all tried in the lab run | Proof 3 |
| ei-08 | Eigenvectors: (b, λ−a)ᵀ if b ≠ 0; (λ−d, c)ᵀ if b = 0, c ≠ 0; coordinate vectors if diagonal (L46) | Theorem | PROVEN | Tried b = 0 with a = d and with a ≠ d: never zero, always right | Proof 3 |
| ei-09 | A = aI makes every nonzero vector an eigenvector (L46) | Theorem | PROVEN | aIv = av | Direct |
| ei-10 | (2 1; 1 2): (1,1) to (3,3), (1,−1) fixed, eigenvalues 3 and 1, t = 4, Δ = 4; (1,0) to (2,1) is no eigenvector (L18, L28, L30, L48) | Example | PROVEN | Redone by hand | (2−λ)² = 1 |
| ei-11 | (1 1; 0 1) has only eigenvalue 1, a one-dimensional eigenspace and no eigenbasis (L5, L6, L20, L32, L48) | Counterexample | PROVEN | (x+y, y) = (x, y) forces y = 0 | Direct |
| ei-12 | (0 −1; 1 0) has roots ±i; real eigenvectors would miss them (L20, L48) | Example | PROVEN | λ² + 1 = 0 | Lab prints (−1, ±i) |
| ei-13 | A singular square matrix has eigenvalue 0 (L48) | Theorem | PROVEN | ei-03 at λ = 0 | Proof 1 |
| ei-14 | "See Zwiebach §3" for a page that says a zero vector is never an eigenvector (L32, L38, L50) | Source | FALSE | The notes, p. 12, choose to count the zero vector as an eigenvector. The reader was sent to the opposite rule with no warning | Finding F2 |
| ei-15 | Eigenvalues encode phase in phase estimation and outcomes in observables (L54) | Pointer | PROVEN | If Uv = λv and U†U = I, then ∣λ∣ = 1, so λ = e^(2πiφ). Outcomes: a postulate, stated in observables | Both pages open |
| ei-16 | Lab: exact eigenvalues and a vector for each, complex roots included; Guess 3 with (1,1) (L56 to L59, S72 to S94) | Exact calculation | PROVEN | See Lab | Lab |

## Proofs

1. (A − λI)v = 0 has a nonzero solution v if and only if the columns of M = A − λI are dependent. If they are dependent, det M = 0, because the determinant is linear in each column and is zero when two columns are equal. If they are independent, M is invertible, so det M · det M⁻¹ = 1 and det M ≠ 0. For two by two directly: if ad − bc ≠ 0, the inverse exists and v = 0. If ad − bc = 0, then (b, −a), (d, −c) or, for the zero matrix, any vector is a nonzero solution. λ = 0 gives ei-13.
2. In the expansion of det(A − λI) over permutations, only the identity gives n factors with λ, so the top term is (−1)ⁿλⁿ. By the fundamental theorem of algebra (a standard result, proved in batch 01, EV2), a polynomial of degree n ≥ 1 over C has a root. By Proof 1 it is an eigenvalue. For n = 2: (a−λ)(d−λ) − bc = λ² − (a+d)λ + ad − bc.
3. Completing the square: (2λ − t)² = t² − 4(ad − bc) = Δ. The root equation is (a−λ)(d−λ) = bc. For v = (b, λ−a): row 1 is ab + b(λ−a) = λb. Row 2 is cb + d(λ−a) = (λ−a)(λ−d) + d(λ−a) = λ(λ−a). If b = 0, then (a−λ)(d−λ) = 0. For v = (λ−d, c): row 1 is a(λ−d) = λ(λ−d), and row 2 is c(λ−d) + dc = λc. The entry b or c is not zero, so v is not zero.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf | MIT OpenCourseWare, 8.05, Fall 2013 | 2026-12-25 | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | §3, pp. 11 to 13, eqs. 3.50 to 3.57; reader link `#page=11` |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp, 27 Aug 2026 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.5, printed pp. 195 and 196; reader link `#page=207` |

Not committed. Fetch them again from the URLs. The OCW lecture notes page lists no errata, and one web search for errata of the Zwiebach notes found none.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab

A separate Python script read the printed text back as p + q√m or p + qi√m with exact fractions. For each input it checked the trace, determinant and discriminant, that m has no square factor, that Av = λv holds exactly, that v is not zero, that the number of roots is right and that the last line names the right case. 58,642 inputs passed: all entries from −6 to 6, 30,000 random ones up to ±1000, and all entries from −1000, 0, 1000. By kind: 40,698 with two real roots (9,336 rational, 31,362 irrational), 17,373 complex, 554 defective, 17 scalar.

In Chromium: defaults, defective, quarter turn, zero matrix, lower triangular, irrational, complex, large, commas, `i`, empty, 3×3, 1001 and `1e3`. Each gave the right numbers or a clear message. The three Guess choices gave the right verdicts. No console errors.

## Findings

- **F1, P2, L30, fixed in `d15925b7b7d4b7018fb6820f2f3b1b2871c26bec`.** The determinant was used with no definition. The text now gives ad − bc and says why it must be 0.
- **F2, P2, L50, fixed in `d74d4c3c407983c69d44bcafa8c348050e399f50`.** The cited notes count the zero vector as an eigenvector, against this page. The text now says so. The mathematics on the page was right.
- P3, L38, L46, S77 to S79, fixed in `774b42f38ff1e1251707720d7282e0d1572cb2b8`: the determinant test now comes before the polynomial, the page names the trace t and the discriminant Δ, and the lab shows their formulas.

## Changed claims, 2026-12-25, revision 08b2590f953b5acc77865c0a2bf4ca1f5769749e

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ei-17 | The determinant of rows (a, b), (c, d) is ad − bc; a square matrix sends some nonzero vector to zero exactly when its determinant is 0 (L30) | PROVEN | Proof 1 |
| ei-18 | The cited notes call the zero vector an eigenvector, for convenience (L50) | SOURCE-VERIFIED | §3, p. 12, the paragraph after eq. 3.50 |
| ei-19 | The eigenvalues are the same, because both definitions of an eigenvalue need a nonzero vector (L50) | PROVEN | The notes, p. 12, define an eigenvalue by a nonzero vector, as ei-01 does |
| ei-20 | Lab labels: Trace t = a + d, Determinant ad − bc, Discriminant Δ = t² − 4(ad − bc) | PROVEN | Same values as before; Proof 3. The test reads the labels |

## Not checked

Screen reader (#587). Nielsen and Chuang 2.1.5, the Microsoft Katas and MIT 18.06, named in the curriculum row, were not opened; no claim on the page leans on them.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included defective and scalar matrices and complex and irrational roots.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `eigen.test.ts` and, because they use the same code, `gaussian-matrix-labs.test.ts`, `hermitian-matrices.test.ts`. A script changed the lab code in 165 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 43 changes passed (that count ran `eigen.test.ts` and `gaussian-matrix-labs.test.ts`), now 27 do. 5 more make the lab run without end (a square root or factor loop), so the test run hangs. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 18 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,331 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. The "/2" texts can never show: the trace and the root of the discriminant are both even or both odd. Expected values come from a separate calculation. |
