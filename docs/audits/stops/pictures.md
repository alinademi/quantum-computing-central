# pictures: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/pictures.mdx`, S is `src/lib/sims/pictures.ts`, T is `src/lib/sims/pictures.test.ts`, C is `src/components/tools/TwoPictures.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The equations and the direction of each turn hold. The lesson has the two pictures its Scope asks for; the interaction picture is not in the Scope and the lesson does not say that there are only two.

Checks ran in plain Python 3.12 with matrices written out by hand and the exponential summed as a series. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pi-01 | Both pictures give the same odds for every measurement (L:3, 18, 46) | Theorem; closed, U unitary | PROVEN | 300 random H, A and states in dimension 2, 3 and 4: 1e-15. Odds of one result, not only the mean: 500 random projectors, 3e-16 | P1; Zwiebach ch. 6 Eq. 3.2 (p. 18) |
| pi-02 | "The observables change in time" (L:6) | Claim | FALSE | An observable that commutes with H does not change | P1; now "can change" |
| pi-03 | 90° about x: state (0 − i1)/√2, Z acts as Y; 60° gives 75% (L:30 to 34) | Worked example | PROVEN | Sign of i and of Y checked with the series for U | P2 |
| pi-04 | A limit at the student level (Scope and lesson form) | Lesson fact | FALSE | None was given | Added |
| pi-05 | dA_H/dt = (i/ħ)[H, A_H]; conserved if [A, H] = 0; products keep their form (L:48 to 52) | Theorem; A and H with no time of their own | PROVEN | Numeric derivative with ħ = 0.7: 2e-6 with a step of 1e-4. A with its own time dependence adds a term, and the page leaves that case out | P1; Zwiebach ch. 6 Eq. 3.22 (p. 21), 3.27 and 3.28 (p. 22) |
| pi-06 | The axis turns by −ωt; P(+1) = (1 + m·r(t))/2; Z_H = cos ωt Z + sin ωt Y (L:54 to 60) | Theorem; one qubit | PROVEN | All 2166 lab settings | P2 |
| pi-07 | Gottesman follows N to UNU†, the inverse map; H gate same, S gate not (L:62) | Identity and source | PROVEN | S X S† = Y, S† X S = −Y, H Y H = −Y | Gottesman Eq. 1 and 2 (p. 3) |
| pi-08 | "A Pauli stays a Pauli", so a classical computer can follow the circuit (L:62) | Theorem; Clifford gates, Pauli measurements, start all 0 | FALSE as worded | H Y H = −Y: a sign can appear. The reason left out that the start state is fixed by n Paulis | P3; Gottesman Section 8 (p. 17), Theorem 1 (p. 19) |
| pi-09 | Noisy evolution uses the adjoint channel (L:62) | Theorem | PROVEN | Random two-term channels: 9e-16. The word was not explained | P4; Wilde Definition 4.4.6 and Eq. 4.238 (p. 157), 4.240 (p. 158) |
| pi-10 | Lab, Guess and its reason (S; C) | Exact calculation, rounded text | FALSE in one text | "P(0) = 96%" for 95.97% | Lab comparison |

## Proofs

**P1, same odds.** ⟨Uψ|A|Uψ⟩ = ⟨ψ|U†AU|ψ⟩, and the same with each projector of A in place of A, so all odds agree. With dU/dt = −(i/ħ)HU, d(U†AU)/dt = (i/ħ)(HA_H − A_H H), as H commutes with U. If [A, H] = 0, then U†AU = A.

**P2, one qubit.** m·R(ωt)r = (R(−ωt)m)·r for every r, as R is orthogonal. For the x axis, U†ZU = cos ωt Z + sin ωt Y. From 0 this gives P(0) = (1 + cos ωt)/2, which is 3/4 at 60°.

**P3, following Paulis.** The projector on the joint +1 space of Z_1 to Z_n is |0..0⟩⟨0..0|, of rank 1, so these n Paulis fix the start state up to a phase. If N fixes ψ, UNU† fixes Uψ. A Clifford gate changes a few entries of each signed Pauli, which takes 2n + 1 bits.

**P4, adjoint channel.** For E(ρ) = Σ KρK†, tr(A E(ρ)) = tr(Σ K†AK ρ), as the trace is cyclic.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Page numbers are PDF pages. Every cited page was opened again for the final check, and each one holds its claim. The printed page is the PDF page.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf | Fall 2013 notes, chapter 6 | 4de0ffc54c76fec10402fbf95df7eefa11a821acd7e1b7b5c4d5cea3aa7448bc | Section 3 (pp. 18 to 22) |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | arXiv v8, the latest | 2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee | Section 4.4.5 (pp. 157, 158) |
| gottesman-1998-heisenberg | https://arxiv.org/pdf/quant-ph/9807006v1 | arXiv v1, the only one | 4c5f0b3c818cb85f8dd0290e697d96370981720a6283ee4fd7db002b7e3baad8 | pp. 3, 4, 17, 19 |

