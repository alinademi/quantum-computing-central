# qsvt: second audit, trying to refute each claim (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. Lines refer to `src/content/stops/qsvt.mdx` at that commit unless a file is named. The earlier audit is [batch-10](../batch-10.md); it was opened only after the attacks below were done.

**Scope:** polynomials of the singular values of a block-encoded matrix; one frame for search, simulation and linear systems. **Needs:** qubitization (built). Every Scope item is at all three levels.

**Result:** the formulas and the lab survive. Two P2 findings, both fixed.

## Claim ledger

| ID | Exact claim (line) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| q2-01 | "implements admissible polynomial transformations of singular values of block-encoded matrices, using alternating unitary access and phase rotations" (3); same idea at 16, 22 | Theorem, exact block encoding | PROVEN | 300 random complex non-normal blocks, sizes 1 to 3 by 1 to 3, inside 4 to 6 dimensional unitaries, 1 to 7 random phases. Largest error 8.6e-15 against A q(A†A) or q(A†A) | P1; Theorem 17 |
| q2-02 | Myth: "Any nonlinear function of any matrix is automatically efficient" is false (5, 6) | Counterexample | PROVEN | Is there a cheap way out? No: T_d needs d calls | P5 |
| q2-03 | Singular values rescale orthogonal input directions into output directions, and are nonnegative (22, 24) | Definition | PROVEN | Zero, equal and rectangular cases agree with the definition | SVD |
| q2-04 | "Three walk steps with a helper phase between the first two"; T3 at phase zero; −1 at x = 0.5; other phases can be complex (24) | Calculation | PROVEN | Order of the phase checked: W, phase, W, W in time. 4(1/8) − 3(1/2) = −1 | P2 |
| q2-05 | Odd: W p(Σ) V†. Even: V p(Σ) V†, with p(0) on the right kernel (30) | Theorem, input projector first | PROVEN | Rectangular blocks with a kernel, wide and tall, odd and even. No failure | P1; Definition 16 |
| q2-06 | p_φ(x) = T3(x) cos φ − i x sin φ; block diag(p_φ(a), p_φ(b)) (30) | Calculation | PROVEN | 20,000 random x in [−1,1] and φ in [−10,10]: largest error 5e-16 | P2 |
| q2-07 | Real p, degree d, parity d mod 2, \|p\| ≤ 1 on [−1,1]: O(d) uses of U and U† (30) | Theorem | PROVEN | Boundedness and parity are both stated. Neither can be dropped (P5) | P1, P3; Corollary 18 |
| q2-08 | "plus phase reflections and auxiliary controlled access" (30) | Cost and access model | **FALSE as a statement of what is needed**, P2 | The real-part circuit was built with no controlled call to U: largest error 5.3e-15 in 300 cases | P3; Corollary 18 and Lemma 19. Fixed, q2-20 |
| q2-09 | "Odd transformations alternate U and U† in general" (30) | Construction | Incomplete, part of the q2-08 finding | Even ones alternate too. With U in place of U† every one of the square random blocks failed, odd and even; smallest error 0.12 | Definition 15. Fixed, q2-20 |
| q2-10 | Bounded polynomial near c/(κx) on [1/κ,1] within ε, degree O(κ log(κ/ε)), κ ≥ 2, 0 < ε < 1/2 (30) | Upper bound | PROVEN | Built one for κ = 2, 5, 20 and ε = 0.4, 0.01, 1e-5: bounded by 0.39, error under ε each time. The published degree O(κ log(1/ε)) is lower, so this is true and not tight | P4; Corollary 69 |
| q2-11 | "use the encoding of A† for the pseudoinverse" (30) | Orientation | PROVEN | Zero singular values: p is odd, so p(0) = 0, as A⁺ needs | A† = VΣW†, so an odd p gives V p(Σ) W† |
| q2-12 | "extracting a normalized inverse state may cost more" (30) | Cost caveat | PROVEN | The success chance is the squared norm of the output | Born rule |
| q2-13 | Hermitian H, α ≥ ‖H‖: degree O(α\|t\| + log(1/ε)) with parity components (30) | Upper bound, 0 < ε < 1 | PROVEN | Small t, and ε near 1 where log(1/ε) goes to 0: still holds (P6) | P6; Theorem 58, Lemma 59 |
| q2-14 | "No generic classical speedup follows without efficient block access and suitable output" (30) | Cost statement | P2: reads as a speedup *by* classical methods, and leaves out dequantization, which the science rules ask for | Chia and others, Theorem 6.2, is a direct classical answer to QSVT | Fixed, q2-21 |
| q2-15 | One round: \|T3(a)\|² = sin²(3 arcsin a); k rounds: \|T_{2k+1}(a)\|²; signs can differ (30) | Identity, 0 ≤ a ≤ 1 | PROVEN | 20,000 random a, k = 0 to 8: largest error 1e-14 | P2 |
| q2-16 | Kid picture (16): amounts weakened, signed entries, "not negative probabilities" | Picture | PROVEN | T3(0.25) = −0.6875, so "a small positive amount into a negative signed entry" is right. The picture says where it breaks | P2 |
| q2-17 | Lab title, intro, badge, not-shown list, readouts, figure (34 to 37; `SpectralCurve.astro`) | Exact simulation | PROVEN | All 240 settings, twice: sim against own formula (4.4e-16), then the page (5.3e-7, its rounding) | Lab check |
| q2-18 | Guess: entry at a = 0.5, input 0, phase 0 is −1 (`qsvt.ts`) | Calculation | PROVEN | Each choice clicked in the page; only −1 is marked right | P2 |
| q2-19 | Learn more: Lin 8.3, Dalzell 10.5, Gilyén and others | Links | SOURCE-VERIFIED | Section numbers opened in the current versions | Manifest |

