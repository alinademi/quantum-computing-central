# boson-sampling: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, date 2026-12-25. Fixed at 4d58ab66820e87cb53bf1f58dd697e52c716478a. Line numbers are those of `src/content/stops/boson-sampling.mdx` and are the same before and after the fixes. The earlier audit is [batch 12](../batch-12.md); this file adds to it.

Goal: break each claim. A row says which attack was tried.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| bs-01 | Description and answer: indistinguishable photons, passive network, probabilities depend on permanents (2, 3) | Definition | PROVEN | Complex Haar unitaries up to 5 modes, bunched outputs too | P2 |
| bs-02 | Myth and truth: interference can change the distribution (5, 6) | Example | PROVEN | Identity network gives no change, so "can" is needed and is there | P1 |
| bs-03 | At a half-reflecting window the photons leave together (16, 24) | Theorem, ideal, lossless | PROVEN | Any 50% splitter phase, not only the real one | P1 |
| bs-04 | Three patterns (2,0), (1,1), (0,2) (22) | Count | PROVEN | Two photons, two modes | Direct |
| bs-05 | Distinguishable split chance 1/2 at 50% (24) | Theorem | PROVEN | Same | P1 |
| bs-06 | ½sin²2θ for each bunched output, cos²2θ for split, cos⁴θ + sin⁴θ if distinguishable (30) | Theorem | PROVEN | 0°, 45°, 90° and a sum test | P1 |
| bs-07 | Sum over all routes, then square; the sum is a permanent (16, 24) | Theorem | PROVEN | Distinct inputs only; line 32 says so | P2 |
| bs-08 | Amplitude Per(U_s)/√(∏ s_j!) with rows repeated by output (32) | Theorem, distinct single-photon inputs | PROVEN | Looked for a wrong factorial, a transpose, a missing square root: 35 random networks, all outputs, error 7 × 10⁻¹⁶ | P2 |
| bs-09 | Exact generic permanent evaluation is #P-hard (24, 32) | Theorem, reported | SOURCE-VERIFIED | "Generic" means over all matrices. Theorem 27 is about 0/1 matrices, and that is enough for hardness over all matrices | Aaronson-Arkhipov Theorem 27 (Valiant), PDF p. 30; for most Gaussian matrices, section 9.1, pp. 76-78 |
| bs-10 | An efficient exact classical sampler collapses the hierarchy (32) | Theorem, reported | SOURCE-VERIFIED | Needs worst-case networks; stated as a sampler for the problem | Aaronson-Arkhipov Theorem 1, Corollary 30 |
| bs-11 | Approximate hardness "in their sufficiently dilute random-interferometer regime (m polynomially larger than n²)" (32, old text) | Theorem, reported | FALSE as a report of the paper | m = n^2.5 is polynomially larger than n², but the paper's proof needs m of order n⁵ log² n | Theorem 35, Theorem 36, proof of Theorem 3; fixed, F1 |
| bs-12 | It "additionally assumes" permanent anticoncentration (32) | Assumption of the 2013 paper | SOURCE-VERIFIED; stale without the 2026 proof | A July 2026 preprint proves it | P4; fixed, F2 |
| bs-13 | m ≫ n² makes collisions unlikely on average; m of order n² gives a constant (32) | Theorem, Haar average | PROVEN | m = n²: 0.594, 0.620, 0.628 for n = 10, 30, 100, limit 1 − 1/e = 0.632 | P3 |
| bs-14 | Dilution alone is not a hardness theorem (32) | Logic | PROVEN | The identity network is dilute and trivial | Direct |
| bs-15 | Clifford and Clifford 2018: O(n·2ⁿ + mn²) (32) | Theorem, reported; arithmetic operations | SOURCE-VERIFIED | Checked that mn² and not m²n | Theorem 1, p. 2 |
| bs-16 | Clifford and Clifford 2024: better average cost when m is proportional to n (32) | Theorem, reported; Haar average | SOURCE-VERIFIED | m = n: O(n · 1.69ⁿ) | v2 Theorems 1 and 5 |
| bs-17 | Bouland et al.: average-case hardness of probabilities at very small additive error, not of sampling (32) | Theorem, reported | SOURCE-VERIFIED | Error e^(−O(n log n)); m ≥ 2.1n; sampler hardness rests on their Conjecture 1 | v2 Theorem 1, p. 5 (formal: Theorem 6, p. 14); Conjecture 1, p. 8 |
| bs-18 | Lim: efficient approximate sampling at fixed uniform loss, averaged over Haar networks (32) | Theorem, reported, preprint | SOURCE-VERIFIED | Degree may depend on the loss; not for a given network | v1 Theorem 1 |
| bs-19 | Gaussian boson sampling uses another input (24) | Definition | PROVEN | Squeezed light, not single photons | Definition |
| bs-20 | Lab numbers, plot, Guess (38-41) | Numeric | PROVEN | All 12 settings and 2,400 draws | Lab check |

