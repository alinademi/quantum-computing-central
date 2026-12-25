# phase-kickback: claim records for changed claims

The lesson's audit of record is [batch 06](../batch-06.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Find the first wrong line": `src/components/tools/FindWrongStep.astro`, `src/lib/learn/phase-kickback.ts`, and one tag in `src/content/stops/phase-kickback.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| phase-kickback-r01 | Lines 1, 2, 3 and 5 follow from the line above | PROVEN | Line 1: \|+⟩ = (\|0⟩ + \|1⟩)/√2 and the tensor product is linear. Line 2: CNOT is \|0⟩⟨0\| ⊗ I + \|1⟩⟨1\| ⊗ X. Line 3: X\|0⟩ = \|1⟩ and X\|1⟩ = \|0⟩, so X\|−⟩ = −\|−⟩. Line 5: line 4 is \|+⟩ ⊗ \|−⟩ by line 1 |
| phase-kickback-r02 | Line 4 does not follow: the −1 is not a global phase | PROVEN | Line 3 is (\|0⟩ − \|1⟩)\|−⟩/√2 = \|−⟩\|−⟩. Line 4 is \|+⟩\|−⟩. ⟨−\|+⟩ = 0, so no phase turns one into the other |
| phase-kickback-r03 | "A CNOT does nothing to \|+⟩\|−⟩" is false | PROVEN | The result is \|−⟩\|−⟩, orthogonal to \|+⟩\|−⟩ |

`src/lib/learn/phase-kickback.test.ts` builds each line as a real vector on two qubits, apart from the data file.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

