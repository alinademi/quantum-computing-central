# quantum-illumination: lesson build (#136)

[Issue #136](https://github.com/alinademi/quantum-algos/issues/136). Writer evidence for a new lesson. Audited 2026-12-24 at commit 37af89bcf4b441ae42d8d6a07bb761d3b9547ba0. Line numbers refer to `src/content/stops/quantum-illumination.mdx` at that commit. Sim `src/lib/sims/quantum-illumination.ts`, tests `quantum-illumination.test.ts`.

**Scope:** entanglement helps spot a faint target in loud noise, but gains are small and radar claims are mostly hype. The page does not state "hype" as a finding; it states what was shown and against what. **Needs:** entanglement, noise-channels (built).

**Model:** the limit rule only. The error exponent relative to a coherent signal of the same mean photon number is 4 (best receiver) or 2 (simpler designs), times the share of idler kept, divided by the number of places read at once. No radar, range, spectrum or hardware.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qil-01 | One half of an entangled pair is sent, the other kept and compared (16, 18, 30-31) | Protocol | SOURCE-VERIFIED | Lloyd p. 1; Tan et al. pp. 1-2 | none |
| qil-02 | The advantage holds although the entanglement is destroyed on the way (3, 18) | Theorem | SOURCE-VERIFIED | Tan et al. pp. 1-2 | none |
| qil-03 | In the limit of faint signal, bright noise and weak reflection, the best receiver's error exponent approaches 4 times that of a coherent signal of the same mean photon number, 6 dB (3, 33, 46) | Theorem, limit | SOURCE-VERIFIED and checked | Tan et al. pp. 1 and 3-4; P2 | Said as a limit |
| qil-04 | It is not 4 times the range nor 4 times fewer errors (33) | Consequence | PROVEN | Exponent, not probability or distance; P1 and P3 | none |
| qil-05 | At 0.01 photons, noise 20, 1% return, a million modes: bounds about 0.15 and 0.0096; exponent ratio 3.2, 5.1 dB (35-40, lab) | Exact numbers | PROVEN | P1; tests | The paper's short formulas are not used as bounds, see source notes |
| qil-06 | All unentangled sources of the same energy stay at least 3 dB behind, in that limit (46) | Theorem, limit | SOURCE-VERIFIED | Tan et al. p. 4 | none |
| qil-07 | Designs for the full gain are out of reach today or very hard to build (48) | Review statement | SOURCE-VERIFIED | Karsa et al. p. 10 | Attributed, dated 2024 |
| qil-08 | Simpler designs give up to 2 times, 3 dB (48) | Theorem, limit | SOURCE-VERIFIED | Guha and Erkmen p. 1 | none |
| qil-09 | Losing three quarters (6 dB) of the idler removes the best receiver's gain, half (3 dB) the simpler one's (52, lab) | Limit formula | SOURCE-VERIFIED | Shapiro p. 8, equations 20-21 | none |
| qil-10 | Reading 4 places at once removes the best receiver's gain, 2 the simpler one's (53, lab) | Limit formula | SOURCE-VERIFIED | Shapiro p. 8 | none |
| qil-11 | The two losses multiply (lab intro) | Model step | PROVEN | P4 | Writer's step from the two source statements |
| qil-12 | For a fading (rough) target the advantage is subexponential and more fragile (54) | Source statement | SOURCE-VERIFIED | Shapiro p. 7 | none |
| qil-13 | Sunlit sky at 1.55 micrometres: about 10^-6 photons per mode; microwaves are bright (55) | Figure | SOURCE-VERIFIED | Shapiro p. 7, equation 19 | none |
| qil-14 | Range would grow about 1.41 times if every condition held (57) | Arithmetic | PROVEN, conditional | P3; Karsa et al. p. 4 equation 7; Shapiro p. 7 | Labeled as arithmetic, not a paper result |
| qil-15 | Lloyd's large gain was over unentangled single photons; a coherent signal does at least as well (59) | Theorem | SOURCE-VERIFIED | Lloyd abstract; Shapiro and Lloyd p. 1 | none |
| qil-16 | 2013: photon pairs beat correlated thermal light, not compared with a coherent signal (63) | Experiment | SOURCE-VERIFIED | Lopaeva et al. pp. 1-4; Karsa et al. p. 11 | none |
| qil-17 | 2015: 20% better signal-to-noise ratio than the best classical scheme, optical fiber, noise added; 0.8 dB (64) | Experiment | SOURCE-VERIFIED | Zhang et al. pp. 1-4 | 10 log10 1.2 = 0.79 |
| qil-18 | 2019 and 2020 prototypes beat a classical noise source or noise radar (65) | Experiment | SOURCE-VERIFIED | Chang et al. p. 1; Luong et al. p. 1; Karsa et al. p. 11 | none |
| qil-19 | 2020: object 1 m away; beat a classical noise radar; raw data lost to a coherent signal; about 1 dB ahead only when adjusted to a perfect idler detector (66) | Experiment | SOURCE-VERIFIED | Barzanjeh et al. pp. 1, 4-5 | none |
| qil-20 | 2023: exponent 1.2(1) times the computed best classical one, inside a refrigerator at 15 mK, noise added, target a tunable filter on a line (67) | Experiment | SOURCE-VERIFIED | Assouly et al. pp. 2-4; Karsa et al. p. 11 | none |
| qil-21 | A 2024 review: none of these is a realistic quantum radar (6, 69) | Review statement | SOURCE-VERIFIED | Karsa et al. p. 11 | Attributed, dated |
| qil-22 | Picture limit (22) | Model | PROVEN | The kept half alone has a fixed thermal state | none |
| qil-23 | Lab: three menus, ratio and verdict, "Classical demo" (73-75) | Model output | PROVEN | Tests run all 18 settings | none |

## Proofs

**P1. Bounds at the settings of the worked example.** Both hypotheses give zero-mean Gaussian states of the return and idler (Tan et al. equations 3 and 4). With the vacuum variance set to 1, the covariance has return entry A = 2 kappa N_S + 2 N_B + 1 when the target is there, idler entry S = 2 N_S + 1 and correlation 2 sqrt(kappa N_S (N_S + 1)). The quantum Chernoff bound for equal priors is P(error) <= Q^M / 2, with Q the minimum over s of tr(rho0^s rho1^(1-s)). Evaluated from the Gaussian formula of Pirandola and Lloyd (2008), the one Tan et al. use, the minimum is at s = 1/2 (checked at steps of 0.001) and -ln Q = 3.957e-6, so Q^M / 2 = 0.00956 at M = 10^6. The writer checked the same figure a second way, by building rho1 in the photon-number basis (blocks of fixed difference, trace 0.99999999999): the same value to six digits. For the coherent signal the bound is exactly exp(-M kappa N_S (sqrt(N_B + 1) - sqrt(N_B))^2) / 2 = 0.1477 (equation 11). Ratio of the exponents: 3.244, which is 5.1 dB. Tests recompute both bounds and the ratio.

**P2. The limit is 4.** The ratio from P1 rises with fainter signal and brighter noise: 3.24 at (0.01, 20), 3.76 at (0.001, 600), 3.96 at (0.0001, 10000). Tests check the order and the approach. The statement of the limit itself is Tan et al.'s.

**P3. Range arithmetic.** In the radar equation the maximum range is proportional to (signal power / required signal-to-noise ratio) to the power 1/4. If a gain acts exactly like 4 times more signal, the range grows by 4^(1/4) = sqrt(2) = 1.414. This holds only if every condition of the limit holds for the target at the new range.

**P4. The two losses multiply.** Splitting the stored idler into K equal parts leaves 1/K of it for each place, which Shapiro counts as a loss of 10 log10 K dB for each. A transmissivity kappa_I before the split and 1/K after it compose to kappa_I / K, and the exponent in equations 20 and 21 is proportional to the transmissivity of the idler.

## Search for newer results

Done on 2026-12-24, for work up to December 2026.

**Searched.** arXiv API, newest results first, titles read, abstracts of the closest ones: titles with "quantum radar" from 2023; "quantum illumination" with microwave and experiment from 2023; titles with "quantum illumination" and abstracts with experiment words from June 2023; abstracts with microwave, "quantum advantage" and radar or illumination from June 2023; abstracts with microwave target detection, entangled or two-mode squeezed, and a demonstration, from 2023.

**Found, not used.**
- A range estimate of the order of kilometres for a two-mode squeezed radar (Allahverdi and Motazedifard, arXiv:2406.10533v3). A calculation, not a test.
- A near-kilometre optical ranging test with polarization-entangled pairs (Matta et al., arXiv:2602.08947v1). It measures correlations and does not compare with the best classical signal.
- An earlier work by the same group (arXiv:2401.10182v2) and a published comment that disputes its loss model (arXiv:2411.14445v1).
- A proposed receiver that would reach the full gain (Shi, Zhang and Zhuang, arXiv:2207.06609v3). A design, discussed in the 2024 review.
- Sequential detection, described in the 2024 review, adds gain for coherent and entangled signals alike. It is a different protocol from the fixed number of modes used here.

**What the search cannot rule out.** It did not read every paper. Work outside arXiv, classified work and work after the search date can be missing. The page therefore says what the named experiments showed and quotes the 2024 review; it does not say that no better test exists.

## Reported theorems

Tan et al.'s limit and their bound on unentangled sources are reported, with their conditions on the page. Their proofs rest on the quantum Chernoff bound (Audenaert et al. 2007), not reproved here.

## Source notes and errata

Tan et al. give equation 18 as an approximate form for faint signal and bright noise. At their own figure's settings it evaluates to 0.0034, while the exact Chernoff bound there is 0.0096 (P1). So 0.0034 is not used as an upper bound. This is the limit of an approximation, not an error in the paper.

Crossref showed no correction on 2026-12-24 for the journal versions of Tan et al., Shapiro and Lloyd, Guha and Erkmen, Shapiro, Lopaeva et al., Zhang et al., Chang et al., Luong et al., Assouly et al. or Karsa et al. Barzanjeh et al.'s journal record lists no update. The arXiv versions below were read; whether the journal texts differ was not checked.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git. Each was identified by its title page.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| lloyd-2008-illumination | https://arxiv.org/pdf/0803.2022 | arXiv v2 | 200, 90217 | `5ddf85967ee7605be1613657d8aa3b39b6de7c8fd7c9beb2a3bf872b5bbb8498` | Title and author | pp. 1-2 |
| tan-2008-illumination | https://arxiv.org/pdf/0810.0534 | arXiv v1 | 200, 163084 | `5c610d7ef5f2bd4e1d6ac7a6a48fbddf0b57775240d04c1d549631f2c9a69e5c` | Title and authors | all |
| shapiro-2020-illumination | https://arxiv.org/pdf/1910.12277 | arXiv v4 | 200, 871159 | `18a1159f7a4844cf32903116cf762b3b7feae1ccb1c1d51dcaafcecf8ccbd695` | Title and author | pp. 1-9 |
| shapiro-2009-coherent | https://arxiv.org/pdf/0902.0986 | arXiv v1 | 200, 76925 | `75f74c30eca43013f629993d33ae8ee11c29b800ef14f62523b8e3387d01134c` | Title and authors | p. 1 |
| guha-2009-receivers | https://arxiv.org/pdf/0911.0950 | arXiv v1 | 200, 467900 | `0c29669b06080072d0ba86017f2b13622b6a9f8f93c402186d9d425c081fa9a9` | Title and authors | p. 1 |
| lopaeva-2013-illumination | https://arxiv.org/pdf/1303.4304 | arXiv v1 | 200, 1439826 | `c0d078dccbdaa3b2f488cd17113fe9c249e5faaa65a1f8c14fa6279aa75a717a` | Title and authors | pp. 1-4 |
| zhang-2015-illumination | https://arxiv.org/pdf/1411.5969 | arXiv v1 | 200, 437844 | `36ed66b1a1c2a67cacb2a6dd6e8dfe65339f0823ea0b32fefdd0486cc27c64bf` | Title and authors | pp. 1-4 |
| chang-2019-radar | https://arxiv.org/pdf/1812.03778 | arXiv v1 | 200, 1150688 | `928f1ada0c62b1416252d43e30a0ad82c0f4e22b271100094d3394e049cd48ad` | Title and authors | p. 1 |
| luong-2020-radar | https://arxiv.org/pdf/1903.00101 | arXiv v1 | 200, 5682981 | `de3718168678cde6bdd76a4ee7566bd207b070640c41ca12e7485a4ca68e0792` | Title and authors | p. 1 |
| barzanjeh-2020-microwave | https://arxiv.org/pdf/1908.03058 | arXiv v3 | 200, 2670283 | `9610744b96d113b376a2e3fe890f53f0589a254bb7be33685f0ed93f5a7d45a2` | Title and authors | pp. 1-6 |
| assouly-2023-radar | https://arxiv.org/pdf/2211.05684 | arXiv v2 | 200, 2946643 | `eaf16bcdfcdd176a35af4ffbb9f463417478819e1cc617968ec2ca4852648a59` | Title and authors | pp. 1-5 |
| karsa-2024-radar | https://arxiv.org/pdf/2310.06049 | arXiv v3 | 200, 464865 | `eb4af4c13e815c0bef2b623cc3997ec415cdb02b64223ce5608dcad266253dff` | Title and authors | pp. 4, 7-11 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#136](https://github.com/alinademi/quantum-algos/issues/136).
