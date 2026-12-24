# rydberg-sensors: lesson build (#191)

[Issue #191](https://github.com/alinademi/quantum-algos/issues/191). Writer evidence for a new lesson. Audited 2026-12-24 at commit e4d3e107eef9d88f5d1d8761cfca90d7fb8b21fe. Line numbers refer to `src/content/stops/rydberg-sensors.mdx` at that commit. Model `src/lib/sims/rydberg-sensors.ts`, tests `rydberg-sensors.test.ts`.

**Scope:** atoms in a glass cell as calibrated sensors of electric fields and radio. **Needs:** quantum-sensing, neutral-atoms (both built). Rydberg states and blockade are in neutral-atoms. The 1 over sqrt N rule has its own lesson and is not derived here.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ry-01 | Two lasers make a window; a resonant radio field splits it; the split gives the field; SI traceable (3, 16-20, 30) | Source fact | SOURCE-VERIFIED | Holloway p.3-4 | none |
| ry-02 | Strong coupling between neighbouring high levels (28) | Source fact | SOURCE-VERIFIED | Sedlacek p.4 | none |
| ry-03 | Tunable from about 1 to 500 GHz (30) | Source fact | SOURCE-VERIFIED | Holloway p.3 | none |
| ry-04 | White noise: smallest field is S sqrt(B) (32) | Rule | PROVEN | P1; tests | White noise only, said |
| ry-05 | About 30 µV/cm per sqrt Hz in the first cell demonstration (34) | Experiment | SOURCE-VERIFIED | Sedlacek p.1 | See source errors |
| ry-06 | 1 cm sensors, 30 kHz to 30 MHz: today's less sensitive than a small amplified antenna; ideal ones may do far better (6, 36) | Calculation | SOURCE-VERIFIED | Backes p.1 | Their scope, said |
| ry-07 | Field from the split, with λp/λc when the probe is scanned (42-48) | Theorem | SOURCE-VERIFIED | Holloway p.4 Eqs. 7, 8 and p.7 Eq. 12; P2 | Coupling and radio on resonance, said |
| ry-08 | Sedlacek's v1 text states the factor the other way round (48) | Source fact | SOURCE-VERIFIED | Sedlacek p.5; Holloway p.7; P2 | Source error, below |
| ry-09 | Worked example: 786 µV/cm (50) | Calculation | PROVEN | tests; dipole moment from Sedlacek p.5 | none |
| ry-10 | A local oscillator gives a response in proportion to the weak field, with phase (52) | Source fact | SOURCE-VERIFIED | Jing p.1-2 | none |
| ry-11 | Four results with frequency, bandwidth and limit or "not given" (56-59) | Experiment | SOURCE-VERIFIED | Sedlacek p.1; Jing p.4, p.7; Yan p.1; Wang p.4 | Wang marked equivalent |
| ry-12 | Instantaneous bandwidth of order 10 MHz through the window; 1 over sqrt atom number in the ideal case (61) | Source fact | SOURCE-VERIFIED | Meyer p.2; Zhang p.1 | none |
| ry-13 | A 1 cm passive dipole is calculated to detect lower fields near 15 GHz (65) | Calculation | SOURCE-VERIFIED | Meyer p.9 | none |
| ry-14 | 819 and 2 µV/cm per sqrt Hz; compared with a calculated 3 cm dipole (66) | Experiment and calculation | SOURCE-VERIFIED | Chandra p.1, p.10, p.11 | Antenna is calculated, said |
| ry-15 | Kid picture and its limit (16-22) | Teaching picture | PROVEN | Follows from ry-01 | none |
| ry-16 | Guess answer and lab values (lab) | Calculation | PROVEN | P1; tests | none |

## Proofs

**P1.** A sensitivity S is a noise density per sqrt Hz. For white noise the noise power in a band B is S^2 B, so the field at signal-to-noise 1 is S sqrt(B).

**P2.** Counter-propagating beams, coupling laser and radio on resonance. An atom with speed v along the probe sees probe detuning Δp - kp v and two-photon detuning Δp - (kp - kc) v. The probe talks to atoms with v = Δp/kp, for which the two-photon detuning is Δp kc/kp = Δp λp/λc. The dressed resonances are at two-photon detuning ±Ω/2, so on the probe axis at ±(Ω/2) λc/λp. The split seen is Δf = (Ω/2π) λc/λp, so E = ħΩ/℘ = (h Δf/℘) λp/λc. This agrees with Holloway Eq. 12.

## Source errors and errata

Sedlacek and others, arXiv:1205.4461v1, p.5: says Doppler averaging multiplies the splitting by the ratio of probe to coupling wavelength, giving 1.625 ΩRF/2π for 780 and 480 nm, in a measurement that scans the probe (p.5, the sentence before Figure 2). Holloway Eq. 12 and P2 give a split seen of 0.615 ΩRF/2π. Not checked: whether the journal version has the same sentence, and whether it changes any reported field value. No erratum was searched for. The lesson's pick links page 1.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| sedlacek-2012-microwave | https://arxiv.org/pdf/1205.4461v1 | v1 | 200, 2129950 | `bb9f7019a06c64a3d229a23e72e7bc6db613e24bed01ce9548f5994436d6170f` | arXiv identifier and title page | PDF pages 1-7, 9 |
| holloway-2014-probe | https://arxiv.org/pdf/1405.7066v1 | v1 | 200, 831982 | `bca6732200c0652d0600ed9a60f87944c1d33f797a15792616c420bf67f44609` | Title page; Crossref title and journal | PDF pages 1-4, 6, 7 |
| jing-2020-superhet | https://arxiv.org/pdf/1902.11063v1 | v1 | 200, 2248716 | `9030fb9828308316154e98489fe3c7bfc71b5c413c2ee4af272fbb9289039830` | Title page; Crossref journal record | PDF pages 1-5, 7 |
| meyer-2020-assessment | https://arxiv.org/pdf/1910.00646v2 | v2 | 200, 4024431 | `51209d81ecaa63c2c0f02970fd9df25c1e449c5a358cea1794a3ef4c7f252a30` | arXiv identifier; Crossref journal record | PDF pages 2, 8-11 |
| zhang-2023-scaling | https://arxiv.org/pdf/2307.15492v1 | v1 | 200, 5608237 | `2373f1c6fcfbd652f18162e920110815a8da736e992607b60d94d43733ed20dc` | arXiv identifier; Crossref journal record | PDF pages 1-3 |
| backes-2024-antenna | https://arxiv.org/pdf/2408.14704v1 | v1 | 200, 855492 | `79a10f75cb47c0d6dbcbf8326f74cac968f26f2eaae0f66a2d4c1a0074a18e6d` | Title page; Crossref journal record | PDF pages 1-5 |
| wang-2025-cavity | https://arxiv.org/pdf/2502.19761v2 | v2 | 200, 2419134 | `a3b60900a6194c8534d40595d79b2440eaaf6fcdeff1538da32cae2c32455c98` | Title page; Crossref journal record | PDF pages 1-4 |
| yan-2025-dressed | https://arxiv.org/pdf/2506.10541v6 | v6, 3 June 2026 | 200, 2663362 | `59c5150be45860dac1e053e9ffbbd8f06f910d494f6bc0691bf7b7ef94fe3d89` | arXiv identifier and title page; no journal record found at Crossref | PDF pages 1, 2, 5 |
| chandra-2026-lowfreq | https://arxiv.org/pdf/2603.13827v2 | v2 | 200, 3962351 | `71c167f1fd9000ef51d28b30954df76a37280b172deb50b3383f1d6c02787e46` | arXiv identifier; Crossref journal record | PDF pages 1-3, 5, 10, 11, 15-17 |

**Not read:** Fancher and others 2021 (the publisher's page refused automated reading; no free copy found). It is not cited.

**Not checked:** journal versions against the preprints; errata.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#191](https://github.com/alinademi/quantum-algos/issues/191).
