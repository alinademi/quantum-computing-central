# decoherence: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/decoherence.mdx`, S is `src/lib/sims/decoherence.ts`, T is `src/lib/sims/decoherence.test.ts`, C is `src/components/tools/FadingStripes.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The model and its formulas hold. The kid level used "stripes" and a phase φ without saying what they are.

Expected values came from plain Python 3.12 written for this audit. No lesson code produced one.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dc-01 | H then H gives 0: the two contributions to 1 cancel; with a phase, the chance of 0 is cos²(φ/2) (L:16, 26) | Theorem | PROVEN | +½ and −½ | P1 |
| dc-02 | Joint state (\|0⟩\|E₀⟩ + \|1⟩\|E₁⟩)/√2, r = cosᴺ(θ/2) (L:38 to 46) | Theorem; fresh particles, 0 ≤ θ ≤ π | PROVEN | One particle used N times would give cos(Nθ/2); the page says "each of N environment qubits" | P1; Schlosshauer Section 2.1 (p. 5, eq. 1) |
| dc-03 | Exponential in N for 0 < θ < π; 1 at θ = 0 or N = 0; 0 at θ = π, N ≥ 1 (L:48) | Theorem | PROVEN | All four edges tried | P1; Schlosshauer (p. 7, eq. 7): "in many decoherence models", and the page says only "analogous" |
| dc-04 | ρ = ½(I + rX), p(0) = ½(1 + r cos φ), V = r (L:48 to 54) | Theorem, r ≥ 0 | PROVEN | 4,514 settings with 25 phases each from the amplitudes: 1e-12 | P1; Schlosshauer (p. 6, eqs. 4, 5) |
| dc-05 | cos(π/8) ≈ 0.924, 0.45 after 10, about 0.02 after 50 (L:30) | Worked example | PROVEN | 0.92388, 0.4531, 0.0191 | P1 |
| dc-06 | A nonzero turn of at most 180° entangles when both amplitudes are there (L:28) | Theorem | PROVEN | Starting in 0 or 1 gives a product state | P1: \|r\| < 1 and both weights positive give rank 2 |
| dc-07 | The 0/1 odds stay even; only equal populations end fully mixed (L:3, 30, 48) | Theorem | PROVEN | Start with weights 0.9 and 0.1: full loss gives diag(0.9, 0.1) | P1 |
| dc-08 | Best guess from the particles ½(1 + D), D = √(1 − r²) (L:56) | Theorem, equal weights | PROVEN | The guess is about a 0/1 measurement instead of the last gates; the page says so | P2 |
| dc-09 | V² + D² ≤ 1 (Englert 1996), equality here (L:56) | Published bound; equality proved | SOURCE-VERIFIED | Mixed particle states give less than 1. The page had no link | P2; Schwindt, Kwiat and Englert (p. 1, eq. 1, and the sentence after it); their ref. 5 is Englert 1996, which was not read |
| dc-10 | At r = 0 no operation on the qubit alone recovers an unknown state (L:58) | Theorem; no further coupling | PROVEN | Preparing a known state again is not recovery; the page says so | P3 |
| dc-11 | Undoing every bump brings the stripes back (L:6, 20, 32, 58) | Theorem | PROVEN | A coin mix of 0 and 1 does not come back, so "undo" tells them apart | P3 |
| dc-12 | A spin echo cancels a static phase; it can undo dephasing from entanglement when the coupling allows (L:60) | Theorem and reported result | PROVEN and SOURCE-VERIFIED | Fails when the two particle evolutions do not commute; the page says "suitable" | P3; Roszak and Cywiński Sections II.B and III.A (pp. 2, 3, eqs. 7, 13) |
| dc-13 | Random phase noise weakens the stripes on average; a known phase can be inverted (L:18, 30, 60) | Theorem | PROVEN | A constant phase only moves the stripes | P3 |
| dc-14 | The bumps pick no result; decoherence does not explain why one result occurs (L:6, 20, 32, 60) | Theorem for the model; reported view | PROVEN and SOURCE-VERIFIED | The joint state keeps both parts | P3; Schlosshauer Section 7.1 (pp. 57, 58) |
| dc-15 | "Random changes of phase can also weaken the stripes" (L:18) | Kid text | FALSE as an explanation | "Stripes" and the φ of the lab were explained nowhere at the kid level | Now one paragraph on the phase turn and the stripes |
| dc-16 | Lab numbers, texts, Guess (S; C) | Ideal odds, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

The Scope row asks for no T1 or T2 on this page, and the page claims nothing about them. They are in the T1 and T2 lesson.

## Proofs