## Changed claims, 2026-12-25, revision e3ac6b60f3c28703e41a9f35c0aad0d8355363f3

| ID | New claim (30) | Status | Evidence |
|---|---|---|---|
| q2-20 | "d calls in total to the block unitary U and its inverse U†, plus O(d) projector-controlled phase rotations and at most two extra ancillas. The calls to U need no extra control. They alternate U and U† for odd and even d alike; this lab's U is its own inverse." | PROVEN | P3. Corollary 18 (p. 19) with Definition 15 (p. 17) and Lemma 19 (p. 20) |
| q2-21 | "None of this gives a general speedup over classical methods without efficient block access and a suitable output. If U comes from classical data in a QRAM structure, so that it encodes A/‖A‖_F, no speedup exponential in the number of qubits is left for this task. With sampling and query access to A, A† and a unit input vector b, a classical algorithm gives the same kind of access to the transformed vector v within relative error ε. At fixed failure chance its cost is polynomial in the degree, 1/ε, 1/‖v‖ and the log of the dimensions" | SOURCE-VERIFIED (a theorem of a 77-page paper) | Chia and others, arXiv v4, Theorem 6.2, p. 31, and the text on p. 32. Hypotheses there: ‖A‖_F = 1, access to A, A† and b in time O(log), ‖b‖ = 1, p of degree d and parity d, bounded by 1 on [−1,1], ε small enough. The page keeps each one: the bound and parity of p are stated earlier in the same paragraph. The classical cost is polynomial in 1/ε, not log(1/ε), and the page says so |
| q2-22 | "Sparse-matrix encodings are outside that result." | SOURCE-VERIFIED | Same paper, Section 1.1, p. 3: with sparse encodings QSVT can run HHL, which is BQP-complete, "one cannot hope to dequantize all of QSVT" |

## Proofs

