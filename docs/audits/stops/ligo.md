# ligo: lesson build (#259)

[Issue #259](https://github.com/alinademi/quantum-computing-central/issues/259). Writer evidence for a new lesson. Audited 2026-12-24 at commit beb5139561ed494a4472c0bfbfa9182c8d00dea1. Line numbers refer to `src/content/stops/ligo.mdx` at that commit. Sim `src/lib/sims/ligo.ts`, tests `ligo.test.ts`.

**Scope:** LIGO has used squeezed light in its runs since 2019, and frequency-dependent squeezing since 2023. **Needs:** squeezing (built). The squeezing lesson owns the definition and the loss sum; its sentence on the 2023 paper is repeated here word for word in meaning and figures, and that page is not changed.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| lg-01 | Description and answer: squeezed light against quantum noise, in runs since 2019, turned with frequency since 2023 (2, 3) | Summary | covered by lg-06, lg-07 | those rows | none |
| lg-02 | Myth: one squeeze angle lowers one noise and raises the other (5, 6) | Physics | PROVEN | proof 2 | myth wording is a judgment about what readers believe |
| lg-03 | Kid picture: flicker and pushes; dates (16-24) | Picture | covered by lg-04, lg-06, lg-07 | those rows | breaks stated |
| lg-04 | Two arms 4 km; shot noise at high, radiation pressure at low frequencies; squeezing sent into the output side (30, 32) | Physics, reported | SOURCE-VERIFIED | Ganapathy and others pp. 2, 3 | none |
| lg-05 | 6 dB cuts noise power to about a quarter, amplitude to about half, in an ideal detector where only shot noise counts (34) | Derived | PROVEN | proof 2; tests | ideal |
| lg-06 | Runs since April 2019 with squeezed light (36, 67) | Fact, reported | SOURCE-VERIFIED | Tse and others pp. 1, 2 | none |
| lg-07 | 2023: 4.0 dB Hanford, 5.8 dB Livingston near 1 kHz, data February to May 2023, cuts in shot noise; frequency-dependent squeezing also lowered noise at low frequencies (36) | Experiment, reported | SOURCE-VERIFIED | Ganapathy and others pp. 2, 5 | commissioning data before the fourth run; the Fig. 2 caption (p. 6) gives the two figures for the fixed angle |
| lg-08 | Squeezing loses to light loss and does nothing for non-quantum noise (38) | Physics | PROVEN for loss in the squeezing lesson; textbook for the rest | squeezing lesson | none |
| lg-09 | b1 = a1, b2 = a2 - K a1; vacuum noise (1/K + K)/2; fixed and turned formulas; K large at low frequencies (44-62) | Theorem | PROVEN; SOURCE-VERIFIED | proofs 1-3; Kimble and others Eqs. 16 (p. 8), 27 (p. 9), 48 (p. 11), 53 (p. 12) | lossless model |
| lg-10 | 300 m filter cavity turns the angle (62) | Fact, reported | SOURCE-VERIFIED | Ganapathy and others pp. 2, 5 | none |
| lg-11 | Late 2011 Hanford: shot noise, the limit above 400 Hz, 2.15 dB lower, about 22% in amplitude (derived: 1 - 10^(-2.15/20) = 0.22) (66) | Experiment, reported | SOURCE-VERIFIED; PROVEN (conversion) | Aasi and others p. 5 | arXiv version |
| lg-12 | 2019 run: up to 3 dB above 50 Hz; 2.7 dB (at 1.1-1.4 kHz, Livingston) and 2.0 dB (Hanford, band not stated); neutron star range +14% and +12% over no squeezing (67) | Experiment, reported | SOURCE-VERIFIED | Tse and others pp. 2, 3 | range gain against that paper's own comparison |
| lg-13 | 2023: range +15% to 18% over no squeezing; same angle at all frequencies would cut it 10% to 15% (68) | Experiment, reported | SOURCE-VERIFIED | Ganapathy and others p. 5 | same comparison |
| lg-14 | Inferred quantum part, other noise subtracted, up to 3 dB below the standard quantum limit, 35-75 Hz, Livingston; other noise about twice as large in amplitude; data date not stated (69) | Experiment, reported | SOURCE-VERIFIED | Jia and others pp. 2, 4 | inferred, not the total noise; said so |
| lg-15 | From April 2024: up to 5.2 dB Hanford, 6.1 dB Livingston around 2 kHz (70) | Experiment, reported | SOURCE-VERIFIED | Capote and others pp. 3, 18 | preprint version read |
| lg-16 | Lab rows, Guess, badge, not-shown list (74-77) | Model output | PROVEN (numerical) | proofs 2, 3; tests | ideal lossless detector, said beside the lab |

## Proofs

**1. Unsqueezed noise.** The readout b2 = a2 - K a1 + (signal of power 2K h^2/h_SQL^2). With vacuum, a1 and a2 are uncorrelated with equal unit noise, so the noise referred to h is h_SQL^2 (1 + K^2)/(2K) = h_SQL^2 (1/K + K)/2. It is at least h_SQL^2, with equality at K = 1.

**2. One fixed angle.** Squeezing a2 multiplies its noise power by e^(-2r) and that of a1 by e^(2r): (e^(-2r) + K^2 e^(2r))/(2K). As K goes to 0 the ratio to the unsqueezed value is e^(-2r); for large K it is e^(2r). At r = 6 dB (e^(-2r) = 0.251): the amplitude ratio is about 0.50 at small K.

**3. Turned angle.** The readout is the projection u.(a1, a2) with u = (-K, 1). Its noise is u^T V u with V the input covariance, smallest when the squeezed axis lies along u: |u|^2 e^(-2r), so (1/K + K) e^(-2r)/2. The tests repeat this with the 2 by 2 matrix and a search over angles.

## Not used

- Yu and others, Nature 2020 (arXiv:2002.01519), the earlier below-limit result without a filter cavity; not needed for the Scope.
- McCuller and others (arXiv:2003.13443), the 16 m filter cavity test.
- Buikema and others (arXiv:2008.01301), third-run performance.
- The median ranges of the fourth run (Capote and others p. 2): many upgrades together, so no squeezing claim can rest on them.

## What goes out of date

The reported list, with later runs.

## Source errors and errata

Aasi and others p. 5 (arXiv v1) prints "2.15 dB (28%) reduction in the shot noise". In amplitude 2.15 dB is a factor 1.28, so the noise is about 22% lower; 28% is the gain in sensitivity. The lesson writes 22%. No errata search was run. For Aasi, Jia, Capote and Kimble the arXiv versions were read, not the journal texts.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| aasi-2013-squeezed | https://arxiv.org/pdf/1310.0383v1 | 594477 | `0fb4d58152e6f5bf3368f62c5d95873c937b0e6754764992d440700ec19f3598` | title and authors on p. 1 | PDF pp. 5, 6 |
| tse-2019-squeezing | https://authors.library.caltech.edu/records/crg0q-cxa33/files/PhysRevLett.123.231107.pdf | 854200 | `0501f979f2a5b0f316b0864d44361382e805725f16f3560ca638fc35b9502f7e` | title and authors on p. 1 | PDF pp. 2, 3 |
| ganapathy-2023-squeezing | https://par.nsf.gov/servlets/purl/10557007 | 3884972 | `3e14a9083468d8bde06a24eabdf60449f04d79cc08975e6d43cca46c9a779d7f` | title and authors on p. 1 | PDF pp. 2, 3, 5, 6 |
| jia-2024-sql | https://arxiv.org/pdf/2404.14569v3 | 1137997 | `8184bb5223c6d56c268fdaa519e47826cda6b97d2d838f50819eb7dc13ea87a1` | title and authors on p. 1 | PDF pp. 2-4 |
| capote-2025-o4 | https://arxiv.org/pdf/2411.14607v1 | 3939354 | `f0468e52ec3aa532539da88af0038321725b76acc0b2f54c0c83cc059d15a269` | title and authors on p. 1 | PDF pp. 2, 3, 16, 18 |
| kimble-2001-qnd | https://arxiv.org/pdf/gr-qc/0008026v2 | 727704 | `8ff2fb965ba65fa55ee3113a953a6a4cb86f6b4a6b025e1e40b03de3d5137f34` | title and authors on p. 1 | PDF pp. 7-12 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#259](https://github.com/alinademi/quantum-computing-central/issues/259).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
