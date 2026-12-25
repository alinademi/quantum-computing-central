# pell-number-fields: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`. Date 2026-12-25. Line numbers refer to `src/content/stops/pell-number-fields.mdx` at that commit. Sim `src/lib/sims/pell-number-fields.ts`, tool `src/components/tools/PellLogLine.astro`, tests `src/lib/sims/batch08-group5.test.ts:22-41`, `algorithms-round3-b5.test.ts:32-45`, `algorithms-fourier.test.ts:32-37`. Earlier audits: [batch 08](../batch-08.md) and [the #4 follow-up](../batch-08-pell-4-2026-12-06.md) (read only after the attack below).

**Scope (curriculum row 183):** Hallgren's algorithms for Pell's equation, principal ideals, class and unit groups, using periods over the reals. **Needs:** abelian-hsp (built).

## Claim ledger

| ID | Claim (line) | Type and hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| PN1 | Description: the fundamental unit creates a real-valued period (2) | Description | PROVEN | Q1 | Q1 |
| PN2 | Answer: Hallgren recovers real periods of quadratic number fields in time polynomial in log D, enabling compact Pell solutions (3) | Reported research theorem | SOURCE-VERIFIED | Hypotheses checked: order of discriminant Δ = 4d, so log Δ = log D + 2; output is the nearest integer to R plus classical refinement and a norm check. | S1 pp. 2, 5, 12 |
| PN3 | Myth: short integer output for every D; truth: the smallest solution may have exponentially many bits (5-6) | Theorem | PROVEN | Built my own family, D = 2·25^k (Q2): log₂ D < 4.65k + 2, but log₂ x₁ > 7.6·5^(k−1) − 1. At k = 7: 34-bit D, 119208-bit x₁. | Q2; pell.py |
| PN4 | Kid: squares differ by one after a fixed scaling; 9 − 2·4 = 1 (16) | Example | PROVEN | 3² − 2·2² = 1. | direct |
| PN5 | Kid, old: "Answers can grow huge, but on a ruler that measures growth by multiplication they sit at equal distances." (16) | Plain-words claim | FALSE as worded (which quantity?) | Read as the whole numbers: x = 3, 17, 99, 577 gives ratios 5.667, 5.824, 5.828, which are not equal. ln x steps are 1.735, 1.761, 1.763. Only x + y√D is exactly geometric. | F1 |
| PN5' | Kid, new: "Give each answer one size: the first number, plus the second times the square root of the scaling. On a ruler that measures growth by multiplication, these sizes sit at equal distances." (16, commits `efa0d5e0`, `3c1bfc86`) | Plain-words claim | PROVEN | ln(x_k + y_k√D) = k ln u (Q1). | Q1 |
| PN6 | Kid: Hallgren finds the repeating distance without listing huge numbers; extends to units, principal ideals, ideal classes; lab uses exact arithmetic; picture breaks (16) | Plain-words Scope | SOURCE-VERIFIED / PROVEN | Matches S1 Theorems 2 and 3, Corollary 5.1, and the lab code (BigInt). | S1 |
| PN7 | Student: x² − Dy² = 1 for positive nonsquare D; D = 2: (3, 2); u has norm one, so all powers solve it (22) | Theorem | PROVEN | Norm is multiplicative (Q1). D square: only the trivial solution exists, and the lesson excludes it. | Q1 |
| PN8 | Student: Hallgren encodes distances along reduced ideals in a quadratic order; repeats with the regulator; discretization and HSP methods recover this period, not a finite cycle; related phase estimation ideas resolve frequencies (24) | Reported method | SOURCE-VERIFIED | Def. 2.1 (f periodic with period R), Claim 2.1 (shifted grid), Lemma 3.2 and Algorithm 3.1 (Fourier sampling over Z_q, continued fractions). "Related" phase estimation is a fair pointer, not a claim that Hallgren uses phase estimation. | S1 pp. 6-12 |
| PN9 | Student: the order's period may be smaller: 1+√2 has norm −1 and its square is 3+2√2 (24) | Theorem | PROVEN | (1+√2)² = 3+2√2; N(1+√2) = 1 − 2 = −1. Brute force for every nonsquare D < 60: when the smallest unit has norm −1, its square is the Pell solution. | Q1; pell.py |
| PN10 | Student and engineer: units are invertible algebraic integers; principal ideal has one generator; class group = invertible ideals modulo principal (24, 32) | Definitions | PROVEN (definitions), with P3 | Unit and invertible are relative to a ring. For D = 5 the field has unit φ = (1+√5)/2 outside Z[√5]. The engineer text names the order Z[√D] for the Pell period, so nothing wrong follows. | P3 F2 |
| PN11 | Student: quantum algorithms address all three; the classical lab only shows norm-one unit powers (24) | Scope | SOURCE-VERIFIED / PROVEN | S1 Theorems 2, 3, Corollary 5.1; sim code. | S1 |
| PN12 | Engineer: norm-one u > 1, product preserves norm, ln(u^k) = k ln u; Pell period = ln of the smallest norm-one unit > 1 of Z[√D]; regulator is half if the smallest unit has norm −1 (30) | Theorem | PROVEN | Q1. Checked D = 2, 5, 13 (norm −1) and D = 3, 6, 7 (norm +1). | Q1; pell.py |
| PN13 | Engineer: Hallgren maps real distances mod R to reduced principal ideals and residual distances; fine, shifted grid; Fourier sampling recovers the period; output size and precision matter; toy search is not Hallgren (30) | Reported method | SOURCE-VERIFIED | S1 Def. 2.1 (f(x) = (I_x, δ_x)), Claim 2.1, Lemma 3.2, Algorithm 3.1. | S1 pp. 7-12 |
| PN14 | Engineer: Hallgren 2007 Theorem 2: regulator of a real quadratic order, polynomial in log D; refinement and norm check for Pell; error δ: polynomial in log(1/δ) and log D, high probability (32) | Reported research theorem | SOURCE-VERIFIED | Theorem 2, p. 12: "approximates the regulator to within δ ... in time polynomial in log ∆ and log δ with probability exponentially close to one". Norm check: p. 5 (BTW95 Thm 5.5). The δ ∈ (0, 1) range is the lesson's reading and is consistent. | S1 |
| PN15 | Engineer: explicit solution may have exponentially many bits; compact representation matters (32) | Theorem | PROVEN | Q2. | Q2 |
| PN16 | Engineer: the classical comparison in Hallgren's paper is subexponential expected time under GRH; no general classical lower bound of this size is known (32) | Historical, state of knowledge | SOURCE-VERIFIED | S1 p. 3: L(1/2) under GRH; unconditional O(d^(1/4) polylog d). This is scoped to "in Hallgren's paper". Search found no proven classical lower bound. | S1; S7 |
| PN17 | Engineer: PIP asks whether I = (a) and seeks a compact generator; Hallgren solves quadratic PIP without GRH; class group assumes GRH (32) | Reported research theorem | SOURCE-VERIFIED | S1 p. 3: "Our quantum algorithms for computing the regulator ... and the principal ideal problem do not use any assumptions"; Corollary 5.1 p. 18 "assuming the GRH". Theorem 3 also says "when the regulator is larger than some absolute constant" (small R is classical). Not stated, harmless. | S1 |
| PN18 | Engineer: EHKS 2014 extend HSP to continuous groups; unit-group algorithm for arbitrary degree, polynomial in degree and log discriminant (34) | Reported research theorem | SOURCE-VERIFIED | Abstract, p. 1. | S2 |
| PN19 | Engineer: S-unit definition (34) | Definition | PROVEN (consistent with S3 p. 2) | - | S3 |
| PN20 | Engineer: Biasse and Song 2016 reduce S-units to the continuous problem, compact output; class groups (GRH) and PIP, polynomial in degree and log discriminant; PIP also in log ideal norm (34) | Reported research theorem | SOURCE-VERIFIED | Abstract p. 1; Theorems 1.1-1.3 p. 2. | S3 |
| PN21 | Engineer: de Boer and Felderhoff (preprint, 22 Oct 2025 version), Theorem 1.1 and Corollary 1.1: explicit polynomial gate and memory bounds, constant success, in degree, \|S\| and log discriminant; exponents not checked; assumptions in Section 2.7 and Appendix I.1; GRH only to complete S; their doubt (p. 5) (36) | Reported research theorem (preprint) | SOURCE-VERIFIED | Same bytes as the #4 audit (SHA below), PDF date 22 Oct 2025. p. 3 Theorem 1.1, Corollary 1.1, GRH sentence; p. 5 the doubt; p. 11 Section 2.7 N_S = \|Δ_K\|^(d^O(1)); p. 54 Appendix I.1 LLL-reduced basis. The author page still links this PDF. | S4 |
| PN22 | Engineer: Biasse and Song answered (preprint, v2, Section 1): polynomial in bit size; typo in printed 2016 Theorem 5.1; algorithmic bounds, not hardware (36) | Authors' statement (preprint) | SOURCE-VERIFIED | arXiv:2510.02280v2, pp. 3-4. The abstract page still lists v2 as the latest. | S5 |
| PN23 | Lab intro, badge "Classical demo", notShown (40) | Lab text | PROVEN, with P3 | Code does BigInt products and Math.log; no quantum step; matches. | lab; F3 |
| PN24 | Lab readouts: x, y, norm, ln(x+y√D), "Fundamental ln period" for 24 settings; SVG equal spacing; status line (sim, tool) | Readouts | PROVEN | Compared with my own values (Chebyshev recurrence x_{j+1} = 2x₁x_j − x_{j−1}, period acosh(x₁)): 300 values, 0 differences. | lab |
| PN25 | Guess: D = 2 norm of the first solution = 1 | Guess | PROVEN | 9 − 8 = 1; index 1. | lab |
| PN26 | Tests check fundamental units by exhaustive smaller-y search and powers by binomial expansion | Tests | PROVEN | Independent of the sim's product formula. | read |

