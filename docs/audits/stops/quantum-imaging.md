# quantum-imaging: lesson build (#223)

[Issue #223](https://github.com/alinademi/quantum-algos/issues/223). Writer evidence for a new lesson. Audited 2026-12-24 at commit 05605b3e1a90ed2467913f4e6e31c9d1bb23b9c0. Line numbers refer to `src/content/stops/quantum-imaging.mdx` at that commit. Sim `src/lib/sims/quantum-imaging.ts`, tests `quantum-imaging.test.ts`.

**Scope:** ghost imaging, sub-shot-noise images, and imaging with photons that never hit the camera. **Needs:** entanglement, shot-noise-limit (built). Target detection in noise is on `quantum-illumination` and is only linked.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qi-01 | Three uses; twin beams help only with good enough detectors; ghost images also with classical light (2, 3) | Summary | covered by qi-04 to qi-14 | those rows | none |
| qi-02 | Myth: ghost images were made with classical light; pairs help mainly in very dim light (5, 6) | Survey statement | SOURCE-VERIFIED | Moreau review p. 11 | none |
| qi-03 | Kid pictures and their breaks (16-24) | Picture | SOURCE-VERIFIED | Brida pp. 1-2; Moreau review p. 11; Lemos pp. 1-3 | breaks stated |
| qi-04 | Shot noise 100 at 10,000; 1% absorption; twin beams and perfect detectors leave about 10, about 10 times cleaner than one laser beam with a perfect detector (30) | Calculation | PROVEN | proof 1 | 9.95 |
| qi-05 | At 40% detectors, 0.91 times as clean as one laser beam on the same detector (32) | Calculation | PROVEN | proof 1; test | none |
| qi-06 | Ghost imaging method; photon pairs 1995, later classical light (34) | History | SOURCE-VERIFIED | Moreau review p. 11 | Pittman and others 1995: not read, no free copy found |
| qi-07 | 1550 nm through the object, never detected; 810 nm filmed; etched cat in silicon opaque at 810 nm (36) | Experiment | SOURCE-VERIFIED | Lemos pp. 1, 6-9 | none |
| qi-08 | sigma = 1 - eta; classical sigma >= 1; variance alpha + 2 sigma (1 - alpha) (42-46) | Model | PROVEN; SOURCE-VERIFIED | proof 1; Brida p. 2 | no excess source noise, said so |
| qi-09 | Three ratios and their faint-object thresholds: eta > 0, 50%, 2/3 (48-52) | Mathematics | PROVEN | proofs 1, 2; Brida eqs. 1 and 2 (pp. 2, 3) for the first two | the third is derived here |
| qi-10 | Best fraction (1 - alpha) eta; thresholds above 0 and about 62% (54) | Mathematics | PROVEN | proof 3 | needs rough alpha and eta, said so |
| qi-11 | sigma = 0.452 +/- 0.005; 70% optics; 5% film; more than 30% and 70%, classical cases from the same data (56) | Experiment | SOURCE-VERIFIED | Brida pp. 4, 6, 5 | see source errors |
| qi-12 | sigma = 0.8 at 5 um over more than 8000 pixels, beats a split beam (about 1.1 in signal to noise, faint object) and not one beam; variance up to 1.46 times smaller than an ideal laser with a perfect detector, same photons through the sample, absorption up to 50%: 1.2 in signal to noise, 32% fewer photons (56) | Experiment | SOURCE-VERIFIED; conversions PROVEN | Samantaray pp. 4, 5 (eq. 3), 10; Moreau and others 2017 pp. 1, 3 (eq. 4), 4 (Fig. 4); 1/sqrt(0.8) = 1.12, 1/sqrt(1.6) = 0.79, sqrt(1.46) = 1.21, 1 - 1/1.46 = 0.32 | second is not an image |
| qi-13 | Covariance of the total with pixel x is sigma_I^2 T(x); thermal light in theory; computed reference (58) | Mathematics and theory | PROVEN; SOURCE-VERIFIED | proof 4; Gatti p. 1; Shapiro p. 1 | none |
| qi-14 | Low gain and perfect overlap: visibility = amplitude transmission; 77 +/- 1% with no object; seeded classical version (60) | Experiment and theory | SOURCE-VERIFIED; visibility also PROVEN | proof 5; Lemos pp. 2, 3, 10; Cardoso p. 1 | none |
| qi-15 | Lab rows, Guess, badge, not-shown list (66-69) | Model output | PROVEN (numerical) | proofs 1-3; tests | none |

## Proofs

**1. Twin noise.** A Poisson number of pairs, mean M. Each signal photon is counted with chance eta (1 - alpha), each idler with chance eta, independently. Splitting a Poisson number gives three independent Poisson counts: both counted (mean M eta^2 (1 - alpha)), signal only, idler only. Let N = M eta be the mean reference count and subtract k times the reference count's excursion from the object count. Per N, the variance is (1 - k)^2 eta (1 - alpha) + (1 - alpha)(1 - eta) + k^2 (1 - eta (1 - alpha)). At k = 1 this is alpha + 2 (1 - eta)(1 - alpha). The signal in every case is alpha N counts. With alpha = 0 it gives Var(N_i - N_s) = 2 N (1 - eta), so sigma = 1 - eta. Worked numbers, N = 10,000, alpha = 0.01: eta = 1 gives 100, signal to noise 10; eta = 0.4 gives 11,980, 0.913; one laser beam has variance (1 - alpha) N = 9,900, 1.005.

**2. References.** One laser beam, same detector: Poisson count, variance (1 - alpha) N. Split beam: N + (1 - alpha) N = (2 - alpha) N. Perfect detector with the same photons through the object (N / eta of them, all loss after the object): signal alpha N / eta, variance (1 - alpha) N / eta, so its squared signal to noise is alpha^2 N / (eta (1 - alpha)). Each ratio is sqrt(reference / v), with reference 1 - alpha, 2 - alpha, eta (1 - alpha). As alpha -> 0: v -> 2 (1 - eta), so split: 1 / sqrt(1 - eta) > 1 for eta > 0; same: eta > 1/2; perfect: eta > 2 (1 - eta), eta > 2/3.

**3. Best fraction.** The variance in proof 1 is a parabola in k. Its derivative vanishes at k = (1 - alpha) eta, giving v = (1 - alpha) - (1 - alpha)^2 eta^2. Against the same detector the squared ratio is 1 / (1 - (1 - alpha) eta^2) > 1 for eta > 0. Against the perfect detector it is eta / (1 - (1 - alpha) eta^2); as alpha -> 0, above 1 when eta^2 + eta - 1 > 0, eta > 0.618.

**4. Ghost image.** Pixels I(x) independent with variance sigma_I^2, B = sum_y T(y) I(y). Cov(B, I(x)) = sum_y T(y) Cov(I(y), I(x)) = sigma_I^2 T(x).

**5. Visibility.** With one pair at most, the state is (|c, w> + e^(i phi) |e> (T |w> + sqrt(1 - T^2) |loss>)) / sqrt 2, c and e the two signal paths, w the common idler mode. Tracing out the idler leaves signal coherence e^(-i phi) T / 2. After a balanced beam splitter the output odds are (1 +/- T cos phi) / 2 (up to a fixed phase), visibility |T|.

## What goes out of date

The list of experiments; better detectors move the measured figures.

## Source errors and errata

Brida and others: the body says the titanium film absorbs 5% (p. 4), the Figure 1 caption says alpha = 0.5 (p. 6). This ledger and the page use 5%, because the body states it as the object used for the measurements, and the ratios the caption predicts at sigma = 0.35 (about 1.2 and 1.7) follow from the equations at about 5%, not at 50%. Moreau and others 2017: the body (p. 4) calls the best result a reduction in variance by 46 +/- 6%, but the performance ratio they define (eq. 4, classical variance over measured variance) is 1.46, which is a reduction of 32%, as their abstract and Fig. 4 say. The page uses the ratio. Errata search: not run. Journal texts were not read for any source; all were read as arXiv versions. Pittman, Shih, Strekalov and Sergienko (1995, Phys. Rev. A 52, R3429) was not read.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| moreau-2019-imaging | https://arxiv.org/pdf/1908.03034v1 | arXiv v1 | 9797253 | `f2c990cc2c142adc1605cc490f71dce67e35d3e9e0b5bc4ac87fe2bbabdfce47` | Title and arXiv stamp on p. 1; Crossref 10.1038/s42254-019-0056-0 has the same title | PDF pp. 3, 11 |
| brida-2010-subshot | https://arxiv.org/pdf/1004.1274v1 | arXiv v1 | 1754847 | `eb5a3453501879845f66f5e5231e8a2c1d8e0ce8e35a84b32dc815c7f38a345b` | Title and authors on p. 1; Crossref 10.1038/nphoton.2010.29 | PDF pp. 1-6 |
| lemos-2014-undetected | https://arxiv.org/pdf/1401.4318v2 | arXiv v2 | 1144030 | `dcf0430c99c3ce8f229eb4f6ea0ff6dd02729b98f628a4a855611e9b49a35e39` | Registry row; title and authors on p. 1 | PDF pp. 1-3, 6-10 |
| gatti-2004-correlated | https://arxiv.org/pdf/quant-ph/0307187v1 | arXiv v1 | 155948 | `6455ded8138d811889f85c5eae25f183f3bcaed3b9070f2dd2c9a14d5269a147` | Title and arXiv stamp on p. 1; Crossref 10.1103/PhysRevA.70.013802 | PDF pp. 1, 5 |
| shapiro-2008-computational | https://arxiv.org/pdf/0807.2614v1 | arXiv v1 | 207396 | `e19014a6f108325a3edcd345292307eaa52a8ad4e3337e92860991ac2845a8a7` | Title and arXiv stamp on p. 1; Crossref 10.1103/PhysRevA.78.061802 | PDF p. 1 |
| samantaray-2017-microscope | https://arxiv.org/pdf/1612.06169v1 | arXiv v1 | 1348955 | `a693be485b02909d9596c49aeea3fd0de1a65946f40921252a89db6990aadd22` | Title and authors on p. 1; Crossref 10.1038/lsa.2017.5 | PDF pp. 1, 4, 5, 10 |
| moreau-2017-absorption | https://arxiv.org/pdf/1611.07871v1 | arXiv v1 | 1637690 | `8ff87ed22c9665c2e9f0b45e2f37d021fdb76d4fe1bd58ce527248b743bf0ad2` | Title and arXiv stamp on p. 1; Crossref 10.1038/s41598-017-06545-w | PDF pp. 1, 3, 4 |
| cardoso-2018-classical | https://arxiv.org/pdf/1801.09101v1 | arXiv v1 | 804046 | `4a9b0dcdb57679f7576b970b7b7b43ac1407672f6d672a121c05ee233ad9cacb` | Title and arXiv stamp on p. 1; Crossref 10.1103/PhysRevA.97.033827 | PDF p. 1 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#223](https://github.com/alinademi/quantum-algos/issues/223).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

P3, not fixed here: the microscope's sigma fell below 0.5 at 15 µm, p. 10.

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

| ID | Claim or change (line) | Status | Proof or source |
|---|---|---|---|
| quantum-imaging-r01 | "At 15 µm resolution σ fell below 0.5, enough to beat one beam on the same detector too." (56) | SOURCE-VERIFIED (preprint) | [Samantaray and others v1](https://arxiv.org/pdf/1612.06169v1#page=10), PDF p. 10. |

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
