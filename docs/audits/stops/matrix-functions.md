# matrix-functions: adversarial re-audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/matrix-functions.mdx`, S is `src/lib/sims/matrix-functions.ts`, T is `src/lib/sims/matrix-functions.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX, one P2 finding, repaired by commit `aa81a6bfaff856cb0e38296d49cf297e7d916937`.

Checks ran in Python 3.12 with exact Gaussian integers, or complex floats where a root, sine or exponential is needed. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| mf-01 | f(A) is the sum of f(λ)P_λ, for any f with one value at each eigenvalue; no choice of basis matters (L:3, 16, 26, 42-48) | Definition with a theorem; A normal, finite | PROVEN | Zero, repeated and complex eigenvalues tried. No break | P1 |
| mf-02 | "you need a complete set of perpendicular special directions to use this recipe of splitting and rejoining" (L:20) | Necessity claim | FALSE | A = (1 1; 0 2). Split (0,1) = (1,1) − (1,0), scale by 4 and 1, rejoin: (3,4). A²(0,1) = (3,4). The directions are not perpendicular | F1, repaired |
| mf-03 | The spectral recipe requires a normal matrix (L:36) | Necessity; true for perpendicular eigenspaces, false for any split | PROVEN only with "perpendicular" | Same A as mf-02 breaks the wide reading | P2; wording repaired with F1 |
| mf-04 | Swap: scale numbers 1 and −1, X² = I (L:18, 28) | Worked example | PROVEN | Recomputed exactly | P3 |
| mf-05 | e^(iθX) = cos θ I + i sin θ X; at π/2 it is iX (L:5-6, 20, 30-34, 52-58) | Theorem; θ real, radians | PROVEN | θ = 0, negative and large tried. No break | P3 |
| mf-06 | Exponentiating entries is wrong: it puts 1 on the diagonal, the true diagonal is 0 (L:5-6) | Counterexample | PROVEN | Exact | P3 |
| mf-07 | e^M is a convergent series for every square M; for normal M it agrees with the spectral sum (L:50) | Theorem | PROVEN | Defective, non-normal and zero M tried. No break | P4; Aaronson pp. 209-210, eq. 25.3 |
| mf-08 | N = (0 1; 0 0): e^N = I + N, so using the eigenvalue alone fails (L:50) | Counterexample | PROVEN | Series ends after two terms | P4 |
| mf-09 | 1/x has no value at 0; i and −i square to −1; iπ and −iπ exponentiate to −1; the principal log leaves out the nonpositive real axis (L:48) | Facts about scalar functions | PROVEN | Direct | (±i)² = −1; e^(±iπ) = −1; the standard branch cut |
| mf-10 | For constant Hermitian H, real t and ħ = 1, U(t) = e^(−iHt) is unitary and gives the time evolution of an isolated system (L:3, 20, 36, 58-64) | Theorem from the Schrödinger equation (a postulate) | PROVEN given the postulate | H with zero, repeated and negative eigenvalues, t < 0. No break | P5; Aaronson p. 209, eq. 25.2; Zwiebach 6, pp. 15-16, eqs. 2.36-2.45 |
| mf-11 | H = iI at t = 1 gives eI, not unitary (L:64) | Counterexample | PROVEN | −i·i = 1 | P5 |
| mf-12 | X for π/2, then Z for π/2, gives −ZX, not e^(−iπZ) = −I (L:64) | Counterexample for changing H | PROVEN | Order and signs recomputed. The time average (X+Z)/2 does not give it either | P5; Zwiebach 6, p. 17, case 3 |
| mf-13 | R_X(θ) = cos(θ/2) I − i sin(θ/2) X (L:68) | Site convention | PROVEN | Put −θ/2 in mf-05 | P3 |
| mf-14 | Lab text, readouts, limits and Guess (L:70-73; S:35-69) | Model output, 2 by 2 Hermitian, |t| ≤ 10 | PROVEN for the exact rows; numeric rows within the printed tolerance | 4818 inputs and hostile text; worst gap from the closed form 7.1 × 10⁻¹⁰, which is the display rounding | Lab comparison; T |

## Proofs

**P1.** With P_λP_μ = 0 for λ ≠ μ and the P_λ adding to I ([spectral theorem](spectral-theorem.md), P2), A^k is the sum of λ^k P_λ for every k ≥ 0. So the definition agrees with powers and polynomials. P_λ depends only on the eigenspace, so f(A) does too.

**P2.** Let special directions v_1, ..., v_n be a basis, perpendicular or not, with Av_j = λ_j v_j. Write x = Σ c_j v_j. Then A^k x = Σ c_j λ_j^k v_j, and the same holds for a convergent power series. So splitting and rejoining needs a basis and nothing more. If the eigenspaces are perpendicular and complete, orthonormal bases of them give A = UDU†, so A is normal: the recipe with perpendicular eigenspaces is exactly the normal case. Without a basis of eigenvectors, as for N, some input cannot be split.

**P3.** X² = I, so X^(2k) = I and X^(2k+1) = X. The even terms of the series for e^(iθX) add to cos θ I, the odd ones to i sin θ X. At π/2 this is iX, with zero diagonal, while e^0 = 1.

**P4.** For a submultiplicative norm, the sum of |M^k|/k! is at most e^|M|, so the series converges. If M is the sum of λP_λ, P1 applied term by term gives the sum of e^λ P_λ. N² = 0 leaves e^N = I + N.

**P5.** Differentiating the series gives U' = −iHU with U(0) = I. If V solves the same equation, the derivative of e^(iHt)V is zero, so V = UV(0). H is Hermitian, so each λ is real and |e^(−iλt)| = 1; then U†U is the sum of P_λ, which is I. For H = iI, −iHt = tI. By P3, e^(−iπX/2) = −iX and e^(−iπZ/2) = −iZ, the later one on the left: (−iZ)(−iX) = −ZX. And e^(−iπZ) = cos π I = −I.

