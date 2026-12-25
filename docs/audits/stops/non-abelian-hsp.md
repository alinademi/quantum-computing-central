# non-abelian-hsp: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`. Date 2026-12-25. Line numbers refer to `src/content/stops/non-abelian-hsp.mdx` at that commit. Sim `src/lib/sims/non-abelian-hsp.ts`, tool `src/components/tools/GateLab.astro` (shared), tests `src/lib/sims/algorithms-round3-b4.test.ts:105-120`, `hsp-factoring-audit.test.ts:45-58`, `algorithms-fourier.test.ts:60-62`. Earlier audit: [batch 08](../batch-08.md) (read only after the attack below).

**Scope (curriculum row 181):** for general non-abelian HSP few coherent queries suffice, but efficient time is not known in general; links to graph isomorphism and lattices. **Needs:** abelian-hsp (built).

Method: each claim was attacked first (small groups, every subgroup, wrong hypotheses, infinite groups, newer papers), then proved or checked at the source.

## Claim ledger

| ID | Claim (line) | Type and hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| NA1 | "Explore coset states and see why the abelian character shortcut does not generalize." (2) | Description | PROVEN | Is there a case where scalar characters fail? Yes: S3, weak labels equal for all three reflections (NA9). | P2 below |
| NA2 | "few oracle queries suffice, but no general polynomial-time method for extracting the hidden group is known" (3), no group class named | State of knowledge plus query theorem | FALSE as written | Counterexample: Kuperberg (2025 preprint), Corollary 1.3: normal HSP existence in a non-abelian free group F_k has quantum query complexity 2^Θ(n). EHK covers finite G only. | S5; finding F1 |
| NA2' | Same, now "For finite non-abelian groups, ..." (3, commit `c541c57c`) | Finite G, strictly H-periodic oracle | PROVEN (queries); SOURCE-VERIFIED (open time question) | Searched 2025-2026 for a general polynomial-time solver (S6). Only Wang, arXiv:2204.03295v5, claims one; it changes the input access (sorted threshold oracles on the hidden values) and is an unrefereed preprint, so it does not change "no general method is known". | P1; S1; S6 |
| NA3 | Myth claim "proven to need exponentially many quantum queries" (5) | Myth | FALSE for finite groups, as the lesson says | For infinite groups the belief is true in some cases (Kuperberg 2025); the truth line is scoped to finite groups, so it stays correct. | P1; S5 |
| NA4 | Truth "Polynomially many oracle queries suffice in the finite-group setting; implementing the distinguishing measurement efficiently is the hard part." (6) | Finite G | PROVEN (queries); SOURCE-VERIFIED ("hard part": EHK p. 2 and p. 4 say time and post-processing stay open) | m = 4 log₂|G| + 2 queries; checked the key overlap lemma exactly on all 6 subgroups of S3 and 30 of S4. | P1; S1 |
| NA5 | Kid: turning then flipping a triangle may differ from flipping then turning (17) | Group fact | PROVEN | S3 is non-abelian: (01)(012) ≠ (012)(01) as permutations. | direct |
| NA6 | Kid: "try each possible hidden flip. The same chances for the rough clues appear for all three" (17) | Lab fact | PROVEN | All three reflection subgroups give (1/3, 0, 2/3). | P2; lab |
| NA7 | Kid: few questions needed in principle, fast answer open; links to network shape and lattices; picture breaks (17) | Plain-words Scope | PROVEN / SOURCE-VERIFIED | Same as NA4, NA12, NA14. "Few questions" sits in the finite triangle setting. | P1; S2; S3 |
| NA8 | Student: abelian case uses scalar frequencies; oracle constant on left cosets xH; non-commuting groups need matrix representations; "For finite groups, few queries suffice in principle, but no efficient general algorithm is known" (23; "For finite groups" added in `c541c57c`) | Definitions, state of knowledge | PROVEN / SOURCE-VERIFIED | Old text had no group class: same counterexample as NA2. | F1 |
| NA9 | Student and engineer: weak Fourier sampling of a uniform coset state gives P(ρ) = d_ρ Σ_{h∈H} χ_ρ(h)/|G|; reflections give trivial 1/3, sign 0, standard 2/3; identity gives 1/6, 1/6, 2/3 (25, 31) | Theorem, finite G, any H | PROVEN | Exact rational check on every subgroup of S3 and S4 by building each coset and the isotypic projector (d/|G|) Σ χ(g) L(g) from a character table checked by orthogonality. 0 mismatches. | P2; script hsp.py |
| NA10 | "This is a limitation of weak sampling, not a lower bound for every measurement." (31) | Scope remark | PROVEN | EHK measurement separates the three reflections: for K = ⟨r'⟩ ≠ H, ⟨P_K⟩ = 1/2 per copy (exact check), so m copies separate. | P1 |
| NA11 | GI promise (hidden matching involution vs trivial): polynomially many single-coset measurements insufficient; joint measurement on Ω(n log n) coset states needed for non-negligible information, n vertices (25) | Reported research theorem | SOURCE-VERIFIED | Checked the model: MR 2005 Theorem 1 (PDF p. 3) with k = 1 gives TV n^(−Ω(n)) whp, so a polynomial number of independent single-register runs gives poly · n^(−Ω(n)). Model is K = S_n ≀ Z₂, m random in the class {((α, α⁻¹), 1)} (Section 5). Lesson keeps both hypotheses. My own weak-sampling check in that group: TV = Σ_ρ d_ρ³ /(2 (n!)²), e.g. 7.0e-10 at n = 18. | S3; S4 |
| NA12 | Graph isomorphism reduces to a symmetric-group HSP (25, 33) | Reduction | SOURCE-VERIFIED | MRS Section 7 (rigid graphs, S_2n, H = {1, m}); Childs and van Dam 2010, Section VII.A, PDF p. 24. | S4; S7 |
| NA13 | "some lattice problems reduce to dihedral coset problems" (25); engineer: Regev reduces a sufficiently large polynomial-gap unique-SVP to dihedral coset sampling with appropriate error tolerance (33) | Reported research theorem | SOURCE-VERIFIED | Direction checked: Theorem 1.1, DCP with failure parameter f ⇒ Θ(n^(1/2+2f))-unique-SVP; Corollary 1.2 poly(n). Lesson says "sufficiently large polynomial gap" and "error tolerance": no hypothesis dropped. | S2 |
| NA14 | Dihedral sieve is a special-case approach (25) | Pointer | SOURCE-VERIFIED | Regev p. 2: Kuperberg 2^(O(√log N)) for dihedral only. | S2 |
| NA15 | Oracle f(x) = f(y) iff xH = yH (31) | Definition | PROVEN | Left cosets match EHK p. 1 and MR printed p. 1 (PDF p. 2). | definition |
| NA16 | EHK (1999 preprint): identification "in any finite group G" (added in `c541c57c`) with O(log |G|) queries, bounded error; measurement and post-processing need not be efficient (33) | Theorem, finite G, strictly H-periodic f | PROVEN; SOURCE-VERIFIED | Theorem 1, p. 2: 4 log|G| + 2 calls, success ≥ 1 − 1/|G|. Base: with m = 4 log₂|G| + 2, Lemma 4 gives 1 − 2|G|/2^(m/2) = 1 − 1/|G|, so log₂. | P1; S1 |
| NA17 | "For general nonabelian groups no polynomial-time solver is known" (33) | State of knowledge, 2026-12-25 | SOURCE-VERIFIED (search, not proof) | As NA2'. | S6 |
| NA18 | MRS 2005: exponentially small information from individual coset measurements, fixed-point-free involution promise in S_n, vs trivial (33) | Reported research theorem | SOURCE-VERIFIED | Theorem 8 (von Neumann), p. 12 with its proof up to p. 14, and Theorem 11 (any POVM), p. 15: Theorem 8 bounds ‖P_m − U‖₁ < e^(−δn), with U the uniform distribution on the basis; Theorem 11 bounds ‖P_m − N‖₁ in the same way, with N the natural distribution; both with probability ≥ 1 − e^(−δn). Involutions with n/2 disjoint transpositions are fixed-point free. The trivial subgroup gives exactly N, eq. (3.9), p. 7, which is U for an orthonormal basis, and the Plancherel distribution on labels (p. 11). For the involutions the label distribution is close to it (HRT, cited on p. 12). | S4 |
| NA19 | MR 2005: Ω(n log n) joint-measurement lower bound in the GI coset-state model, wreath product on two n-vertex blocks; does not rule out other query algorithms (33) | Reported research theorem | SOURCE-VERIFIED | Theorem 1, PDF p. 3 (printed 2); Section 5, PDF p. 11 (printed 10). The same PDF p. 3 says that query lower bounds and this bound are different things. | S3 |
| NA20 | "There is no universal quantum-versus-classical time separation." (33) | State of knowledge | SOURCE-VERIFIED with wording P3 | True as "none is proven". It could be read as "it is known that none exists". | S8 |
| NA21 | Lab intro: one of three hidden reflections or the trivial subgroup; coset count and exact weak Fourier probabilities; model "Sampled from ideal model"; notShown (37) | Lab text | PROVEN, with P3 | Readouts match NA9 at every setting. Shots are drawn from the ideal odds, so the badge fits. The page shows probabilities rounded to whole percents, while the intro says "exact". | lab |
| NA22 | Guess: Reflection 0, sign probability; answer "0%"; why text (sim) | Guess | PROVEN | Answer index Math.round(6 · 0) = 0. The sign character is −1 on the reflection, so the two coset terms cancel. | lab |
| NA23 | Tests: four subgroups against independent coset-state projections; exact support; invalid input | Tests | PROVEN | They build cosets from permutations and do not reuse the sim formula. | read |

