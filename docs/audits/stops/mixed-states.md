# mixed-states: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/mixed-states.mdx`, S is `src/lib/sims/mixed-states.ts`, T is `src/lib/sims/mixed-states.test.ts`, C is `src/components/tools/ThreeRecipes.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The physics holds. One verdict in the lab could be read as something false.

Checks ran in plain Python 3.12 with matrices written out by hand and the exponential summed as a series. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| mi-01 | Plain odds never cancel, amplitudes can (L:18 to 20, 32) | Worked example | PROVEN | Coin over 0 and 1 against the plus state, all 101 settings of p | P1 |
| mi-02 | Coins over 0 or 1 and over plus or minus match in every test, if each qubit has its own coin (L:6, 22, 34, 48) | Theorem | PROVEN | Joint tests on 2 qubits: same joint state. One shared coin: the results agree always, against half the time, and the page says so | P2; Watrous (pp. 268 to 270); Aaronson (pp. 43 to 45) |
| mi-03 | Mixed means rank above 1 (L:42) | Definition | SOURCE-VERIFIED | Aaronson and de Wolf also count pure states as mixed; the page now says that some books do | de Wolf Section 15.1 (p. 139, printed 127) |
| mi-04 | "Many ensembles give the same ρ" (L:42) | Theorem | FALSE as worded | Not for a pure ρ: every state in the mix must be that state | P3; "mixed" added |
| mi-05 | Born weighted sum, tr(E_k ρ), ρ to UρU† (L:44 to 48) | Theorem | PROVEN | 500 random mixes of 4 kets, not orthogonal, in dimension 2, 3 and 4: 4e-15 | P2; de Wolf (p. 140, printed 128); Aaronson Eq. 6.7 (p. 46) |
| mi-06 | The three tests give (1+z)/2, (1+x)/2, (1+y)/2 and fix ρ (L:50) | Theorem; one qubit | PROVEN | Order of S† and H, sign of y | P2 |
| mi-07 | Both recipes give diag(1−p, p); the superposition adds √(p(1−p)) (L:52 to 58) | Theorem | PROVEN | p = 0 and 1: all three recipes are one state, and the page says so | P1 |
| mi-08 | A coin recipe is a proper mixture, half of a Bell pair an improper one; "the true ket is just unknown" is not justified in general (L:60) | Definition and reading | SOURCE-VERIFIED | No test on the qubit alone tells them apart, but the pair can. How much the split matters depends on the reading of the state; the source says so too | Schlosshauer Section 2 (pp. 9, 10, printed the same) |
| mi-09 | Lab, Guess and its reason (S; C) | Exact calculation, rounded text | FALSE in one text | "The 0/1 and +i/−i tests give the same ideal odds": at p = 25% they give 75% and 50% | Lab comparison |

## Proofs

**P1, the recipes.** For ψ± = √(1−p)|0⟩ ± √p|1⟩, ½(ψ+ψ+† + ψ−ψ−†) = diag(1−p, p), as the off-diagonal parts ±√(p(1−p)) cancel. So P(+) is ½ for both coins and ½ + √(p(1−p)) for ψ+.

**P2, only ρ counts.** Σ p_i ⟨ψ_i|E|ψ_i⟩ = tr(Eρ). With own coins, N qubits have the joint state ρ⊗ρ⊗..., so joint tests see only ρ too. For one qubit ρ = ½(I + xX + yY + zZ), and three odds give x, y and z.

**P3, pure ρ.** If ρ = |φ⟩⟨φ| = Σ p_i |ψ_i⟩⟨ψ_i| and v is orthogonal to φ, then Σ p_i |⟨v|ψ_i⟩|² = 0, so every ψ_i with p_i > 0 is φ up to a phase.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Page numbers are PDF pages. Every cited page was opened again for the final check, and each one holds its claim. The printed page is the PDF page, but 6 lower in Watrous and 12 lower in de Wolf.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 6.1 (pp. 43 to 46) |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only one | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Section 9.2 (pp. 268 to 270) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | as served | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | Section 15.1 (pp. 139, 140, printed 127, 128) |
| schlosshauer-2019-decoherence | https://arxiv.org/pdf/1911.06282v1 | arXiv v1, the only one, "matches published version" | 4ea4881abd7cb57e7bdf7e55169d31a589c6bfb2de7e03006c6fc75e9861a85a | Section 2 (pp. 9, 10) |

