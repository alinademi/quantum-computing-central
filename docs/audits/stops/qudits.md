# qudits: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/qudits.mdx`, S is `src/lib/sims/qudits.ts`, T is `src/lib/sims/qudits.test.ts`, C is `src/components/tools/QuditSteps.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The mathematics holds. The lab gave its Guess away, and the kid level did not explain the phase step or the clock steps of the lab.

Expected values came from plain Python 3.12 written for this audit. No lesson code produced one.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| qd-01 | d levels, one amplitude per level, chance \|amplitude\|²; mixed states need a density matrix (L:3, 18, 30, 32, 44, 50) | Definition | SOURCE-VERIFIED | I/d has rank d, so no single ket gives it | Watrous (p. 21, printed 15); Wilde Section 3.7.1 (p. 110, eq. 3.207) |
| qd-02 | 2(d − 1) real parameters up to a global phase; dⁿ dimensions (L:50) | Theorem | PROVEN | d = 2 gives 2, d = 3 gives 4 | P1 |
| qd-03 | Shift, clock, ZX = ωXZ; X, Z and H for d = 2 (L:52 to 58) | Definition and theorem | PROVEN | d = 2 to 7: 9e-16. The other sign of ω would break it | P2; Wilde Section 3.7.2 (pp. 110, 111, eqs. 3.208, 3.210, 3.213, 3.215) |
| qd-04 | F²\|j⟩ = \|−j⟩, F⁴ = I, F is its own inverse only for d = 2 (L:58) | Theorem | PROVEN | d = 2: −1 mod 2 = 1, so F² = I | P2 |
| qd-05 | F†ZᵐF = Xᵐ, so the circuit gives m mod d every time (L:60) | Theorem, ideal gates | PROVEN | Wilde has FXF† = Z, the same statement | P2; Wilde Exercise 3.7.8 (p. 111) |
| qd-06 | Pure Fourier state and equal mixture: same level odds, told apart by F† (L:20, 34, 50) | Theorem | PROVEN | F† sends the mixture I/d to itself; d = 2 to 6 in the lab | P2 |
| qd-07 | Three equal contributions 120° apart cancel, no two opposite (L:22, 36, 60) | Theorem | PROVEN | 1 + ω + ω² = 0 | P2 |
| qd-08 | "Other phase steps need not give a certain result" (L:36) | Claim | PROVEN, too weak | No other step does: 20,000 random steps and the proof | P2; now stated |
| qd-09 | ⌈log₂ d⌉ qubits hold a qudit; a universal set approximates its gates (L:6, 24, 38, 62) | Theorem | PROVEN | d = 2ᵏ and d = 2ᵏ + 1 tried; "approximate", not "exact" | P3 |
| qd-10 | "The Pauli gates become the shift and the clock" (L:52) | Comparison | PROVEN, incomplete | For d ≥ 3 they are not Hermitian and have order d. The page did not say what is lost | P2; Wilde Section 3.7.3 (p. 112): X(1) and Z(1) "are not Hermitian"; now stated |
| qd-11 | A third level saves two-body gates in a Toffoli gate (L:62) | Reported result | SOURCE-VERIFIED | The page gave no numbers. Three against five, or six with only CNOT or CZ gates | Lanyon et al. (p. 1, right column; p. 2, Figure 1 a and b). Their circuit is the sign form, equal to a Toffoli gate up to one-qubit gates |
| qd-12 | Kid level explains the lab | Scope and Needs | FALSE | "Phase step", "inverse Fourier gate", "clock gate" and "level" are lab words that the kid text did not explain | Now explained |
| qd-13 | Lab numbers, texts, Guess (S; C) | Exact at clock steps, else floating point | FALSE in some texts | See the lab comparison | Lab comparison |

The page reports no measured numbers from devices, so none were checked.

## Proofs

**P1.** d complex numbers are 2d real ones; length 1 takes one away and the global phase one more. The basis states of n qudits are the dⁿ strings.

**P2.** ZX|j⟩ = ω^(j+1)|j+1⟩ = ωXZ|j⟩, also at j = d − 1 because ω^d = 1. X^d = Z^d = I, so X† = X^(d−1), which is X only for d = 2, and Z has the eigenvalue ω, which is real only for d = 2. The sum Σⱼ ω^(jm) is d when d divides m, else (ω^(dm) − 1)/(ω^m − 1) = 0. FX|j⟩ and ZF|j⟩ are both d^(−½) Σₖ ω^((j+1)k)|k⟩, so F†ZF = X. F²|j⟩ = d⁻¹ Σₗ Σₖ ω^(k(j+l))|l⟩ = |−j⟩. F†(I/d)F = I/d. After a step t, result k is certain only if all d terms e^(ij(t − 2πk/d)) are equal, so t = 2πk/d up to whole turns.

**P3.** 2^⌈log₂ d⌉ ≥ d basis states hold the d levels. U ⊕ I is unitary, and a universal set approximates every unitary of those qubits by definition.

## Source manifest