## Lab comparison

4818 runs: 1606 Hermitian matrices, three times each from 0, ±10, 1, 0.5, −3.14159265358979, 10⁻¹⁰ and 7.77. The evolution was compared with e^(−iat)(cos(nt) I − i (sin(nt)/n)(xX + yY + zZ)), where H = aI + xX + yY + zZ and n is the length of (x,y,z). H² was compared exactly.

In a browser, on a build of main, 402 runs were typed into the page and compared with the same rows. All agreed. Reset, every Guess choice and the shown answer were used. No console error.

Hostile text (empty, 11, 1e1, Infinity, a non-Hermitian H, iI) gives a plain message. −0 and the printed minus sign work.

## Findings

| ID | Severity | Place | What was wrong | Fix |
|---|---|---|---|---|
| F1 | P2 | L:20, and the loose wording at L:36 | The kid level said splitting and rejoining needs perpendicular directions. It needs only a full set. Batch 02 (MF1) said the lesson does not deny the wider recipe; the kid sentence did deny it | `aa81a6bf` |
| F2 | P3 | L:3 | The answer does not say that H is the Hamiltonian (energy matrix) of an isolated system; the levels do | listed only |
| F3 | P3 | L:64 | "Orthogonal projectors then give U†U = I" also uses that they add to I | listed only |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out. All answered HTTP 200. Pages are PDF pages. Title and author on the page match the registry. Copies are kept outside Git because redistribution was not checked; fetch the same URL and compare the hash. These are textbook facts, so a search for later results does not apply. No erratum was looked for beyond the version listing.

| Key | URL | Version | SHA-256 | Pages read and what they say |
|---|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | author copy, file date 2020-09-21, 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | 209-210: Section 25.2, eqs. 25.1-25.3 and 25.6 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf | MIT OCW, Lecture Notes 6, file date 2014-03-13 | `4de0ffc54c76fec10402fbf95df7eefa11a821acd7e1b7b5c4d5cea3aa7448bc` | 15-17: Section 2.3, eqs. 2.36-2.52 |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: matrix-functions-r03. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- Nielsen and Chuang, named in the curriculum row, was not read: no free lawful copy is linked. No claim rests on it alone.
- Screen readers: tracked in #587.
- The accuracy of sine, cosine and square root in every browser. The lab prints its own error check instead.

## Changed claims, 2026-12-25, revision aa81a6bfaff856cb0e38296d49cf297e7d916937

| ID | Claim | Status | Proof |
|---|---|---|---|
| matrix-functions-r01 | The recipe needs enough special directions to split every input; perpendicular ones make each part easy to find | PROVEN | P2. For perpendicular unit directions the part along v is (v†x)v |
| matrix-functions-r02 | The recipe with perpendicular eigenspaces requires a normal matrix | PROVEN | P2 |

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 4d07c40aa21f0c6aeede203c5eb3f901aa203340.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| matrix-functions-r03 | Answer: H is the Hamiltonian (energy matrix) of an isolated system | SOURCE-VERIFIED (postulate) | Zwiebach, Lecture Notes 6, PDF pp. 14 to 17: the Hamiltonian; Aaronson, PDF p. 209: the energy, and "isolated", which the Zwiebach pages do not say |
| matrix-functions-r04 | The Schrödinger equation i d/dt ψ = Hψ is solved by U(t)ψ(0), since d/dt U = −iHU and U(0) = I | PROVEN; the equation itself SOURCE-VERIFIED | Zwiebach, Lecture Notes 6, PDF p. 14. The series can be differentiated term by term in finite dimension |
| matrix-functions-r05 | The projectors are orthogonal and add to I, so U†U = I | PROVEN | U†U = Σ \|e^(−iλt)\|² P_λ = Σ P_λ = I |
| matrix-functions-r06 | Principal logarithm: ln\|z\| + i arg z with −π < arg z < π, without zero and the negative real numbers | PROVEN | This is the definition used on the page; the cut leaves out exactly arg z = π |
| matrix-functions-r07 | Z² = I, so the same cosine and sine formula holds for Z | PROVEN | The series step uses only the square |
| matrix-functions-r08 | Lab: tiny parts show as 0.0000001, not 1e-7 | PROVEN | Test "Given a tiny time"; it failed before f87b7344 |

- F2 and F3 are closed by these rows.
- F4, P2, found and fixed here: with t = 0.0000001 the lab showed `1e-7i`; e notation is explained nowhere in this path (f87b7344).
- F5, P2, found and fixed here: the engineer level named the Schrödinger equation but did not show it.
- A planted wrong value passed the old tests in 1 of 8 computed lab rows. This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (48 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 26 of 48 changes passed. Found by this: the squared and unitary checks could be a fixed 0 (F6, P2). Fixed in 0695b17a.
- Now: 12 of 48 pass. Ten are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). The other two are in the row "max \|spectral exp − cosine-sine exp\|": it was exactly 0 for every time tried, so no test can tell the real check from a fixed 0. The two matrices themselves are tested against independent values.
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (74 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 19 of 74 passed. No new gap of a wrong result was found. An uneven example now checks all five matrix rows. Tests: d1f075ea58dc37cb417ba87240d3648f7193d2e3.
- Now: 19 of 74 pass. Ten are text that no input changes (control labels, hints, quiz text, the precision note). Six give the same value with the two inputs in the other order, or compare U†U and UU†, which are both I. In one, the eigenvalues of X are 1 and −1, so t times and t divided by them are equal. The last two are in "max \|spectral exp − cosine-sine exp\|", which was exactly 0 for every time tried.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, the Taylor series.