The arXiv pages were checked for later versions and withdrawal notes on 2026-12-25: none. No separate search for errata of the lecture notes was made; every formula taken from them is also proved above.

## Lab comparison

All 101 settings of p were rebuilt: nine chances each, the readout, the three recipe texts and the slider text, with 0 differences after the fix. On the page, every button, a full box of shots, Clear and hostile slider values gave the right text. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding.

Rounded amplitudes and odds now say "about". After that change all 101 readouts and recipe texts were compared again with own numbers in Python and on the page, 0 differences.

The last run changed S in 368 places, one at a time; `mixed-states.test.ts` ran (only this file). The tests see 308 (220 before). Each of the other 60 was then run over all 101 values of p, with 0 shots and with 1, 10 and 100 fixed random shots in each box. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 60 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: `<` against `<=` at a limit that this run did not reach, conditions that hold at every p, conjugates of real numbers, the other order of a product, and two descriptions of tests that are never shown.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | S:257 | mi-09: the same odds are across the recipes, not across the tests | [a0a9652f](https://github.com/alinademi/quantum-computing-central/commit/a0a9652f5208a8aede0c934b90fa38e38b5d59f5) |
| P2 | S:288 | The Guess reason said "run the +/− test"; no control has that name | [a0a9652f](https://github.com/alinademi/quantum-computing-central/commit/a0a9652f5208a8aede0c934b90fa38e38b5d59f5) |
| P2 | T | 129 changes of the lab were seen by no test | [a0a9652f](https://github.com/alinademi/quantum-computing-central/commit/a0a9652f5208a8aede0c934b90fa38e38b5d59f5) |
| P2 | L:30, 42 | "Pure state", ρ ≥ 0 and tr were used with no meaning on the page or in the Needs | [de4dfb88](https://github.com/alinademi/quantum-computing-central/commit/de4dfb88f1d4cc12b2229ef7f456f40ff654e7a8) |
| P2 | docs/references.md | No source on the page for proper and improper mixtures; it replaces the de Wolf link, whose content the other two cover | [5d3bca58](https://github.com/alinademi/quantum-computing-central/commit/5d3bca58423e93430102110d973cc1584a295108) |
| P3 | L:3, 60 | "Unlike a superposition, the picks"; "a pure pair" for an entangled one | [9ac7cf97](https://github.com/alinademi/quantum-computing-central/commit/9ac7cf9797194ad7aec8cb4ddc41783a9cad7c87) |
| P2 | S:284 | The start of the lab showed 50%, the answer of the Guess. It now asks for the chance of + at 20% (90%) | [d41a1e15](https://github.com/alinademi/quantum-computing-central/commit/d41a1e15d0c2a94b4e395e81fb40163463c90379) |
| P2 | L:16 to 24 | Kid level: pure state, mixed state, the names of the recipes and the gates of the lab were not explained; the third test was at no level below engineer | [d41a1e15](https://github.com/alinademi/quantum-computing-central/commit/d41a1e15d0c2a94b4e395e81fb40163463c90379) |
| P2 | S:180 to 203 | Rounded amplitudes and odds were shown as exact | [d41a1e15](https://github.com/alinademi/quantum-computing-central/commit/d41a1e15d0c2a94b4e395e81fb40163463c90379) |
| P2 | T; C:52 | 4 changes that alter a shown text were seen by no test; the note was in no test | [d41a1e15](https://github.com/alinademi/quantum-computing-central/commit/d41a1e15d0c2a94b4e395e81fb40163463c90379), [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The student level says what a pure state is. The engineer level explains ρ ≥ 0 and tr, says that some books count pure states as mixed, and that many ensembles give the same mixed ρ. The lab says that the 0/1 and +i/−i odds are the same for all three recipes. The kid level names pure and mixed states and explains the lab. The student level describes the third test. The engineer level says "general measurement (POVM)". The lab marks rounded numbers, and the Guess asks for 20%.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The audit above compared the readouts and recipe texts at all 101 settings of p with its own numbers, 0 differences.

Open, small (P3): `docs/curriculum.md`, line 88, names de Wolf §15.1 for this lesson, but the page no longer links it.