## Proofs

**Q1. Norm-one units and the log period.** For integer pairs, (x + y√D)(z + w√D) = (xz + Dyw) + (xw + yz)√D. Conjugation √D ↦ −√D is a ring map, so N(αβ) = N(α)N(β). So every power of a norm-one u solves Pell. Let u > 1 be the smallest norm-one element > 1 of Z[√D]. It exists because x, y ≥ 0 are bounded by v for elements in (1, v], so there are finitely many. Lagrange: a solution exists. If v ≥ 1 has norm 1, choose k with u^k ≤ v < u^(k+1). Then v u^(−k) = v ū^k lies in Z[√D], has norm 1 and is in [1, u). So it is 1, and v = u^k. So ln(u^k) = k ln u, and the positive norm-one solutions are exactly the u^k. If the smallest unit ε > 1 has norm −1, then ε² has norm 1. The same division argument applied to the full unit group gives u = ε², so the regulator ln ε = (1/2) ln u. Also ln(x + y√D) = acosh(x), because y√D = √(x² − 1). This is the independent value used in the lab check. ∎

**Q2. Exponentially long smallest solutions.** Let D = 2·25^k. Solutions of x² − D Y² = 1 are Pell-2 solutions (X_m, Y_m), from u = 3 + 2√2, with 5^k | Y_m and Y = Y_m/5^k. So x₁ = X_m for the least m with 5^k | Y_m. Facts: Y_{jm} = Y_m U_{j−1}(X_m), with U the Chebyshev polynomial of the second kind, and X_m² = 1 + 2Y_m².
(a) u³ = 99 + 70√2 ≡ −1 (mod 5), so Y_{m+3} ≡ −Y_m (mod 5). Y₁ = 2 and Y₂ = 12 are nonzero mod 5, so 5 | Y_m iff 3 | m. Also v₅(Y₃) = v₅(70) = 1.
(b) If 5 | Y_m, write Y_m = 5t. Then X_m² = 1 + 50t², and U₄(X) = 16X⁴ − 12X² + 1 = 5 + 1000t² + 40000t⁴ ≡ 5 (mod 25). So v₅(Y_{5m}) = v₅(Y_m) + 1.
(c) If 5 | Y_m and 5 ∤ j: X_m ≡ ±1 (mod 5), and U_{j−1}(±1) = (±1)^(j−1) j, which is not 0 mod 5. So v₅(Y_{jm}) = v₅(Y_m).
So v₅(Y_{3·5^a·j}) = 1 + a for 5 ∤ j, and the least m is 3·5^(k−1). Then x₁ = X_m > u^m/2, so log₂ x₁ > 3·5^(k−1)·log₂(3 + 2√2) − 1 > 7.6·5^(k−1) − 1. But log₂ D < 2 + 4.65k. Checked numerically for k ≤ 7, and by continued fractions for k ≤ 4. ∎

