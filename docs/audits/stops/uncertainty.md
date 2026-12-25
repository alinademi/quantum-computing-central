# uncertainty: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md), rows U01 to U07. It was read only after the attack and the lab run below.

L = `src/content/stops/uncertainty.mdx`, S = `src/lib/sims/uncertainty.ts`, T = `src/components/tools/TwoSpreads.astro`.

**Scope (curriculum):** derive the Robertson bound for finite-dimensional Hermitian observables; noncommuting observables can share an eigenstate. **Needs:** observables, commutators, expectation-values.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| un-01 | Some pairs, like position and momentum or Z and X, are never both sharp (L2, L3, L18, L28) | Theorem | PROVEN | "Some pairs" is needed: un-08 | Proofs 2 and 4 |
| un-02 | Robertson: ΔA ΔB ≥ ½\|⟨[A,B]⟩\| (L3, L30, L44 to L48) | Theorem; Hermitian matrices, any state | PROVEN | 60,000 random cases in dimension 2 to 4, pure and mixed, with repeated eigenvalues: smallest slack −2e-15, rounding | Proof 1; Zwiebach eqs. 2.14 to 2.26; Wilde eqs. 3.88 to 3.95 |
| un-03 | Myth and L20, L32, L58: Robertson is about separate copies, disturbance is another matter | Meaning | SOURCE-VERIFIED | Heisenberg's microscope is about one particle measured twice; the page does not mix them | BLW p. 1: the relation of Kennard, Weyl and Robertson does not cover that case |
| un-04 | Kid: no nonzero sound at one instant with one exact frequency (L16) | Theorem | PROVEN | "Exact" and "perfectly" are needed, and are there | One frequency means a steady tone without end |
| un-05 | Kid: if one question gets nearly sure answers, the other's must scatter (L18) | Theorem for Z and X | PROVEN | (ΔZ)² + (ΔX)² ≥ 1 | Proof 2 |
| un-06 | \|0⟩: 0 and 1. \|+i⟩ = SH\|0⟩: ⟨Y⟩ = 1, both spreads 1 (L28, L30, L56) | Example | PROVEN | ZX − XZ = 2iY by hand | Direct |
| un-07 | ΔA = 0 exactly for an eigenstate; two zero spreads give [A,B]ψ = 0; 2iY sends no state to 0 (L44, L50) | Theorem | PROVEN | - | Proof 2 |
| un-08 | diag(0, 1, −1) and 0 ⊕ X do not commute and share \|0⟩ (L50) | Counterexample | PROVEN | Products worked out: AB = −BA ≠ 0 | Direct |
| un-09 | The step from \|f⟩, \|g⟩ to the bound (L44) | Derivation, asked for by the Scope | Right, with steps missing | Not on the page: ‖f‖ = ΔA, and why Im⟨f\|g⟩ is the commutator average | F2 |
| un-10 | Shared eigenstate, and a bound of 0, at each level | Coverage | Missing at kid and student level | A student could think the bound is why Z and X are never both sharp. At \|0⟩ it is 0 and says nothing | F1 |
| un-11 | (ΔZ)² = 1 − r_z², ΔZ ΔX ≥ \|r_y\|, sum of squares ≥ 1 for every qubit state (L50 to L56) | Theorem; \|r\| ≤ 1 | PROVEN | 400,000 points of the ball: none below. Mixed states were used, but the relation was only stated for pure ones | Proof 2; F5 |
| un-12 | Δx Δp ≥ ħ/2 for finite spreads; x and p unbounded; [x,p] on a suitable domain; xp and px need not be defined (L56) | Theorem on the real line | PROVEN | ψ = C e^{ix²}/(1+x²): finite spreads, yet xψ′ is not square integrable | Proof 3; Zwiebach eqs. 2.18 and 2.19 |
| un-13 | Measuring Z on \|+⟩ leaves \|0⟩ or \|1⟩, so a later X result is random (L58) | Example, ideal measurement | PROVEN | - | Direct |
| un-14 | Ozawa: error times disturbance has no floor ħ/2; a model with error 0 and finite disturbance (L58) | Reported result; state-dependent rms, theory | SOURCE-VERIFIED, PROVEN | Infinite spread would give 0·∞; the page asks for finite spreads. "Quadrature" had no meaning on the page | Ozawa eqs. 20 to 22 (PDF p. 4); Proof 5; F3 |
| un-15 | Busch, Lahti and Werner: product of device errors ≥ ħ/2 when both calibration errors are finite (L58) | Reported theorem; worst case over calibration states | SOURCE-VERIFIED | Their text needs "both finite" too | BLW eqs. 3 and 4 (PDF p. 3); proof in batch 04, C2 proof 7 |
| un-16 | Which one fits Heisenberg is debated (L58) | State of the debate | SOURCE-VERIFIED | See Later work | Stanford Encyclopedia, Section 6.1 |
| un-17 | Lab: exact numbers, samples, verdicts, texts, Guess (L62 to L65, S, T) | Samples from ideal odds | PROVEN, except texts at rounded numbers | See Lab | F4 |

