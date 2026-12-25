# gibbs-sampling: adversarial math audit (#644)

Ticket: [#644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit: `24b414a78cde33798e5032f390fc77b11a477d98`. Date: 2026-12-25. Earlier audit: [batch-10](../batch-10.md) (kept). Verdict: FIX, two P2, both fixed.

Method: every claim was listed and attacked before the earlier audit was opened. Line numbers are for `src/content/stops/gibbs-sampling.mdx` at the audited commit, unless a file is named.

## Claim ledger

| ID | Claim and place | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| G1 | ρ = e^(−βH)/Z, Z = tr e^(−βH), β = 1/(k_B T) ≥ 0, β = 0 is the infinite temperature limit (3, 23, 31) | Definition; finite dimension, Hermitian H | PROVEN | Degenerate levels, β = 0, H = 0: still a unit-trace positive state | Proof 1 |
| G2 | Myth and truth (5, 6): unitary evolution keeps purity; a mixed state needs randomness or discarded degrees of freedom | Theorem; isolated system | PROVEN | Exception hunt: at β → ∞ with one ground state the target is pure. The page's target has finite β, where the state has full rank, so it is mixed for dimension above 1 | Proof 1 |
| G3 | Energies 0 and Δ: weights 1 and e^(−βΔ); 1/(1+e) ≈ 0.269; β = 0 gives equal odds; large βΔ makes excitation rare; a larger gap does so at a smaller β (2, 17, 25) | Worked example | PROVEN | β = 0 with any gap, sign swap, k_B factor | Proof 2 |
| G4 | Energy histograms alone do not describe general quantum states (25) | Counterexample claim | PROVEN | \|+⟩ and I/2 have the same energy odds for H = diag(0, Δ) and are different states | Proof 1 |
| G5 | Lazy chain: swap proposed with probability 1/2, up accepted with e^(−βΔ), down always; Gibbs is stationary (31) | Theorem | PROVEN | β = 0, Δ large, wrong laziness factor; unique for finite βΔ | Proof 2 |
| G6 | From the ground state, p_s = r[1 − ((1−r)/2)^s]/(1+r); total variation distance is \|p_s − p\| (31) | Theorem; s ≥ 0, r = e^(−βΔ) | PROVEN | Compared with exact powers of the 2 by 2 matrix in 80-digit decimals on all 90 settings. At r = 1, s = 0 it needs 0⁰ = 1 (P3) | Proof 2 |
| G7 | "Quantum Metropolis proposes energy changes" (25) and "uses energy-based proposals and coherent accept/reject steps" (35) | Description of Temme et al. | **FALSE, P2** | The proposal is a random unitary C and does not depend on energy. The energy enters only in the accept step. In the source the exact chain needs C and C† equally likely, not an energy rule | Source S1, pp. 2 to 4; finding F1 |
| G8 | Corrected text: a random unitary move, coherent phase estimation, a one-bit measurement that accepts or rejects by the energy change, rejected moves undone | Description | SOURCE-VERIFIED | Checked against S1 p. 3: "only reveals one bit". Exact-energy stationarity also PROVEN | S1; Proof 3 |
| G9 | Classical diagonal Gibbs over N energies can be sampled after computing N weights (33) | Algorithm; explicit energies | PROVEN | Cumulative sums, one uniform draw | Proof 2 |
| G10 | Costs depend on β, norm, access, gap, accuracy; low-temperature preparation can be hard; no universal polynomial-time or speedup guarantee (31, 33) | Qualitative | SOURCE-VERIFIED | S1 p. 4: efficient thermalization for every Hamiltonian "would allow one to solve QMA-complete problems". So "no guarantee" means none is known; a proof of impossibility is not claimed. P3: the complexity assumption is not named | Gap and hardness: S1 p. 4. β, norm, access and accuracy: S2 Theorem I.2, p. 4. No proven speedup: S7. [batch-10](../batch-10.md) (3-SAT Hamiltonian) |
| G11 | Chen, Kastoryano, Gilyén: 2023 preprint, October 2025 revision, Theorems I.1 and I.2, exactly detailed-balanced Lindbladian for noncommuting H (3, 25, 35) | Reported research theorem; β, H finite, jump set closed under adjoint | SOURCE-VERIFIED | Own code, 300 random instances: non-Hermitian and non-normal jumps, complex phases, a repeated level, dimension 2 to 5, β from 0.05 to 3. Largest entry of L(ρ) is 2.7e-15. Three broken versions fail: wrong sign of the coherent term 1.3, no coherent term 0.65, no adjoint 0.40 | S2 p. 4; Check 4; derivation in [batch-10](../batch-10.md) |
| G12 | The implementation uses controlled Hamiltonian simulation and block-encoded jumps; cost depends on β, mixing time and accuracy (35) | Reported | SOURCE-VERIFIED | Theorem I.2 (p. 4): Õ(tβ) simulation time and Õ(t) block-encoding uses for diamond error ε, logs of 1/ε hidden. With t about the mixing time (S2 pp. 1, 5) this is what the page says. "Controlled": pp. 14, 17 and 18 (§III C starts on p. 16, §III D on p. 18) | S2 |
| G13 | A suitable mixing jump set is needed for a unique target from any input; exact stationarity is not exact or fast in finite time (35) | Necessary condition | PROVEN | Counterexample without it: all jumps diagonal in the energy basis leave every diagonal state fixed | Proof 3 |
| G14 | Description, kid level, lab intro, notShown, badges (2, 17, 41) | Lab text | PROVEN | Kid line "try changes and accept them according to energy" is right, unlike G7. Badges match the code: shots are drawn from the ideal odds, the chain is classical | Lab table |
| G15 | Lab row "Total variation distance to Gibbs distribution" (`src/lib/sims/gibbs-sampling.ts:12`) | Numerical readout | **FALSE, P2** | At β = 1, gap 0.25, 16 steps the lab showed 0; the exact value is 2.19461e-16. At β = 0.5, gap 0.25, 16 steps it showed 0; exact is 9.44687e-21. At βΔ = 0.5, 16 steps it showed 1.90131e-12; exact is 1.90133e-12 | Finding F2 |
| G16 | Guess: β = 0, gap 2 gives 50% (sim) | Computed key | PROVEN | 1/(1 + 1) | Browser run |

Scope: thermal state preparation, Metropolis, exact stationary samplers, finite mixing and implementation error are all present at the three levels. Needs are linked.

## Proofs

**Proof 1.** Write H = Σ E_k P_k. Then e^(−βH) = Σ e^(−βE_k) P_k has only positive eigenvalues, so Z > 0 and ρ is a full-rank state with trace 1. For dimension above 1, tr ρ² < 1. For a unitary U, tr[(UρU†)²] = tr ρ², so a pure state stays pure and never equals ρ. A random choice of pure states, or a partial trace over an entangled partner, can give ρ. For H = diag(0, Δ), \|+⟩ and I/2 both give odds 1/2, 1/2, and they differ in the off-diagonal entries.

**Proof 2.** Let r = e^(−βΔ), in (0, 1], and p = r/(1+r) = 1/(1 + e^(βΔ)). This falls strictly with βΔ, and is 1/(1+e) = 0.26894 at βΔ = 1. Mean energy is Δp and purity (1−p)² + p². One lazy step maps the excited probability q to (1−q) r/2 + q/2 = r/2 + λq, with λ = (1−r)/2. The fixed point is q = (r/2)/(1−λ) = r/(1+r) = p. It is the only one because 0 ≤ λ < 1/2. From q = 0, p_s − p = −λ^s p, so p_s = p(1 − λ^s). Total variation distance is ½(\|p_s − p\| + \|(1−p_s) − (1−p)\|) = \|p_s − p\| = pλ^s. For N explicit energies: compute the weights and their running sums, draw u uniform in [0, Z), and take the first index whose running sum exceeds u.

**Proof 3.** Metropolis with exact energies and nondegenerate levels: from level j the move C reaches level i with probability \|C_ij\|². If C and C† are equally likely, q_ij = ½(\|C_ij\|² + \|C_ji\|²) = q_ji. With w_i = e^(−βE_i), q_ij min(1, w_i/w_j) w_j = q_ij min(w_i, w_j) is symmetric in i and j. So detailed balance holds and w/Z is stationary. Random check, 300 unitaries of size 4: residual at most 4e-17 with both C and C†, up to 0.24 with C alone. Necessity of a mixing jump set for G13: if every jump commutes with H and is diagonal, then each filtered jump is a multiple of the jump, B commutes with every diagonal state σ, and AσA† − ½{A†A, σ} = 0 for diagonal A. So every diagonal σ is fixed and the target is not unique.

**Check 4 (G11).** With σ_E = 1/β, the filtered jump is Σ_ν A_ν f̂(ω − ν), where A_ν holds the entries A_ij with E_i − E_j = ν, and f̂² is a normal density of variance 1/β². For γ(ω) = exp(−(βω+1)²/2), the integral of γ f̂ f̂ over ω is a constant times α(ν₁, ν₂) = exp(−(β(ν₁+ν₂)+2)²/16 − β²(ν₁−ν₂)²/8). The script builds, in the energy basis, T_ik = Σ_j A_ij ρ_j A*_kj α(E_i−E_j, E_k−E_j), N_ik = Σ_j A*_ji A_jk α(E_j−E_k, E_j−E_i) and B_ij = (i/2) tanh(β(E_i−E_j)/4) N_ij, sums over {A, A†}, and evaluates L(ρ) = T − ½{N, ρ} − i[B, ρ]. This is a check, not a proof of the theorem.

## Lab comparison

All 90 settings: every row was compared with 80-digit decimals (own code, no import of the sim's formula). Before the fix 4 settings differed, all in the distance row. After it, 0 of 90 differ. In a real browser each of the 90 settings showed the sim's rows, and the 100-shot run and the Guess worked, with no console error. The lab has only menus; the exported functions reject negative, non-integer and out-of-menu values.

## Findings

- **F1, P2, fixed in `fb5e2c020d46b489f1fdff47eabaed3b72e90637` and `430a8b7381382dfff9113b62374d34ce0504892e`.** Lines 25 and 35 called the Metropolis proposals energy-based.
- **F2, P2, fixed in `d83e89b1b71f785f458ef8eea22624855f0ee570`.** The lab showed distance 0 for a chain that has not reached the target. That contradicts the page's own point that finite time is not exact. Cause: subtraction of two near-equal floats, then rounding below 1e-12 to 0. The older test compared with an absolute tolerance of 5e-6, so it could not see it. A new test failed first ('0' against '2.19461e-16') and now passes.
- P3, fixed in `036cb303371f1469e88510d92647af27b7c16107`: G6 needs 0⁰ = 1 at β = 0, s = 0. G10 does not name its complexity assumption. The lab writes "Start: two-level Gibbs mixture" while two rows are for a chain that starts in the ground level (the row label says so).

What the earlier audit accepted and this one refutes: batch-10 passed the "energy-based" wording and the distance row for all 90 settings.

## Source manifest

Copies are outside Git (no redistribution license checked). Fetch again from the URL. All were HTTP 200 on 2026-12-25, logged out.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| S1 temme-2011-metropolis | https://arxiv.org/pdf/0911.3635 | v2, 4 October 2010; Nature 471, 87 (2011) not opened | `1af4ab4dc6b0aff652f64e72c66b67d731471184e24e0add8929e1ee31997376` | pp. 2 to 5; §3; Fig. 1 caption |
| S2 chen-2023-gibbs | https://arxiv.org/pdf/2311.09207v2 | v2, 14 October 2025 (latest); v1 15 November 2023 | `f631f5530824866e2dd2640abcc950cad680e27d8d58e71489a37dd7a2b43841` | pp. 2 to 6; Theorems I.1, I.2; §III C headings |

Both reader links and the pinned v2 abstract page answered 200. Searched for a journal version, erratum or later correction of S1 and S2 on 2026-12-25: none found. The arXiv page of S2 has no journal reference, so "preprint" stands.

S7, for "no speedup is proven": de Wolf notes, PDF pp. 123-124 (printed 111-112): BQP is inside PSPACE, so a proof that a BQP problem is hard for every classical computer would prove P ≠ PSPACE, which is open. Aaronson notes, PDF pp. 205-206, say the same. Files: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, SHA-256 `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1`; https://www.scottaaronson.com/qclec.pdf, SHA-256 `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f`. Not cited in the lesson.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: G10 (two places) and G12. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- The implementation theorem I.2 was read, not proved again.
- The Metropolis-style weight of S2 was not run in Check 4; only the Gaussian weight was.
- The journal text of S1, and screen readers (#587).

## Changed claims, 2026-12-25, revision c3a625ea19520c3a47c30ba25d60137cee9810c4

G8 replaces G7 on lines 25 and 35. The lab distance row (G15) now shows pλ^s with six digits. No source was added.

## Changed claims, 2026-12-25, revision 54310c9107bed03fa2ba28c192bc879dd0aabefc

- G6 (31): the text now says to read 0⁰ as 1 at β = 0, s = 0.
- G10 (33): "unless BQP = QMA, no quantum sampler takes polynomial time for every Hamiltonian and temperature. No general exponential speedup is proven." SOURCE-VERIFIED: S1 v2, p. 4, efficient thermalization for an arbitrary Hamiltonian "would allow one to solve QMA-complete problems in polynomial time". The last sentence is not on that page. Its source is S7.
- Line 35: a rejected move is undone "by repeated measurements, with probability as close to 1 as wanted". SOURCE-VERIFIED: S1 p. 4, "a success probability exponentially close to 1". The old "is undone" was too strong.
- Lab: the start label says that the two chain rows start in the ground level. Test added; it failed before.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The closed form was compared with a separate chain on all 90 settings. Small open points are listed above.

## Changed claims, 2026-12-25, revision f5566ecc5eb8a785a037bb31315d2a575997ab96

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `gibbs-sampling.test.ts` and, because they use the same code, `algorithms-round3-b3.test.ts`, `algorithms-round4.test.ts`, `algorithms-simulation.test.ts`, `batch10-physics-audit.test.ts`, `gate-lab-contracts.test.ts`. A script changed the lab code in 94 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 33 changes passed (this lab had no test file of its own, so only the others ran), now 12 do. Of those left, 11 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 1 reads the ground chance in place of the excited one for the guess, and both are 1/2 at β = 0. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
