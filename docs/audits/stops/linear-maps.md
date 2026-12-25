# linear-maps: adversarial audit

Ticket [#646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit; the fix moves no line. The earlier audit is [batch 01](../batch-01.md), section 17. It was read only after the attack below.

L = `src/content/stops/linear-maps.mdx`, S = `src/lib/sims/linear-maps.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| lm-01 | "respects addition and scalar multiplication" (L3, L18, L26); T(au+bv) = aT(u) + bT(v) (L54) | Definition; V, W over one field R or C | PROVEN | Tried to split the two forms. They are equivalent | Proof 1 |
| lm-02 | "A linear map sends the zero vector to zero"; x+1 is not linear (L26) | Theorem; example | PROVEN | T(0) = 1 for x+1 | Proof 1 |
| lm-03 | Column j is the image of input basis vector j in output coordinates (L3, L18, L28, L54); [T(v)]_D = A[v]_B (L54) | Theorem; finite positive dimensions, ordered bases | PROVEN | Tried m ≠ n and complex entries | Proof 2 |
| lm-04 | The citation of Zwiebach §2 for lm-03 with T: V → W and two bases (L54) | Source | FALSE | The section says it treats operators only, V to V, with one basis (p. 5, p. 8, eqs. 2.25 to 2.29) | Finding F1 |
| lm-05 | Coordinates change by P⁻¹ (L3, L38, L56); P must be invertible (L38, L56) | Theorem; columns of P are the new basis in old coordinates | PROVEN | Tried singular P: some vector has no coordinates, others have many | Proof 3 |
| lm-06 | [T] becomes Q⁻¹AP (L56 to L62), and P⁻¹AP when input and output share a basis (L3, L40 to L44, L64) | Theorem | PROVEN | 5,022 exact random cases, m, n from 1 to 4, real and complex, singular A allowed: no break | Proof 3; Zwiebach eq. 2.46, p. 11, for P⁻¹AP |
| lm-07 | P need not be unitary; P⁻¹ is not in general Pᵀ or P† (L64) | Counterexample | PROVEN | P = (1 1; 0 1): P⁻¹ = (1 −1; 0 1), Pᵀ = P† = (1 0; 1 1) | Direct product |
| lm-08 | A change of basis changes the numbers, not the vector or the map (L5, L6, L16, L18, L38, L48) | Definition of coordinates | PROVEN | Rebuilt x and Ax from new coordinates | Proof 3 |
| lm-09 | Worked numbers: (3,2) is (1,2) in the new basis; Ax = (6,2); P⁻¹AP = (2 1; 0 1); A'x' = (4,2); P(4,2) = (6,2) (L6, L16, L18, L30 to L48) | Examples | PROVEN | Redone by hand | Proof 4 |
| lm-10 | Q = diag(1,2): Q⁻¹Ax = (6,1), Q⁻¹AP = (2 2; 0 1/2), times (1,2) is (6,1), times Q is (6,2) (L66 to L72) | Example | PROVEN | Redone by hand | Proof 4 |
| lm-11 | P = (1 2; 0 0): (0,1) has no coordinates; (2,0) has at least (2,0) and (0,1) (L72); two east arrows cannot reach north (L20) | Counterexample | PROVEN | P(2,0) = P(0,1) = (2,0); every output has second entry 0 | Direct product |
| lm-12 | "The flat picture breaks for complex numbers" (L18) | Limit of the picture | PROVEN | C² has real dimension 4 | Count of real coordinates |
| lm-13 | Used in bases and gates, where coordinates change the matrix of an operation (L76) | Pointer | PROVEN | Case of lm-06 | Both pages open |
| lm-14 | Lab: exact fractions, both representations, rebuilt vectors; Guess (1,2) (L78 to L81, S46 to S81) | Exact calculation | PROVEN | See Lab | Lab |

## Proofs

1. a = b = 1 gives additivity; b = 0 gives scaling. The other way: T(au+bv) = T(au) + T(bv) = aT(u) + bT(v). With a = b = 0, T(0) = 0. For x+1, T(0) = 1.
2. Each v is uniquely Σⱼ xⱼbⱼ. So T(v) = Σⱼ xⱼT(bⱼ). The map w to [w]_D is linear, because D-coordinates are unique. So [T(v)]_D = Σⱼ xⱼ[T(bⱼ)]_D = A[v]_B, where column j of A is [T(bⱼ)]_D.
3. v = Σⱼ x'ⱼb'ⱼ, so [v]_B = Σⱼ x'ⱼ[b'ⱼ]_B = P[v]_B'. If Pc = 0 then Σⱼ cⱼb'ⱼ = 0, so c = 0. A square matrix with only the zero kernel is invertible (rank and nullity). The same holds for Q. Then Q[T(v)]_D' = [T(v)]_D = AP[v]_B', so [T(v)]_D' = Q⁻¹AP[v]_B' for every v. Taking v = b'ⱼ shows that Q⁻¹AP is the matrix. V = W with B = D and B' = D' gives Q = P. If P is singular, its columns are dependent, so they are not a basis.
4. P⁻¹ = (1 −1; 0 1). P⁻¹(3,2) = (1,2). AP = (2 2; 0 1). P⁻¹AP = (2 1; 0 1), times (1,2) = (4,2), and P(4,2) = (6,2). Q⁻¹ = diag(1, 1/2), so Q⁻¹AP = (2 2; 0 1/2), times (1,2) = (6,1), and Q(6,1) = (6,2).

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf | MIT OpenCourseWare, 8.05, Fall 2013 | 2026-12-25 | `5f2fe91126099299450537ee22b80e758278e1ec95b47d6d027a2988b6607fdf` | 200 | §2, pp. 5 to 11; reader links `#page=5` and `#page=9` open at the named parts |

Not committed (OCW license is non-commercial). Fetch it again from the URL. The OCW lecture notes page lists no errata, and one web search for errata of these notes found none.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab

A separate Python script with exact fractions solved each system by Cramer's rule, one column at a time, and did not import the sim's math. It compared all ten rows with the printed text of 23,119 legal inputs, with entries up to ±999,999,999. All were equal. 13,405 inputs with singular P or Q were refused, and the message named the right basis. The small-entry part took every seventh A, every P and every fifth Q with entries −1, 0, 1.

In Chromium: defaults, singular P, zero Q, zero vector, empty, one entry, three entries, a decimal, HTML text, wrong separators, ten digits, the typographic minus sign and nine-digit entries. Each gave the right numbers or a clear message. The three Guess choices gave the right verdicts. No console errors.

## Findings

- **F1, P2, L54, fixed in `b15f39bebe8825d5018a829f152275c3015f82a5`.** The formula for two spaces and two bases was cited to a section that treats one space with one basis. The formula is right (Proof 2). The text now says which case the notes treat.

## Changed claims, 2026-12-25, revision d74d4c3c407983c69d44bcafa8c348050e399f50

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lm-15 | "Zwiebach, Linear algebra, §2, treats the case W=V with D=B" (L54) | SOURCE-VERIFIED | p. 5: attention is on operators from V to itself. p. 8: one basis is chosen, and Tvⱼ = Σᵢ Tᵢⱼvᵢ (2.26) |

## Not checked

Screen reader (#587). Nielsen and Chuang 2.1.2 and MIT 18.06, named in the curriculum row, were not opened; no claim on the page leans on them.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included singular matrices.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `linear-maps.test.ts` only. A script changed the lab code in 110 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 50 changes passed, now 32 do. Of those left, 14 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 16 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 272 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