## Source manifest

Bodies kept outside Git in `<scratchpad>/papers-644/pell-number-fields/`, retrieved 2026-12-25, HTTP 200, logged out. Author or arXiv copies; no redistribution. Re-fetch from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| S1 hallgren-2007-pell | https://www.cse.psu.edu/~sjh26/pell.pdf | author copy dated 9 May 2006 (JACM 2007) | 5cac424bf707e08b1163add7a06dcb03803db047e49af6326582c562a15ac3d7 | pp. 2-3 intro, GRH, classical L(1/2); p. 5 Δ = 4d, norm check; pp. 6-8 Def. 2.1, Claim 2.1, Theorem 1; p. 12 Lemma 3.2, Theorem 2; pp. 13-15 Theorem 3; pp. 16-18 Section 5, Corollary 5.1 |
| S2 eisentrager-2014-units | https://www.cse.psu.edu/~sjh26/units-stoc.pdf | STOC 2014 | c7667a168f429b1fba679ba8afaa12582cfda408298c6c23e7688b85bd178671 | p. 1 abstract, Definition 1.1 |
| S3 biasse-2016-classgroups | https://fangsong.info/files/pubs/BS_SODA16.pdf | SODA 2016 | 4660348ea86809387b5d9047f782d928d0cc146a79181d07e926bc9a7fae7a15 | p. 1 abstract; p. 2 Theorems 1.1-1.3, S-unit definition |
| S4 deboer-2025-sunits | https://koendeboer.com/publication/quantumoracle/QuantumComputingSunits.pdf | PDF of 22 Oct 2025 (creation date), preprint | 9898260a48a36f7adf898b06726db95625f7f54f5b0f85ef39bd1833db677321 | p. 3 Theorem 1.1, Corollary 1.1, GRH sentence; p. 5; p. 11 Section 2.7; p. 54 Appendix I.1. The ePrint copy was not opened (no requests to eprint.iacr.org). |
| S5 biasse-2025-sunits | https://arxiv.org/pdf/2510.02280v2 and https://arxiv.org/abs/2510.02280 | v2, 24 Nov 2025 (latest on 2026-12-25) | 037f365f75cd9c8d00870fe20ca3d04a78c2b23831cf91e5b53d7d6c31d58a4a | pp. 3-4, Theorem 1, Corollary 1, the response |
| S7 search | WebSearch 2026-12-25: corrections or improvements to Hallgren, newer S-unit versions, publication of de Boer and Felderhoff | - | - | Found Schmidt 2009 (fewer qubits, same result) and nothing that changes a claim. No journal version of de Boer and Felderhoff found. |