McLaren, Adams, Mayer 2015, [IJAIED 25, p. 533 and Limitations p. 538](http://www.cs.cmu.edu/~bmclaren/pubs/McLarenAdamsMayer-DelayedLearningWithErrEx-IJAIED2015.pdf#page=14): 390 pupils, decimals. Explaining and fixing wrong worked examples did better one week later (d = .33). It does not show a clear gain right away (p = .055), or anything about proofs or adults. That group also explained with menus and took more time. Body read on 2026-12-24, SHA-256 `cea12e207a2fea70388ab33f75ec5a04e4ed6df4e3f76e92faf446c3b6305d91`, not committed.

# phase-kickback: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). It and the part above were read only after the attack and the lab run below.

L = `src/content/stops/phase-kickback.mdx`, S = `src/lib/sims/phase-kickback.ts`, W = `src/lib/learn/phase-kickback.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pk-01 | A controlled unitary can put the eigenvalue of its target eigenstate on the control as a relative phase; the target stays (L2, L3, L24, L30) | Theorem; target an eigenstate, both control parts nonzero | PROVEN; the page did not say the second condition | Control in \|1⟩ gives only a global phase | Proof 1; F1 |
| pk-02 | "A controlled gate never changes its control qubit" is a false belief (L5, L6) | Counterexample | PROVEN; the reason held also for eigenvalue 1, where nothing changes | Target \|+⟩ with X | Proof 1; F1 |
| pk-03 | Kid: halves that are exact opposites give the same shape upside down; most shapes change (L18) | X on (a, b) | PROVEN | Equal halves also keep the shape, with no sign; now in the text | X(a, −a) = −(a, −a) |
| pk-04 | \|+⟩\|−⟩ goes to \|−⟩\|−⟩, and \|+⟩\|+⟩ stays (L24) | Example | PROVEN | By hand | Proof 1 |
| pk-05 | "If the target is not an eigenstate, the qubits may become entangled" (L24, L30) | Theorem | PROVEN, but weak: with both control parts nonzero they always do | 2,000 random targets in dimension 2 to 4, no product state found | Proof 2 |
| pk-06 | p(1) = sin²(φ/2) for a control in \|+⟩, H after the gate (L30) | Formula | PROVEN; "H on a control initially in \|+⟩" could be read as H before the gate, which gives 0 | φ = 0, 45°, 90°, 180° and random φ | Proof 1; F3 |
| pk-07 | ⟨X⟩ of the control is 2Re(a*b⟨u\|U\|u⟩), and Re⟨u\|U\|u⟩ for \|+⟩ (L30) | Formula; any normalized target, any a, b | PROVEN | 4,000 random complex cases, dimension 2 to 4 | Proof 3 |
| pk-08 | The lab's test for an eigenstate is numerical (L32) | \|⟨u\|U\|u⟩\| = 1 exactly for eigenstates | PROVEN | Equality case of Cauchy-Schwarz; the largest menu value below 1 is cos 22.5° ≈ 0.924 | Proof 2 |
| pk-09 | U_f\|x⟩\|−⟩ = (−1)^f(x)\|x⟩\|−⟩; interference shows a property of f, not its values (L32) | Formula | PROVEN | All four one-bit functions | Proof 4; Cleve et al., Eq. (2.2), PDF p. 5 |
| pk-10 | Phase estimation uses controlled powers of U, which collect multiples of the phase (L32) | U^m\|u⟩ = e^(imφ)\|u⟩ | PROVEN | Direct | Proof 1 for U^m |
| pk-11 | Cleve et al., Eq. (1.2) and sections 2 to 5 (L32) | Source | SOURCE-VERIFIED; the range was too wide: Deutsch is section 2, phase estimation is section 5 | Read the body | PDF pp. 2 to 5, and p. 10 |
| pk-12 | Lab, Guess "100%" (L36 to L39, S) | Exact simulation and samples | PROVEN | See Lab | F2, F4 |
| pk-13 | "Find the first wrong line" (W) | Example | PROVEN | Each line redone by hand | The part above |

## Proofs

1. U keeps lengths, so \|eigenvalue\| = 1. C(U)(a\|0⟩ + b\|1⟩)\|u⟩ = a\|0⟩\|u⟩ + b\|1⟩U\|u⟩ = (a\|0⟩ + be^(iφ)\|1⟩)\|u⟩. If a = 0 this is e^(iφ) times the input, if b = 0 it is the input. \|a\|² and \|b\|² do not change. For a = b = 1/√2, H gives amplitude (1 − e^(iφ))/2 on \|1⟩, and \|1 − e^(iφ)\|²/4 = (2 − 2cos φ)/4 = sin²(φ/2).
2. The reduced state of the control has purity \|a\|⁴ + \|b\|⁴ + 2\|ab\|²\|z\|² = 1 − 2\|ab\|²(1 − \|z\|²), with z = ⟨u\|U\|u⟩. It is 1, so the pair is a product, exactly when ab = 0 or \|z\| = 1. By Cauchy-Schwarz \|z\| = 1 exactly when U\|u⟩ is a multiple of \|u⟩.
3. With the output o = a\|0⟩\|u⟩ + b\|1⟩U\|u⟩, ⟨o\|X⊗I\|o⟩ = a*b z + ab*z* = 2Re(a*b z). H turns X into Z, so p(1) = (1 − ⟨X⟩)/2.
4. U_f\|x⟩\|y⟩ = \|x⟩X^f(x)\|y⟩ on both y, so for \|−⟩ by linearity, and X\|−⟩ = −\|−⟩. For input \|+⟩ the first qubit is ((−1)^f(0)\|0⟩ + (−1)^f(1)\|1⟩)/√2 = (−1)^f(0)(\|0⟩ + (−1)^(f(0)⊕f(1))\|1⟩)/√2, and H gives ±\|f(0)⊕f(1)⟩. A classical method that asks for one value cannot tell f from the function with the other value changed, so it needs two queries.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | v1, the only version listed | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF p. 3 (printed 3): Eq. (1.2) and "kicked back"; p. 4: section 2, two classical evaluations, Eq. (2.1); p. 5: Eqs. (2.2) to (2.5) |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm | page of that day | `434ef41b67bcb8b3f17a5e566b57afcf891029ba42b5def7cba16da942082520` | "Further remarks on the phase kickback" |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure | page of that day | `b4e0da0fbd091ca607c1c6e68e61cb09aa13a732f74e775b41cfaf02cf36f229` | "Using the phase kickback": sin²(πθ), and why the first Hadamard is needed |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 20 settings (X with 4 targets, P with 4 targets and 4 angles), each to the last step, with 100 shots. The odds agree with the hand values within the page's rounding, no shot fell on an impossible result, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 83 changes, 4 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the two < against ≤ at a tolerance that no menu value meets, 2 × 1 against 2 ÷ 1 in the Guess index, and a gate name in the Guess that still selects P.

## Findings

- F1, P2, L3, L6, L18, L24: the page never said that the control must be in a superposition. In \|1⟩ the phase is global and nothing can show it. Fixed in 51d89390ba44fe6a6ab82ac98eedef6cd5239fa7.
- F2, P2, S: the text above the lab gave the answer to the Guess, which was also the setting the lab opens on. New Guess with P(180°) and target \|1⟩. Fixed in the same commit.
- F3, P2, L24, L30: "eigenstate" was used and defined nowhere on the page or in the Needs, and the order of H was not clear. Fixed in the same commit.
- F4, P3, S: rounded odds stood after "=" with no mark. They now carry ≈. Fixed in the same commit.
- F5, P2, L18: phase estimation, a Scope item, was missing at the kid level, and "the switch" had no introduction. Fixed in the same commit.
- F6, P3: the reader link opened the abstract, not Eq. (1.2). Fixed in 7a0c5553a0353a44556df18f3cff8b030f04c3b5.
- F7, P2, kid and student level: the lab prints "Target eigenstate?", φ, "Mixed", exp(iφ) and Re⟨u\|U\|u⟩, and these levels did not say what they mean. Fixed in 137a9fd9a015b05e1d0cc6c8c4788d950ffb8ae2.
- F8, P3, kid level: the two rows that start with "p(control = 1)" were not explained. Fixed in aa24c10b6c3411bfaa0b0bbc768c9dd1897c6e7d.

The strongest attack that failed: a target that is not an eigenstate but still leaves the control pure (Proof 2).

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed. The shared lab shows ideal odds as whole percents, under the heading "ideal probability (rounded)". No chance in this lab falls on a half percent. The rounding is in shared files, was left alone, and has its own ticket, #650.
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| pk-14 | The gate keeps the control's 0 and 1 odds (myth, student) | PROVEN | Proof 1 |
| pk-15 | A control in \|1⟩ gets only a global phase; the output is a product exactly if ab = 0 or the target is an eigenstate | PROVEN | Proofs 1 and 2 |
| pk-16 | Target \|0⟩ with CNOT gives (\|00⟩ + \|11⟩)/√2, and H then gives 0 or 1 with equal chance | PROVEN | Proof 3 with z = 0 |
| pk-17 | Deutsch: one query, no error, two for a classical method that is always right | PROVEN | Proof 4; Cleve et al., PDF pp. 4 and 5 |
| pk-18 | Controlled U^(2^k) puts 2^k φ on its control; an inverse Fourier transform gives an estimate of φ | PROVEN for the phase; the estimate is the subject of phase-estimation | Proof 1 for U^(2^k); Cleve et al., section 5, PDF p. 10 |
| pk-19 | Guess: P(180°), target \|1⟩, gives 1 with chance 100% | PROVEN | sin²(90°) = 1 |
| pk-20 | Kid: if the swap gives a new shape, the routes no longer fully add or cancel | PROVEN | Re z is strictly between −1 and 1 when \|z\| < 1, so p(1) is not 0 or 1 |
| pk-21 | The chance of 1 after H is sin²(φ/2) for an eigenstate and (1 − Re⟨u\|U\|u⟩)/2 for any normalized target (student, as the lab prints it) | PROVEN | Proofs 1 and 3 |
| pk-22 | φ = 180° is the shape upside down; "Mixed" means that the control is linked to the target and has no pure state of its own (kid) | PROVEN | Proofs 1 and 2 |
| pk-23 | The row "p(control = 1)" is the chance to read 1 on the control after H; its formula has two forms (kid) | PROVEN; tested | Proofs 1 and 3 |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 32 settings of the lab again with separate code and found no wrong value. It checked the formula (1 − Re⟨u|U|u⟩)/2 by hand.