## Proofs

1. Let f = (A − ⟨A⟩)ψ and g = (B − ⟨B⟩)ψ. A − ⟨A⟩ is Hermitian, so ⟨f\|f⟩ = ⟨(A − ⟨A⟩)²⟩ = ⟨A²⟩ − ⟨A⟩² = (ΔA)², and the same for g. Cauchy and Schwarz: ΔA ΔB ≥ \|⟨f\|g⟩\| ≥ \|Im⟨f\|g⟩\|. Multiply out: ⟨f\|g⟩ = ⟨AB⟩ − ⟨A⟩⟨B⟩. Its conjugate is ⟨g\|f⟩ = ⟨BA⟩ − ⟨A⟩⟨B⟩. Half their difference over i is Im⟨f\|g⟩ = ⟨[A,B]⟩/2i. For a mixed state use the matrices (A − ⟨A⟩)√ρ and (B − ⟨B⟩)√ρ with the inner product tr(F†G); each step is the same. The real part, ½⟨AB + BA⟩ − ⟨A⟩⟨B⟩, gives Schrödinger's stronger form.
2. ΔA = ‖f‖ = 0 exactly when Aψ = ⟨A⟩ψ. If also Bψ = bψ, then [A,B]ψ = (ab − ba)ψ = 0. For Z and X that is 2iYψ = 0, but Y² = I, so ψ = 0. With Pauli squares I, (ΔZ)² = 1 − r_z² and (ΔX)² = 1 − r_x². The sum is 2 − r_z² − r_x² ≥ 1. The product is 1 − r_z² − r_x² + r_z²r_x² ≥ r_y² + r_z²r_x², because \|r\| ≤ 1. So the product of spreads equals \|r_y\| exactly for \|r\| = 1 and r_x r_z = 0.
3. Shift so that both averages are 0. Let xψ and ψ′ be square integrable and ‖ψ‖ = 1. With a cut-off χ(x/R), integrate by parts: 2 Re ∫ χ x ψ* ψ′ = −∫ (χ + (x/R)χ′)\|ψ\|², which goes to −1. So Re⟨xψ\|ψ′⟩ = −1/2 and Im⟨xψ\|pψ⟩ = ħ/2. Cauchy and Schwarz give Δx Δp ≥ ħ/2. No product xp was used. For ψ = C e^{ix²}/(1+x²): xψ and ψ′ fall like 1/\|x\|, so they are square integrable, but xψ′ has size about 2C.
4. Δx > 0 and Δp > 0 for each state by Proof 3. If one spread is infinite, it is not 0, and the other is not 0 either: a wavefunction cannot sit on one point, and an eigenfunction e^{ikx} is not normalizable.
5. Take the model x_b(out) = x_a, p_a(out) = −p_b. The change of positions (x_a, x_b) → (x_a − x_b, x_a) has determinant 1, so a unitary does it. The reading x_b(out) has error 0 for x_a. The disturbance of p_a is the rms of p_a + p_b, which is finite when both momenta have finite spread and average. The product is 0.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/005979fa741c3ea2e0430456b70caf93_MIT8_05F13_Chap_05.pdf#page=3 | Fall 2013, 20 pages | `a23d810eaa01e7ed5fda352d9d3df5596f3e434bdc05bfe4e65e562ecd2b1d00` | pp. 3 to 5, eqs. 2.14 to 2.32 |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=89 | v8, 774 pages | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | PDF pp. 89 and 90, eqs. 3.88 to 3.95 |
| hilgevoord-2016-uncertainty | https://plato.stanford.edu/entries/qt-uncertainty/#MathElab and #ReceDebaErroDistRela | Revision of 12 July 2016 | `7c7aec363d27a88de319184f7cdecb4bc00c31f321e90d388f2c350c169b1aa4` | Sections 2.5 and 6.1. Kennard 1927, Robertson 1929 |
| ozawa-2002-noise | https://arxiv.org/abs/quant-ph/0207121 | v1, 19 July 2002, 6 pages | `f9a8a503763800de2e443b0c99555be0dc9ce735f4473e7146fad148ae0cf148` | Definitions eqs. 7 to 10, model eqs. 20 to 22 |
| busch-2013-disturbance | https://arxiv.org/abs/1306.1565 | v2, 5 pages | `879d3f1848448a6b67bfb92c8301f5779217c206fa261b0f914427f4aff3e8af` | pp. 1 to 3, eqs. 1 to 4 |

No new source.

