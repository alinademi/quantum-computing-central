# time-evolution: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/time-evolution.mdx`, S is `src/lib/sims/time-evolution.ts`, T is `src/lib/sims/time-evolution.test.ts`, C is `src/components/tools/Precession.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The equations, signs and factors hold. Two sentences about the energy gap said too much, and some symbols had no meaning on the page.

Checks ran in plain Python 3.12 with matrices written out by hand and the exponential summed as a series. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| te-01 | iħ d/dt of the state is Hψ (L:38 to 42) | Postulate; isolated, finite dimension | SOURCE-VERIFIED | Sign flipped: a quarter turn about x takes 0 to y = +1, not −1 | Zwiebach ch. 6 Eq. 2.27 (p. 14); Aaronson Eq. 25.1 (p. 209) |
| te-02 | For fixed Hermitian H, U = e^(−iHt/ħ), a sum over eigenstates, unitary (L:44 to 50) | Theorem; H fixed in time | PROVEN | 300 random H in dimension 2, 3 and 4 with ħ = 0.7: iħ dU/dt = HU to 3e-7 with a step of 1e-4 | P1; Zwiebach ch. 6 Eq. 2.45 (p. 16) |
| te-03 | Energy odds and the mean energy never change; an eigenstate gains only a global phase (L:50) | Theorem; H fixed | PROVEN | Equal energies, random states: change below 2e-13. Fails when H changes, now said on the page | P1, P4 |
| te-04 | "In a superposition of the two, the relative phase turns" (L:30) | Claim for any two energies | FALSE | Equal energies, which L:28 allows: nothing turns | P2; fixed |
| te-05 | "Only the energy gap ΔE matters" (L:30); "Results depend only on the differences" (L:50) | Claim | FALSE | H = X and H = Z have the same gap and different results; H + 3.3 I has another mean energy | P2; fixed |
| te-06 | An eigenstate amplitude gets the factor e^(−iEt/ħ) (Scope: use U; added at L:30) | Scope fact | FALSE | The student level never wrote it | P1; added |
| te-07 | H = g0 I + (ħω/2) n·σ, energies g0 ± ħω/2, closed form of U (L:52 to 56) | Theorem; one qubit | PROVEN | 300 random n, ω, g0, t: 4e-14. ω = 0 has no axis, and the page says so | P3; Zwiebach ch. 7 Eq. 3.31 to 3.36 (p. 6) |
| te-08 | dr/dt = ω n × r, T = h/ΔE, U(T) = −e^(−ig0T/ħ) I (L:58) | Theorem; ω > 0 | PROVEN | Sense of the turn, points on the axis, factor 2 between ket and ball angle | P3 |
| te-09 | For changing H, U is a time-ordered product, in general not e^(−i∫H dt/ħ) (L:58) | Theorem and counterexample | PROVEN | X then Z: the two matrices differ by 0.518 in one entry; the wrong order differs by 1.009 | P4; Zwiebach ch. 6 Eq. 2.46 (p. 16), 2.52 (p. 17) |
| te-10 | Spin in a field: H = −γB·S, ω = \|γ\|B, sense flips with the sign of γ (L:58) | Model | SOURCE-VERIFIED | Sign and factor ½ redone by hand: ωn = −γB | Zwiebach ch. 7 Eq. 2.4 and 2.5 (p. 2), 2.8 (p. 3), 2.20 (p. 4), 2.26 (p. 5) |
| te-11 | P1 = sin²α sin²(ωt/2); X takes 0 to −i times 1 at T/2 (L:60 to 66) | Theorem | PROVEN | α = 0 and 180°: always 0. All 181 tilts and 201 times | P3 |
| te-12 | Lab, Guess and its reason (S; C) | Exact calculation, rounded text | FALSE in two texts | See the lab comparison | Lab comparison |

## Proofs

**P1, fixed H.** Write H = Σ E_k |k⟩⟨k| with real E_k. Then U = Σ e^(−iE_k t/ħ) |k⟩⟨k| has iħ dU/dt = HU and U(0) = I, and a linear equation has one solution. Each factor has size 1, so U is unitary, |⟨k|ψ⟩|² stays, and so does ⟨H⟩ = Σ E_k |⟨k|ψ⟩|².

**P2, what the gap fixes.** H + cI multiplies U by e^(−ict/ħ), a global phase, so the odds of a fixed measurement depend on the energies only through differences. They also depend on the eigenstates: from |0⟩, H = (ħω/2)Z never gives 1 and H = (ħω/2)X gives 1 at T/2, with the same gap. ⟨H⟩ itself moves by c. If E_0 = E_1, U is a global phase and no relative phase turns.

**P3, one qubit.** (n·σ)² = I, so the series splits into cos(ωt/2) I − i sin(ωt/2) n·σ. With [n·σ, r·σ] = 2i (n × r)·σ and dρ/dt = −(i/ħ)[H, ρ], dr/dt = ω n × r. The ⟨1|U|0⟩ entry is −i sin(ωt/2)(n_x + i n_y), so P1 = sin²α sin²(ωt/2) for n = (sin α, 0, cos α).