## Proofs

**P1. Query bound (EHK Theorem 1), finite G.** Query the oracle on m copies of a uniform superposition and measure the values. This leaves |Ψ⟩ = ⊗ᵢ |aᵢH⟩. For K ≤ G, let P_K be the projector onto the span of the K-coset states in each copy, tensored over the m copies. One H-coset meets a K-coset in either 0 or d = |H∩K| elements: if both contain x, the intersection is x(H∩K). So |H|/d K-cosets meet aH, each with overlap d/√(|H||K|), and ⟨aH|P¹_K|aH⟩ = (|H|/d) · d²/(|H||K|) = d/|K|. This is checked exactly for every pair of subgroups and every a in S3 and S4. So ⟨Ψ|P_K|Ψ⟩ = (d/|K|)^m. This is 1 if K ≤ H, and at most 2^(−m) otherwise, since then H∩K is a proper subgroup of K. Test each g by measuring P_⟨g⟩ against its complement (g ∈ H iff ⟨g⟩ ≤ H). Let |Eᵢ⟩ be the error after i tests. A correct "in" outcome does not increase ‖Eᵢ‖. A correct "out" outcome adds at most 2^(−m/2), so ‖E_|G|‖ ≤ |G| 2^(−m/2). The squared norm of |Ψ⟩ − |E⟩ is then at least 1 − 2|G| 2^(−m/2). With m = 4 log₂|G| + 2 this is 1 − 1/|G|. The test uses |G| non-commuting projective measurements. Nothing here says they are efficient. ∎