## Proofs

**P1. Two photons.** Let the splitter be any 2 × 2 unitary with |U₀₀|² = |U₁₁|² = T, |U₀₁|² = |U₁₀|² = R = 1 − T. Orthogonal columns give U₀₀U₁₁ and U₀₁U₁₀ opposite phases. Split amplitude: U₀₀U₁₁ + U₁₀U₀₁, so the chance is (T − R)². Bunched amplitude: √2 U₀₀U₀₁, chance 2TR each. With T = cos²θ these are cos²2θ and ½sin²2θ, with sum 1. If the photons can be told apart the two ways add as chances: T² + R² split and TR for each bunched output.

**P2. Permanent.** The input ∏ a_i† over n distinct inputs becomes ∏_i Σ_j U_ji b_j†. The coefficient of ∏ (b_j†)^(s_j) is Σ over all ways to give the n inputs to the n output places, each way counted ∏ s_j! times by Per(U_s). So the coefficient is Per(U_s)/∏ s_j!. The state (b†)^s|0⟩ has norm √(∏ s_j!). The amplitude is Per(U_s)/√(∏ s_j!). Checked against direct polynomial expansion for 35 random complex unitaries with (m, n) from (2, 1) to (5, 3) and (4, 4); the chances add to 1.

**P3. Collisions.** Averaged over Haar networks the output state on n photons commutes with all of U(m). The n-photon space is irreducible, so the average is uniform over the C(m+n−1, n) patterns. So the chance of no collision is C(m, n)/C(m+n−1, n) = ∏_(k<n) (m−k)/(m+k). The chance of a collision is at most Σ 2k/m = n(n−1)/m. If m = cn², the product tends to exp(−1/c).

**P4. Anticoncentration.** Checked and written out for the complex case from Koehler and Leung, sections 3.1 to 3.5. G_n has independent complex Gaussian entries with E|g|² = 1. Let C_n be the vector of n permanents of an (n−1) × n such matrix with one column removed.

1. For independent real standard Gaussian vectors X, Y and fixed T, L let F(a, b) = E exp i(XᵀTY + XᵀLb + YᵀLa). Take a second copy (X′, Y′) and rotate each pair by 45°. The exponent of F(a/√2, b/√2) times its conjugate splits in two independent parts, so |F(a/√2, b/√2)|² = F(a, 0)F(0, b). Integrating one Gaussian shows F(a, 0) = F(0, 0)exp(−q(a)) with q quadratic, also for b. So |F(√θ a, √(1−θ) b)| = F(a, 0)^θ F(0, b)^(1−θ). The bars matter: F itself can have a phase.
2. Let φ(z) = E exp(i Re Σ z_j C_j). It is ≥ 0: average over one row. Condition on all but two columns. Then step 1 and Hölder's inequality show that moving all the weight |z₁|² + |z₂|² to one of the two coordinates does not lower φ. Repeat: φ(z) ≤ φ(|z|e₁).
3. The first entry of C_(n+1) is per G_n. Averaging over its first row gives φ_(n+1)(re₁) = E exp(−r²|C_n|²/4). Let Π_n = γ₂⋯γ_n with independent γ_k of law Gamma(k, 1). If E exp(−s|C_n|²) ≤ E exp(−sΠ_n) for all s ≥ 0, then φ_(n+1)(z) is at most the same average for √Π_n times a Gaussian vector g of length n+1. A Gaussian weight has a positive Fourier transform, so E exp(−s|C_(n+1)|²) ≤ E exp(−sΠ_n|g|²) = E exp(−sΠ_(n+1)). Start: n = 1 is an equality. So it holds for all n.
4. |per G_n|² has the law of γ₁|C_n|². So E exp(−s|per G_n|²) ≤ E 1/(1 + sΠ_n) ≤ (1/s)E(1/Π_n) = 1/(s(n−1)!), since E(1/γ_k) = 1/(k−1).
5. Markov with s = 1/(ε²n!): P(|per G_n| ≤ ε√n!) ≤ e·n·ε². Taking ε = √(δ/(en)) gives the 2013 conjecture with a polynomial p(n, 1/δ) = √(en/δ), up to any constant for a strict bound.

