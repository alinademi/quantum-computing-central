# noise-channels: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/noise-channels.mdx`, S is `src/lib/sims/noise-channels.ts`, T is `src/lib/sims/noise-channels.test.ts`, C is `src/components/tools/NoiseChannels.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md); it was opened only after the attacks below. Result: FIX. The channel formulas hold. The lab gave its Guess away and rounded exact half percents two ways, and the kid level used words it did not explain.

Expected values came from plain Python 3.12 written for this audit. No lesson code produced one.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| nc-01 | Kraus form with Σ K†K = I is trace preserving and completely positive (L:41) | Theorem, finite dimension | PROVEN | The order K†K matters: with KK† amplitude damping would fail | P1 |
| nc-02 | Bit flip and phase flip maps, 1 − 2p; p = ½ is complete dephasing; p = 1 is a known gate (L:30, 31, 43, 44) | Theorem, 0 ≤ p ≤ 1 | PROVEN | 20,000 random complex points with p = 0, ½, 1 and random p: 4e-16 | P2; Wilde Sections 4.7.1, 4.7.2 (pp. 172 to 174, eqs. 4.330, 4.332, 4.339); Watrous (p. 300, printed 294) |
| nc-03 | Phase damping is the phase flip with 1 − 2p = √(1 − λ), so p from 0 to ½ (L:18, 31, 44) | Theorem, 0 ≤ λ ≤ 1 | PROVEN | p > ½ is not reached; the page says so | P2; Watrous (pp. 301, 302, printed 295, 296) for partial dephasing |
| nc-04 | Depolarizing replaces the qubit by I/2 with chance p; Pauli form with p/4; q = 3p/4 and 1 − 4q/3; q > ¾ is outside this p (L:32, 45) | Definition and theorem | PROVEN | q = 1 gives the factor −⅓: a valid channel, not a replacement | P3; Wilde Section 4.7.4 (p. 175, eqs. 4.344 to 4.347); Watrous (p. 302, printed 296) |
| nc-05 | Amplitude damping: √(1 − γ), γ + (1 − γ)z, a point at γ = 1, unique fixed state for γ > 0 (L:33, 46, 48) | Theorem | PROVEN | "More top to bottom than across" needs 0 < γ < 1; the page says so | P4; Wilde Section 4.7.5 (pp. 176, 177, eqs. 4.350 to 4.356) |
| nc-06 | "Each one shrinks, squashes or shifts the Bloch ball" (L:3) | Claim for all strengths | FALSE | At p = 1 the bit flip and the phase flip turn the ball and shrink nothing | Now "at strengths strictly between 0 and 1" |
| nc-07 | Bit flip, phase flip and depolarizing never raise the purity (L:48) | Theorem | PROVEN | The page gave "unital, so" and no reason. No counterexample in 60,000 random points | P5 |
| nc-08 | Amplitude damping can make a mixed state purer (L:20, 48) | Existence | PROVEN | "Noise always shrinks" is false: I/2 goes to length γ. 9,866 of 20,000 random points got longer | P4 |
| nc-09 | "It models energy loss, the T1 process on hardware" (L:48) | Model | FALSE without a condition | Warm surroundings also lift 0 to 1, so \|0⟩⟨0\| is not fixed | Now "surroundings too cold to give energy back". The T1 lesson states the same condition |
| nc-10 | A shorter arrow means no basis gives a definite result (L:20) | Theorem | PROVEN | The largest chance is ½(1 + length) | P5 |
| nc-11 | Lab result ½(1 + n·r′); example 90% (L:35, 50 to 56) | Theorem, n of length 1 | PROVEN | 0.1 gives x = 0.8 and 0.9 | P5 |
| nc-12 | Kid level explains the words of the lab | Scope and Needs | FALSE | "Dephasing", "coherence", "basis" and "fully mixed state" are lab words that no kid text of this page or its Needs explained; "purer" was not explained | Now explained at the kid level |
| nc-13 | Lab numbers, texts, Guess (S; C) | Ideal odds, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

## Proofs

**P1.** tr Σ KρK† = tr(Σ K†K ρ) = tr ρ. For σ ≥ 0 on the qubit and any second system, ⟨v|(K⊗I)σ(K⊗I)†|v⟩ = ⟨w|σ|w⟩ ≥ 0 with w = (K⊗I)†v, and a sum of positive matrices is positive.

**P2.** XYX = −Y, XZX = −Z, XXX = X, so (1 − p)ρ + pXρX keeps x and scales y and z by (1 − p) − p. The same with Z keeps z. For phase damping, K₀ρK₀† + K₁ρK₁† keeps ρ₀₀, multiplies ρ₀₁ by √(1 − λ) and gives (1 − λ)ρ₁₁ + λρ₁₁ = ρ₁₁. √(1 − λ) runs from 1 to 0, so p runs from 0 to ½.

**P3.** Each Pauli keeps one axis and flips two, so XρX + YρY + ZρZ = 2I − ρ for trace 1. Then (1 − 3p/4)ρ + (p/4)(2I − ρ) = (1 − p)ρ + pI/2. With q = 3p/4 the factor is 1 − 4q/3, and p ≤ 1 means q ≤ ¾.