**P2. Weak Fourier sampling.** For a unitary irrep ρ, the group Fourier transform maps the isotypic block of the regular representation to label ρ. The probability of label ρ on a state with density ϱ is tr(Π_ρ ϱ), where Π_ρ = (d_ρ/|G|) Σ_g conj(χ_ρ(g)) L(g). For ϱ = (1/|G|) Σ_c |cH⟩⟨cH|, we get tr(L(g) |cH⟩⟨cH|) = |cH ∩ g cH|/|H| = [g ∈ cHc⁻¹]. This gives tr(Π_ρ ϱ) = (d_ρ/|G|²) Σ_c Σ_{h∈H} conj(χ_ρ(chc⁻¹)) = d_ρ Σ_{h∈H} χ_ρ(h)/|G|. The last step uses that χ is a class function and that Σ_h χ(h) is real, since H is closed under inverses. S3, transposition t: χ = (1, −1, 0) on (trivial, sign, standard) gives (1·2/6, 1·0/6, 2·2/6) = (1/3, 0, 2/3). H = {e} gives (1/6, 1/6, 4/6). These are the same for all three conjugate subgroups. ∎

## Source manifest

All bodies kept outside Git in `<scratchpad>/papers-644/non-abelian-hsp/`, retrieved 2026-12-25, HTTP 200, logged out. arXiv bodies are under the arXiv license (no redistribution here). Re-fetch from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| S1 ettinger-1999-hsp | https://arxiv.org/pdf/quant-ph/9901034 | v1, 14 Jan 1999 | fb27a12e3268b5d72332b95270fab36a1f6a5f05fceb74b6673ec8a4761ebbd3 | Abstract; p. 2 Theorem 1; pp. 3-4 Lemmas 2-4; p. 4 conclusion (open efficiency) |
| S2 regev-2004-lattice | https://arxiv.org/pdf/cs/0304005 | v1, 1 Apr 2003 | dc9843ac8a7626f175a131da2888e7188c20a7002e5e9d28646f49f2ab92adff | p. 2 Theorem 1.1, DCP and failure parameter, Corollary 1.2; Kuperberg sentence |
| S3 moore-2005-multiregister | https://arxiv.org/pdf/quant-ph/0511149 | v1, 15 Nov 2005 | 29dcb2c663db40d71a4248b054f9023a90ffa2e33f90c69f74e5e145155447ef | PDF p. 3 (printed 2) Theorem 1 and the remark on query complexity; PDF p. 4 (printed 3) eq. (2.1); PDF p. 11 (printed 10) Section 5 (K = S_n ≀ Z₂) |
| S4 moore-2005-strong-fourier | https://arxiv.org/pdf/quant-ph/0501056 | v3, 14 Oct 2005 | 9f654633b9c0839a90902d7536b7f12477a1562b41b2d25e74bc42b5938c1c58 | pp. 2-3 related work; p. 7 eq. (3.9); p. 11 Plancherel distribution, class M_n; p. 12 Theorem 8; p. 15 Theorem 11; pp. 16-17 Section 7 |
| S5 kuperberg-2025-infinite (not cited in the lesson) | https://arxiv.org/pdf/2507.18499 | v1, 24 Jul 2025 (dated 12 Sep 2025 inside), preprint | 1768cbb12a9405f8d95acd1f78b6258f12882ee53405ab901553786bd88892b4 | p. 1 abstract; p. 2 Theorems 1.1-1.2, Corollary 1.3; p. 17 Section 5 |
| S6 search | WebSearch 2026-12-25 for 2025-2026 polynomial-time non-abelian HSP or GI by coset states; Wang https://arxiv.org/pdf/2204.03295 (v5, 4 May 2023), SHA-256 f1bfaedeb147997f846bdbc5e7880bd64130f0bf87fadd8fba3ed27ec4de6fc1 | - | - | Wang Sections III and V: it needs thresholds v_i = h_⌊M/2^i⌋ on sorted oracle values and assumes f sends H to the smallest value. That is not the standard HSP oracle. It is an unrefereed preprint. No other claim found. |
| S7 childs-vandam-2010 | https://arxiv.org/pdf/0812.0380 | arXiv PDF as served | 483f103ba1ee341bd227ec8c04af98f12886dd4f3c1092e03196dc2a5313b2de | Section VII.A (GI as wreath-product HSP; Regev), Section VII.E (query complexity) |