All read as free PDF copies on 2026-12-25, logged out, HTTP 200. The copies stay outside git; fetch them again from the URL. Every page named in the table above was opened for this ledger. Page numbers are PDF pages; the printed number follows where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only one | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Quantum states of other systems (pp. 21, 22, printed 15, 16) |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | arXiv v8, the last one | 2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee | Sections 3.7.1 to 3.7.3 (pp. 110 to 112) |
| lanyon-2009-qudits | https://arxiv.org/pdf/0804.0272v1 | arXiv v1, the only one | 66aaaaa2df54cbca863d1d75ee4da390803d10db7b4e61ec2b252de324edcb09 | Page 1, Figure 1 and its caption (p. 2) |

The arXiv pages were read on 2026-12-25 for later versions and withdrawal notes: none. No wider search for errata was made; every formula taken from a source is also proved above.
The journal version of Lanyon et al. was not read.

## Lab comparison

All 3,610 settings (d = 2 to 6, 361 steps, with and without the last gate) were rebuilt: amplitudes, odds and texts. Numbers: 0 differences before and after. The first readout said "gives 1 every time", the answer of the Guess under which it stands. Rounded chances had no "about" (1/6 as "17%"), and the chances near 0% and 100% were cut to one decimal without a word. After the fix: 0 differences in 7,220 texts, and the page gave the same texts at all 3,610 settings. Hostile slider values stay in range. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding. The controls work by keyboard, and the smallest is 44px.

The last run changed S in 335 places, one at a time; `qudits.test.ts` ran (only this file). The tests see 307, 1 of them by a run that never ends (221 of 312 before). Each of the other 28 was then run over all 3,610 settings with 120 fixed draws each, and canvases from 180 to 1100px in half pixels. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, 27 of the 28 changed no text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a product, sum, minimum or maximum, `<` against `<=` at a limit that this run did not reach, and texts for powers that d ≤ 6 never reaches. The other one, the division of the odds by their sum (in `odds`), changed the result of draws that equal a limit to about 16 digits, because the sum is 1 only up to rounding. An earlier version of this ledger said the same of one more change, `<` to `<=` in the loop of `pick`. That was false: with d = 2, step 92°, inverse on and a draw of 1 − 2⁻⁵³ it gave result 2, which a qubit does not have. A test now covers it. The two limits of the drawing also have a test: a pile of dots that fills its box exactly (no canvas from 180 to 1100px gives one), and a canvas of exactly 50px per result, which keeps one row of piles.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | S:273 | The first readout gave the answer of the Guess, and the reason did not name the controls. It now asks for 240° (2 every time) | [ea45be27](https://github.com/alinademi/quantum-computing-central/commit/ea45be273a722dee7e270a16fde77534865a8abe) |
| P2 | L:20, 22 | qd-12 | [466f11c5](https://github.com/alinademi/quantum-computing-central/commit/466f11c586824fd500614128cb1597e07dd0ab49) |
| P2 | T, C | 91 changes of the lab were seen by no test, and the note under the picture was in no test | [ea45be27](https://github.com/alinademi/quantum-computing-central/commit/ea45be273a722dee7e270a16fde77534865a8abe), [0b1ea073](https://github.com/alinademi/quantum-computing-central/commit/0b1ea073a820ffc5339ec2250a72a3abcaf42f44), [30c2a0a3](https://github.com/alinademi/quantum-computing-central/commit/30c2a0a37bdb0a0d89a65a4660730f6f4bb27014), [5a953660](https://github.com/alinademi/quantum-computing-central/commit/5a9536604981b1ad3c00447f1161fb316fdfa3fb) |
| P3 | S:238 to 270 | Rounded chances without "about"; the exact ½ for d = 4 as "about 0.50" | [ea45be27](https://github.com/alinademi/quantum-computing-central/commit/ea45be273a722dee7e270a16fde77534865a8abe) |
| P3 | L:36, 52, 58, 62 | qd-08, qd-10, qd-11 | [466f11c5](https://github.com/alinademi/quantum-computing-central/commit/466f11c586824fd500614128cb1597e07dd0ab49) |
| P3 | L:50 | "Maximally mixed" now says "fully mixed" | [35fc3d5f](https://github.com/alinademi/quantum-computing-central/commit/35fc3d5ffafe8a691d691d45be4031e01e0ff4f8) |
| P2 | T | The limits of the drawing and the scaling of a draw were seen by no test | [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |
| P2 | S:148 | A change of `<` to `<=` in `pick` was seen by no test, and this ledger said that it changes nothing. The comment on the dust test did not fit its assert | [714a12bc](https://github.com/alinademi/quantum-computing-central/commit/714a12bc26e76b6de6b53681fa48f58b11f8790d) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The kid level explains levels, the inverse Fourier gate, the phase step and the clock steps. The student level says that no other step gives a certain result. The engineer level says that shift and clock have order d and are not Hermitian for d ≥ 3, and gives the gate counts of Lanyon et al. The lab says "about" for rounded chances and shows 1/d. The engineer level says "fully mixed", like the other lessons.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay. The canvas pictures were looked at by eye at 320px for one setting; their dot positions are tested only through the layout numbers.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The review tried a small error in the code that picks a result. With the largest draw below 1 it gave a qubit the result 2, and no test saw it. A test was added before this revision.

Open, small (P3): the lab starts at a phase step of 120°, which gives 1 every time. The Guess asks about 240°, the next step.