**P4.** K₀ρK₀† + K₁ρK₁† has entries ρ₀₀ + γρ₁₁, (1 − γ)ρ₁₁ and √(1 − γ)ρ₀₁, so z goes to γ + (1 − γ)z. A fixed point needs γ(1 − z) = 0 and (1 − √(1 − γ))x = 0, the same for y: only |0⟩ for γ > 0. For 0 < γ < 1, 1 − γ < √(1 − γ).

**P5.** With no shift and factors f_k in [−1, 1], |r′|² = Σ f_k² r_k² ≤ |r|². For a unit vector n, ⟨n|ρ|n⟩ = ½(1 + n·r) ≤ ½(1 + |r|), which is below 1 when |r| < 1.

## Source manifest

All read as free PDF copies on 2026-12-25, logged out, HTTP 200. The copies stay outside git; fetch them again from the URL. Every page named in the table above was opened for this ledger. Page numbers are PDF pages; the printed number follows where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only one | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Section 10.1, Examples of qubit channels (pp. 299 to 302, printed 293 to 296) |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | arXiv v8, the last one | 2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee | Sections 4.7 to 4.7.5 (pp. 172 to 177) |

The arXiv pages were read on 2026-12-25 for later versions and withdrawal notes: none. No wider search for errata was made; every formula taken from a source is also proved above.

## Lab comparison

All 2,424 settings (4 noises, 101 strengths, 6 start states) were rebuilt from the definitions: point, chance and every text. Numbers: 0 differences before and after. Text before the fix: exact half percents of depolarizing noise were rounded both ways (97.5% as "98%", 96.5% as "96%"), 99.5% was "over 99%", and rounded odds and points had no "about". The first readout showed 80%, the answer of the Guess under which it stands. After the fix: 0 differences in 12,120 texts, and the page itself gave the same texts at all 2,424 settings. Hostile slider values (−5, 999, text, empty, 20.7) stay in range. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels: no overflow, no console error, no automatic WCAG 2.2 AA finding. The controls work by keyboard, and the smallest is 44px.

The last run changed S in 331 places, one at a time; `noise-channels.test.ts` ran (only this file). The tests see 300 (258 of 315 before). Each of the other 31 was then run over all 2,424 settings, with 100 fixed draws each and with 0 and 100 kept copies, and 360 turns of the ball. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 31 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a product or sum, `<` against `<=` at a limit that this run did not reach, two axes with the same factor, and float dust that the text hides.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | S:264 to 270 | The first readout gave the answer of the Guess, and the reason did not name the controls | [1938614e](https://github.com/alinademi/quantum-computing-central/commit/1938614e130cab716a6c556c21b54a241758ae8a) |
| P2 | S:153 to 175 | Exact half percents rounded two ways; rounded numbers without "about" | [1938614e](https://github.com/alinademi/quantum-computing-central/commit/1938614e130cab716a6c556c21b54a241758ae8a) |
| P2 | L:18, 20 | nc-12 | [4ac709de](https://github.com/alinademi/quantum-computing-central/commit/4ac709de202f8d13d6123c51102ea0a5ba547386), [7b01afdb](https://github.com/alinademi/quantum-computing-central/commit/7b01afdba0c2c45efc8483921f6f2f9f439c18b0) |
| P2 | L:48 | nc-09 | [4ac709de](https://github.com/alinademi/quantum-computing-central/commit/4ac709de202f8d13d6123c51102ea0a5ba547386) |
| P2 | T, C | 57 changes of the lab were seen by no test, and the note under the picture was in no test | [1938614e](https://github.com/alinademi/quantum-computing-central/commit/1938614e130cab716a6c556c21b54a241758ae8a), [0b1ea073](https://github.com/alinademi/quantum-computing-central/commit/0b1ea073a820ffc5339ec2250a72a3abcaf42f44), [30c2a0a3](https://github.com/alinademi/quantum-computing-central/commit/30c2a0a37bdb0a0d89a65a4660730f6f4bb27014), [5a953660](https://github.com/alinademi/quantum-computing-central/commit/5a9536604981b1ad3c00447f1161fb316fdfa3fb) |
| P3 | L:3, 41, 48 | nc-06; the ball becomes a line at p = ½, which is no "extreme"; no reason for nc-07; a hard sentence on complete positivity | [4ac709de](https://github.com/alinademi/quantum-computing-central/commit/4ac709de202f8d13d6123c51102ea0a5ba547386) |
| P3 | L:20 | "No basis gives a definite result" now says "the same result every time" | [35fc3d5f](https://github.com/alinademi/quantum-computing-central/commit/35fc3d5ffafe8a691d691d45be4031e01e0ff4f8) |
| P2 | T | 3 changes that alter a shown text or the drawn sphere were seen by no test | [e11ea360](https://github.com/alinademi/quantum-computing-central/commit/e11ea360a251313426e94a66c881f10143253509) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The answer names the strengths. The kid level explains coherence, dephasing, basis and the fully mixed state. The engineer level says why three of the channels never raise purity, and that amplitude damping is loss to cold surroundings. The lab shows half percents in full and says "about" for rounded numbers. The Guess asks for p = 0.30 (70%). The kid level says that with a shorter arrow no basis gives the same result every time.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay. The canvas pictures were looked at by eye at 320px for one setting; their dot positions are tested only through the layout numbers.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The audit above compared 12,120 texts over all 2,424 settings with its own numbers, 0 differences, and the page gave the same texts.