The search covers what was found on 2026-12-25. It is not a proof that no algorithm exists.

S8, for NA20: de Wolf notes, PDF pp. 123-124 (printed 111-112): BQP is inside PSPACE, so a proof that a BQP problem is hard for every classical computer would prove P ≠ PSPACE, which is open. Aaronson notes, PDF pp. 205-206, say the same. Files: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, SHA-256 `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1`; https://www.scottaaronson.com/qclec.pdf, SHA-256 `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f`. Not cited in the lesson.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: NA11, NA12, NA18, NA19 and NA20. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Lab comparison

- Sim against my own exact values (P2): all 4 settings match, p = (1/6, 1/6, 2/3) and (1/3, 0, 2/3), coset counts 6 and 3, subgroup size 1 and 2.
- Browser, http://127.0.0.1:4650/learn/non-abelian-hsp/ (main build, Playwright, 1280 px), script `<scratchpad>/a4-work/lab.mjs`: every option shows 17/17/67 % or 33/0/67 %. Shots at 100, 1000 and 10000 per setting: sign count is 0 for every reflection, and the other counts are within sampling noise. Hostile values ("", "-1", "abc", injected as options) show "This setting could not be calculated." No console errors. The Guess shows the three choices.
- Scripts: `<scratchpad>/a4-work/hsp.py` (SHA-256 fd9dddedb4421b42b1d30e5f45f77ce0c3db902e9685e56f45d285a415831d0b). It runs in plain Python 3.12 with `fractions`. It enumerates S3 and S4, builds all subgroups from pairs of generators, uses the character tables (checked by row orthogonality), and computes the label probabilities coset by coset and the EHK overlaps exactly. It also computes the wreath-product weak-sampling distance.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 (missing hypothesis) | `non-abelian-hsp.mdx:3` answer, `:23` student; `:33` made explicit too | "few oracle queries suffice" with no group class. For infinite groups this is false: Kuperberg 2025, Corollary 1.3 gives 2^Θ(n) quantum queries for normal HSP existence in the non-abelian free group F_k. EHK needs G finite. | `c541c57c` adds "For finite (non-abelian) groups" and "in any finite group G"; `3c1bfc86` trims three words |
| F2 | P3 | `:33` | "There is no universal quantum-versus-classical time separation" can be read as a proof that none exists. Say "No general quantum-versus-classical time separation is proven." | `53cdf379` |
| F3 | P3 | `:37` lab intro | It says "exact weak Fourier probabilities", but the page shows them rounded to whole percents. | `53cdf379` |

