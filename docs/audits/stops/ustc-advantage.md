# ustc-advantage: lesson build (#166)

[Issue #166](https://github.com/alinademi/quantum-computing-central/issues/166). Writer evidence for a new lesson. Audited 2026-12-24 at commit 7f98a5482a36179fd96dbf87813d8ee2be1c43b4. Line numbers refer to `src/content/stops/ustc-advantage.mdx`.

**Scope:** USTC claims with photons (Jiuzhang, 2020) and superconducting chips (Zuchongzhi, a 105-qubit chip, 83 used for sampling, published 2025). **Needs:** boson-sampling, rcs (built). The qubit wording and the added sources in the curriculum line were approved for this ticket round. A dated line on Jiuzhang 4.0 (2026) was added for currency.

**Model (lab):** one mode of squeezed vacuum with squeezing r through transmission t, vacuum variance 1. The arriving state is split into the least squeezed pure part and ordinary noise. No detector, no interferometer, no simulation cost and no machine data.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ustc-01 | One university built Jiuzhang (light) and Zuchongzhi (superconducting qubits); different tasks, never one number (3, 16, 26, 28, 30) | Fact | SOURCE-VERIFIED | Zhong 2020 p. 1; Wu p. 1 | none |
| ustc-02 | The time estimates were not run; later methods reduced several (3, 18, 34, 40, 55) | Comparison | SOURCE-VERIFIED | ustc-05 to ustc-16 | Each figure names its method and machine |
| ustc-03 | 105-qubit chip, 83 used, 32 cycles, a million samples in a few hundred seconds, published 2025 (16, 30, 60) | Experiment | SOURCE-VERIFIED | Gao journal pp. 1, 2 | The preprint prints another estimate; see errata |
| ustc-04 | Loss: much of what arrives at half transmission behaves like ordinary light; the hose picture (20) | Analogy | PROVEN | P1; lab | The picture says where it breaks |
| ustc-05 | 2020: 50 squeezed inputs, 100 modes, up to 76 clicks; 2.5 billion years on TaihuLight for the samples of 200 s; checked against alternative models (28, 42) | Experiment and estimate | SOURCE-VERIFIED | Zhong 2020 pp. 1, 9 | Estimate, not run |
| ustc-06 | 2021: 144 modes, 113 clicks, 10^24 times brute force (43) | Experiment and estimate | SOURCE-VERIFIED | Zhong 2021 p. 1 | Estimate |
| ustc-07 | 2023: 255 clicks, about 600 years per sample on Frontier, exact methods (44) | Experiment and estimate | SOURCE-VERIFIED | Deng 2023 p. 1 | Estimate, not run |
| ustc-08 | 2026: 4.0, 1,024 inputs, 8,176 modes, up to 3,050 photons, 51% efficiency, over 10^42 years on El Capitan to build the tensor network (28, 45) | Experiment and estimate | SOURCE-VERIFIED from the preprint | Liu preprint pp. 1, 3; publisher record (Crossref) and the Chinese Academy of Sciences news page for the May 2026 publication | JOURNAL TEXT NOT READ (the site refused the fetch) |
| ustc-09 | Qi et al.: a sufficient condition for polynomial-time approximate simulation under their model (49) | Theorem | SOURCE-VERIFIED | Qi p. 1 | Proof not re-derived |
| ustc-10 | Villalonga et al.: smaller distance to ideal than Jiuzhang 1.0 and 2.0, on 1 to 14 modes (50) | Result | SOURCE-VERIFIED | Villalonga pp. 1, 6 | A benchmark |
| ustc-11 | Martínez-Cifuentes et al.: a classical model not ruled out for 1.0; tests mostly favour 2.0 (51) | Result | SOURCE-VERIFIED | Martínez-Cifuentes p. 1 | none |
| ustc-12 | Oh et al.: on their XEB and correlation tests, no clear advantage of Jiuzhang 2.0 and 3.0 (52) | Result | SOURCE-VERIFIED | Oh pp. 2, 9 | A benchmark; checked to sixth order |
| ustc-13 | Search of 2026-12-24: no classical run producing 4.0's samples found; a 2025 paper estimates about ten days for its smallest setting (53) | Search and estimate | SOURCE-VERIFIED for the paper | Liu, Jin, Xiang and Tu p. 10 | A search, not a proof of none |
| ustc-14 | June 2021: 56 qubits, 20 cycles, 19 million strings, 1.2 h, score (6.62 ± 0.72) × 10⁻⁴; 8.2 years on Summit (6, 30, 57) | Experiment and estimate | SOURCE-VERIFIED | Wu pp. 1, 4, 5 | Abstract says at least 8 years |
| ustc-15 | September 2021: 60 qubits, 24 cycles, 70 million strings, 4.2 h; 48,000 years on Summit (58) | Experiment and estimate | SOURCE-VERIFIED | Zhu pp. 1, 5 | none |
| ustc-16 | About 4 days on 4,480 GPUs for a million samples (59); 5.9 × 10^9 and 5.2 × 10^7 years; 5.3 s and 384 s (6, 60, 61) | Estimates | SOURCE-VERIFIED | Kalachev p. 1; Gao journal p. 2, Table I | All are for a million samples; the 2021 runs took more |
| ustc-17 | Large-circuit scores are estimated from cut-down circuits (63) | Inference | SOURCE-VERIFIED | Wu p. 4 | none |
| ustc-18 | The two quadrature variances; least squeezed pure part; the cap t²/(4(1 − t)); 0.125 at one half (32, 65-69) | Theorem | PROVEN | P1; tests search all pure one-mode states | One mode, loss only |
| ustc-19 | Oh et al. use the same split; fewer squeezed photons lower their cost (71) | Reported | SOURCE-VERIFIED | Oh pp. 1, 2 | none |
| ustc-20 | Chip papers present sampling as a test; a reported gain on graph search; a simulation study finds such gain not significant in general (73) | Reported results | SOURCE-VERIFIED | Wu p. 1; Deng graphs p. 1; Oh graphs p. 1 | The study did not rerun the experiment's data |
| ustc-21 | Lab labels, badge, not shown, guess (77-79) | Model output | PROVEN | P1; tests run all 36 settings | none |

## Proofs

**P1.** Squeezed vacuum has quadrature variances e^(-2r) and e^(2r). Transmission t mixes in vacuum: V = diag(te^(-2r) + 1 − t, te^(2r) + 1 − t) = diag(a, b). A pure one-mode state has a covariance matrix P with det P = 1, and it fits inside V when V − P is positive semidefinite (the rest is classical noise). Then P11 <= a. Write P22 = (1 + P12²)/P11 >= 1/P11. So the trace of P is at least P11 + 1/P11, which falls as P11 rises to 1, and a <= 1. So the least photons come from P = diag(a, 1/a), and it fits because ab >= 1 (the uncertainty bound). With e^(-2s) = a, the pure part has sinh² s photons. As r grows, a tends to 1 − t, and sinh² s = (1/a + a − 2)/4 = (1 − a)²/(4a) tends to t²/(4(1 − t)). It rises with r because a falls. Photons arriving: (trace V − 2)/4 = t sinh² r.

## Test checks

The tests were seen to fail for the intended reason on two planted faults: a cap twice too large, and a squeezing half of the right value. A later review found that small values lost figures on screen; a test now covers it.

## Source errors and errata

- Gao et al.: the arXiv v1 preprint estimates 6.4 × 10^9 years; the journal text estimates 5.9 × 10^9. The lesson uses the journal figure.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git. Two requests to nature.com returned 503; nothing was read from that site.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| zhong-2020-jiuzhang | https://arxiv.org/pdf/2012.01625 | v1 | 3828364 | `08b8ee00b3e3dd4c0b3cc4e5faa1119aadaf50d40a8d842d90ce8f9af065ed4b` | pp. 1, 9 |
| zhong-2021-jiuzhang2 | https://arxiv.org/pdf/2106.15534 | v2 | 3376428 | `0e9605c198902ac57143c72d9324ce92c1cda3f6e2cdba0812d9c5119cd50669` | p. 1 |
| deng-2023-jiuzhang3 | https://arxiv.org/pdf/2304.12240 | v3 | 5337159 | `9b996302055bf9cf8ba5bb16c2bf58bca4e799afd685a438f46034fe85923c5f` | p. 1 |
| liu-2025-jiuzhang4 | https://arxiv.org/pdf/2508.09092 | v3 | 8986872 | `525f4d50af43ec8c5803422f428a802ce975f19d2f7a55990cc51b5e972bae71` | pp. 1, 3, 6 |
| qi-2020-noisy | https://arxiv.org/pdf/1905.12075 | v2 | 602484 | `e103a5e157ebdc8b4c38b3753b3cecb8625af118957266af12317ed6d8fab6cb` | p. 1 |
| villalonga-2021-gbs | https://arxiv.org/pdf/2109.11525 | v2 | 992429 | `c341c0b060d01247c6ec6659155f5d610a79dd67c1df57f28503f7941f4aaa69` | pp. 1, 6 |
| martinez-cifuentes-2023-squashed | https://arxiv.org/pdf/2207.10058 | v6 | 1354983 | `582109be9e01d0d718605e2015649bb79941c51fedfb500cfe965de980b73181` | p. 1 |
| oh-2024-gbs | https://arxiv.org/pdf/2306.03709 | v2 | 11233261 | `bb2c52ac4cdc6b21c71dbf5692ff7ec75914b033006ecf902f601957feda7540` | pp. 1, 2, 9 |
| liu-2025-low-entanglement | https://arxiv.org/pdf/2512.10643 | v2 | 2698255 | `02fad72d34a9f6393f59fc99538cc3173860a647e0084277ce878ab644360745` | pp. 8, 10 |
| wu-2021-zuchongzhi | https://arxiv.org/pdf/2106.14734 | v1 | 2260444 | `cdd7f27bbffc06d811d01b272268ff4028f5d4d5af4a4390e38a755a84a62c8a` | pp. 1, 4, 5 |
| zhu-2021-zuchongzhi | https://arxiv.org/pdf/2109.03494 | v2 | 17087272 | `678155d0d35d2afeb6457267076caed32b257e5d4aa7f3f841b998072e9dfe8d` | pp. 1, 5 |
| kalachev-2021-sampling | https://arxiv.org/pdf/2112.15083 | v1 | 276957 | `bd733b0f17804a7d6a85900c4cbf9f8cbd64501dfcea80e846996f9c02355393` | pp. 1, 7 |
| gao-2025-zuchongzhi | https://physics.aps.org/featured-article-pdf/10.1103/PhysRevLett.134.090601 | journal | 934361 | `ff70cc1e7635583f81422d4b9f4fb479a28c26b590802e47adfb2218fc62edf5` | pp. 1, 2, 5 |
| deng-2023-graphs | https://arxiv.org/pdf/2302.00936 | v2 | 5921138 | `5827cfe1620addce41d90178b4906ca715367413688f24d55d9c2e9e71334389` | p. 1 |
| oh-2024-graphs | https://arxiv.org/pdf/2302.00536 | v2 | 1852339 | `1a11dd95a2259152ab831b7fd0b74329a0a1bc5253b8818c12928341acd10829` | p. 1 |
| larose-2024-history | https://arxiv.org/pdf/2412.14703 | v3 | 841209 | `a5076f216ba4ac31fbd9ec2740ecc85ef7711c65b2c7e1df42f9f9dc8014cc06` | Sections 2.3, 2.4 (reading pick) |
| publisher record for the 2026 article | https://api.crossref.org/works/10.1038/s41586-026-10523-6 | record | 22983 | `8688b15090d9e990a6d04a8ee7eb2ff4ce79306fc7fe010b65bad86f73309b58` | title, authors, volume, date |
| Chinese Academy of Sciences news | https://english.cas.cn/newsroom/headlines/202605/t20260514_1159331.shtml | 2026-05-14 | 43703 | `5dcae881c3ac9483cba8f492e5e7d3420b1bbb1b8d8a84f07d1f0f3ba077adb3` | headline, date |

## Not checked

The Nature text on Jiuzhang 4.0; journal versions other than Gao's; proofs inside the attack and simulation papers, Qi's included; a full search for later records and replies; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#166](https://github.com/alinademi/quantum-computing-central/issues/166).
