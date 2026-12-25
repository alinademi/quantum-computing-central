# calculus-odes: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/calculus-odes.mdx`, S is `src/lib/sims/calculus-odes.ts`, T is `src/lib/sims/calculus-odes.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. That audit proved the eigenstate rule by another route and did not notice that the reason printed on the page does not work (ode-09).

Checks ran in Python 3.12 (exact fractions, or double precision with the tolerance named) and in a real browser. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ode-01 | An ODE relates an unknown function of one variable to its derivatives; a solution is a function (L:3, 18, 28, 38) | Definition | SOURCE-VERIFIED | Compared with the source; it says the same, and adds that the number of initial values equals the order | OpenStax V2, 4.1 |
| ode-02 | y' = 2t has the solutions t² + C and no others; y(0) = 1 gives t² + 1, y(2) = 5, y'(2) = 4 (L:6, 18, 30) | Theorem, real line | PROVEN | Looked for a solution outside the family: none | P1 |
| ode-03 | y' = ky, y(0) = y₀ has the only solution y₀e^(kt), k and y₀ real or complex (L:20, 30, 40) | Theorem, fixed k | PROVEN | k = 0, y₀ = 0, complex k | P1 |
| ode-04 | Kid: "a quantum state obeys a similar rule with a fixed energy table H instead of a single number" (L:22) | Physical law, ħ = 1 | FALSE | Putting H in the place of k gives e^(Ht), which grows for H = I. The factor −i was dropped, so the e^(−iEt) two sentences later came from nowhere | Fixed; P2 |
| ode-05 | An isolated system with Hermitian H obeys i dψ/dt = Hψ (L:3, 22, 32, 38) | Postulate, finite dimension, ħ = 1 | SOURCE-VERIFIED | Checked sign and the isolated condition | Zwiebach (2.27), PDF p. 14; Aaronson (25.1), PDF p. 209 |
| ode-06 | Fixed H: ψ(t) = e^(−iHt)ψ(0), a convergent series, the only solution (L:3, 22, 32, 42 to 49) | Theorem, fixed H | PROVEN | 20 random complex Hermitian H of size 1 to 3, stepped with a Runge-Kutta method against the series: largest difference 8e−14 | P2; Zwiebach (2.40) to (2.45), PDF p. 16; Aaronson (25.2), (25.3) |
| ode-07 | Along an eigenvector the state is multiplied by e^(−iEt); on a general state apply this per direction and add (L:22, 32, 40) | Theorem, Hermitian fixed H | PROVEN | Repeated eigenvalues are covered | P2 |
| ode-08 | e^(kt), e^(−iEt) and the step to cos t and sin t can be followed from this page and its Needs (L:20, 22, 32) | Scope and Needs | FALSE | No Needs lesson defines e or e to an imaginary power, and this page did not either. The student example jumped to cos t and sin t with no step | Fixed; P3 |
| ode-09 | "If Hψ₀ = Eψ₀, the same argument gives ψ(t) = e^(−iEt)ψ₀" (L:40) | Derivation | FALSE as a derivation | Same argument: the derivative of e^(iEt)ψ(t) is −ie^(iEt)(H − E)ψ(t). It is zero only if ψ(t) is still an eigenvector for E, which is what must be shown. The result itself is true | Fixed; P2 |
| ode-10 | Hermitian H keeps the norm; H = iI gives e^tψ₀ (L:32, 49) | Theorem and counterexample | PROVEN | Norm drift in the runs above below 8e−14; H = iI grows by e at t = 1 | P2 |
| ode-11 | e^(−itX) = cos t I − i sin t X; from 0 this is cos t, −i sin t; −i on 1 at t = π/2 (L:32, 51) | Worked example | PROVEN | Runge-Kutta gives (0, −i) at π/2 | P3 |
| ode-12 | H(t) = tX: the solution is e^(−it²X/2)ψ₀, not e^(−it²X)ψ₀ (L:32, 51) | Counterexample | PROVEN | At t = 1.7 the solution is (0.1255, −0.9921i), the other formula gives (−0.9685, −0.2489i) | P3 |
| ode-13 | Lab readouts, tolerance 10⁻⁸, Guess 5 (L:59 to 62; S) | Exact and numerical calculation | PROVEN for the tested settings | See Lab comparison | P1, P3 |

## Proofs