The arXiv pages were checked for later versions and withdrawal notes on 2026-12-25: none. No separate search for errata of the lecture notes was made; every formula taken from them is also proved above.

## Lab comparison

All 2166 settings (2 drives, 3 measurements, 361 angles) were rebuilt from the series for U: state, axis, both chances, both angles and every text, with 0 differences after the fix. On the page, every control and hostile slider values gave the calculated text, and the counts add up to 100. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding.

The point of the state now says that it is rounded. After that change all 2166 readouts and slider texts were compared again with own numbers in Python, 0 differences, and the page gave the same text at 722 settings.

The last run changed S in 265 places, one at a time; `pictures.test.ts` ran (only this file). The tests see 237 (194 of 258 before). Each of the other 28 was then run over all 2166 settings, with 100 fixed draws each, and with 0 and 100 first results. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 28 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a sum, product, inner product or limit, `<` against `<=` at a limit that this run did not reach, float dust, and the tolerance in the Guess.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:62 | pi-08 and pi-09: sign, reason and adjoint channel; H stood for the Hamiltonian and for a gate on one level | [9cbc1563](https://github.com/alinademi/quantum-computing-central/commit/9cbc15633a94ad52b8f793c45405bbf72f543312) |
| P2 | L:34 | pi-04: no limit; cos²(30°) with no word on the half angle | [120c4c49](https://github.com/alinademi/quantum-computing-central/commit/120c4c490326f979298ffc6d2b5e78fdd1329538) |
| P2 | S:243 | "P(0) = " in front of a rounded chance, and "P(0) = over 99%" | [0295624d](https://github.com/alinademi/quantum-computing-central/commit/0295624def6000852c18b4e7e50c19803d312efd) |
| P2 | S:255 | The Guess reason named no control as the page does | [0295624d](https://github.com/alinademi/quantum-computing-central/commit/0295624def6000852c18b4e7e50c19803d312efd) |
| P2 | T | 64 changes of the lab were seen by no test | [0295624d](https://github.com/alinademi/quantum-computing-central/commit/0295624def6000852c18b4e7e50c19803d312efd) |
| P3 | L:6, 54 | pi-02; r(t) and m had no meaning | [263aa10d](https://github.com/alinademi/quantum-computing-central/commit/263aa10d35139ccaf5fe5dc9b5a4100539013a01) |
| P2 | S:250 | The start of the lab showed 75%, the answer of the Guess. It now asks for 120° (25%) | [085ed23e](https://github.com/alinademi/quantum-computing-central/commit/085ed23ec76f4eac7f348fed4c02f8a3273b4b66) |
| P2 | L:16 to 34 | Kid level: the names of the two pictures, drive, observable, "commutes" and "conserved" were not explained; the student level did not say when an observable stays | [085ed23e](https://github.com/alinademi/quantum-computing-central/commit/085ed23ec76f4eac7f348fed4c02f8a3273b4b66) |
| P3 | S:220; L:3, 40 | Rounded coordinates shown as exact; "closed" where the other lessons say "isolated" | [085ed23e](https://github.com/alinademi/quantum-computing-central/commit/085ed23ec76f4eac7f348fed4c02f8a3273b4b66) |
| P2 | T; C:77, 78 | 2 changes that alter a shown text or a draw were seen by no test; the key and the note were in no test | [085ed23e](https://github.com/alinademi/quantum-computing-central/commit/085ed23ec76f4eac7f348fed4c02f8a3273b4b66), [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |
| P3 | L:38 at 87e42735 | "Conserved" was said of any observable that commutes with H. It also needs to have no time dependence of its own | [742704ff](https://github.com/alinademi/quantum-computing-central/commit/742704ffd763ae2310603ebbdc71e1d3733bdd59), [3427c1d6](https://github.com/alinademi/quantum-computing-central/commit/3427c1d68c9527d10c6738c84376a055d3b6c415) |
| P2 | T; S:211, 212 at 87e42735 | No test had a chance close to the limits for "under 1%" and "over 99%": with 2% and 98% in their place all tests passed. Now 165° must read "about 2%" and 15° "about 98%" | [742704ff](https://github.com/alinademi/quantum-computing-central/commit/742704ffd763ae2310603ebbdc71e1d3733bdd59) |

## Changed claims, 2026-12-25, revision 3427c1d68c9527d10c6738c84376a055d3b6c415

Observables can change, not always do. The student level says where the turn picture stops. The engineer level names the Hadamard gate, keeps the sign of a Pauli, says why n Paulis are enough and defines the adjoint channel. The lab says "about" for a rounded chance. Kids get the names of both pictures and the words of the lab. The student level says that an observable that commutes with the Hamiltonian, and has no time dependence of its own, is conserved. The Guess asks for a 120° turn.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The review found that "conserved" needs an observable with no time dependence of its own, and that no test had a chance close to the limits for "under 1%" and "over 99%". Both were repaired before this revision.

Open, small (P3): for the x drive and Z, the box of the sum shows P(0) "≈ 1.00" at 1° and "≈ 0.00" at 179°, beside "over 99%" and "under 1%" in the readout.