S1-S4 have the same SHA-256 as the bodies recorded in the #4 follow-up (2026-12-22), so the bytes did not change.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab comparison

- My values: Chebyshev recurrence on the fundamental pairs (3,2), (2,1), (9,4), (5,2), (8,3), (649,180), period acosh(x₁), rounded to 6 significant digits. Fundamental pairs were found independently by continued fractions (`pell.py`).
- Browser, http://127.0.0.1:4650/learn/pell-number-fields/ (main build, Playwright, 1280 px, script `<scratchpad>/a4-work/lab.mjs`): all 24 settings, 300 readout values equal; dot count k + 1 with equal spacing; no console errors; Guess shows 0, 1, 2. Controls are fixed selects, so there is no free-text input to attack.
- Scripts: `<scratchpad>/a4-work/pell.py` (SHA-256 05bdc0f6b892942574a6e8130993c56c659aed7d59a15b0e8aa6da82930da395): exact integers and 60-digit decimals; continued fractions; smallest unit and its norm; every positive solution below a bound is a power, for all nonsquare D < 60; the D = 2·25^k family up to k = 7.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 (misleading) | `pell-number-fields.mdx:16` kid | "Answers ... sit at equal distances" on a multiplication ruler. The answers a kid sees are whole numbers, and x = 3, 17, 99, 577 are not equally spaced on a log ruler (ratios 5.667, 5.824, 5.828). Only x + y√D is. | `efa0d5e0`, trimmed in `3c1bfc86`: names the size x + y√D in plain words |
| F2 | P3 | `:24`, `:32` | "Units are invertible algebraic integers": unit and invertible depend on the ring (Z[√5] vs the ring of integers, which contains φ). Suggest "elements of the ring whose inverse is also in the ring". | `05115749` |
| F3 | P3 | sim row label and status line | "Fundamental ln period" is the norm-one period. For D = 2, 5, 13 the order's regulator is half of it. Suggest "Norm-one ln period". | `05115749` |

