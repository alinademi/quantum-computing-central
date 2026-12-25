# jones-polynomial: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, date 2026-12-25. Fixed at 4d58ab66820e87cb53bf1f58dd697e52c716478a. Line numbers are those of `src/content/stops/jones-polynomial.mdx` and are the same before and after the fixes. The earlier audit is [batch 12](../batch-12.md); this file adds to it.

Goal: break each claim. A row says which attack was tried.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| jp-01 | Description: a small knot-polynomial example with two-strand bracket algebra (2) | Scope | PROVEN | Lab runs nothing else | Lab check |
| jp-02 | Quantum algorithms approximate normalized values by unitary crossings and amplitude estimates; some such problems are BQP-complete (3, 24) | Theorem, reported | SOURCE-VERIFIED | Looked for a dropped condition: root of unity, additive error and plat closure are all in line 32 | AJL Theorems 1.1, 1.2; Aharonov-Arad Theorem 1.1 |
| jp-03 | Myth and truth (5, 6): no efficient exact full polynomial | Complexity | SOURCE-VERIFIED | Exact value at the fifth root is #P-hard, so the claim is not known for any efficient machine; not a proof that it is impossible | Aharonov, Jones and Landau, pp. 2-3; Kuperberg, p. 1; jp-16 |
| jp-04 | Weights give a quantity unchanged by knot moves (16, 22) | Theorem | PROVEN | Move I alone breaks the bracket; the writhe factor repairs it | P1 |
| jp-05 | Crossing B = AI + A⁻¹e, e² = δe, δ = −A² − A⁻² (24, 30) | Definition, A ≠ 0 | PROVEN | Tried the mirror choice Ae + A⁻¹I: it is the negative crossing and gives other values | P1, P2 |
| jp-06 | Closure bracket δu + v (30) | Theorem | PROVEN | δ = 0 (45°), t = 1 (0°, 90°), n even: all hold | P1; state sum over all 2ⁿ smoothings |
| jp-07 | Writhe factor (−A³)⁻ⁿ (30) | Theorem, positive crossings, both strands the same way | PROVEN | Sign and orientation checked from geometry | P1, P2 |
| jp-08 | t = A⁻⁴ (30, readout) | Definition | FALSE for even n | n = 2: phases 0° and 90° both show t = 1, values −2 and 2 | P3; fixed, F2 |
| jp-09 | One crossing closes to an unknot with value 1 (24, Guess) | Example | PROVEN | All seven phases give 1 | P1 with n = 1 |
| jp-10 | The braid sketch shows the n positive crossings that are calculated (36, 38; `BraidEvaluation.astro:19`) | Figure | FALSE | The drawn top strand ran upper left to lower right: a negative crossing. Its value differs from the readout at 8 of 35 settings | P2; fixed, F1 |
| jp-11 | AJL cost polynomial in crossings, strands and inverse additive error (32) | Theorem, reported; t = e^(2πi/k), cost also polynomial in k | SOURCE-VERIFIED | The k dependence is there as "suitable root parameters" (vague, P3) | AJL Theorems 1.1, 1.2, p. 3 |
| jp-12 | Plat scale d^(m/2−1), trace scale d^(m−1) (32) | Theorem, unknot = 1 | PROVEN | Off-by-one test: identity braid gives d^(m/2−1) and d^(m−1), so both ratios are 1 | P4; Kuperberg Theorem 1.1 has the same plat scale with bridge number m/2 |
| jp-13 | Plat problem at e^(2πi/5) is BQP-complete as a promise problem on the magnitude (32) | Theorem, reported | SOURCE-VERIFIED | k = 5 is inside k > 4, k ≠ 6, 10. A magnitude is enough: P5 | Aharonov-Arad Theorem 1.1, Theorem 3.1, footnote 1; Freedman-Larsen-Wang Theorem 2.2 |
| jp-14 | Trace problem at that root is DQC1-complete (32) | Theorem, reported | SOURCE-VERIFIED | Precision |D^(n−1)|/poly(n,m), D = 2cos(6π/5), so |D| = d | Shor-Jordan section 6 and Eq. (11) |
| jp-15 | Lab uses trace closure, not plat (32) | Fact | PROVEN | Read from the code and the state sum | Lab check |
| jp-16 | Exact evaluation at that root is #P-hard (32) | Theorem, reported | SOURCE-VERIFIED | Exact values decide the promise |V| < a or > b | Kuperberg v2 Theorem 1.2 and p. 1 (r = 5 is non-lattice) |
| jp-17 | Hadamard test needs O(1/ε²) shots at fixed confidence (32) | Theorem | PROVEN | Complex value: two runs at ε/√2 each | ±1 outcomes have variance at most 1; Chebyshev |
| jp-18 | "Classical exhaustive bracket expansion is exponential in crossings" (32, old text) | Cost | PROVEN for that method, but a weak baseline | The lab itself is linear in n | P6; fixed, F3 |
| jp-19 | No unconditional separation is known (32) | Open question | SOURCE-VERIFIED | BQP ≠ BPP would imply P ≠ PSPACE, which is open | de Wolf notes, PDF pp. 123-124; Aaronson notes, PDF pp. 205-206 |
| jp-20 | 104-crossing run on H2-2: 16 qubits, 340 two-qubit gates, 4,000 shots per circuit (32) | Experiment | SOURCE-VERIFIED; outcome was missing | Relative error was 75%, or 43% with the shot-level method | Laakkonen v2 Fig. 6 and p. 6; fixed, F4 |
| jp-21 | A practical crossover is a projection (32) | Reported | SOURCE-VERIFIED | Data stop at 600 crossings; the crossover is put near 2,800 | Laakkonen sections IV.C and IV.D |
| jp-22 | Rounding: six digits, plot labels five, tests 10⁻⁹ (36) | Numeric | PROVEN | Largest error over 35 settings 5.1 × 10⁻¹⁵ | Lab check |
| jp-23 | Two strings joined at the ends make a knot (16) | Picture | PROVEN for odd n | Even n gives a link; the lab says so | Permutation parity |

