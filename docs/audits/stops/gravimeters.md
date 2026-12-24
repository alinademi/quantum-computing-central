# gravimeters: lesson build (#218)

[Issue #218](https://github.com/alinademi/quantum-algos/issues/218). Writer evidence for a new lesson. Audited 2026-12-24 at commit 8e22a6f21ca1546d12ff465a98b3e74587d1f209. Line numbers refer to `src/content/stops/gravimeters.mdx` at that commit. Model `src/lib/sims/gravimeters.ts`, tests `gravimeters.test.ts`.

**Scope:** atom gravity sensors that find things underground: gradiometer signal, a tunnel model, reported field and flight results. **Needs:** atom-interferometry (built, linked); it owns the kaT² phase, vibration, dead time and the Peters and Janvier figures.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| gr-01 | Gravimeter and gradiometer; two clouds with the same pulses cancel shared shaking (3, 26-28) | Definition | PROVEN | P1 | ideal, said |
| gr-02 | Earth's gradient 2g/r, about 3,080 E over 1 m (30, 46) | Calculation | PROVEN | P2; G M/r² from OpenStax UP1 13.2; radius from the NASA fact sheet | round still Earth, said |
| gr-03 | 1 E = 10⁻⁹ s⁻²; 1 mGal = 10⁻⁵ m/s² (30, 60) | Definition | SOURCE-VERIFIED | Stray p.2; Geiger p.9 | none |
| gr-04 | Sensitivity, stability and accuracy as used here (32) | Definition | PROVEN | definitions, used consistently below | none |
| gr-05 | ΔΦ = kT²Γd (40-44) | Formula | PROVEN | P1 | none |
| gr-06 | Long round tunnel: Γ_tunnel = −2Gλ/(h1h2) right above, so it takes away from the Earth’s +2g/r; positive beyond x = √(h1h2); only density times area (6, 30, 48-58) | Formula | PROVEN | P3; G from CODATA 2022 p.1; sign test | infinite, round, nothing else, said |
| gr-07 | Stray: sensitivity 466 ± 8 E/√Hz; 20 E in 10 minutes; test masses 205 ± 13.1 against 202 E (64-66) | Report of experiment | SOURCE-VERIFIED | Stray p.2, p.3 | each labelled |
| gr-08 | Stray survey: tunnel known from building plans, 2 m by 2 m, 8.5 m line, 0.5 m steps, SNR 8, centre depth 1.89 +2.3 −0.59 m under a box-shape and soil-density assumption (67) | Report of experiment | SOURCE-VERIFIED | Stray p.2, p.4 | assumptions beside the depth |
| gr-09 | Freier: 96 nm/s²/√Hz, 0.5 nm/s² at 10⁵ s, accuracy 39 nm/s², compared with superconducting and falling-mirror gravimeters (69-74) | Report of experiment | SOURCE-VERIFIED | Freier p.1, p.3 | none |
| gr-10 | Bidel: Iceland April 2017; repeat estimate 1.7 to 3.9 mGal; against ground data spread 3.3 to 6.2, mean −0.7 to −1.9 mGal (76-79) | Report of experiment | SOURCE-VERIFIED | Bidel p.1 | the repeat figure is marked as not an accuracy |
| gr-11 | Lab: clouds at 0.5 and 1.5 m; round model takes away 119 E, the paper’s site model has a peak signal of 150 E (sizes compared, sign below), and how the models differ (83-87) | Calculation and report | PROVEN / SOURCE-VERIFIED | P3, tests; Stray p.4 (model), p.8 (cloud heights) | the page lists the differences and does not say which one causes the gap |
| gr-12 | Guess: 2.5 to 5 m gives less than a third (84) | Calculation | PROVEN | P4 | none |

## Proofs

**P1.** Each cloud's phase is k gᵢ T² (atom-interferometry lesson, for ideal pulses). Both see the same mirror motion, which adds the same term to each. The difference is k T² (g₁ − g₂) = k T² Γ d.

**P2.** g(r) = G M / r², so dg/dr = −2 G M / r³ = −2 g / r. With g = 9.81 m/s² and r = 6,371,000 m the size is 3.08 × 10⁻⁶ s⁻².

**P3.** For an infinite line with mass λ per metre, Gauss's law over a cylinder of radius s and length L gives g · 2πsL = 4πGλL, so g = 2Gλ/s toward the line. The same holds outside a full round cylinder with that mass per metre, by symmetry. g is counted downward, cloud 1 is the lower one, Γ = (g₁ − g₂)/d. The Earth's g falls with height, so its Γ is +2g/r. A tunnel is that cylinder taken away, so its part of the downward pull at height h and offset x is −2Gλh/(x² + h²). Then Γ_tunnel = −(2Gλ/d) [h₁/(x² + h₁²) − h₂/(x² + h₂²)]. The bracket is d (h₁h₂ − x²) / ((x² + h₁²)(x² + h₂²)), so Γ_tunnel = −2Gλ (h₁h₂ − x²) / ((x² + h₁²)(x² + h₂²)). At x = 0 this is −2Gλ/(h₁h₂), and it changes sign at x = √(h₁h₂). The lab shows −Γ_tunnel, named as what is taken away.

**Sign in the paper.** Stray p.4 calls 150 E the "estimated peak signal from the tunnel". No definition of the sign or order of the two clouds was found: the text of all 15 PDF pages was searched for it, and pages 3 and 4 were read. Its Fig. 3a (p.4) plots the gravity gradient along the line with the lowest values above the tunnel, roughly 150 E under the values at the ends. So 150 E is the size of a dip there, the same direction as P3, and the page compares sizes only.

**P4.** With d = 1 m the signal goes like 1/(h(h+1)). At h = 2.5 it is 1/8.75 and at h = 5 it is 1/30. The ratio is 0.29.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages. Europe PMC and PMC refused scripted PDF and page requests; they were not retried, and the university repository copy is used.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| stray-2022-gravity | published, repository copy, CC BY | 9940167 | `c28758d3907e671ad307041a762f88029dc6a73bb6aafcef395a57df72a11b41` | title, authors, DOI on p.1 | 1-5, 8, 9 |
| freier-2015-gain | arXiv v1 | 779506 | `67f357aeedd37db29813eeac3563928a46c6ee346b057b4ae48dcf00a7480c81` | arXiv stamp | 1, 3, 4 |
| bidel-2019-airborne | arXiv v1 | 6931744 | `dc0684069bad92246ba82ce3bb012020a40e762a9034b3601f05730c4e754cff` | arXiv stamp | 1-3 |
| geiger-2020-inertial | arXiv v1 | 4112755 | `902a0e1c631c38d716ccad72fb7a5e9406c406bfbf52358b1e29f898a2a153ca` | arXiv stamp | 7, 9 |
| nasa-earth-factsheet | read 2026-12-24 | 5490 | `1b06e3ec31249d063d40d1b38837fac89ddcd2f4b25268b38e8a6d5f413e70ef` | page title | HTML |
| ling-2016-up1 | OpenStax 13.2 | 366313 | `2eae8059c970a3bcbc16dcbfea805a8e87d26aa2e30231b3895bcd88e4547149` | section number and title | HTML |
| nist-2022-codata | CODATA 2022 | 193554 | `5c4a2c8127a80698d05f4d682bd4cac200dabcd9c2e9dd783661a0aa60f4bb1c` | table title | 1 |

**Not checked:** Peters and others 1999 (not requested); the ship survey paper; journal errata; screen readers (#587).

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#218](https://github.com/alinademi/quantum-algos/issues/218).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
