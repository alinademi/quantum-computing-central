# swap-test: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). A few of its headline lines were seen in a search before the attack was finished; its text was read only after the attack and the lab run below.

L = `src/content/stops/swap-test.mdx`, S = `src/lib/sims/swap-test.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| st-01 | The swap test estimates the squared overlap of two independent pure states (L3, L28) | Theorem; product input, equal dimension | PROVEN | 400 random complex pairs, dimension 1 to 3 | Proof 1 |
| st-02 | Myth: orthogonal states give 0 half the time (L5, L6) | Counterexample | PROVEN; the page nowhere said that one result 1 proves "different" | F = 1 never gives 1 | Proof 1; F1 |
| st-03 | Kid: same shape, one exit; nothing in common, equal chances; twice the share minus one (L16) | Theorem | PROVEN | None found | Proof 1 |
| st-04 | Identical up to global phase gives always 0; a 0 proves nothing (L22) | Theorem | PROVEN | None found | Proof 1 |
| st-05 | Equal Bloch directions 1, opposite 0, perpendicular 1/2 (L22, L28) | Formula | PROVEN; Bloch is not in Needs and was not linked | 140 lab settings and 400 random pairs | Proof 2; F3 |
| st-06 | 2f₀ − 1 is unbiased, standard error √(1 − F²)/√N, can be negative (L22, L28) | Formula; independent runs | PROVEN | Exact fractions for N = 7, chance 5/8 | Proof 3 |
| st-07 | Independent mixed states give tr(ρσ), not generally the Uhlmann fidelity (L28) | Theorem | PROVEN; the page did not say that equal mixed states can give 1 | ρ = σ = I/2 gives p(1) = 1/4 | Proof 4; F2 |
| st-08 | A controlled swap of registers is not always one elementary gate (L30) | Cost | PROVEN by construction | None found | n controlled swaps of single qubits |
| st-09 | Lab, Guess "50%" (L34 to L36, S) | Exact simulation and samples | PROVEN | See Lab | F4 |
| st-10 | Reference row: Buhrman et al., "Section 3" (`docs/references.md`) | Source | FALSE: the test is in section 2 | Opened the body | Manifest; F5 |

## Proofs

1. Write ψ and φ for the states a and b of the page. Before the measurement the state is ½\|0⟩(\|ψφ⟩ + \|φψ⟩) + ½\|1⟩(\|ψφ⟩ − \|φψ⟩). ⟨ψφ\|φψ⟩ = ⟨ψ\|φ⟩⟨φ\|ψ⟩ = F, so the brackets have squared length 2 ± 2F and p(0) = (1 + F)/2. F = 1 exactly for equal states up to a phase (Cauchy-Schwarz), so p(1) > 0 exactly for different ones. k independent runs all give 0 with chance ((1 + F)/2)^k, which grows with F.
2. For ρ = (I + r·σ)/2 and the same with s, tr(ρ_rρ_s) = (1 + r·s)/2. The state cos(θ/2)\|0⟩ + e^(iφ)sin(θ/2)\|1⟩ has direction (sin θ cos φ, sin θ sin φ, cos θ).
3. The ±1 results have mean F and variance 1 − F². Hoeffding as in the Hadamard test: 2ln(2/δ)/ε² runs.
4. ⟨SWAP⟩ = tr(SWAP τ) is linear in the joint input τ, and tr(SWAP(ρ⊗σ)) = Σ ρ_ijσ_ji = tr(ρσ). For the singlet SWAP is −1, so p(0) = 0, while both reduced states are I/2 and tr(ρσ) = 1/2 would give 3/4.
5. After the result 0 the pair is a multiple of \|ψφ⟩ + \|φψ⟩, after 1 of \|ψφ⟩ − \|φψ⟩. If the states are not equal up to a phase, they are linearly independent, and in the basis of these two vectors the coefficient matrix (0, 1; ±1, 0) has rank 2, so the pair is entangled.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| buhrman-2001-fingerprinting | https://arxiv.org/pdf/quant-ph/0102001v1#page=3 | v1, the only version listed | `bbafa38f3b1600ba9b4e9b8b4a08c25dd296c25c7998edb93c1604c07b40015e` | PDF and printed pp. 3 and 4: section 2, Fig. 1, the final state; p. 5: section 4, the chance ((1 + δ²)/2)^k |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=73 | PDF of that day | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | PDF pp. 73 and 74 (printed 65 and 66): section 15.3 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=153 | PDF of that day | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 153 (printed 141): Fig. 16.3 and its analysis; section 16.6 starts on PDF p. 151 |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 140 settings, step by step to the end, with 100 shots at the end. The odds agree with the hand values within the page's rounding, a real 0 is shown as 0%, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 66 changes, 5 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the order of the two states in the squared overlap, which is symmetric, and four in the line that finds the Guess answer (the two wrong choices and a < at a limit that no choice meets).

## Findings

- F1, P2, L6, L16, L22: nowhere did the page say that one result 1 proves the pure states different, or give the chance of only zeros in k runs, or say that the phase of the overlap is not measured. Fixed in c273cbd73d224c607e87338db1ce5a7b1053b186.
- F2, P2, L28: no word on inputs that are not independent, or on equal mixed states that give 1. Fixed in the same commit, and the wording sharpened in 64bc4f0a6c00590353bab61377322e75480145ab.
- F3, P2, L22, L34, S: the Bloch angles of the lab were not explained at the kid and student levels. Fixed in c273cbd73d224c607e87338db1ce5a7b1053b186.
- F4, P2, L6, L16, L22: the text above the lab gave the answer to the Guess. New Guess: \|+⟩ against \|1⟩. Fixed in the same commit.
- F5, P2, `docs/references.md`: st-10, and the de Wolf row opened two pages before the test. Fixed in 7eaacee4844683c28461c742374a85f0a305014e.
- F6, P3, test: a swap of the two states in the lab was not seen. A test now fixes their order. Fixed in 64bc4f0a6c00590353bab61377322e75480145ab and 7fa776b1507021950d5620acdf97ca78a5c85123 (the first of these two misses an import, so its own test fails; the second repairs it).

The earlier audit marks "section 3" of Buhrman et al. as checked at the source. The body says section 2.

The strongest attack that failed: joint inputs that look like equal states qubit by qubit. The singlet breaks the formula only because the inputs are not independent, a condition the page already had.

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. The engineer level calls the states a and b, as the answer, the student level and the lab do (φ is the azimuth there). Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b. The Guess offered 25%, 50%, 75% and 100%, and the text rules out all but 75%, because the two states are neither equal nor orthogonal. The choices are now 62.5%, 75% and about 85% (the value without the square). Changed in a444f9e5624134efe245655e36bb06e5aef05268.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 140 settings, 700 steps, 4760 amplitudes and chances, 280 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 66 changes, 5 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 5 changed a number, a text, the Guess or a draw.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 23 changes, 4 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (37.5% reads 38%), under the heading "ideal probability (rounded)".

## Changed claims, 2026-12-25, revision 512084a6f69da0ae0738a66d2544f7d71217c93b

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| st-11 | One result 1 in an ideal test proves the pure states different; a 0 proves nothing | PROVEN | Proof 1 |
| st-12 | k zeros in a row: ((1 + F)/2)^k; 1/2^k only for F = 0; about 90% for F = 0.98, k = 10 | PROVEN | Proof 1; 0.99¹⁰ ≈ 0.904 |
| st-13 | With \|⟨a\|b⟩\| ≤ c < 1 for unequal states, the error is at most ((1 + c²)/2)^k; without a promise no fixed k is enough | PROVEN | Proof 1; F can be as close to 1 as you like |
| st-14 | \|0⟩ and ½\|0⟩ + (√3/2)\|1⟩: F = 1/4, chance 5/8, polar angle 120° | PROVEN | cos 60° = 1/2 |
| st-15 | The pair is left entangled unless the states were equal | PROVEN | Proof 5 |
| st-16 | Joint input τ: p(0) = (1 + tr(SWAP τ))/2; the singlet always gives 1 | PROVEN | Proof 4 |
| st-17 | ρ = σ = I/2 gives p(1) = 1/4 | PROVEN | tr(I/4) = 1/2 |
| st-18 | The swap test is the Hadamard test with U = SWAP | PROVEN | Same circuit |
| st-19 | Guess: \|+⟩ and \|1⟩: chance 75% | PROVEN | F = 1/2 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 140 settings of the lab, and mixed states. The one-sided bound was checked at the source.