**Later work.** One web search on 2026-12-25 for the error and disturbance debate up to 2026. It gave the 2013 and 2014 papers of both sides and one entry in the list of accepted papers of Reviews of Modern Physics. The body of that review was not read. Nothing found ends the debate or refutes either theorem.

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. No page was wrong: BLW p. 1 (the scope of Robertson's relation) and p. 3 (eqs. 3 and 4, both errors finite), Ozawa p. 2 (eqs. 7 to 10) and p. 4 (eqs. 20 to 22, Section V), Stanford Section 6.1, Zwiebach pp. 3 to 5, Wilde PDF pp. 89 and 90.

## Lab

- All 181 × 360 = 65,160 whole-degree states, against sin and cos: averages, spreads, product, bound and verdict agree within 1e-9.
- In 12,176 of them the lab said "The product is above the bound" next to two equal rounded numbers, for example 0.02 and 0.02 at tilt 1°, turn 60°. It also printed "ΔX = ≈1" (F4).
- Browser: 12 states times 10, 100 and 400 copies, before and after the fixes, at 1280 px: the ideal column, the copies column and the captions match, 0 console errors. The sliders stop at their ends. There are no text fields.
- Planted errors: `mutall.mjs` made 240 changes in S, one at a time. The first run left 41 unseen, the last run 26. What is left: order of two arguments that gives the same size; `<` against `<=`; the Guess answer found with two tests where one is enough; the sign of a difference that is never negative. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. None changes a number, a text, a verdict, the picture or a draw. An earlier version of this line said that no setting reaches the numbers at `<` against `<=`. That was false: 201 and 399 of 400 copies give averages of 0.005 and 0.995. Tests now hold both.

## Findings

| ID | Severity | What was wrong | Fix |
|---|---|---|---|
| F1 | P2 | Scope: the shared eigenstate, and a bound of 0 that says nothing, were missing at kid and student level | `2077d621` |
| F2 | P2 | Scope "derive": two steps of the derivation were not on the page | `2077d621` |
| F3 | P2 | L58: "quadrature" had no meaning on the page or in its Needs | `2077d621` |
| F4 | P2 | S `verdict`: "above the bound" next to the same number; "= ≈1" | `4cd491ab` |
| F5 | P3 | L50 to L56: used for mixed states, stated for pure ones; the Guess reason named no control and spoke of repeated measurements of one copy | `2077d621`, `4cd491ab` |
| F6 | P2 (tests) | Captions built in T were seen by no test; the notes on noisy batches and the verdicts were tested by their first words | `4cd491ab`, `1c264568` |
| F7 | P2 | Kid: "make many copies of a qubit" reads against the no-cloning lesson; "localized in time" and "single exact frequency" in plain words | `ef53d3f2` |
| F8 | P2 | The starting lab showed the answer to the Guess | `a800882d` |
| F9 | P2 | S `headText`: "ΔZ = 0.02", "is ≈0": now "=" only before exact numbers and "≈" before all others. S `fmt`: ties such as 0.015 now round away from 0 | `108d70aa` |
| F10 | P3 | L20: the order "matters" was said of all states; for \|+i⟩ the odds of both questions are 50/50 in either order | `108d70aa` |

Nothing the earlier audit accepted is refuted in its math. Its rows U02 and U04 did not say that F1 and F2 were missing.

## Not checked

- Screen readers: not run, see #587.
- The curriculum row names "Busch, Lahti and Werner 2014". The lesson links their 2013 paper, which has the theorem. The 2014 review was not read.
- The journal text of Ozawa (Physical Review A 67, 042105) was not compared with the arXiv copy.

## Changed claims, 2026-12-25, revision 60bad7c279e071414c1b7a236b1496ae2028e373

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| un-18 | Kid: each state has a floor for one scatter times the other; for some states it is 0; the order of asking can matter for these two questions; some other such pairs share a state with sure answers | PROVEN | Proof 1; un-08; Z then X on \|0⟩ gives a sure Z result, X then Z does not |
| un-19 | Student: ΔA and ΔB are lengths, their product is at least the size of the inner product, and the floor is the size of its imaginary part | PROVEN | Proof 1 |
| un-20 | Student: the floor is 0 for \|0⟩; Z and X are still never both sharp, since 2iY turns no state into 0 | PROVEN | Proof 2 |
| un-21 | Student: three levels, A with 0, 1, −1, and B that gives 0 on the first level and swaps the others; the first level gives 0 for both | PROVEN | un-08 |
| un-22 | Engineer: (ΔA)² = ⟨f\|f⟩ and Im⟨f\|g⟩ from ⟨f\|g⟩ and its conjugate | PROVEN | Proof 1 |
| un-23 | Engineer: the relation holds for mixed states | PROVEN | Proof 1 |
| un-24 | A light mode's two quadratures behave like position and momentum | SOURCE-VERIFIED | Ozawa, Section V: a = X + iY with [X, Y] = i/2. In these units the floor in question is 1/4 |
| un-25 | Lab: "by less than the rounded numbers show" when both round to the same text | PROVEN | Test over all 65,160 states |
| un-26 | Kid: no sound can sit at one exact moment and also have one exact pitch | PROVEN | A nonzero wave with a single frequency has constant size over all time |
| un-27 | Guess: at \|+i⟩ both spreads are 1 | PROVEN | ⟨Z⟩ = ⟨X⟩ = 0 and Z² = X² = I |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at all 65,160 states. Small errors were planted in the lab code, one at a time, to see if its tests fail.
