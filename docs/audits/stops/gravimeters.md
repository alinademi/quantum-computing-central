# gravimeters: lesson build (#218)

[Issue #218](https://github.com/alinademi/quantum-algos/issues/218). Writer evidence for a new lesson. Audited 2026-12-24 at commit 913a1d83d14500df311152fe82ca951bb3717593. Line numbers refer to `src/content/stops/gravimeters.mdx` at that commit. Model `src/lib/sims/gravimeters.ts`, tests `gravimeters.test.ts`.

**Scope:** atom gravity sensors that find things underground: gradiometer signal, a tunnel model, reported field and flight results. **Needs:** atom-interferometry (built, linked); it owns the kaT² phase, vibration, dead time and the Peters and Janvier figures.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| gr-01 | Gravimeter and gradiometer; two clouds with the same pulses cancel shared shaking (3, 26-28) | Definition | PROVEN | P1 | ideal, said |
| gr-02 | Earth's gradient 2g/r, about 3,080 E over 1 m (30, 46) | Calculation | PROVEN | P2; G M/r² from OpenStax UP1 13.2; radius from the NASA fact sheet | round still Earth, said |
| gr-03 | 1 E = 10⁻⁹ s⁻²; 1 mGal = 10⁻⁵ m/s² (30, 54) | Definition | SOURCE-VERIFIED | Stray p.2; Geiger p.9 | none |
| gr-04 | Sensitivity, stability and accuracy as used here (32) | Definition | PROVEN | definitions, used consistently below | none |
| gr-05 | ΔΦ = kT²Γd (40-44) | Formula | PROVEN | P1 | none |
| gr-06 | Long round tunnel: δg = 2Gλd/(h1h2), Γ = 2Gλ/(h1h2); only density times area (6, 48-52) | Formula | PROVEN | P3; G from CODATA 2022 p.1 | infinite, round, nothing else, said |
| gr-07 | Stray: sensitivity 466 ± 8 E/√Hz; 20 E in 10 minutes; test masses 205 ± 13.1 against 202 E (58-60) | Report of experiment | SOURCE-VERIFIED | Stray p.2, p.3 | each labelled |
| gr-08 | Stray survey: tunnel known from building plans, 2 m by 2 m, 8.5 m line, 0.5 m steps, SNR 8, centre depth 1.89 +2.3 −0.59 m under a box-shape and soil-density assumption (61) | Report of experiment | SOURCE-VERIFIED | Stray p.2, p.4 | assumptions beside the depth |
| gr-09 | Freier: 96 nm/s²/√Hz, 0.5 nm/s² at 10⁵ s, accuracy 39 nm/s², compared with superconducting and falling-mirror gravimeters (63-68) | Report of experiment | SOURCE-VERIFIED | Freier p.1, p.3 | none |
| gr-10 | Bidel: Iceland April 2017; repeat estimate 1.7 to 3.9 mGal; against ground data spread 3.3 to 6.2, mean −0.7 to −1.9 mGal (70-73) | Report of experiment | SOURCE-VERIFIED | Bidel p.1 | the repeat figure is marked as not an accuracy |
| gr-11 | Lab: clouds at 0.5 and 1.5 m; round model gives 119 E, paper's site model 150 E, and how the models differ (77-81) | Calculation and report | PROVEN / SOURCE-VERIFIED | P3, tests; Stray p.4 (model), p.8 (cloud heights) | the page lists the differences and does not say which one causes the gap |
| gr-12 | Guess: 2.5 to 5 m gives less than a third (78) | Calculation | PROVEN | P4 | none |

## Proofs

**P1.** Each cloud's phase is k gᵢ T² (atom-interferometry lesson, for ideal pulses). Both see the same mirror motion, which adds the same term to each. The difference is k T² (g₁ − g₂) = k T² Γ d.

**P2.** g(r) = G M / r², so dg/dr = −2 G M / r³ = −2 g / r. With g = 9.81 m/s² and r = 6,371,000 m the size is 3.08 × 10⁻⁶ s⁻².

**P3.** For an infinite line with mass λ per metre, Gauss's law over a cylinder of radius s and length L gives g · 2πsL = 4πGλL, so g = 2Gλ/s. The same holds outside any round cylinder with that mass per metre, by symmetry. Directly above, g(h) = 2Gλ/h, so g(h₁) − g(h₂) = 2Gλ (h₂ − h₁)/(h₁h₂). At x to the side the vertical part is 2Gλh/(x² + h²). A hole removes mass, so the sizes are those with the soil's density.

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

**Independent review:** Pending.
