# matrix-norms: adversarial audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/matrix-norms.mdx` at that commit. Earlier audit: [batch-02](../batch-02.md), read only after the attack below.

**Verdict:** no false statement in the math. Three P2 (a lab input read in a surprising way without a warning, weak lab tests, a probability rule used but not shown) and two P3, all fixed.

**Scope (curriculum):** the operator and trace norms, for gate error and closeness of states. Both norms and both uses are at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| mn-01 | Operator norm = largest singular value = greatest output length for a unit input; trace norm = sum of singular values = tr sqrt(A†A) (2-3, 16, 26, 36-43) | Definition and theorem; finite complex m by n, m, n >= 1 | PROVEN; SOURCE-VERIFIED | Rectangular, rank one, zero and repeated singular values; 4,000 random matrices up to 4 by 4: no unit input beats s1 | P1; Watrous 1.1.3 (1.165)-(1.167), (1.181); Wilde Prop. 9.1.1 | none |
| mn-02 | diag(3, -4): norms 4 and 7, trace -1; zero: both 0; row (3, 4): both 5, trace undefined (5-6, 18, 28) | Examples | PROVEN | Tried abs(trace) = trace norm: 1 against 7 | P2 | none |
| mn-03 | Both are norms: positive, zero only at A = 0, scaling by abs(c), triangle inequality (45) | Theorem, same shape, complex c | PROVEN; SOURCE-VERIFIED | Triangle inequality for the trace norm on non-square, non-normal pairs: no failure | P3; Watrous 1.1.3, printed p. 31 (PDF 39) for the three rules and printed p. 32 (PDF 40), which calls this family norms; Wilde Properties 9.1.1 to 9.1.3 | none |
| mn-04 | operator norm <= trace norm <= rank times operator norm (47-49) | Theorem | PROVEN; SOURCE-VERIFIED | Rank 0 (0 <= 0 <= 0), rank 1 and equal singular values (equality): holds | P1; Watrous (1.168), (1.169) | none |
| mn-05 | Hermitian: trace norm = sum of abs(eigenvalues); false in general, N = [[0,2],[0,0]] has eigenvalues 0 and trace norm 2 (51) | Theorem and counterexample | PROVEN | Non-normal matrices break it, as the text says | P2 | none |
| mn-06 | Length of (U-V)v is at most the operator norm of U-V, and the bound is reached (20, 30, 53) | Theorem, unit v | PROVEN | none broke | P1 | none |
| mn-07 | I and -I differ by 2 but act the same on every state when nothing controls them (53) | Example | PROVEN | A controlled -I does act (relative phase); the text excludes it | (-I)ρ(-I)† = ρ | F4 |
| mn-08 | Submultiplicative; two-gate error at most the sum of the gate errors, all four matrices unitary (20, 30, 55-62) | Theorem | PROVEN; SOURCE-VERIFIED (product bound) | Dropped the hypothesis: U1 = U2 = 2I, V1 = V2 = I gives 3 > 2, so it is needed; every level states it | P4; Watrous (1.176) | none |
| mn-09 | T = half the trace norm of ρ-σ = largest difference of one outcome's probability over two-outcome measurements (20, 30, 53, 62-68) | Theorem; density matrices, same finite dimension; Born rule | PROVEN; SOURCE-VERIFIED | Random effects on random states (dimension 1 to 4, low rank too): never above T; the projector reaches T; ρ = σ gives 0 | P5; Wilde Lemma 9.1.1 (9.27) | F3, F5 |
| mn-10 | Orthogonal basis states have trace distance 1 (53) | Example | PROVEN | none broke | diag(1, -1) has trace norm 2 | none |
| mn-11 | Kid picture and where it breaks (16-20); used in universal gates and distance measures (72) | Analogy, link | PROVEN | Both linked lessons use these norms | P1 | none |
| mn-12 | Lab text, hint, notShown, rows and precision (74-77); Guess: 4 | Math calculation | PROVEN for exact rows; tested for the rest | See Lab | Lab | F1, F2 |

## Proofs

**P1.** Let A = UΣV† and v a unit vector, w = V†v, also unit. |Av|² = Σ s_j² |w_j|² <= s1², with equality for v = the first column of V. A†A = VΣ†ΣV†, so its positive root has eigenvalues s_j (and zeros), and its trace is Σ s_j. All s_j >= 0, and r = rank(A) of them are positive, so s1 <= Σ s_j <= r s1.

**P2.** A†A = diag(9, 16) for diag(3, -4). For the row (3, 4), AA† = 25. N†N = diag(0, 4). For Hermitian A, A†A = A² has eigenvalues λ², so the singular values are |λ|.

**P3.** Operator norm: each axiom holds for |Av| at every unit v, then take the maximum; |Av| = 0 for all v means A = 0. Trace norm: s_j(cA) = |c| s_j(A), and Σ s_j = 0 means Σ = 0. Triangle: for C of the same shape with operator norm at most 1, tr(C†A) = Σ s_j conj(u_j†Cv_j), so |tr(C†A)| <= Σ s_j, with equality for C = Σ u_j v_j† over positive s_j (C = 0 if A = 0). So the trace norm is a maximum of |tr(C†A)|, and |tr(C†(A+B))| <= |tr(C†A)| + |tr(C†B)| gives the inequality.

**P4.** |ABv| <= ‖A‖ |Bv| <= ‖A‖ ‖B‖ |v|. (U2 - V2)U1 + V2(U1 - V1) = U2U1 - V2V1. Take norms with ‖U1‖ = ‖V2‖ = 1.

