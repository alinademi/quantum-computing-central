# state-discrimination: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md), proofs SD1 to SD5. It was read only after the attack and the lab run below.

L = `src/content/stops/state-discrimination.mdx`, S = `src/lib/sims/state-discrimination.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sd-01 | With both priors positive, orthogonal pure states are told apart every time, overlapping ones not; each measurement errs or gives no answer (L3, L6, L18, L20, L30) | Theorem; one copy | PROVEN | Priors 0 and 1 break it; the page excludes them | Proof 1; Watrous PDF pp. 95 to 97 |
| sd-02 | Mixed states with orthogonal supports can be told apart (L6) | Theorem | PROVEN | Random mixed pairs | Measure the projector on one support |
| sd-03 | The same unitary on both keeps the overlap (L6, L30, L54) | Theorem | PROVEN | None found | ⟨Ua\|Ub⟩ = ⟨a\|b⟩ |
| sd-04 | Kid: real arrows, right angle is half a turn on the Bloch sphere; a second reading need not show the start; no perfect copies (L16, L22) | Model | PROVEN | cos γ\|0⟩+sin γ\|1⟩ has Bloch angle 2γ | Direct; no-cloning lesson |
| sd-05 | Kid: allow "not sure" and you are never wrong (L20) | Claim | FALSE as written | Measure 0 or 1 and call "not sure" by a coin: a third answer, still sometimes wrong. It must also name an arrow only when certain | F4 |
| sd-06 | \|0⟩ and \|+⟩: plain 75%, best about 85%, never wrong at most 1 − c, about 29% (L30 to L34) | Example; fair coin | PROVEN | By hand: 3/4, (2+√2)/4, 1 − 1/√2 | Proofs 3 to 5 |
| sd-07 | Helstrom: ½ + ½‖p₀ρ₀ − p₁ρ₁‖₁, reached by the projector on the positive eigenspace; more outcomes or helpers do not help (L40 to L46) | Theorem; any two states, any priors | PROVEN; the page gave no derivation, which the Scope asks for | 1,500 pure pairs in dimension 2 to 4 and 400 mixed pairs in dimension 3 with random POVMs: never above | Proof 2; TQI Theorem 3.4 (PDF p. 136); F1 |
| sd-08 | Pure pair: ½(1+√(1−4p₀p₁c²)); equal priors ½(1+D), D = √(1−c²) (L48 to L54) | Theorem | PROVEN | Own eigenvalue code agrees within 2e-15, priors 0 and 1 too | Proof 3; Clarke et al. eq. 1, p. 2; Barnett and Croke eq. 12, p. 6 |
| sd-09 | Normal form \|0⟩, cos γ\|0⟩+sin γ\|1⟩; best basis at γ/2 ± 45°; R_Y(90° − γ), then a standard measurement (L54) | Theorem; equal priors | PROVEN | γ = 0 and 90° | Proof 4 |
| sd-10 | On a qubit never wrong forces E₀ = a₀\|ψ₁⊥⟩⟨ψ₁⊥\| and E₁ = a₁\|ψ₀⊥⟩⟨ψ₀⊥\|; best a₀ = a₁ = 1/(1+c); P_? = c (L56 to L60) | Theorem; equal priors | PROVEN | Grid of all a₀, a₁ in steps of 0.005 for 21 overlaps: never above 1 − c. Unequal priors give more: p₀ = 0.9, c = 0.5 gives 0.675 > 0.5, so "equal priors" is needed; the page says it | Proof 5; Clarke et al. eq. 2 |
| sd-11 | It is the Ivanovic, Dieks and Peres limit (L62) | History | SOURCE-VERIFIED | None found | Clarke et al., p. 2 |
| sd-12 | n copies have overlap cⁿ, so both optimal measurements improve for 0 < c < 1 (L62) | Theorem | PROVEN for equal priors; the scope was not in the sentence | Prior 0: the best guess is already right every time and does not improve | Proof 6; F3 |
| sd-13 | Lab and Guess 85% (L66 to L69, S) | Ideal odds, samples | PROVEN | See Lab | Lab |

## Proofs

1. If each result k is impossible for one of the two states, then E_kψ₀ = 0 or E_kψ₁ = 0, because ⟨ψ\|E\|ψ⟩ = ‖√E ψ‖². So ⟨ψ₀\|E_k\|ψ₁⟩ = 0 for each k, and the sum is ⟨ψ₀\|ψ₁⟩ = 0. So if c > 0, some result can come from both states.
2. With E₁ = I − E₀ and Γ = p₀ρ₀ − p₁ρ₁ the chance is p₁ + tr(E₀Γ). In an eigenbasis of Γ, tr(E₀Γ) = Σ λ_i e_i with 0 ≤ e_i ≤ 1, so it is at most the sum P of the positive λ_i, reached by the projector on their span. P − N = p₀ − p₁ and P + N = ‖Γ‖₁, so P = (‖Γ‖₁ + p₀ − p₁)/2, and p₁ + P = ½ + ½‖Γ‖₁. A rule with more results, helpers or random choices folds into E₀ = Σ_k Pr(say 0\|k) F_k.
3. In a plane with ψ₀ = (1, 0), ψ₁ = (c, s), s² = 1 − c²: Γ has trace p₀ − p₁ and determinant −p₀p₁s². The eigenvalues have no equal sign, so ‖Γ‖₁ is their difference, √((p₀−p₁)² + 4p₀p₁(1−c²)) = √(1 − 4p₀p₁c²), since (p₀−p₁)² = 1 − 4p₀p₁.
4. A basis at angle t is right with chance ½(cos²t + sin²(γ−t)) = ½ − ½ sin γ sin(2t−γ). The top is ½(1+sin γ) at 2t − γ = −90°. R_Y(θ) turns real vectors by θ/2, so 90° − γ turns γ/2 − 45° to 0. Plain is t = 0: ½(1+sin²γ).
5. E₀ψ₁ = 0 and E₁ψ₀ = 0 as in Proof 1, so on a qubit each effect has rank one along the vector at right angles. Then ⟨ψ₀\|E_?\|ψ₁⟩ = ⟨ψ₀\|ψ₁⟩. Cauchy and Schwarz give q₀q₁ ≥ c² for the two chances of "not sure", so ½(q₀+q₁) ≥ c. With a₀ = a₁ = 1/(1+c): the two projectors have sum with eigenvalues 1 ± c, so E_? has eigenvalues 0 and 2c/(1+c), and each state is named with chance (1−c²)/(1+c) = 1 − c.
6. Inner products of products multiply. ½(1+√(1−c²ⁿ)) and 1 − cⁿ rise strictly with n for 0 < c < 1.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git: no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv:2507.11536v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 95 to 97 (89 to 91) and 347 to 349 (341 to 343), the formula on the last; reader links `#page=95` and `#page=347` |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | Author PDF of the 2018 book | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | PDF pp. 136 and 137 (128 and 129), Theorem 3.4 and proof; the author's errata list (`53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054`) has nothing on it |
| clarke-2001-idp | https://arxiv.org/pdf/quant-ph/0007063 | quant-ph/0007063v1 | `ae63ef99a292b364192b733435b9cbfb7fa617e5243e5edbb00938734901b92e` | p. 2: eq. 1 and the three names; p. 3: eq. 2 and the equal priors |
| barnett-2008-discrimination | https://arxiv.org/pdf/0810.1970 | arXiv:0810.1970v1 | `42d4f08e589dc5fbfb9c984d79569325ac2f65e394e1bd9ac59333782c64cf79` | eq. 12 on p. 6, eqs. 37 to 40 on p. 12 |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. Corrected: eq. 2 of Clarke et al. and its equal priors are on p. 3, not on p. 2.

