# iterative-qpe: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the first run of the lab.

L = `src/content/stops/iterative-qpe.mdx`, S = `src/lib/sims/iterative-qpe.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| iq-01 | A phase with t binary digits is read exactly, last digit first, with feedback (L3, L25, L31) | Theorem; eigenstate, ideal gates | PROVEN | Wrong sign of the feedback on 0.375 with 3 bits gives 5 for sure, the right sign gives 3 | Proof 1 |
| iq-02 | Chance of 1 is sin²(π(2^j φ − l/2^(r+1))) (L31) | Formula | PROVEN | Gate by gate run, gap below 1e-12 | Proof 1; lab test |
| iq-03 | 0.375 = 0.011, results in time order 1, 1, 0 (L25) | Example | PROVEN | By hand and by the run | Lab test |
| iq-04 | Same odds as full-register phase estimation, also off the grid (L33) | Theorem | PROVEN; the page gave no reason | Random phases: largest gap 1.3e-15 | Proof 2; F3 |
| iq-05 | The student level does not say that the target is an eigenstate and must stay in it (L23) | Hypothesis | FALSE as a full statement: with another target the digits do not belong to one phase | Superposed targets give the weighted mixture, gap 1.1e-15 | Proof 3; F2 |
| iq-06 | Kitaev's method estimates sine and cosine of powered phases (L25) | Method | SOURCE-VERIFIED; one line only, absent at engineer level, no cost, not marked as a method with a chance to fail | Rebuilt the phase from estimates with errors below 1/8 | Proof 4; F4 |
| iq-07 | Cost: 2^t − 1 uses of controlled U if powers are repeated; saves controls, not evolution time (L5, L6, L33) | Count | PROVEN | 1 + 2 + ... + 2^(t−1) | Arithmetic |
| iq-08 | "The full-register algorithm uses t controls ..., trading width for feedback" (L33) | Comparison | FALSE as written: the iterative version makes that trade | Read the sentence's subject | F5 |
| iq-09 | Guess: phase 0.375, three bits (S) | Exact value | PROVEN, but the student text gives the answer | Read L25 | F1 |
| iq-10 | "After 1 rounds"; no row shows the feedback (S) | Lab text | FALSE grammar; the lab did not show the step that defines the method | Read step 1 | F6 |

## Proofs

1. Let φ = y/2^t and j = t − 1 − r. Then 2^j φ = y/2^(r+1). If the r bits before are right, l = y mod 2^r, so 2^j φ − l/2^(r+1) = (y − l)/2^(r+1), which is y_r/2 plus a whole number. The probe holds phase 0 or 1/2 of a turn, and H reads y_r for sure. Induction on r. For any φ the probe (|0⟩ + e^(iθ)|1⟩)/√2 gives 1 with chance sin²(θ/2).
2. Put δ = φ − y/2^t. If the bits before agree with y, the bit y_r has chance cos²(π 2^j δ). The product over j is Π|(1 + z^(2^j))/2|² with z = e^(2πiδ), which is |2^(−t) Σ_k z^k|² for k from 0 to 2^t − 1. That is the full-register chance of y. Its value at the nearest y is at least 4/π², because |δ| ≤ 2^(−t)/2.
3. U and its powers are diagonal in the eigenbasis, and the probe is measured in every round. For a target Σ c_i|u_i⟩, the final target states are orthogonal for different i, so the chance of y is Σ |c_i|² P_i(y).
4. If each 2^j φ is known within 1/8 of a turn, start from the largest power. Halving the known value of 2^(j+1) φ gives two candidates for 2^j φ, half a turn apart, each with error at most 1/16. The right one is within 1/16 + 1/8 = 3/16 of the estimate, the other at least 5/16 away. After t − 1 halvings of an error of at most 1/8 the error is at most 2^(−(t+2)). Hoeffding: O(log(t/ε)) repeats for each power keep all sine and cosine estimates good with chance at least 1 − ε.

Kimmel, Low and Yoder (robust phase estimation) is not on the page. Version 3 has an erratum on its first page. The page makes no claim that needs it.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| griffiths-1996-semiclassical | https://arxiv.org/pdf/quant-ph/9511007v1#page=2 | v1 | `636b7e09f47d17a44765d98315187fac81b42ebd85b62a33b93fc4e66168f27d` | PDF pp. 2 to 4: measured bits control one-qubit phases in the QFT. New registry row; journal data checked in Crossref: PRL 76, 3228, 1996 |
| dobsicek-2007-iterative | https://arxiv.org/pdf/quant-ph/0610214v3#page=2 | v3 | `e9d2eeefd85e731c6f5aee874f9809dc396a5b0944d173ab6530acbda384d6bd` | PDF p. 2: feedback angle, Eq. (1), 4/π² and 8/π²; p. 1: Kitaev's version is probabilistic (true in general; see iq-15) |
| kitaev-1995-stabilizer | https://arxiv.org/pdf/quant-ph/9511026v1#page=16 | v1 | `27a2f227be46ef262a87f124c90468015ccb618869de937e90581824f3a70adf` | PDF pp. 16 and 17: Eqs. (16) and (17), Lemmas 9 and 10 |
| lin-2022-notes | https://arxiv.org/pdf/2201.08309v1#page=42 | v1 | `34e28d251c2e1104d4c733deac4beeb1a6aeac656c3520484eaeff6b49162564` | PDF p. 42: Section 3.2 |

## Lab

A separate Python script with a sum over the full register drove the comparison with the built page in Chromium: 20 settings, 70 steps, every shown chance within the rounding to whole percents, no console error. Best result for 0.95 with 3 bits is 0, chance 0.577521. Without the turn back, 0.375 with 3 bits gives 3 with chance 0.0732 and 7 with 0.4268.

The old lab file fails 3 of the 6 new tests. One script made 105 single changes in the lab file (condition, operator, index, text, argument); 12 are not seen by the tests. They were run over all 20 settings, 480 more register and phase pairs and 53 draws per step. 11 changed no text, number, zero or draw. One, dropping `Math.round`, moves values by less than 1e-14 and makes no zero positive in any setting; it flips one draw that lies on a boundary. Another script changed each number in the lab file by +1 and by −1, 16 of the 82 changes inside lists, and ran each one over all settings, 70 steps and 70420 draws (0, 1/2 and 1 − 2^−53 among them). 61 changed a text, number, Guess or draw, and the tests saw all 61. The other 21 changed none. For this lab the run also had 540 more register and phase pairs.

## Findings

- F1, P2, L25 and S: the text above the lab answered the Guess. New Guess: phase 0.25 with five bits. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F2, P2, L23: iq-05. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F3, P2, L33: iq-04, the reason is now on the page. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F4, P2, L25: iq-06, now its own paragraph. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F5, P2, L33: iq-08. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F6, P3, S: iq-10, and the size guard let 17 to 20 bits through to another error (not reachable on the page). Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.
- F7, P3, `docs/references.md`: three links opened at page 1. Now at the exact page. Fixed in 275da3dced1ec49e09cc1a9ce23589340fc69b53.

The strongest attack that failed: superposed targets with random weights and off-grid phases, to split the odds from full phase estimation. They agree to 1.1e-15.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows chances as whole percents.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| iq-11 | The reason for exact digits and for the product formula | PROVEN | Proofs 1 and 2 |
| iq-12 | A superposed target gives the mixture weighted by squared overlaps | PROVEN | Proof 3 |
| iq-13 | Griffiths and Niu found the reason; Dobšíček et al. give the version with one probe | SOURCE-VERIFIED | Manifest |
| iq-14 | t(t − 1)/2 controlled phases more with t controls | PROVEN | One for each pair of controls in the inverse QFT |
| iq-15 | Kitaev: repeats that grow like log(t/ε), final error 2^(−(t+2)); can fail on the grid | PROVEN; SOURCE-VERIFIED | Proof 4. At φ = 1/8, j = 0, sine and cosine are both 0.7071 to four digits, so all readings can come out wrong with a chance above 0. A first draft said "never certain, not even on the grid". That was false: for φ = 0 the cosine reading is sure, and the worst sine reading leaves an error of 1/8, which the method allows. Corrected in 27cc519c16b3a7a40e1ba4153afafa8b5399d42f |
| iq-16 | 0.95 with three bits is nearest to 0 on the circle | PROVEN | 0.05 away, against 0.075 for 7/8 |

### After the ten lessons were joined

A paragraph now explains each lab label. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43. The rule for extra bits is the one of phase-estimation, because the odds are the same.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the product over the rounds against the full register. Kitaev's rule was read again at its source page.