## Proofs

**P1. Value.** Stacking e on e closes one circle, so e² = δe. Closing I gives two circles, closing e gives one. With one circle set to 1, the bracket of uI + ve is δu + v. Multiplying by B: u′ = Au, v′ = A⁻¹u + (A + A⁻¹δ)v. Since A + A⁻¹δ = −A⁻³, v′ = A⁻¹u − A⁻³v. No step divides by δ. Move II: (AI + A⁻¹e)(A⁻¹I + Ae) = I + (A² + A⁻² + δ)e = I. Move III follows from move II for one smoothing and is trivial for the other. Move I: a positive curl multiplies the bracket by Aδ + A⁻¹ = −A³, a negative one by −A⁻³, and (−A³)^(−w) cancels it. For n = 1 the value is (−A³)/(−A³) = 1.

**P2. The drawing.** Let both strands run down the page. A crossing is positive when turning the top strand's direction counterclockwise by less than 180° reaches the lower strand's direction, that is when over × under > 0 (y up). Old drawing: over = (1, −1), under = (−1, −1), product −2, negative. New drawing: over = (−1, −1), under = (1, −1), product 2, positive. Reversing both strands changes nothing. The A smoothing joins the two regions swept when the top strand turns counterclockwise. For the new drawing these are the top and bottom regions, which gives I, so B = AI + A⁻¹e. For the old one it gives e. So the old picture was the mirror image: for n = 3 a left-handed trefoil, value t⁻¹ + t⁻³ − t⁻⁴, while the readout is t + t³ − t⁴.

**P3. The root.** By P1 the value is a Laurent polynomial in A. Moving A to iA keeps t = A⁻⁴. Write p = the exponent of A. For n = 2 the value is −A⁻² − A⁻¹⁰. All p are 2 mod 4, so the value changes sign. In general each smoothing step changes p by 2 mod 4 and the number of circles by one, and each circle adds 2 mod 4, so all p agree mod 4. At A = 1 against A = i the value of a two-component closure is −2 against 2. So for even n the value needs t^(1/2) = A⁻².