Earlier audits: I agree with batch 08 and the #4 follow-up. They did not flag F1. No resolved finding is reopened.

## What I did not check

- Hallgren's, EHKS', Biasse and Song's and de Boer and Felderhoff's full proofs (reported research theorems; the batch 08 ledger proved the qualitative results). No exponent of de Boer and Felderhoff is checked; the lesson says so.
- The 21 February 2026 ePrint PDF of de Boer and Felderhoff (eprint.iacr.org not contacted).
- Native screen reader: #587.

## Changed claims, 2026-12-25, revision 3c1bfc86e5beb4663cf9471db855f7eb560769be

| ID | New text | Status | Evidence |
|---|---|---|---|
| PN5' | kid (16): "Answers can grow huge. Give each answer one size: the first number, plus the second times the square root of the scaling. On a ruler that measures growth by multiplication, these sizes sit at equal distances." To stay within the 150-word limit the lab sentence became "The lab shows the smallest answer and its powers exactly." (the whole numbers are exact BigInt values), and "made from just one number" became "made from one number". | PROVEN | Q1; sim code |

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- PN10 (24, 32): units are the numbers invertible within the order. PROVEN (definition). For D = 5, (1+√5)/2 is a unit of the larger ring of integers and is not in Z[√5].
- Lab: the row is "Norm-one ln period" and the status says "norm-one natural-log period". The test on that row failed before.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The solutions were compared with a separate brute force search for seven values of D. Small open points are listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `pell-number-fields.test.ts` and, because they use the same code, `algorithms-fourier.test.ts`, `algorithms-round3-b5.test.ts`, `batch08-group5.test.ts`, `gate-lab-contracts.test.ts`, `notation-guesses.test.ts`. A script changed the lab code in 70 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 12 changes passed (this lab had no test file of its own, so only the others ran), now 10 do. 4 more make the lab run without end (the search for an exact root), so the test run hangs. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 1 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