**P4, H that changes.** Over short steps with fixed H the solutions multiply, later ones on the left. For X during a time a = 0.9 and then Z during 0.7 (ħ = 1) the product is not the exponential of the sum. Started as 0, ⟨X⟩ = 0 before the switch and ⟨Z⟩ = −0.23 after it: the mean energy changes.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Page numbers are PDF pages. Every cited page was opened again for the final check, and each one holds its claim. The printed page is the PDF page.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf | Fall 2013 notes, chapter 6 | 4de0ffc54c76fec10402fbf95df7eefa11a821acd7e1b7b5c4d5cea3aa7448bc | Sections 2.1 to 2.3 (pp. 10 to 17) |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/7c376a3b5b27e5ea586a7e37b85a05d3_MIT8_05F13_Chap_07.pdf | chapter 7, November 15, 2013 | a6299201ef0ece84fe0d459c5905aae1fdf6508eb069efd7f8ef6440f3c98465 | Sections 2 and 3 (pp. 2 to 7) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 25.2 (pp. 208 to 210) |

The arXiv pages were checked for later versions and withdrawal notes on 2026-12-25: none. No separate search for errata of the lecture notes was made; every formula taken from them is also proved above.

## Lab comparison

All 145,524 settings (4 starts, 181 tilts, 201 times) were rebuilt: state, point, odds in both bases, energy, and the texts for H, the ket and the energy. The full readout was compared as text at 76,008 of them. One kind of wrong rounding was found, at 48 settings with tilts of 18°, 36°, 54° and so on: a coordinate of exactly 7/8 showed as 0.87 (start 0, tilt 18°, 0.70 T). After the fix: 0 differences. On the page, every control and hostile slider values gave the calculated text. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding.

The texts for the energy and the chance to read 1 now say "≈" or "about" when they are rounded. After that change 60,604 texts were compared again with own numbers in Python, 0 differences, and the page gave the same text at 432 settings.

The last run changed S in 381 places, one at a time; `time-evolution.test.ts` ran (only this file). The tests see 347 (268 before). Each of the other 34 was then run over 4 starts, 181 tilts, 201 times, both measurements, with shot counts from 492 fixed draws at 15 of the tilts. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 34 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a sum, product or limit, `<` against `<=` at a limit that this run did not reach, a second route to the same cos 45°, and guards in the Guess.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:30, 50 | te-04, te-05: what the gap does and does not fix | [2de77606](https://github.com/alinademi/quantum-computing-central/commit/2de7760690c26a21708a3f6ea64999162830fd89) |
| P2 | L:30 | te-06: no phase rule at the student level | [2de77606](https://github.com/alinademi/quantum-computing-central/commit/2de7760690c26a21708a3f6ea64999162830fd89) |
| P2 | L:52, 58 | n·σ, S, γ and "time-ordered product" had no meaning on the page or in the Needs | [0fd33840](https://github.com/alinademi/quantum-computing-central/commit/0fd33840264777126c50ae2ffdad3e137b3462ce) |
| P2 | S:274 | The Guess reason named "Z measurement", which is not a control | [7787cbbf](https://github.com/alinademi/quantum-computing-central/commit/7787cbbf1c7551ce64236a6257ce489aeec8aee3) |
| P2 | T | 95 changes of the lab, most of them readout texts, were seen by no test | [7787cbbf](https://github.com/alinademi/quantum-computing-central/commit/7787cbbf1c7551ce64236a6257ce489aeec8aee3) |
| P3 | S:164, 230, 231; C:62; L:60 | Rounding of an exact tie; "after one full turn" for a point that does not move; "non-scalar" in the note; P1 not named | [7787cbbf](https://github.com/alinademi/quantum-computing-central/commit/7787cbbf1c7551ce64236a6257ce489aeec8aee3) |
| P2 | S:209, 233 | A rounded energy or chance was shown as exact | [9ded3dd3](https://github.com/alinademi/quantum-computing-central/commit/9ded3dd3386dfd0cef64f168ac7b445a6c6b46f5) |
| P2 | L:16 to 22 | Kid level: eigenstate, relative phase, T, ħω, ⟨H⟩ and the X basis stand in the lab and were not explained | [9ded3dd3](https://github.com/alinademi/quantum-computing-central/commit/9ded3dd3386dfd0cef64f168ac7b445a6c6b46f5) |
| P2 | T; C:62 | 8 changes that alter a shown text or a draw were seen by no test; the note was in no test | [9ded3dd3](https://github.com/alinademi/quantum-computing-central/commit/9ded3dd3386dfd0cef64f168ac7b445a6c6b46f5), [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |
| P2 | S:276 at 87e42735 | The note, new in this audit, said that a chance with "about" is rounded to a whole percent. False: under 1% and over 99% it has one decimal (start \|0⟩, tilt 5°, 0.50 T: "about 0.8%") | [555e5057](https://github.com/alinademi/quantum-computing-central/commit/555e505708350b678305b485b1154495c748ed4c) |
| P2 | T; S:209 at 87e42735 | No test had a small energy that is not 0: with the limit for "0" at 0.04 in place of 0.005 all tests passed. Now cos 88° must read "≈ 0.03 × ħω/2" | [555e5057](https://github.com/alinademi/quantum-computing-central/commit/555e505708350b678305b485b1154495c748ed4c) |

## Changed claims, 2026-12-25, revision 555e505708350b678305b485b1154495c748ed4c

The student level writes the phase factor of an eigenstate and says that, of the energies, only the gap matters. The engineer level says the same for a fixed measurement, defines n·σ, S and γ, explains the time-ordered product and says that the mean energy can change when H does. The kid level explains the words of the lab. The lab marks rounded energies and chances, and its note says when a chance keeps one decimal.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The review found that the note on rounding was false for chances under 1% and over 99%, and that no test had a small energy that is not 0. Both were repaired before this revision.

Open, small (P3): with "≈", a number that is 1 only after rounding is shown as 1. At tilt 5° the energy of |0⟩ reads "≈ 1.00 × ħω/2" for 0.9962, and after half a turn the state starts with "≈ −i|0⟩" for a size of 0.9962.