**P1.** RY(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩ has overlap cos(θ/2) with |0⟩, and overlaps of product states multiply. Tracing out the particles of a|0⟩|E₀⟩ + b|1⟩|E₁⟩ gives weights |a|², |b|² and ρ₁₀ = a*b⟨E₀|E₁⟩. For a = b = 1/√2, P(φ) and H give p(0) = ¼‖E₀ + e^(iφ)E₁‖² = ½(1 + r cos φ). Its highest and lowest values are ½(1 ± r), so V = r. The eigenvalues of ρ are ½(1 ± r), both positive for r < 1, so the pair is entangled.

**P2.** Two equally likely pure states with overlap r are told apart with best chance ½(1 + ½‖E₀E₀† − E₁E₁†‖₁). The difference has trace 0 and determinant −(1 − r²) on their plane, so its eigenvalues are ±√(1 − r²) and D = √(1 − r²).

**P3.** At r = 0, |+⟩ and |−⟩ both become I/2; a map gives equal outputs for equal inputs. Each bump is unitary, so its inverse restores the joint state exactly. Neither step picks a branch. For echo, X·U·X·U with U = |0⟩⟨0|⊗V₀ + |1⟩⟨1|⊗V₁ is |0⟩⟨0|⊗V₁V₀ + |1⟩⟨1|⊗V₀V₁, which acts on the particles alone when V₀V₁ = V₁V₀; a fixed phase is such a case. The mean of e^(iδ) has size at most 1, and exactly 1 only when δ is constant up to whole turns.

## Source manifest

All read as free PDF copies on 2026-12-25, logged out, HTTP 200. The copies stay outside git; fetch them again from the URL. Every page named in the table above was opened for this ledger. Page numbers are PDF pages; the printed number follows where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| schlosshauer-2019-decoherence | https://arxiv.org/pdf/1911.06282v1 | arXiv v1, the only one | 4ea4881abd7cb57e7bdf7e55169d31a589c6bfb2de7e03006c6fc75e9861a85a | Section 2.1 (pp. 5 to 7), Section 7.1 (pp. 57, 58) |
| schwindt-1999-duality | https://arxiv.org/pdf/quant-ph/9908072v1 | arXiv v1, the only one | 9e6d5453ca61705d5484dc6b441ee9dc8a64e501029c61335b19e4d09ebf3d90 | Eq. 1 and the text around it (p. 1) |
| roszak-2021-spin-echo | https://arxiv.org/pdf/2007.02656v2 | arXiv v2, the last one | 85f73e3d3b6ff29f2038df4b32bb130e3ef23fe9456209b775232985c45976b4 | Sections II and III.A (pp. 2, 3) |

The arXiv pages were read on 2026-12-25 for later versions and withdrawal notes: none. No wider search for errata was made; every formula taken from a source is also proved above.

## Lab comparison

All 4,514 settings (0 to 60 particles, 37 strengths, undo on and off) with all 25 phases were rebuilt: 0 differences in the numbers before and after. Before the fix the percents were rounded without a word (45.3% as "45%", an exact 12.5% as "13%"), and the reason of the Guess named no control. After the fix: 0 differences in 22,570 texts, and the page gave the same texts at all 4,514 settings. Hostile slider values stay in range. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding. The controls work by keyboard, and the smallest is 44px.

The last run changed S in 247 places, one at a time; `decoherence.test.ts` and `notation-guesses.test.ts` ran (only these two). The tests see 217 (186 of 233 before). Each of the other 30 was then run over 0 to 60 particles, 181 strengths, undo on and off, all 25 phases, with 20 fixed draws per phase, and canvases from 180 to 1100px. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 30 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a product, sum, minimum or maximum, `<` against `<=` at a limit that this run did not reach, and a second guard for the same zero.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:18 | dc-15 | [b3c0120d](https://github.com/alinademi/quantum-computing-central/commit/b3c0120dc934e81260e577ac4ebf26a433c63ac6) |
| P2 | S:146 to 155 | Rounded percents without "about", and an exact 12.5% shown as 13% | [5e82d674](https://github.com/alinademi/quantum-computing-central/commit/5e82d674692112caf83c300a0ee81b3b6ed1548a) |
| P2 | T, C | 47 changes of the lab were seen by no test, and five notes on the page were in no test | [5e82d674](https://github.com/alinademi/quantum-computing-central/commit/5e82d674692112caf83c300a0ee81b3b6ed1548a), [0b1ea073](https://github.com/alinademi/quantum-computing-central/commit/0b1ea073a820ffc5339ec2250a72a3abcaf42f44) |
| P3 | S:223 | The Guess reason named no control and used cos(π/8); "45°" stood beside the answer "about 45%", as if one were the other. It now asks for 20 particles (about 21%) | [5e82d674](https://github.com/alinademi/quantum-computing-central/commit/5e82d674692112caf83c300a0ee81b3b6ed1548a) |
| P3 | L:56 | No link for the bound of dc-09 | [b3c0120d](https://github.com/alinademi/quantum-computing-central/commit/b3c0120dc934e81260e577ac4ebf26a433c63ac6) |
| P3 | L:3, 30 | "Maximally mixed" and "completely mixed" now say "fully mixed" | [35fc3d5f](https://github.com/alinademi/quantum-computing-central/commit/35fc3d5ffafe8a691d691d45be4031e01e0ff4f8) |
| P2 | T | 2 changes of the order in which the dots land were seen by no test | [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |
| P3 | S:165 | No test had a best guess between 99% and 99.9% | [f55827a8](https://github.com/alinademi/quantum-computing-central/commit/f55827a80b8619b65d33ba9b1518125904d12512) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The kid level says what the phase turn φ and the stripes are. The engineer level links the duality bound. The lab shows percents that are exact to one decimal in full and says "about" for the others. The Guess asks for 20 particles. The lesson says "fully mixed", like the others.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay. The canvas pictures were looked at by eye at 320px for one setting; their dot positions are tested only through the layout numbers.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The review found that no test had a best guess between 99% and 99.9%. A test for 25 particles at 45° ("about 99.5%") was added before this revision.
