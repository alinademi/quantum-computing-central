# atomic-clocks: lesson build (#133)

[Issue #133](https://github.com/alinademi/quantum-computing-central/issues/133). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5bc378cd6d4484fa4268486f7f5201a0456b67e4. Line numbers refer to `src/content/stops/atomic-clocks.mdx` at that commit. Sim `src/lib/sims/atomic-clocks.ts`, tests `atomic-clocks.test.ts`.

**Scope:** cesium sets the second; optical clocks are now better, can sense height, and may redefine the second. **Needs:** none. `ramsey` is recommended and not built, so the lesson says in plain words how the atom is probed.

**Model:** two ideal clocks at rest near the ground, one higher by h; rate difference g h / c^2 with standard gravity g = 9.80665 m/s^2. The "uncertainty" input is that of the comparison. No noise, link, tides or motion.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| clock-01 | A clock counts the cycles of a wave that moves atoms between two energy levels (3, 6, 16, 30) | Principle | SOURCE-VERIFIED | Ludlow et al. PDF pp. 3, 13; NIST beam clock page | none |
| clock-02 | The second is defined by the unperturbed cesium-133 frequency, 9,192,631,770 Hz (3, 18, 30) | Definition | SOURCE-VERIFIED | SI Brochure V4.01, PDF p. 16, section 2.3.1 | none |
| clock-03 | As far as we know, atoms of one kind are identical (18) | Principle | SOURCE-VERIFIED | Ludlow et al., PDF p. 4: "as far as we know, one atom is exactly identical to another atom of the same species" | "Left alone" added: surroundings shift the frequency (Ludlow p. 4) |
| clock-04 | Optical frequencies are hundreds of trillions per second or more, over ten thousand times cesium (20, 32) | Numeric | PROVEN | P1 | none |
| clock-05 | The best optical standards are up to 100 times more accurate than the best realizations of the cesium second (32, 54) | Status | SOURCE-VERIFIED | CGPM Resolution 4 (2026); CCTF president statement of 15 October 2026 | none |
| clock-06 | A clock higher up ticks faster, by g h / c^2 near the ground (3, 22, 34) | Physics | SOURCE-VERIFIED | Ludlow et al., PDF p. 10; P2 | Kid text gives no cause beyond "an effect of gravity" |
| clock-07 | Worked example: 1 m gives 1.09 x 10^-16 and about 9.4 ps a day (36) | Numeric | PROVEN | P1 | none |
| clock-08 | Systematic uncertainty and stability are two things (38, 52) | Definition | SOURCE-VERIFIED | Ludlow et al., PDF pp. 4-5, section II.A | none |
| clock-09 | Smallest evaluated uncertainty we found as of 24 December 2026: about 1.2 x 10^-19, Lu+, authors' own budget (38) | Dated record | SOURCE-VERIFIED, search-bounded | arXiv:2512.07346v2 PDF p. 5 (1.2 and 1.3 x 10^-19); published in Nature 23 September 2026. Compared with Ca+ 4.4 x 10^-19 (arXiv:2506.17423), Al+ 5.5 x 10^-19 (arXiv:2504.13071), Sr 8.1 x 10^-19 (arXiv:2403.10664) | A search cannot prove there is no smaller one; the sentence says "we found" and is dated |
| clock-10 | Resolution 4 asks for work towards a proposal for the new definition and a date, for the 29th CGPM in 2030 (3, 40) | Dated fact | SOURCE-VERIFIED | BIPM resolution page | The curriculum row said "decision planned"; fixed |
| clock-11 | No agreement yet on the atom or atoms; some comparisons disagree; some conditions not met (54) | Status | SOURCE-VERIFIED | BIPM resolution page | none |
| clock-12 | Chou 2010: 33 cm; Bothwell: inside a millimetre-scale strontium sample; Grotti: 457 km apart, uncertainty equal to 27 cm (50) | Results | SOURCE-VERIFIED | Chou PDF p. 3; arXiv:2109.12238 abstract and p. 1; arXiv:2309.14953v3 p. 1 | Two are preprints by link; journal texts not opened |
| clock-13 | Df / f = DU / c^2 for clocks at rest, to first order; the potential counts, not the field strength (48) | Physics | SOURCE-VERIFIED and PROVEN | arXiv:2309.14953v3 p. 1; P2 | none |
| clock-14 | Myth: clocks do not run on radioactive decay; cesium-133 is stable (6) | Fact | SOURCE-VERIFIED | IAEA Live Chart row for cesium-133 (stable); clock-01 | Says nothing about other clock atoms |
| clock-15 | "1 part in 10^16" is about the level of the best cesium clocks (lab) | Numeric | SOURCE-VERIFIED | Ludlow et al., PDF p. 59 (fountains about 3 x 10^-16 in 2015); CCTF statement (optical about two orders lower) | An order of magnitude |
| clock-16 | Lab results, smallest heights, Guess, "Math calculation", not-shown list (58-60) | Model output | PROVEN | Tests compare g h / c^2 with a Schwarzschild construction | none |

## Proofs

**P1.** g / c^2 = 9.80665 / 299792458^2 = 1.0911 x 10^-16 per metre. For 1 m, times 86400 s gives 9.4 x 10^-12 s. Optical: 3.5 x 10^14 Hz (the lowest of the lutetium lines) divided by 9.19 x 10^9 Hz is about 38,000.

**P2.** For a clock at rest at radius r outside a round, non-spinning mass the rate against a far clock is sqrt(1 - 2m/r), m = GM/c^2. The ratio of the rates at r + h and r, minus 1, is m h / r^2 to first order in m/r and h/r, which is g h / c^2 = DU / c^2. It depends on the difference of potential: for a uniform field U = g h differs although the field is the same at both clocks. The tests check the numbers within 0.1% up to 1 km, rewriting the square-root difference so that no two nearly equal numbers are subtracted. The test is for the non-spinning case; spin enters only through the value of g.

## Source errors and errata

- None found. No erratum search was made.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, no cookies, logged out, all HTTP 200. Bodies kept outside Git; licenses not checked.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bipm-2019-si | https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf/2d2b50bf-f2b4-9661-f402-5f9d66e4b507 | 9th edition, V4.01 | 1979202 | `5442eea2c680caf77a9d96879205a97f57c7c270b98a0bd0126c18fefe47e02c` | Title page | PDF p. 16 |
| cgpm-2026-second | https://www.bipm.org/en/committees/cg/cgpm/28-2026/resolution-4 | 28th CGPM, 2026 | 227307 | `ecb71c58b6ef63875f06be882b61aaa7026cd2f1b957f0a4608b66e003842c74` | Resolution number and title | Whole page |
| cgpm-2026-second | https://www.bipm.org/documents/d/guest/statement-cctf-president-cgpm-2026 | 15 October 2026 | 82315 | `fb868dc8d614696dff46c84dde8cbb6280f3076d07d2c9f95c2d8a9103a2eaf6` | Heading | Accuracy and criteria paragraphs |
| ludlow-2015-clocks | https://arxiv.org/abs/1407.3493v2 (PDF) | v2 | 6106710 | `f5bc08aadfd35277e2455225375a9afa96234d0b7b3a541a956d3ddc74c02c30` | Title and authors | PDF pp. 3-5, 10, 13, 59 |
| nist-beam-clocks | https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/beams-atoms-first-atomic-clocks | web page | 97526 | `a074d4402bb766e857bdce2b7788b035a5e88e1ca98a5d3295d8081b37790c75` | Page title | Beam clock steps |
| chou-2010-clocks | https://tf.nist.gov/general/pdf/2447.pdf | NIST copy | 479118 | `e687c386989c820f171aca25fe0f55165c19506a144609efe83f4f16178d5d7b` | Title and authors | PDF pp. 2-4 |
| bothwell-2021-redshift | https://arxiv.org/abs/2109.12238 (PDF) | latest | 726034 | `5e8cea4af4a6dae2b563dd2a0e0393714f9ccc5d2d3b1a8accbfe2e5f37d1afc` | Title and authors | Abstract, p. 1 |
| grotti-2023-levelling | https://arxiv.org/abs/2309.14953v3 (PDF) | v3 | 435125 | `acb4a20342662c6993f761fec1aae05730e26b692d0dcf099471748b0b6b8196` | Title and authors | PDF pp. 1, 4 |
| arnold-2026-lutetium | https://arxiv.org/abs/2512.07346v2 (PDF) | v2 | 5952912 | `5923a93c341b547a523e193b06fd6f0b6064e72aadbb7e97093dfcfd9013d586` | Title and authors | PDF p. 5 |
| iaea-livechart | https://nds.iaea.org/relnsd/v1/data?fields=ground_states&nuclides=133cs | data row | 784 | `c7b12c21d9768892bddea010a370c7b48cbb577af67043d071b002e5424f1643` | Nuclide columns | Half-life column: STABLE |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#133](https://github.com/alinademi/quantum-computing-central/issues/133).