**P1.** If y' = 2t then (y − t²)' = 0 on the real line, so y − t² is a constant C by the mean value theorem; y(0) = 1 gives C = 1. If y' = ky, then (e^(−kt)y)' = e^(−kt)(y' − ky) = 0, so e^(−kt)y = y₀. For complex values apply this to both parts. The rate of a^t is a^t times a constant that is 1 exactly for a = e.

**P2.** Let v_1, ..., v_n be an orthonormal eigenbasis of the fixed Hermitian H (spectral theorem), Hv_j = E_jv_j, E_j real. For any solution ψ put c_j(t) = ⟨v_j|ψ(t)⟩. Then c_j' = ⟨v_j|−iHψ⟩ = −i⟨Hv_j|ψ⟩ = −iE_jc_j. By P1, c_j(t) = e^(−iE_jt)c_j(0), so ψ(t) = Σ_j e^(−iE_jt)c_j(0)v_j. This is the only solution, and it is one. The series of e^(−iHt) applied to v_j gives e^(−iE_jt)v_j, so it is e^(−iHt)ψ(0). If Hψ₀ = Eψ₀ then E_jc_j(0) = ⟨Hv_j|ψ₀⟩ = Ec_j(0), so c_j(0) = 0 unless E_j = E, and ψ(t) = e^(−iEt)ψ₀. Each |c_j| is constant, so the norm is. For H = iI, −iH = I and ψ = e^tψ₀.

**P3.** e^(−iθ) = cos θ − i sin θ has size 1 and angle −θ. X keeps a = (1,1) and sends b = (1,−1) to −b. (1,0) = (a + b)/2, so it becomes (e^(−it)a + e^(it)b)/2 = (cos t, −i sin t). By the chain rule the derivative of e^(−if(t)X)ψ₀ is −if'(t)X e^(−if(t)X)ψ₀: f = t²/2 gives −itX, f = t² gives −2itX. X is invertible, so these differ for t ≠ 0 and ψ₀ ≠ 0.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because they do not come with a licence that allows it here; fetch them again from the URL. Title and authors on the page match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| strang-2016-calculus | https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations | web text as served, CC BY-NC-SA | add232ec6c4d9d4c25255cbe451f6001fa337c9ebc4416284c77e77a5089a115 | 200 | Definition of a differential equation and a solution; initial-value problems |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf | Fall 2013 | 4de0ffc54c76fec10402fbf95df7eefa11a821acd7e1b7b5c4d5cea3aa7448bc | 200 | Sections 2.2 and 2.3, PDF pages 12 to 16 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | author copy | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | 200 | Section 25.2, PDF pages 208 to 210 |

For ode-M1, not cited in the lesson: https://physics.nist.gov/cgi-bin/cuu/Value?hbar, HTTP 200 on 2026-12-25, SHA-256 `c33c80bcee8c50a8b7a80a8e82ff61b5e9bb71af6ef902f860bf6a7eb9e4ad1e`; and https://plato.stanford.edu/entries/qm-bohm/, section 4, read 2026-12-25, SHA-256 `f1465138a4fc510d93667132d5e58db8a06491ccd3b2fbcb9435a8ff43adb0a4`.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: ode-M1. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Lab comparison

66 settings in a real browser: scalar times −999999999, −3, 0, 2, 7, 999999999 with eleven qubit times from −100 to 100, among them 0, ±1, ±100 and −0.0000001. All 726 values agree: scalars exactly, qubit numbers within 10⁻⁸ of cos t and sin t. Empty, decimal, too long, π/2, 101, −100.0000001 and 1e2 are refused with a fitting message. In the browser the lab gave the same results on the candidate and on the audited build, no console error was seen, and each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. 23 wrong labs were planted one at a time. At the audited commit 9 passed the tests: 4 showed wrong numbers (t² for 2t, |t| for t in either control, small numbers cut to zero), 5 showed the same numbers as before. The final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:40 | The reason given for the eigenstate rule assumed what it had to show | [d05112ae](https://github.com/alinademi/quantum-computing-central/commit/d05112aea473128e63e6fa97d4a5ca28af5117b0) |
| P2 | L:22 | The factor −i was missing from the kid rule for a quantum state | [93f3d8fa](https://github.com/alinademi/quantum-computing-central/commit/93f3d8fa7eac0248b7741108993f0d3095ba8dfb) |
| P2 | L:20, 22, 32 | e and e to an imaginary power were used and never explained; the student example had no steps | [93f3d8fa](https://github.com/alinademi/quantum-computing-central/commit/93f3d8fa7eac0248b7741108993f0d3095ba8dfb) |
| P2 | T | The tests missed 4 wrong labs | [a1e5d9f3](https://github.com/alinademi/quantum-computing-central/commit/a1e5d9f37b7ac2bfc21080a7406406c837280d92) |
| P3 | L:28 | "A value at the starting time" is enough only for first-order rules, the only kind on this page; now said | [93f3d8fa](https://github.com/alinademi/quantum-computing-central/commit/93f3d8fa7eac0248b7741108993f0d3095ba8dfb) |
| P3 | S:39 | The hint "Ht has angle in radians" was hard to read | [a1e5d9f3](https://github.com/alinademi/quantum-computing-central/commit/a1e5d9f37b7ac2bfc21080a7406406c837280d92) |

Left as it is: the Zwiebach reading link opens at Section 2.2; the solution for fixed H is in Section 2.3, three pages on, and the page names both.

## Changed claims, 2026-12-25, revision 0ddd307a9df410330fb9bfc4aa012e5f4493f8ea

The kid level states the rule with −i times H in place of k, says that e is the number for which the rate of e^t is e^t, and that e^(−iEt) has size 1 and turns by the angle Et (clockwise for positive Et): P1, P3. The student level quotes e^(−iθ) = cos θ − i sin θ and works out the bit-flip example from the two eigenvectors: P3. The engineer level derives the eigenstate rule from coordinates in an eigenbasis: P2.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [bf7a139c](https://github.com/alinademi/quantum-computing-central/commit/bf7a139c62ccd33727340b371f54ffb608ad182d).

P2: "fixed number k" stood after the claim it limits, the kid level did not say that a changing table breaks the recipe, and the student level used a basis of eigenvectors without saying why there is one (lines 20, 22, 32). P3: "Hamiltonian" in the answer, radians, the reason for the rate of e^(kt), the product rule (lines 3, 22, 30, 40). Compared with the matrix-functions lesson: both need a fixed Hermitian H, a lone system and ħ = 1, and e^(iθX) = cos θ I + i sin θ X there is e^(−itX) = cos t I − i sin t X here with θ = −t.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ode-L1 | A Hermitian table has a full set of perpendicular directions and scales along each by a real number (lines 22, 32) | PROVEN | Spectral theorem, as in P2 |
| ode-L2 | The rate of e^(kt) is k e^(kt), also for complex k (lines 20, 30) | PROVEN | Chain rule for real k; for k = a + ib differentiate e^(at)(cos bt + i sin bt) |
| ode-L3 | If the table changes with time the recipe need not work (line 22) | PROVEN | The page's own H(t) = tX, P3 |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [c8fdb0b8](https://github.com/alinademi/quantum-computing-central/commit/c8fdb0b87f77ba4a15d9a6767827bf6d16fd5183), [6f2de017](https://github.com/alinademi/quantum-computing-central/commit/6f2de017e5f6f84aa5fedc01e18bf43fb9be3c11), [8be8a117](https://github.com/alinademi/quantum-computing-central/commit/8be8a117f9d0f6e95dceb83ee3eecebfdc04dd2d).

P2: ħ was never named (lines 3, 22, 32, 38, and the lab label). P2: no test read the 30-character limit.

The final run changed the lab file in 77 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 72. The 5 that no test sees change nothing a reader can get: two swapped products, two `<=` for `<` (at an imaginary part of 0, which prints + both ways, and at exactly 5·10⁻⁹), and an absolute value that is used only to ask whether the number prints as 0. The run does not cover faults of other kinds, such as two changes at once.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ode-M1 | ħ is the reduced Planck constant, a fixed number of nature, and the units are chosen so that it is 1 (lines 3, 22, 32, 38) | SOURCE-VERIFIED | Aaronson, qclec 25.2, PDF p. 209: the full equation has ħ, which converts between units of time and energy, and it can be set to 1. He calls ħ Planck's constant; NIST: the name "reduced Planck constant", the symbol ħ and an exact value. The relation ħ = h/2π: Goldstein, Bohmian Mechanics, section 4: "Planck’s constant divided by 2π" |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 150 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