Random test: 20,000 matrices for each n = 2 to 7; the bound in 5 and the comparison in 4 hold within the noise. This removes one of the two assumptions. Average-case hardness of Gaussian permanents stays a conjecture. The paper is a preprint with one version and no peer review; a preprint of 24 December 2026 (arXiv:2612.40968v1, p. 6) lists anticoncentration as a conjecture and says on the same page that a proof "has recently been reported".

## Lab check

All 12 settings read from the page in a browser against P1: largest difference 3.0 × 10⁻⁷, from rounding to six digits. Zeros at 0°, 45° and 90° are exact. 200 draws per setting stay within 5 standard deviations, and outputs with chance 0 never came up. The plot is computed from the same formula at 91 angles and the marker sits on the chosen one. Guess: 0, right. Values that are not in the menus cannot be chosen. Typing in the menus works from the keyboard. No console errors. At 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no overflow and no automated accessibility violations.

## Findings

- **F1, P2.** Line 32 gave the 2013 hardness proof a wider range of m than it has. Theorem 36 needs m ≥ (n⁵/δ)log²(n/δ), and the proof of Theorem 3 sets m to a constant times that. The authors write that they "strongly believe" order n² would do. Fixed in 4bda12582bada0165ff51bcd53cb4aacb814297f. The batch 12 audit noted that the bound is stronger than n² but kept the loose wording.
- **F2, P2.** Line 32 left anticoncentration as a plain assumption. Fixed in 4d58ab66820e87cb53bf1f58dd697e52c716478a.
- **P3, fixed in `f815e89c77a4899a1647b64123bcc22a0b32a949`.** The status line starts the second sentence with a small letter. The lab badge could add "Ideal probabilities", since most readouts are exact odds. The curriculum row says output odds are permanents; they are squared permanents over factorials, as the lesson says.

A note on F1: the wider range may well be true. The relative entropy of a truncated Haar matrix from a Gaussian one, computed from its density, is close to (n²/m)²/4 for n = 4, 10 and 30. That is a numerical remark, not a proof, and the lesson does not use it.

## Changed claims, 2026-12-25, revision 4d58ab66820e87cb53bf1f58dd697e52c716478a

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bs-c1 | Approximate hardness for Haar networks assumes average-case Gaussian permanent hardness and anticoncentration | SOURCE-VERIFIED | Aaronson-Arkhipov Theorems 3 and 7, Conjectures 5 and 6, Fig. 2 |
| bs-c2 | The 2013 proof takes m of order n⁵ log² n at fixed error; the authors expect order n² to be enough | SOURCE-VERIFIED | Proof of Theorem 3 (section 5.2), remark after Theorem 35, "Number of modes m" in section 6 |
| bs-c3 | Koehler and Leung (July 2026 preprint) give a proof of anticoncentration; average-case hardness is still a conjecture | PROVEN (first part), SOURCE-VERIFIED (second) | P4; for the open part arXiv:2411.04566v2, PDF p. 6 (printed 4) ("This still falls short of proving PGC", the permanent-of-Gaussians conjecture), and arXiv:2612.40968v1, p. 6 (hardness of the multiplicative estimate remains a conjecture) |

## Source manifest

Read on 2026-12-25, HTTP 200, logged out, arXiv. Copies stay outside Git; fetch them again from the URL. SHA-256 is of the PDF.