## Lab

A script with its own closed forms ran all 91 angles with the three measurements: right, wrong and "not sure" agree within 3e-16. In Chromium 9 angles with the three measurements (27 settings) gave the right percents, batches of 400, no wrong shot for "Never wrong", and no console error. The three Guess choices gave the right verdicts. There is no text field.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, conjugate call, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file. At first 71 of 335 changes passed; now 25 of 352. Left: ties and float dust, the order of two factors, the opposite end of the same line at 90° or 0°, a branch for three nonzero chances that no measurement here reaches, and details of the circuit helper that the page does not show. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. Four did change something: two the dot grid, one the number of random draws in a batch, one the sign before the overlap. Tests now hold them (3519382361e2fa9df8cbfc42984bfadd6b398789). One is left that can change a result: at 0°, where both answers have chance 1/2, a random number of exactly 1/2 would give the other answer. Of the rest: none changes a number, a text, a verdict, the picture or a draw.

## Findings

- F1, P2, L46 and L48: the Scope asks to derive the optimum; the page only stated both formulas. Two short steps added in 9192f587fdc28ad6bb612ad43c99bb9e09dfee2f.
- F2, P2, L30 to L34: the worked example used c but never gave its value. Fixed in the same commit.
- F3, P2, L62: false for a prior of 0, where nothing improves; "for equal priors" is now in the sentence. Same commit.
- F4, P3, L20: a third answer alone does not make you never wrong. Fixed in 553ad456da9f4ecf457f15a556ab95e418da9bc2.
- F5, P2, L kid: "Bloch arrows" and "half a turn on the Bloch sphere" need another lesson; the arrows are now explained in plain words. Fixed in fa3f3dd5528d851e483a14b1953f92160c46deed.
- F6, P2, L student: the formula for the best guess had no reason at that level, and "never be wrong" lost the fair coin. Fixed in fa3f3dd5528d851e483a14b1953f92160c46deed.
- F7, P2, S: the starting lab showed the answer to the Guess. Fixed in b8d042d731c251405ded1d32ba30155936ee85f6.
- F8, P3, S and T: "=" stood before rounded numbers, for example "\|ψ₁⟩ = 0.71\|0⟩ + 0.71\|1⟩"; it is "≈" now, and "=" stays at exact values. At 89° the plain 0/1 measurement and the best guess both read ">99.9%"; the text now says that the best one is right more often by less than the numbers show. Fixed in ff5fbfde82de6dea81a3c47c673d6ba3ef95a2dd.