**P4. Scales.** In a unitary path representation E₁E₃…E_(m−1) = d^(m/2)|α⟩⟨α|. The Markov trace T has T(1) = 1 and closure bracket = d^(m−1)T. The plat closure of B is the trace closure of B E₁E₃…E_(m−1), and T(|α⟩⟨α|) = d^(−m). So plat bracket = d^(m−1) d^(m/2) d^(−m)⟨α|ρ(B)|α⟩ = d^(m/2−1)⟨α|ρ(B)|α⟩. The writhe factor has modulus 1. The sign of δ against d only changes a sign.

**P5. Magnitude is enough.** Let C accept with probability p. Add a clean flag, run C, flip the flag if C rejects, undo C. Then ⟨0|U|0⟩ = p ≥ 0. So p ≥ 2/3 against p ≤ 1/3 is a gap in the magnitude. In the other direction a Hadamard test estimates both parts.

**P6. Classical cost.** A product of crossings on m strands is a combination of planar pairings of 2m points. There are Catalan(m) = C(2m, m)/(m + 1) < 4^m of them. One crossing sends each pairing to itself times A plus one pairing times A⁻¹, with a factor δ for a closed circle. So n crossings need O(n · 4^m) coefficient updates, each with poly(m) bookkeeping, and at most 4^m stored numbers. For m = 2 this is the lab.

## Lab check

A separate Python state sum (exact integer polynomials in A, all 2ⁿ smoothings, circles counted by union-find on the closed diagram) gives, in powers of t:

- n = 1: 1
- n = 2: −t^(1/2) − t^(5/2)
- n = 3: t + t³ − t⁴
- n = 4: −t^(3/2) − t^(7/2) + t^(9/2) − t^(11/2)
- n = 5: t² + t⁴ − t⁵ + t⁶ − t⁷

All 35 settings, read from the page in a browser, equal the sim rows. The sim agrees with the state sum of the positive crossing to 5.1 × 10⁻¹⁵ and differs from the state sum of the crossing drawn before at 8 settings, by up to 8. Guess: 1, right. Values that are not in the menus ("", 0, −1, 1e9, "abc") cannot be chosen: the menu stays empty and nothing runs. Typing in the menus works from the keyboard. No console errors. At 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no overflow and no automated accessibility violations.

## Findings

- **F1, P1.** `BraidEvaluation.astro:19` drew negative crossings under the label "positive". Fixed in bfecd059344915564b274083e12e55166a5caa7c. The test computes the sign from the drawn strands; it fails with the old strands. The batch 12 audit accepted the figure after checking parity only.
- **F2, P2.** Line 30 and the readout gave only t = A⁻⁴, so two-component links showed two values at the same t. Fixed in bd0d64215e962c2685b3cca935779c0d6f19b5ca, with a test that failed before.
- **F3, P2.** Line 32 used only exhaustive expansion as the classical method. Fixed in 2985905058fdf787e08768189c50d6cd56c4c642.
- **F4, P2.** Line 32 reported a hardware run without its error. Fixed in 1aa5b31826c403cb5c4628fc58fb450e34e7c793.
- **P3, the first two fixed in `1ff44bb34a48e81b46d7509c22617a0648b8fdb4`.** "(for suitable root parameters)" should say t = e^(2πi/k) with cost polynomial in k. "1 crossings" in the sketch and status. The white gap of a crossing trims the end of the strand above it by a pixel or so; this is left, since the crossing sign stays clear.

## Changed claims, 2026-12-25, revision 4d58ab66820e87cb53bf1f58dd697e52c716478a

| ID | Claim | Status | Evidence |
|---|---|---|---|
| jp-c1 | The sketch draws positive crossings; the top strand runs from lower left to upper right | PROVEN | P2, test |
| jp-c2 | t = A⁻⁴ with t^(1/2) = A⁻²; at n = 2, phases 0° and 90° have t = 1 and values −2 and 2 | PROVEN | P3, test |
| jp-c3 | 2ⁿ terms for exhaustive expansion; at most 4^m coefficients crossing by crossing | PROVEN | P6 |
| jp-c4 | Relative error after mitigation 75%, or 43% with the better of two methods; the fastest classical method timed is a tensor network | SOURCE-VERIFIED | Laakkonen v2 p. 6 and section IV.C ("mpo-proj is the most competitive classical method") |