| Key | URL | Version | SHA-256 | Places |
|---|---|---|---|---|
| aaronson-2013-linear-optics | https://arxiv.org/pdf/1011.3245 | v1 | 44d4f6f833b4ae8d08cc3fac41c33a98706ec46ec81d07ded66bc4cb99d14828 | Theorems 1, 3, 7, 27, 35, 36, Lemma 42, section 6 |
| koehler-2026-permanent | https://arxiv.org/pdf/2607.20329 | v1, 22 July 2026 | 1497f9cf7fe2c23b8d8032e2120b9a39c7d9701d41c2a3d5835974762f27bf73 | Theorem 1.1, sections 1 to 3 |
| clifford-2017-boson | https://arxiv.org/pdf/1706.01260 | v2, 17 October 2017 | c7db3d91513e410397a4a51acbaa273077a883cc9654479b2bd3d76009820c67 | Theorem 1 |
| clifford-2024-boson | https://arxiv.org/pdf/2005.04214 | v2, 26 May 2020 | d69b306d0a847a3a0b7a6a09c1be1839529aa08aa7b3f01192c2d37d424fa9d9 | Abstract, Theorems 1, 5 |
| bouland-2026-boson | https://arxiv.org/pdf/2312.00286 | v2, 19 March 2025 | 4d46b65898ed3992d95c8988dc8344b37e6af8a798d9f914e2eae72745564202 | pp. 2-5, Theorem 1 (p. 5), Conjecture 1 (p. 8), Theorem 6 (p. 14) |
| lim-2026-loss | https://arxiv.org/pdf/2611.01434 | v1, 1 November 2026 | 148712797e3b1e45da2c0fc9e265be339cf68215946dead4368141e591a00639 | Sections I to IV.A, Theorem 1 |
| harrow-2017-supremacy | https://arxiv.org/pdf/1809.07442 | as served | 7f3b354ebe89a52f0c647bb7bb74a28db929c07d8d4cda7434781f311a3fba38 | Section "Boson sampling" exists |
| hangleiter-2023-sampling | https://arxiv.org/pdf/2206.04079 | v4, 10 March 2023 | 60bc08ffad5d775f2b04d503beeca2067a87a3399a5830a6499b9731eb78785b | Section II.C is "Boson sampling" |

Also opened for newer results: arXiv 2608.19314 and 2604.14323 (first pages). Searched the arXiv listing for boson sampling with hardness, and for permanent with anticoncentration, newest first.

For bs-c3, bodies read on 2026-12-25, not cited in the lesson: https://arxiv.org/pdf/2411.04566v2, 4 September 2025, SHA-256 `74d710e93a3b15998b488c1a4ce79940e8f446eb5da57b8bc40b8acfd00ee75c`; https://arxiv.org/pdf/2612.40968v1, 24 December 2026, SHA-256 `461b28cbb7ec4bb30171f3ac9a13775b5b36bf7d2ac7d22219728af4a3190e05`. Both are preprints.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: bs-09, bs-17, bs-c3 and the note on the preprint of 24 December 2026 under Proofs. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- Lim's and Bouland's proofs were not proved again. They are reported as those papers' results.
- Section 3.5 of Koehler and Leung on the density bound; P4 uses a shorter last step.
- The journal versions of the papers.
- A native screen reader (#587).

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- Curriculum row: "output odds are squared matrix permanents over factorials". PROVEN: the square of the size of the amplitude on line 32.
- Lab: the badge adds "Ideal probabilities", and the status line has no sentence that starts with a small letter.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The anticoncentration proof (P4) was rebuilt by hand for the complex case, with separate exact moments and a separate simulation of 3 to 6 modes with 1 to 4 million samples; it still rests on an unreviewed preprint. Small open points are listed above.

## Changed claims, 2026-12-25, revision f5566ecc5eb8a785a037bb31315d2a575997ab96

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `boson-sampling.test.ts` and, because they use the same code, `algorithms-applications.test.ts`, `batch12-audit.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 48 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 20 changes passed, now 12 do. Of those left, 8 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 4 are the special cases for 0° and 45°, which the general formula also gives, and the tolerance in the guess. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