Earlier audit (batch 08, NH1-NH8): I agree with all of its rows. It did not consider infinite groups, so it missed F1. F1 rests on new evidence (Kuperberg 2025). No resolved finding is reopened.

## What I did not check

- Full proofs of the MRS and MR theorems (reported research theorems; only the models and statements were checked against the bodies).
- Kuperberg 2025 proofs (used only as a counterexample to an unscoped claim; preprint).
- Native screen reader: #587.

## Changed claims, 2026-12-25, revision 3c1bfc86e5beb4663cf9471db855f7eb560769be

| ID | New text | Status | Evidence |
|---|---|---|---|
| NA2' | answer (3): "For finite non-abelian groups, hidden subgroup algorithms use coset states ...; few oracle queries suffice, but no general polynomial-time method ... is known." | PROVEN / SOURCE-VERIFIED | P1, S1, S6 |
| NA8 | student (23): "For finite groups, few queries suffice in principle, but no efficient general algorithm is known." To stay within the 150-word limit, "frequencies become matrix representations, not scalar characters" became "frequencies become matrix representations" (`3c1bfc86`); the contrast with "scalar frequencies" stays in the first sentence. | PROVEN / SOURCE-VERIFIED | P1, S6 |
| NA16 | engineer (33): "show identification in any finite group G with O(log |G|) oracle queries and bounded error" | PROVEN / SOURCE-VERIFIED | P1, S1 Theorem 1 ("Let G be a finite group") |

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- NA20 (33): "No general quantum-versus-classical time separation is proven." SOURCE-VERIFIED, S8.
- NA21 (37): the lab intro says "ideal weak Fourier probabilities, rounded to whole percents".

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The Fourier chances were worked out by hand, and both cited theorems were read. Small open points are listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `non-abelian-hsp.test.ts` and, because they use the same code, `algorithms-fourier.test.ts`, `algorithms-round3-b4.test.ts`, `gate-lab-contracts.test.ts`, `hsp-factoring-audit.test.ts`. A script changed the lab code in 47 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 18 changes passed (this lab had no test file of its own, so only the others ran), now 8 do. Of those left, 7 are fixed texts that no input changes (labels, hints, the question and its answers, notes) or messages that only a direct call can reach; 1 drops a rounding in the guess, where the number is already whole. Each change left was also run over every menu setting: apart from the fixed notes, the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