**P5.** Δ = ρ - σ is Hermitian with trace zero. In an orthonormal eigenbasis, tr(EΔ) = Σ λ_j E_jj with 0 <= E_jj <= 1, so it is at most the sum of the positive λ_j, reached by the projector onto their eigenvectors. As Σ λ_j = 0, that sum is Σ |λ_j| / 2. The other outcome, I - E, has the opposite difference, so the absolute difference has the same maximum. That tr(Eρ) is the probability is the measurement postulate.

## Lab

6,008 matrices of every accepted shape, parts up to 100, with rank-deficient, zero and nearly singular ones ("100 99; 99 98"), were run through the sim. Expected values came from a separate Python program: sum of squares and 2 by 2 minors, exact integers, 60-digit roots. Operator norm, trace norm, singular values, rank and trace agree in every case, within the rounding to nine places. The displayed maximizing input has length 1 and reaches the operator norm; the largest gap, 1.4e-7, comes from the nine-place rounding of the vector.

In the browser: 13 inputs, among them empty, text, markup, 300 digits, 101 and a 3 by 3 matrix. Bad input clears the old rows and shows a message. The Guess and Reset work, no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `src/lib/sims/matrix-norms.ts:23` | A comma makes a complex number, and the hint did not say so. `1,2;3,4` gave one column (1+2i, 3+4i) and both norms 5.477, not 5.465 and 5.831, with no warning. | 723e04f4b1dd13eaed0ade91bfdfe4f280977da5 |
| F2 | P2 | `src/lib/sims/matrix-norms.test.ts` | Five planted wrong labs passed all tests: singular values in reverse order, rank shown as the number of rows, the second singular vector, the conjugate vector, the squared length. | e8917c5c53a4d85dc71eded5746f90a5a09daa56 (all now fail) |
| F3 | P2 | line 62-68 | The formula tr(E(ρ-σ)) needs the rule that outcome E has probability tr(Eρ), and says "effect" before it says what E is. Neither was on the page. | 0d9ffc9f60f54256d3b4a99d66ac07cc9b4d9c7f |
| F4 | P3 | line 53 | "Quantum channel" is in no lesson this one builds on. The equation says it all. | 2e9c77578bf395e673acf8a7090b719eecbd2dbd |
| F5 | P3 | line 53 | The two cited books call the trace norm of ρ-σ, without the half, the trace distance (Wilde Definition 9.1.2, Watrous printed p. 34, PDF 42). A reader who follows the link sees 2 where the page says 1. The page's own definition was clear, as batch-02 noted. | 2e9c77578bf395e673acf8a7090b719eecbd2dbd, 335c8f4e3589fc749cc9dab70929e23c2e1f67cb |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf#page=39 | author's copy of the 2018 book | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | printed pp. 31-34 (PDF 39-42): axioms, (1.165)-(1.169), (1.176), (1.181), use of the name trace distance |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=250 and #page=254 | v8, 14 July 2019, still the newest version | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 9.1.1: Definition and Proposition 9.1.1, Properties 9.1.1 to 9.1.3; Definition 9.1.2; 9.1.3: Lemma 9.1.1 with its proof |

Errata: the 15 entries of Watrous's list (21 June 2021, https://cs.uwaterloo.ca/~watrous/TQI/TQI.errata.pdf, SHA-256 `53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054`) do not touch Section 1.1.3. No separate errata list for Wilde was searched.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: mn-03. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Changed claims, 2026-12-25, revision 335c8f4e3589fc749cc9dab70929e23c2e1f67cb

| ID | New or changed sentence | Status | Evidence |
|---|---|---|---|
| mn-13 | "An outcome of a measurement is described by an effect E with 0 ⪯ E ⪯ I. In state ρ it has probability tr(Eρ)." | SOURCE-VERIFIED (postulate) | Definition as in positive-matrices, a lesson this one builds on; Wilde Lemma 9.1.1 uses the same set and rule |
| mn-14 | "each leaves every density matrix unchanged, (-I)ρ(-I)† = ρ, when no other system controls it" | PROVEN | The two signs cancel; with a control the sign is a relative phase |
| mn-15 | "Watrous (Section 1.1.3) and Wilde (Definition 9.1.2) use the name for the trace norm of ρ-σ, without the half, so their values are twice ours." | SOURCE-VERIFIED | Watrous printed p. 34 (PDF 42), item 3; Wilde (9.21), (9.22) with range 0 to 2 |
| mn-16 | Lab hint: "A comma does not separate entries: 1,2 means 1+2i." | PROVEN | Test of the parsed values |

## Not checked

- Native screen readers (#587); JavaScript engines other than V8.
- The same comma reading in the svd-polar lab: its hint has the same gap, but that lesson is not in this part.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 0b293748eba5ff53b9a11945128ac46b596827a2.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| mn-17 | Kid: mistakes in two length-preserving rules used one after the other change the output by at most the sum of their sizes | PROVEN | The two-gate bound, proved in this file |
| mn-18 | A gate is a unitary matrix applied to a state; a global phase is a common factor of size one | PROVEN | Definitions, as in the lessons this one builds on |
| mn-19 | Lab: a comma is refused, and the hint gives it no meaning. This replaces mn-16 and the fix of F1 | PROVEN | Test "a comma is refused"; the old hint was wrong from the day the shared reader changed, fixed in 851f390f |

- The point under "Not checked" on the svd-polar comma is closed: the shared reader refuses it there too.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (32 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 12 of 32 changes passed. Found by this: no test read the labels of the rows that only a 2 by 2 matrix gets (P3). Fixed in 59cb90fe.
- Now: 7 of 32 pass. All 7 are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (44 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 9 of 44 passed. No new gap of a wrong result was found. Tests: acbee05c04e5719b30d3c7f3d286e1139d1296b7.
- Now: 9 of 44 pass. Seven are text that no input changes (control labels, hints, quiz text, the precision note). One gives the same sum in the other order. In the last, both rows of a matrix have the same length.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail.