**P1. Singular-value transform.** Let A = Π̃UΠ and Av = σu, A†u = σv, s = √(1−σ²) > 0. Put u' = (Uv − σu)/s and v' = (U†u − σv)/s. They are unit vectors, with Π̃u' = 0 and Πv' = 0. Then Uv = σu + su' and Uv' = su − σu', so U maps span(v,v') to span(u,u') by R(σ) = [[σ,s],[s,−σ]], and U† maps back by the same matrix. Phases e^{iφ(2Π−I)} act as diag(e^{iφ}, e^{−iφ}). So an alternating word acts on each pair as one 2 by 2 product, whose corner entry is one polynomial P(σ). It ends at u after an odd number of calls and at v after an even number. That gives W P(Σ) V† and V P(Σ) V†. For σ = 1 the planes are lines and P(1) is the phase. For Av = 0, Uv is orthogonal to the range of Π̃: an odd word gives 0 = P(0), an even word gives P(0) v. Which P can occur, and that every real bounded p of the right parity is the real part of one, is proved in batch-10, part B. I read that proof again, root multiplicities at z = ±1 and the end points included, and found no gap.

**P2. The lab polynomial.** With W = [[x,s],[−s,x]] the first column of W is (x, −s). The phase gives (x e^{−iφ}, −s e^{iφ}). The first row of W² is (2x²−1, 2xs). So the entry is x(2x²−1)e^{−iφ} − 2x(1−x²)e^{iφ} = (4x³−3x)cos φ − i x sin φ. With x = sin θ, T_n(sin θ) = cos(n(π/2 − θ)), and for n = 2k+1 this is (−1)^k sin((2k+1)θ).

**P3. Real part, no controlled U.** U_Φ and U_{−Φ} use the same calls to U and U† in the same places. Only the signs of the phases differ. So |0⟩⟨0|⊗U_Φ + |1⟩⟨1|⊗U_{−Φ} is one word in which the ancilla only picks the sign of each phase. Between |+⟩ and ⟨+| it gives (P + P*)/2 = Re P. Definition 15 has exactly d calls. One ancilla holds the sign, and one carries out the projector phases (Lemma 19). Joining an even and an odd part, as in Hamiltonian simulation, is a different circuit and does use controlled U (Theorems 56 and 58). That is where the old wording is right.

**P4. Bounded inverse polynomial.** Let κ ≥ 2, 0 < ε < 1/2, L = ln(3κ/ε), m = 3/(4κ), K = 4κ√L, S(z) = [erf(K(z+m)) − erf(K(z−m))]/2 and G(z) = (S(0) − S(z))/z. G is entire and odd.
- For real x in [1/κ, 1]: 1 − S(0) ≤ e^{−L} and 0 ≤ S(x) ≤ e^{−L}, so |G(x) − 1/x| ≤ 2κe^{−L}.
- For |x| ≥ 1/(2κ), |G| ≤ 2κ. For |x| < 1/(2κ), |S'| ≤ (K/√π)e^{−L} ≤ κ, because √L e^{−L} ≤ 0.43. So |G| ≤ 2κ on [−1,1].
- Take the ellipse with foci ±1 and short half-axis b = 1/(4κ). There |Im Kz| ≤ √L, and |erf(u+iv)| ≤ 1 + (2/√π)|v|e^{v²}, so |G| ≤ M = 4κ(2 + 2√L e^L). Its parameter is ρ = b + √(1+b²) ≥ 1 + b.
- Cutting the Chebyshev series after degree n leaves an error of at most 2Mρ^{−n}/(ρ−1) ≤ 8κM e^{−0.9n/(4κ)}. This is at most κe^{−L} for some n = O(κ(L + ln M)) = O(κ log(κ/ε)).

Let p be the cut series over 3κ. It is odd, |p| ≤ (2κ + κe^{−L})/(3κ) ≤ 1 on [−1,1], and |p − 1/(3κx)| ≤ e^{−L} ≤ ε on [1/κ,1]. This is a different proof from the one in batch-10, part D.

**P5. Why the conditions matter.** A corner entry of a unitary has size at most 1, so |p| ≤ 1 is needed. After d calls in P1 the entry has the parity of d, so parity is needed. T_d has slope d² at 1, and a word of n calls gives a polynomial of degree at most n bounded by 1, whose slope at 1 is at most n² (Markov). So T_d needs d calls.

**P6. Simulation degree.** e^{−iτx} = J_0(τ) + 2Σ_k (−i)^k J_k(τ) T_k(x), with |J_k(τ)| ≤ (|τ|/2)^k/k! ≤ (e|τ|/(2k))^k. For k ≥ e²|τ|/2 each term is at most e^{−k}, so cutting at n = ⌈e²|τ|/2 + ln(2/ε)⌉ leaves at most 2e^{−n}/(e−1) < ε. The even terms are real and the odd ones imaginary. Each part is at most 1 + ε in size, so divide it by 1 + ε to meet |p| ≤ 1; that adds an error of order ε. For ε ≥ 1/2 and |τ| ≤ 1/2, degree 0 is enough, since |e^{−iτx} − 1| ≤ |τ|. For |τ| > 1/2 the constant ln 2 is O(|τ|). So O(|τ| + log(1/ε)) holds for all 0 < ε < 1, with τ = αt.

## Lab check

- Sim: 5 × 4 × 3 × 4 = 240 settings. First two amplitudes and the norm against the formula in P2: largest error 4.4e-16.
- Page: the same 240 settings set through the four menus, on the shared build of main and again on this branch. Two entries, two amplitudes, the helper-0 chance, the status line and the two marks on the curve were compared. No mismatch.
- The figure draws real and imaginary parts on 0 to 1 and says it is not a probability.
- Hostile input: the page has menus only. The sim rejects 2, −0.5, x, NaN and an unknown input. It reads an empty string as 0, which the page cannot send.

Scripts are kept outside Git. They use plain JavaScript and Python and never take an expected value from the sim: random unitaries from Gram-Schmidt, own 2 by 2 and block products, polynomial coefficients from P ← e^{iφ}(xP + (1−x²)Q), Q ← e^{−iφ}(P − xQ).

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, all HTTP 200, kept outside Git. No license to copy was checked. Fetch the same URL to repeat.

| Key | URL and version | SHA-256 | Places read |
|---|---|---|---|
| gilyen-2019-qsvt | https://arxiv.org/pdf/1806.01838 (v1, 5 June 2018, the only version) | `0326a3de56b10c9805074031a827b1ac4c5ee526c5ad362096adfbacc261c60d` | Definitions 15 and 16, Theorem 17, Corollary 18, Lemma 19 (pp. 17 to 20); Lemma 40, Theorem 41 (pp. 37 to 38); Theorem 56 to Lemma 59 (pp. 49 to 51); Corollary 69 |
| chia-2022-dequantizing | https://arxiv.org/pdf/1910.06151 (v4, 10 July 2023) | `c9f13ef391d1f630d8916e253d358791d98f7cfd75ef26c4eeb44dc4a897f8ae` | Sections 1.1 and 1.2 (pp. 3 to 5); Section 6.1, Theorem 6.2 (pp. 31 to 32) |
| lin-2022-notes | https://arxiv.org/pdf/2201.08309 (v1) | `34e28d251c2e1104d4c733deac4beeb1a6aeac656c3520484eaeff6b49162564` | Contents and the heading of Section 8.3 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011 (v2, 5 August 2025) | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | Section 10.5 (pp. 217 to 218) |

Errata search: the arXiv page of Gilyén and others shows one version. One web search for corrections to Corollary 18 found none. This does not show that none exists. Chia v4 is a "minor correction to regression result", not to Theorem 6.2.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

| Severity | Where | What was wrong | Fix |
|---|---|---|---|
| P2 | line 30 | Said the real-polynomial circuit needs "auxiliary controlled access". It needs no controlled call to U. Also said only odd transforms alternate U and U† | `0faddefe825be4404348c8bbda9a48bff4ce0b47` |
| P2 | line 30 | "No generic classical speedup" says the opposite of what is meant, and dequantization was missing | `a8fa5644d9eaafb53cad45f42b4a5a402f3a94a2`, `e3ac6b60f3c28703e41a9f35c0aad0d8355363f3` |
| P3 | line 16 | "three signal uses" is jargon for the kid level | Fixed in `6d1e213231e38d56651ca358b9339456e1eb3fdd` |
| P3 | `qsvt.ts` | An empty string is read as 0. The page cannot send it | Listed only |

The first finding reopens a row of batch-10 ("O(d) calls with controlled phase/reflection access"). That row is right for phases. The page text did not say phases.

## Not checked

- Screen readers (#587).
- The proof of Chia and others. It is reported as their result.
- The journal texts of the arXiv papers.
- Whether O(κ log(1/ε)) is the lowest degree. The page does not claim it.

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- Kid (16): "using the bigger operation three times" replaces "three signal uses". PROVEN: q2-04.
- Row q2-08 now says FALSE "as a statement of what is needed", not "as an access statement". The old list was enough, but it asked for more access than Corollary 18 needs.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). Definition 15, Corollaries 18 and 69 and Lemma 19 were read, and the lab's polynomial was derived by hand. Small open points are listed above.

## Changed claims, 2026-12-25, revision f5566ecc5eb8a785a037bb31315d2a575997ab96

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `qsvt.test.ts` and, because they use the same code, `algorithms-simulation.test.ts`, `spectral-audit.test.ts`, `hamiltonian-contracts.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 102 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 50 changes passed (this lab had no test file of its own, so only the others ran), now 23 do. Of those left, 19 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 4 swap two arguments whose order does not matter. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
