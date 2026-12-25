# sycamore-2019: lesson build (#168)

[Issue #168](https://github.com/alinademi/quantum-computing-central/issues/168). Writer evidence for a new lesson. Audited 2026-12-24 at commit 72625e2f9e5b4405164435830e6d8adb1bb5272c. Line numbers refer to `src/content/stops/sycamore-2019.mdx`.

**Scope:** 53 qubits, about 200 s against a claimed 10,000 years; IBM estimated 2.5 days; by 2024 runs on GPU clusters reached the chip's score for the same number of samples in less time than the chip took. **Needs:** rcs (built). The curriculum line and its sources were reworded in this build, as approved for this ticket round: the old words said only that later methods "closed more of the gap", and gave PRL 129, 090502 to two of its three authors.

**Model (lab):** a list of ten reports with their own figures. The lab calculates only the time next to the chip (200 s for a million samples, 600 s for three million) and whether a report meets the rule: run, at least a million independent samples, score or fidelity at least 0.2%. The score and fidelity of a report are its own, computed in different ways. The list is what was found on 2026-12-24, not every report. Nothing was rerun.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| syc-01 | 53 qubits, 20 cycles, a million samples in about 200 s; score about 0.2% (3, 16, 26, 42) | Experiment | SOURCE-VERIFIED | Arute pp. 1, 4; Huang p. 2 | none |
| syc-02 | Google estimated 10,000 years, extrapolated from a Schrödinger-Feynman method on a million cores (3, 16, 28, 46) | Estimate | SOURCE-VERIFIED | Supplement p. 57, Table XI; main p. 5 | Estimate, not run |
| syc-03 | Largest circuits' score not computed; patch and elided circuits; (2.24 ± 0.21) × 10⁻³, ten circuits, 30 million; full data archived (42) | Experiment and inference | SOURCE-VERIFIED | Arute pp. 4, 5 | Score of the full circuits is inferred |
| syc-04 | IBM estimated about 2.5 days on Summit with disks, not run (3, 6, 18, 28, 47) | Estimate | SOURCE-VERIFIED | Pednault p. 1 | The myth: the authors write that they did not carry out the computations |
| syc-05 | Under 20 days, estimate (48) | Estimate | SOURCE-VERIFIED | Huang p. 2 | Preprint |
| syc-06 | 5 days, 60 GPUs, a million correlated strings, XEB 0.739 (49) | Run | SOURCE-VERIFIED | Pan and Zhang pp. 1, 2 | Preprint |
| syc-07 | 15.9 days on Summit for 3 million samples, estimate (50) | Estimate | SOURCE-VERIFIED | Zhu p. 5, Table I | Preprint |
| syc-08 | 304 s on Sunway, correlated (51) | Run | SOURCE-VERIFIED | Liu pp. 1, 19; Zhao p. 1 | The authors and Zhao et al. both say correlated |
| syc-09 | 15 h, 512 GPUs, 2^20 independent samples, fidelity 0.37% (30, 52) | Run | SOURCE-VERIFIED | Pan, Chen and Zhang pp. 1, 2 | Fidelity is their estimate |
| syc-10 | 86.4 s, 1,432 GPUs, 3 million independent samples, XEB 0.2% after picking; computed fidelity 0.018% (32, 34, 53) | Run | SOURCE-VERIFIED | Zhao pp. 1, 5 | none |
| syc-11 | 14.22 s, 2,304 GPUs, no picking, XEB 0.212% (54) | Run | SOURCE-VERIFIED | Fu p. 10, Table 4; p. 9 aims at 3 million uncorrelated samples | Preprint; a run as reported |
| syc-12 | 1.6 s on Frontier for a million noisy samples (55) | Estimate | SOURCE-VERIFIED | Gao p. 2, Table I (journal) | Estimate, not run |
| syc-13 | By 2024, runs reached the score for the same number of samples in less time (3, 18, 32, 57) | Comparison | SOURCE-VERIFIED | syc-01, syc-10, syc-11 | "Score", not "fidelity": see syc-10 |
| syc-14 | 10,000 years is about 1.6 billion times 200 s; 2.5 days is 1,080 times (28) | Arithmetic | PROVEN | P1 | none |
| syc-15 | A correlated batch can score higher and not be what the chip produced (59) | Logic and result | PROVEN | syc-06; P4 | none |
| syc-16 | One score has variance 1 + 2F − F², standard error near 1/√N, 1.8 × 10⁻⁴ for 30 million (61) | Theorem | PROVEN | P2; test; supplement p. 39 prints the same formula and value | Assumptions in the sentence |
| syc-17 | Keeping the share a of likeliest candidates scores F ln(1/a); plain sampling scores F (63) | Theorem | PROVEN | P3; test | Model stated in the text |
| syc-18 | The paper names certified random numbers as a possible use (65) | Reported | SOURCE-VERIFIED | Arute p. 1 | Cites work not published then |
| syc-19 | Willow (2024) ran larger circuits (67) | Experiment | AUDITED ELSEWHERE | the rcs lesson's record | none |
| syc-20 | Lab labels, badge, not shown, guess (71-73) | Model output | PROVEN | tests run all ten reports | "First" means first in this list |

## Proofs

**P1.** 10,000 × 365.25 × 86,400 / 200 = 1.578 × 10⁹. 2.5 × 86,400 / 200 = 1,080.

**P2.** Let x = Dp(z) be Porter-Thomas: for a uniformly drawn string, x has density e^(-x), so E[x] = 1, E[x²] = 2, E[x³] = 6. Draw strings from q = Fp + (1 − F)/D. The score x − 1 has mean F(E[x² − x]) + (1 − F)·0 = F, and second moment F·E[x(x − 1)²] + (1 − F)·E[(x − 1)²] = 3F + (1 − F) = 1 + 2F. So the variance is 1 + 2F − F². For N independent strings the standard error is its square root over √N.

**P3.** Write the computed amplitude b and the ideal amplitude a = √F b + √(1 − F) c, with b and c independent complex Gaussians of equal variance. Then, with x and y the scaled squares, E[x | y] = Fy + 1 − F, so E[x − 1 | y] = F(y − 1). For uniform candidates y has density e^(-y); the share a = e^(-t) with the largest y is y > t, and E[y | y > t] = t + 1. So the mean score is Ft = F ln(1/a). Sampling from the computed state draws y with density y·e^(-y), giving F(E[y²] − E[y]) = F.

**P4.** The XEB score averages Dp(z) − 1 over the strings and does not see whether they are independent. A batch of strings sharing fixed bits can contain mostly likely strings and score high, while a sampler of the circuit's distribution gives every string its own chance.

## Test checks

The tests were seen to fail for the intended reason on two planted faults: marking the 1.6 s estimate as a run, and letting correlated output count as doing the task.

## Source errors and errata

- None found in the parts read. Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git. The Google main paper is the free copy on Google's research site.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| arute-2019-sycamore | https://storage.googleapis.com/gweb-research2023-media/pubtools/5302.pdf | journal | 1644579 | `6f3030abb7d9d4f0624a5cbe5ca2ff673df63afc85c97fadd0bf7db780c8dbaf` | pp. 1, 3, 4, 5 |
| arute-2019-supplementary | https://arxiv.org/pdf/1910.11333 | v2 | 8347960 | `c9872c1e058ddea06bbd55e9c86d5a515a7bd3aa14246c7a7c71a9689bf4f798` | pp. 39, 57 |
| pednault-2019-sycamore | https://arxiv.org/pdf/1910.09534 | v2 | 872025 | `1e173f6301fab652424a5b10c733aa336e0fbe41b91ef99a26dd35a86e2de1dc` | p. 1 |
| huang-2020-sycamore | https://arxiv.org/pdf/2005.06787 | v1 | 1206858 | `e2fc4b8fc400b4c2d0ab150a098966266d8ea815e6bc0b7f9cc47ec9e87d96b3` | pp. 1, 2 |
| pan-2021-sycamore | https://arxiv.org/pdf/2103.03074 | v1 | 639642 | `dbbcc8dc717811ed46c4bc76f89f162c229df9231cbd31f6b37312340ddf81b6` | pp. 1, 2 |
| zhu-2021-zuchongzhi | https://arxiv.org/pdf/2109.03494 | v2 | 17087272 | `678155d0d35d2afeb6457267076caed32b257e5d4aa7f3f841b998072e9dfe8d` | p. 5 |
| liu-2021-sunway | https://arxiv.org/pdf/2110.14502 | v2 | 3504846 | `81005a16615a2cab3aff2149079018bf56e30a621369d435888515dcc83033a3` | pp. 1, 16, 19 |
| pan-2022-sycamore | https://arxiv.org/pdf/2111.03011 | v2 | 2359508 | `e37d2b18d1a7f6679afee79387702d220a5785406e646aad31eac3f62d06408a` | pp. 1, 2 |
| zhao-2024-leapfrogging | https://arxiv.org/pdf/2406.18889 | v1 | 2473497 | `7d34aba22922f1c80262c53c2f3ff78d11dd9eea96ad5cd090681c5264e3fed8` | pp. 1, 2, 5 |
| fu-2024-energetic | https://arxiv.org/pdf/2407.00769 | v1 | 11269145 | `d3fe8d5fa548d1906385d752b858881e46e992d7e7e7949ffb674007f27f87a2` | pp. 1, 9, 10 |
| gao-2025-zuchongzhi | https://physics.aps.org/featured-article-pdf/10.1103/PhysRevLett.134.090601 | journal | 934361 | `ff70cc1e7635583f81422d4b9f4fb479a28c26b590802e47adfb2218fc62edf5` | p. 2 |
| larose-2024-history | https://arxiv.org/pdf/2412.14703 | v3 | 841209 | `a5076f216ba4ac31fbd9ec2740ecc85ef7711c65b2c7e1df42f9f9dc8014cc06` | Section 2.2 (reading pick) |

## Not checked

Journal versions of the arXiv papers listed (only Gao's journal text was read); the methods inside the simulation papers; the IBM blog page beyond its date and summary; the Google supplement beyond pages 39 and 57; a full search for later records; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#168](https://github.com/alinademi/quantum-computing-central/issues/168).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 44): "chain of replies" now links `/learn/classical-pushback/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