## Source manifest

Read on 2026-12-25, HTTP 200, logged out, arXiv or author page. Copies stay outside Git; fetch them again from the URL. SHA-256 is of the PDF.

| Key | URL | Version | SHA-256 | Places |
|---|---|---|---|---|
| aharonov-2009-jones | https://arxiv.org/pdf/quant-ph/0511096 | v2, 10 April 2006 | 3ada12b37c1ff689f05918f7b8f72468eb09b6315969c430656ad0bed7dd60d4 | Theorems 1.1-1.3, 3.1, 3.2, Claim 3.8 |
| aharonov-2006-joneshard | https://arxiv.org/pdf/quant-ph/0605181v2 | v2 | e8ed7968ee44ece86324d65e253df68b6687f22a3936eb2110481ee502e32e96 | Theorems 1.1, 3.1, footnote 1 |
| Shor and Jordan | https://arxiv.org/pdf/0707.2831v3 | v3, 1 February 2008 | 2c50fbe6ff4ff27818e0f41332b6edf419c7873dba7affa7540a84901aa5ca95 | Section 6, Eq. (11) |
| kuperberg-2015-jones | https://arxiv.org/pdf/0908.0512v2 | v2, 27 October 2014 | 7dc247b9af28b8110eef5da9fe37b38fd243ac3bfb70e25dda2700c16824b3fe | p. 1, Theorems 1.1, 1.2 |
| laakkonen-2026-jones | https://arxiv.org/pdf/2503.05625 | v2, 28 July 2026 | 4de66680e518a9fc0ad03609b4754bc1cd3f6fdb0d642770161e52acf2a6b24b | Fig. 6, sections II.C, III, IV |
| Freedman, Larsen and Wang | https://arxiv.org/pdf/quant-ph/0001108 | latest | 81da2bc2c9c7a99f9449493854ab1a6114ad2d4d8594e0ab1fcd95b54d94311e | Theorems 2.1, 2.2 |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf | as served | 6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1 | PDF p. 75, sections 16.1, 16.2 |

Searched for errata and newer work: arXiv listings and one web search for 2026 papers on classical or quantum algorithms for the Jones polynomial. Nothing found that changes a claim.

For jp-19: de Wolf notes, PDF pp. 123-124 (printed 111-112): BQP is inside PSPACE, so a proof that a BQP problem is hard for every classical computer would prove P ≠ PSPACE, which is open. Aaronson notes, PDF pp. 205-206, say the same. Files: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, SHA-256 `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1`; https://www.scottaaronson.com/qclec.pdf, SHA-256 `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f`. Not cited in the lesson.

Pages of the other places: Aharonov and Arad, Theorem 1.1 and footnote 1, p. 3, Theorem 3.1, p. 12. Freedman, Larsen and Wang, Theorem 2.2, p. 9. Shor and Jordan, section 6, p. 13, Eq. (11), p. 14. Kuperberg, Theorem 1.2, p. 2. Laakkonen, p. 6, pp. 10-11.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: jp-03, jp-11 and jp-19. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- The density proof of Aharonov and Arad and the compiler of Shor and Jordan were not proved again here. They are reported as those papers' results; batch 12 has a reconstruction.
- The journal versions of the papers.
- A native screen reader (#587).

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- jp-11 (32): "at t = e^(2πi/k) with quantum cost polynomial in braid length, strand count, k and inverse additive error". SOURCE-VERIFIED: AJL Theorems 1.1 and 1.2.
- Lab: one crossing reads "1 crossing" in the sketch and the status. Test added; it failed before.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The values for 1, 2 and 3 crossings were worked out by hand. Small open points are listed above.

## Changed claims, 2026-12-25, revision f5566ecc5eb8a785a037bb31315d2a575997ab96

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `jones-polynomial.test.ts` and, because they use the same code, `algorithms-applications.test.ts`, `algorithms-round3-b4.test.ts`, `algorithms-round4.test.ts`, `batch12-audit.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 84 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 42 changes passed, now 22 do. Of those left, 8 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 9 swap two arguments whose order does not matter; 5 are in the tolerance check of the guess, with the same answer. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
