# dynamical-decoupling: lesson build (#215)

[Issue #215](https://github.com/alinademi/quantum-computing-central/issues/215). Writer evidence for a new lesson. Audited 2026-12-24 at commit e9643ae7552b8b2a0cf6b6c216cc0d8b9287ff9a. Line numbers refer to `src/content/stops/dynamical-decoupling.mdx` at that commit. Model `src/lib/sims/dynamical-decoupling.ts`, tests `dynamical-decoupling.test.ts`, lab entry `src/lib/labs/dynamical-decoupling.ts`.

**Scope:** a train of π pulses as a lock-in detector for an alternating signal: what cancels, what adds up, at which frequencies. Echo against static noise, drift, the filter function, CPMG, XY4 and noise at resonance stay in error-suppression; the two-pulse fringe stays in ramsey; T2 against T2* stays in t1-t2.

**Model:** one qubit, H(t) = ½ γV(t) Z (the field only turns the phase), n π pulses about X, instant and perfect, at (j − ½)T/n, no decay, no other noise.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dd-01 | A steady field cancels and a field in step with the flips adds up, at the chosen frequency and its odd multiples (2-6, 30-33) | Theorem | PROVEN | P2, P3; tests | "With ideal pulses at the right times" |
| dd-02 | Myth numbers 0.6366 and −0.2122 at 4 and 12 cycles, 8 pulses (6) | Derivation | PROVEN | P3 with m = 1 and 3; test | none |
| dd-03 | Scoreboard picture and where it breaks (16-24) | Picture | PROVEN as a picture | P2, P3; limits on line 24 | none |
| dd-04 | One pulse is the spin echo (32) | Record | SOURCE-VERIFIED | 1611.02427v2 p. 20, which credits Hahn 1950 | Hahn's paper itself not read; said "as told by" |
| dd-05 | Matched frequency 1/(2τ) (33) | Theorem | PROVEN | P3: c = n/2 gives f = n/(2T) = 1/(2τ) | none |
| dd-06 | Worked example: 0, 2/π rad, −0.21 rad (35-39) | Derivation | PROVEN | P2, P3; tests | none |
| dd-07 | A quarter period late collects 0 (41) | Theorem | PROVEN | P3, α = −π/2 | Assumptions on the same line |
| dd-08 | Phase φ = ∫sγV dt and P(1) = (1 + sin φ)/2 (47-53) | Theorem | PROVEN | P1 | none |
| dd-09 | W and its value for a steady field (55-61) | Theorem | PROVEN | P2 | none |
| dd-10 | Matched and odd multiples (63-71) | Theorem | PROVEN | P3; test | none |
| dd-11 | Closed form for an even number of pulses; it does not hold for an odd number (73-79) | Theorem | PROVEN | P4; tests for both parities | See Source errors |
| dd-12 | Slow noise: at most aT²/(4n) (81-85) | Bound | PROVEN | P5; test | none |
| dd-13 | Whole turns; with a random start phase the average phase is zero (87) | Theorem and source | PROVEN; SOURCE-VERIFIED | W is linear in cos α and sin α, so its mean over a full turn is 0; 1611.02427v2 p. 22 | none |
| dd-14 | Strontium-88 ion, up to 700 pulses at 312.5 Hz, coherence 1.4(2) s, 25.5 pT/√Hz at 560 ms (89) | Experiment | SOURCE-VERIFIED | 1101.4885v1 p. 5 (ion), p. 8 (numbers) | Preprint read, not the journal text; dated 2011 |
| dd-15 | Lab, guess, badges "Math calculation" and "Ideal probabilities" (93-95) | Model output | PROVEN | P6; exact segment sum; tests; browser pass | none |

## Proofs

**P1.** X Z X = −Z, so in the frame that follows the pulses the field enters as ½ γV(t) s(t) Z with s = ±1. From |+⟩ the state there has phase φ = ∫sγV dt, with ⟨Y⟩ = sin φ. The state in the laboratory frame is Xⁿ times that state, and Xⁿ Y Xⁿ = (−1)ⁿ Y. Swapping the two results for odd n removes the sign, so P(1) = (1 + sin φ)/2.

**P2.** Cut the window into n stretches of length 1/n. Each has a pulse in its middle, so s is +1 on one half and −1 on the other. A constant gives 0 on each.

**P3.** With x = nu, s = sgn cos πx. For c = mn/2 the signal is cos(πmx + α). For odd m both factors change sign when x grows by 1, so their product has period 1 and W = ∫₀¹ = ∫₀^½ cos(πmx + α) dx − ∫_½^1 cos(πmx + α) dx = [2 sin(πm/2 + α) − sin α − sin(πm + α)]/(πm) = 2 sin(πm/2 + α)/(πm) = (−1)^((m−1)/2) (2/(πm)) cos α.

**P4.** Let n be even, ω = 2πc/n, and ω not an odd multiple of π. Put Z = ∫₀ⁿ sgn(cos πx) e^(iωx) dx, so W = Re(e^(iα) Z)/n. Since s(x + 1) = −s(x), Z = G C with G = Σ_{k<n} (−e^(iω))^k = (1 − e^(iωn))/(1 + e^(iω)) and C = ∫₀¹ = (2e^(iω/2) − 1 − e^(iω))/(iω). Using 1 + e^(iω) = 2 e^(iω/2) cos(ω/2): Z = e^(iωn/2) (2/ω) sin(ωn/2) (1 − sec(ω/2)). Since ωn/2 = πc this gives the form on the page (its value at c = 0 is the limit, 0).

**P5.** Take one stretch of length τ = T/n with the pulse in its middle. s integrates to 0 there, so ∫sδ = ∫s (δ − δ(middle)), at most ∫ a|t − middle| dt = aτ²/4. Sum over n stretches.

**P6.** cos(2πcu + α) = cos α cos(2πcu) − sin α sin(2πcu), so W(α) = cos α W(0) + sin α W(π/2), largest value √(W(0)² + W(π/2)²).

## Source errors and errata

1611.02427v2 Eq. 66 (p. 21) gives the weighting function of this pulse train and states no condition on the parity of n. It agrees with a direct sum for even n and not for odd n. With u = t/T and c cycles per window: n = 3, c = 0.39, α = 0: direct sum +0.02331, Eq. 66 gives −0.02331. n = 3, c = 0.39, α = 1.9: 0.00041 against 0.06881. n = 1, c = 0.9, α = 1.9: −0.68997 against 0.00337. The value at resonance (Eq. 70) agrees with P3 for every n tried. The page quotes Eq. 66 for even n only and the lab does not use it. No search for published errata was made.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| degen-2017-sensing | https://arxiv.org/pdf/1611.02427v2 | v2 | 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | 20-22, and the section headings |
| kotler-2011-lockin | https://arxiv.org/pdf/1101.4885v1 | v1 | 439937 | `75876272208c3612272c93e3b078cdd311be6021752646f9323d062cca3719ec` | 1-8 |
| barry-2020-nv | https://arxiv.org/pdf/1903.08176v2 | v2 | 6727699 | `b2e593dad7433c9a115be66017f0916f05fa8c344a7ef1331f40be3c9e234814` | 22 (section heading of the pick) |

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#215](https://github.com/alinademi/quantum-computing-central/issues/215).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
