# schmidt: adversarial audit

Ticket [#656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 05](../batch-05.md), Group A. It was read after the claim list and the attacks below, except for a short look at its table headers just before the lab run.

L = `src/content/stops/schmidt.mdx`, S = `src/lib/sims/schmidt.ts`, T = `src/components/tools/SchmidtBases.astro`.

**Scope (curriculum):** decompose a finite-dimensional bipartite pure state into orthonormal local bases; count nonzero Schmidt coefficients. **Needs:** partial-trace, svd-polar.

**Setting for every row:** finite dimension, unit states, one copy unless the row says more.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sc-01 | Any pure state of two parts is a sum of matched pairs from orthonormal bases (L2, L3, L30, L38 to L44) | Theorem | PROVEN | 600 random complex states, dimensions 1 to 5 by 1 to 5, any rank, repeated coefficients | Proof 1; Watrous pp. 359 to 362 |
| sc-02 | Myth: "a state is entangled exactly when it has more than one" coefficient (L6) | Theorem; pure state of two parts | FALSE as written | ½(\|00⟩⟨00\| + \|11⟩⟨11\|) is a state and has no Schmidt coefficients | F3 |
| sc-03 | Kid: for any such pair there is a setting on each dial where the answers match each time (L18, L20) | Theorem; ideal tests, general qubit bases | PROVEN, but one dial is not enough for each complex state | \|0⟩(\|0⟩ + i\|1⟩)/√2 with B turned only in the real plane never gives a sure answer | F6 |
| sc-04 | Student: gates give 0.8\|0⟩\|+⟩ + 0.6\|1⟩\|−⟩, amplitudes about 0.57, 0.57, 0.42, −0.42, chances 0.64 and 0.36 (L28, L30) | Example | PROVEN | 0.5657, 0.4243 | Direct |
| sc-05 | Rank 1 is a product; two equal coefficients are the most entangled for two qubits; a basis change on one side keeps the coefficients (L32) | Theorem; pure state | PROVEN | Product of two mixed parts is not in the setting | Proofs 1, 3 |
| sc-06 | No Schmidt form in general for three or more parts | Limit | Missing at each level | \|0⟩ beside a Bell pair | F1; proof 4 |
| sc-07 | r ≤ min(m, n); squares add to 1; coefficients unique up to order; vectors unique up to opposite phases when distinct (L44) | Theorem | PROVEN | Unequal sizes: ρ_A has m − r zeros, ρ_B has n − r | Proofs 1, 2 |
| sc-08 | Repeated λ: "any orthonormal basis of that eigenspace" (L44) | Theorem | PROVEN, but no eigenspace had been named | Random unitary inside the eigenspace: the sum is rebuilt | Proof 2; F4 |
| sc-09 | Both reduced states have the nonzero eigenvalues λ_i² (L46) | Theorem | PROVEN | Complex M: ρ_B = MᵀM* and not M†M | Proof 1 |
| sc-10 | Pair (i, j) has chance \|λ_i\|² if i = j and 0 otherwise (L46) | Theorem | Not defined for i = j > r | 2 × 3 state of rank 1: λ₂ does not exist | F4 |
| sc-11 | λ₁λ₂ = \|det M\| for two qubits; U⊗V keeps λ; equal coefficients mean equal up to U⊗V (L48) | Theorem; pure states of the same spaces | PROVEN | Random complex cases | Proof 3 |
| sc-12 | Example: entropy about 0.94 bits (L50) | Example | PROVEN | 0.94268 | Direct |
| sc-13 | Lab note: "With equal coefficients, as in the Bell pair, every turn of A works, as long as B is turned the same way" (T) | Claim for each state with equal coefficients | FALSE | (\|00⟩ − \|11⟩)/√2: turns a and a give a difference with chance sin²(2a) | F5 |
| sc-14 | Guess choice "A: 0°, B: 0°" (S) | Question | FALSE as a fair choice | The first text on the screen says these are not Schmidt bases | F2 |
| sc-15 | Lab numbers and verdicts (S, T) | Ideal model, real states | PROVEN | See Lab | Lab |

## Proofs

1. Let ψ = Σ_{jk} M_{jk}|j⟩|k⟩ and let |a_i⟩ be an orthonormal eigenbasis of ρ_A = MM† with eigenvalues μ_i. Write ψ = Σ_i |a_i⟩|w_i⟩ with |w_i⟩ = (⟨a_i|⊗I)ψ. Then ⟨w_j|w_i⟩ = ⟨a_i|ρ_A|a_j⟩ = μ_i δ_ij. So w_i = 0 where μ_i = 0, and b_i = w_i/√μ_i is orthonormal for the others. With λ_i = √μ_i, ψ = Σ_{i≤r} λ_i|a_i⟩|b_i⟩ and Σλ_i² = tr ρ_A = 1. The r orthonormal vectors on each side give r ≤ min(m, n). Tracing out A gives ρ_B = Σ λ_i²|b_i⟩⟨b_i|. The zeros number m − r and n − r.
2. From any Schmidt form, ρ_A = Σλ_i²|a_i⟩⟨a_i|, so the λ_i are the roots of the nonzero eigenvalues: unique up to order. Each a_i lies in the eigenspace of λ_i² and b_i = λ_i⁻¹(⟨a_i|⊗I)ψ follows. A one-dimensional eigenspace leaves only a phase, and b_i takes the opposite one. By proof 1 any orthonormal basis of a larger eigenspace works.
3. r = 1 gives a product, and a product has ρ_A of rank 1. U⊗V maps the a_i and b_i to orthonormal sets and keeps λ_i. Equal λ_i: map one pair of completed bases to the other. For 2 × 2, det ρ_A = |det M|² = (λ₁λ₂)². Among two weights the entropy is largest at ½, ½.
4. Let ψ = Σ_i λ_i|a_i⟩|b_i⟩|c_i⟩ with orthonormal sets. Tracing out any two parts leaves Σλ_i²|·_i⟩⟨·_i|, so the three single parts have the same nonzero eigenvalues. |0⟩⊗(|00⟩ + |11⟩)/√2 has 1 for the first part and ½, ½ for the second. So it has no such form.

The script used only Python's standard library, its own eigenvalue solver and seed 656, and none of the lesson's code. Worst gap 1.05e-8, tolerance 1e-7. Proofs A1 to A3 in batch 05 reach the same results another way.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out; some copies were reused from an audit of the same day after a check of the hash. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=359 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 359 to 362 (printed 353 to 356): form, uniqueness, choice of vectors |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=77 | 2018 notes | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | §11.1, p. 77 (PDF = printed) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=170 | Copy of that day | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | §18.3, PDF pp. 170 and 171 (printed 158 and 159) |

No new source. The cited pages were opened a second time the same day. No page was wrong.

## Lab

- 486,000 settings (3 fixed states and 12 random ones, each pair of whole-degree turns) against own cosines: amplitudes and chances agree within 5.6e-16, each verdict is right. After the fixes the texts were swept over the same number of settings: 0 wrong.
- Before the fixes: 9,184 small real amplitudes showed as "0.00", 400 as "1.00" though not 1, and 483,440 rounded chances had no "about" (F6).
- Browser at 1280 px: 63 settings, 100 pairs on 33 of them, New, Show, Clear and the Guess (one wrong and the right choice): 0 mismatches, 0 console errors.
- Pages at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: 0 problems.
- Planted errors: `mutall.mjs` made 371 changes in S, one at a time. The first run (360 changes) left 61 unseen, the last run 48. Each of the 48 was run over the lab settings (three fixed states, 1,860 random ones): no text and no number to 1e-9 changed. They are the order of two arguments, `<` against `<=`, clean-up of rounding dust and tests of the same fact twice.

## Findings

| No | Severity | Place | Why wrong | Fix |
|---|---|---|---|---|
| F1 | P2 | L30, L44 | No word that three or more parts have no such form in general | d972aa95: student and engineer, with the example |
| F2 | P2 | S, Guess | The first readout already ruled out one choice | d972aa95: the choice is now A 45°, B 0°; the reason names both controls |
| F3 | P2 | L6 | True only for a pure state of two parts | d972aa95 |
| F4 | P2 | L44, L46 | "That eigenspace" had no meaning; the chance used λ_i past the rank | d972aa95 |
| F5 | P2 | T, note | False for other states with equal coefficients | d972aa95: now about this Bell pair |
| F6 | P3 | L16, L22, S, T | "Pure state" at kid level; one dial does not reach each basis; "0.00", "1.00" and rounded numbers without "about" | d972aa95; more tests in 19e58e8b and 08ac88bb |
| F7 | P2 | S, Guess | The student text works out the same pair and gives the matching bases, so it answered the Guess | 2bd7d69b: the question is now the pair with the two turns swapped |
| F8 | P3 | S | "about near 1"; an amplitude of 0.9998 shown as 1.00 | c513ffc8, d53f747f |
| F9 | P3 | S, tests | No test fixed where "(very close)" starts | 78c84cec: with A at 0°, B at 39° (1.09%) has no such words, B at 40° (0.76%) has |

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sc-02b | For a pure state of two parts: same coefficients in each local basis, entangled exactly when more than one | PROVEN | Proofs 1, 3 |
| sc-03b | Some pairs need a question that takes two dials on each side | PROVEN | A qubit basis has two angles. For 0.8\|0⟩\|0⟩ + 0.6\|1⟩\|1⟩ with a gate on each side that turns \|0⟩ to (\|0⟩ + i\|1⟩)/√2 the only Schmidt vectors are not real (proof 2) |
| sc-06b | Three or more parts have no such form in general; \|0⟩ beside a Bell pair has 100% against 50%, 50% | PROVEN | Proof 4 |
| sc-08b | Any orthonormal vectors can complete either basis; for a repeated λ any orthonormal basis of the eigenspace of ρ_A for λ² | PROVEN | Proof 2 |
| sc-10b | Chance λ_i² if i = j ≤ r and 0 otherwise | PROVEN | Proof 1: ⟨a_i b_j\|ψ⟩ = λ_i δ_ij for i ≤ r, else 0 |
| sc-13b | This Bell pair: each turn of A works if B is turned the same way | PROVEN | R⊗R keeps \|00⟩ + \|11⟩ for a real rotation R, since RRᵀ = I |
| sc-14b | Guess: the lopsided pair with A at 45° and B at 0° agrees on 98% of pairs | PROVEN | (0.8 + 0.6)/2 = 0.7 and (0.8 − 0.6)/2 = 0.1: 0.49, 0.01, 0.01, 0.49 |

## Not checked

- Screen readers (#587).
- The online link check for all references (weekly job).
- The heavy browser suites for the whole site. Only this lesson's pages and tests ran.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at 519,480 settings, with 0 wrong. The review found that no test fixed where "(very close)" starts; that test was added before this revision.
