# hadamard-test: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). A few of its headline lines were seen in a search before the attack was finished; its text was read only after the attack and the lab run below.

L = `src/content/stops/hadamard-test.mdx`, S = `src/lib/sims/hadamard-test.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ht-01 | The test estimates the real or imaginary part of the expectation of a unitary (L3, L28) | Theorem; normalized state, ideal controlled U | PROVEN | 400 random unitaries, dimension 1 to 4, pure and mixed states | Proof 1 |
| ht-02 | Myth: two settings, sign and relative phase matter (L5, L6) | Theorem | PROVEN | U and −U | Proof 1 |
| ht-03 | Kid: matching parts reinforce, opposing parts cancel; a quarter turn shows another part; four times the trials halve the typical error (L16) | Theorem | PROVEN | None found | Proofs 1 and 3 |
| ht-04 | Average of ±1 is Re z; S† just before the last H gives Im z (L22, L28) | Formula | PROVEN; the student level gave no formula for the chance | With S the sign turns | Proof 1; F1 |
| ht-05 | \|1⟩ with P(90°): overlap i, real test 50/50, imaginary test always 0 (L22) | Example | PROVEN | By hand | Proof 1 |
| ht-06 | An unknown operation alone need not provide its controlled version (L22) | Impossibility | PROVEN; the reason was missing | e^(iα)U acts the same alone and has another z | Proof 2; F1 |
| ht-07 | "about 1/ε² shots for additive error ε at fixed confidence" (L22) | Bound | FALSE as written: the constant depends on the confidence | N = 100, ε = 0.1, z = 0: the estimate misses by more than 0.1 in about 27% of the cases | Proof 3; F2 |
| ht-08 | Variance (1 − E²)/N, cost O(1/ε²), not a lower bound for all algorithms (L28) | Theorem; independent shots | PROVEN | Exact fractions for N = 7, chance 5/8 | Proof 3 |
| ht-09 | Lab note "Each shot estimates one binary value" (S) | Lab text | FALSE: a shot gives a value, the average estimates | By reading | F4 |
| ht-10 | Lab, Guess "100%" (L32 to L34, S) | Exact simulation and samples | PROVEN | See Lab | F3 |

## Proofs

1. H, controlled U and H give ½\|0⟩(I + U)\|ψ⟩ + ½\|1⟩(I − U)\|ψ⟩, so p(0) = ¼(2 + 2Re z) with z = ⟨ψ\|U\|ψ⟩. S† multiplies the \|1⟩ part by −i, so −iU takes the place of U, and Re(−iz) = Im z. S gives Re(iz) = −Im z. A mixture is the average, z = tr(ρU). (I ± U)\|ψ⟩ is a multiple of \|ψ⟩ exactly when \|ψ⟩ is an eigenstate of U, or when the vector is 0, which also means an eigenstate. For the eigenvalue e^(iφ), p(0) = (1 + cos φ)/2 = cos²(φ/2).
2. ρ ↦ UρU† is the same for U and e^(iα)U, so every circuit that uses U only in that way has the same odds for both. Their z differ by e^(iα).
3. For ±1 results with mean E, the variance of one result is 1 − E². Independent shots divide it by N. Hoeffding: the chance of a miss by ε or more is at most 2exp(−Nε²/2), which is at most δ for N ≥ 2ln(2/δ)/ε². For δ = 0.05, 2ln 40 ≈ 7.38.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=75 | PDF of that day | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | PDF p. 75 (printed 67): section 16.1, Eqs. (16.1) to (16.3) |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1#page=3 | v1, the only version listed | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF p. 3 (printed 3): Eq. (1.2), Fig. 2. Only the eigenstate case |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 60 settings, step by step to the end, with 100 shots at the end (5 states; X and Z once each, P with 4 angles; 2 parts). The odds agree with the hand values within the page's rounding, a real 0 is shown as 0%, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 74 changes, 3 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: a gate name in the Guess that still gives an overlap with imaginary part 0, an angle in the Guess that the gate X does not use, and index 0 against 1 for a chance of exactly 1/2.

## Findings

- F1, P2, L22: the student level gave no formula (1 + Re z)/2, no reason why the controlled gate is needed, and did not say what is left of the data after a result, or that an eigenstate stays. Fixed in df0e5dbe6b9322e9461df68d7ecd92b1770d8804.
- F2, P2, L22: ht-07. The page now says that 1/ε² shots make the typical error at most ε, and the engineer level gives Hoeffding's bound with its constant. Fixed in the same commit.
- F3, P2, L22: the text above the lab gave the answer to the Guess. New Guess: \|−⟩, X, imaginary part. Fixed in the same commit.
- F4, P3, S: ht-09. Fixed in the same commit.
- F5, P2, L16: the lab words q0, q1, U, P, Real and Imaginary were not explained for the kid. Fixed in the same commit.
- F6, P3, `docs/references.md`: the Cleve et al. row opened the abstract page and did not say that it covers only eigenstates. Fixed in 7eaacee4844683c28461c742374a85f0a305014e.

The strongest attack that failed: random complex U in dimension 1 to 4 with random pure and mixed data, for both parts and for S in place of S†.

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. The student level says what S† does. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 120 settings (the menu keeps the angle for X and Z, so 60 of them differ), 660 steps, 2400 amplitudes and chances, 240 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 74 changes, 3 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 3 changed a number, a text, the Guess or a draw.

One more finding, P3: ht-18, fixed in d37742d337dece043414c2c507ed9609b33de269.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 15 changes, 1 not seen by the tests. It was run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and it changed no number, text, Guess or draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (37.5% reads 38%), under the heading "ideal probability (rounded)".

## Changed claims, 2026-12-25, revision bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ht-11 | Kid: near 0 can mean nothing in common, or a quarter cycle | PROVEN | z = 0 and z = i both have Re z = 0 |
| ht-12 | \|+⟩ with P(90°): z = (1 + i)/2, chance of 0 is 3/4 in each test | PROVEN | ½(1 + i), and (1 + ½)/2 = 3/4 |
| ht-13 | 1/ε² shots make one standard deviation at most ε | PROVEN | (1 − E²)/N ≤ 1/N |
| ht-14 | N ≥ 2ln(2/δ)/ε² shots miss by ε or more with chance at most δ; about 7.4/ε² for δ = 0.05 | PROVEN | Proof 3 |
| ht-15 | After a result the data lie along (I ± U)\|ψ⟩ in the real test and (I ∓ iU)\|ψ⟩ in the imaginary test, upper sign for 0, and stay only for an eigenstate; there p(0) = cos²(φ/2) in the real test | PROVEN | Proof 1, with −iU in place of U for the imaginary test |
| ht-16 | With the preparation, controlled U and their inverses, amplitude estimation needs O(1/ε) uses at fixed confidence | PROVEN from the bound in the lesson it links to | Brassard et al. bound 2π√(p(1 − p))/M + π²/M² with p = p(0) |
| ht-17 | Guess: \|−⟩, X, imaginary part: chance 50% | PROVEN | X\|−⟩ = −\|−⟩, z = −1 |
| ht-18 | "A result of 0 leaves the data along \|ψ⟩ + U\|ψ⟩", with no word on which test (page at 512084a6f69da0ae0738a66d2544f7d71217c93b) | FALSE for the imaginary test | There it is \|ψ⟩ − iU\|ψ⟩. Replaced by ht-15 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 120 settings of the lab, the data left over in both tests for 600 random gates and states, and the shot counts.