The strongest attack that failed: one-sided never-wrong measurements (a₀ = 1, a₁ = 0). They reach ½(1−c²), at most 1 − c for equal priors.

## Not checked

- Screen reader (#587). Other browsers than Chromium.
- The 1987 and 1988 papers of Ivanovic, Dieks and Peres were not opened; the credit rests on Clarke et al., who cite all three.

## Changed claims, 2026-12-25, revision ff5fbfde82de6dea81a3c47c673d6ba3ef95a2dd

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| sd-14 | The chance to be right is p₁ + tr(E₀Γ); the bound by the positive eigenvalues, reached by the projector; they add up to ½(‖Γ‖₁ + p₀ − p₁) | PROVEN | Proof 2 |
| sd-15 | In a plane that holds both pure states Γ has two eigenvalues with sum p₀ − p₁ and product −p₀p₁(1 − c²) ≤ 0, so ‖Γ‖₁ is their difference | PROVEN | Proof 3 |
| sd-16 | For \|0⟩ and \|+⟩ the overlap is 1/√2, about 0.71 | PROVEN | Direct |
| sd-17 | For equal priors both optimal joint measurements improve with n when 0 < c < 1 | PROVEN | Proof 6 |
| sd-18 | Kid: with "not sure", and an arrow named only when you are certain, you are never wrong but sometimes unsure | PROVEN | Proofs 1 and 5 |
| sd-19 | Student: with c = cos γ each state is 45° − γ/2 from its own basis direction, so the chance is cos²(45° − γ/2) = ½(1 + sin γ) | PROVEN | cos² x = ½(1 + cos 2x); the two basis directions are 90° apart and set evenly around the states |
| sd-20 | Guess: at 45° never wrong names the state with chance 1 − 1/√2, about 29% | PROVEN | Proof 5 |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at every whole degree from 0 to 90 for the three measurements. Small errors were planted in the lab code, one at a time, to see if its tests fail.
