# magnetometers: lesson build (#219)

[Issue #219](https://github.com/alinademi/quantum-algos/issues/219). Writer evidence for a new lesson. Audited 2026-12-24 at commit 87828e6d2f38ff092e9553a029fff9be8bb9e51a. Line numbers refer to `src/content/stops/magnetometers.mdx` at that commit. Model `src/lib/sims/magnetometers.ts`, tests `magnetometers.test.ts`.

**Scope:** SQUIDs and optically pumped atom sensors that read tiny magnetic fields, such as from the brain. **Needs:** ramsey (built, linked); josephson-junction (built, linked). Diamond sensors belong to a later lesson and get one item.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| mg-01 | Earth's field about 25,000 to 65,000 nT (26) | Measurement | SOURCE-VERIFIED | NOAA NCEI FAQ | none |
| mg-02 | Brain fields around 100 fT, hundreds of millions of times below the Earth's (16, 26) | Report and calculation | SOURCE-VERIFIED / PROVEN | Degen p.8; 50,000 nT / 100 fT = 5 × 10⁸ | none |
| mg-03 | SQUID critical current 2I₀\|cos(πΦ/Φ₀)\|, Φ₀ = h/2e, repeats each quantum (3, 28, 38-42) | Formula | PROVEN | P1; Martínez-Pérez and Koelle p.3, Eq. 7 | identical junctions, no inductance, said |
| mg-04 | Feedback follows changes over many quanta (42) | Report | SOURCE-VERIFIED | Martínez-Pérez and Koelle p.4 | none |
| mg-05 | Spins precess at a rate set by the field; rubidium-87 about 7 Hz per nT (30, 44) | Formula | PROVEN / SOURCE-VERIFIED | P2; Tierney p.3 | weak field, said |
| mg-06 | δB of order ħ/(gμ_B√(NτT)) (44) | Formula, order of magnitude | SOURCE-VERIFIED | Budker and Romalis p.2, Eq. 1 | reported, not derived here |
| mg-07 | SQUID brain systems use liquid helium; SQUID magnetometers down to about 1 fT/√Hz (48) | Report | SOURCE-VERIFIED | Boto p.4; Martínez-Pérez and Koelle p.1 | none |
| mg-08 | Zero-field vapour cell needs under 10 nT; rubidium cell about 150 °C (49) | Report | SOURCE-VERIFIED | Tierney p.5 | none |
| mg-09 | 160 aT/√Hz at 40 Hz, potassium, gradiometer, 0.45 cm³; ferrite and two mu-metal layers; natural bandwidth about 3 Hz (50) | Report of experiment | SOURCE-VERIFIED | Dang p.1, p.2 | laboratory figure, conditions beside it |
| mg-10 | Boto: 13 wearable rubidium sensors, about 15 fT/√Hz, ±1.5 nT, shielded room and coils, saturation in head movements without the coils, compared with a 275-channel cryogenic system (6, 51) | Report of experiment | SOURCE-VERIFIED | Boto p.5, p.6, p.8, p.9, p.13 | said of that study only |
| mg-11 | Diamond: room temperature, ensembles about pT/√Hz, a sensor about 1 nm from its source (52) | Report | SOURCE-VERIFIED | Barry p.3 | none |
| mg-12 | Noise per √Hz is a sensitivity, not stability or accuracy (54) | Definition | PROVEN | definitions | none |
| mg-13 | Lab rows and the guess (58-60) | Calculation | PROVEN | P1, P2, tests; h and e exact, CODATA 2022 p.1 | ideal model, said |

## Proofs

**P1.** Two identical junctions in parallel carry I = I₀ sin φ₁ + I₀ sin φ₂. With negligible loop inductance, the single-valued superconducting phase gives φ₁ − φ₂ = 2πΦ/Φ₀. So I = 2I₀ cos(πΦ/Φ₀) sin φ, with φ the mean of φ₁ and φ₂. The largest size over φ is 2I₀ |cos(πΦ/Φ₀)|. It has period Φ₀ in Φ, so one more quantum leaves it unchanged.

**P2.** For a uniform field B at right angles to a loop of area A, Φ = BA. A spin with gyromagnetic ratio γ precesses at γB/2π. For the rubidium-87 ground state with g_F = 1/2 in size, g_F μ_B / h = 7.0 Hz per nT.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages. PMC refused scripted page and PDF requests and the Nottingham repository page answered 403; they were not retried. University repository copies are used.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| boto-2018-wearable | peer reviewed version, University of Birmingham | 2149660 | `539ea0b40fefe46b009187b1ce37ac54a90d99869bb5e296e33f90f49cc69e9c` | title, authors, DOI on p.1 | 1, 4-6, 8, 9, 13 |
| tierney-2019-opm | published, UCL Discovery, CC BY | 995528 | `ef9fc04cc714d64641507e1d79af5326e820756b60cce3261619b63d7a371584` | title and authors on p.1 | 1, 3, 5, 9 |
| dang-2010-serf | arXiv v1 | 226256 | `4ddcdcf7c3aa61c25b5f09eceb22b3b98c6cd1528d62416a4711859a8cfefe9c` | arXiv stamp | 1-3 |
| martinez-perez-2016-nanosquids | arXiv v4 | 4329986 | `26193eb4f712e00b435d852d4a22df690da176f0951844f0bf52ea6ba9166443` | arXiv stamp | 1, 3, 4 |
| budker-2007-magnetometry | arXiv v1 | 478286 | `1933a35ea08d04090b486119e1b1d626de17da0ca10628f9e5ad18025997604f` | arXiv stamp | 1, 2 |
| barry-2020-nv | arXiv v2 | 6727699 | `b2e593dad7433c9a115be66017f0916f05fa8c344a7ef1331f40be3c9e234814` | arXiv stamp | 3 |
| degen-2017-sensing | arXiv v2 | 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | arXiv stamp | 8 |
| noaa-ncei-geomagnetism | read 2026-12-24 | 75064 | `47b1cb5569ed32f048ebcd792a1ec3e41824988c570bceb69a020f6830125024` | page title | HTML |
| nist-2022-codata | CODATA 2022 | 193554 | `5c4a2c8127a80698d05f4d682bd4cac200dabcd9c2e9dd783661a0aa60f4bb1c` | table title | 1 |

**Not checked:** journal versions where an arXiv version is used; errata; pages not listed above; screen readers (#587).

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#219](https://github.com/alinademi/quantum-algos/issues/219).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
