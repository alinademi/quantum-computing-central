# quantum-volume: lesson build (#150)

[Issue #150](https://github.com/alinademi/quantum-computing-central/issues/150). Writer evidence for a new lesson. Audited 2026-12-24 at commit c8b21354f33ea6d2eab369789694d20e73341591. Line numbers refer to `src/content/stops/quantum-volume.mdx`.

**Scope:** one number for the largest square random circuit a machine runs well, and what it hides. **Needs:** randomized-benchmarking, connectivity (built).

**Model (lab):** 100 fixed model circuits for each width 2, 3 and 4, simulated as state vectors. The gates are Haar-random two-qubit unitaries (Gram-Schmidt of complex Gaussian vectors; the overall phase does not matter), the pairing is a shuffle, and the seed is 150 (`rng` in `src/lib/quantum.ts`), the same for each width. Noise is one mix: with weight f the ideal output, with weight 1 - f uniform output.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| quantum-volume-01 | A model circuit: m qubits, d layers, each a random permutation and a Haar-random SU(4) gate on each pair; a compiler may rewrite or approximate but must honestly try (28, 44) | Definition | SOURCE-VERIFIED | Cross, section II, pp. 1-2; Baldwin p. 3 for one idle qubit at odd m and square circuits | none |
| quantum-volume-02 | Heavy outputs are those above the median ideal chance; h is the chance that a run gives one (3, 30, 44) | Definition | SOURCE-VERIFIED | Cross p. 2; Baldwin p. 3 | none |
| quantum-volume-03 | V_Q = 2^m for the largest square size passed; log2 V_Q = max over m of min(m, d(m)) (3, 20, 34, 44) | Definition | SOURCE-VERIFIED, one typo corrected | Cross p. 2, eqs. (6) and (7); Baldwin p. 3 | The paper prints "argmax"; see errata |
| quantum-volume-04 | Pass rule of 2019: at least 100 circuits, two standard errors below the average above 2/3; the shot count drops out (46-52) | Published rule and algebra | SOURCE-VERIFIED for the rule; PROVEN for the second form | Cross p. 2 (Algorithm 1) and appendix C, p. 11; P1 | none |
| quantum-volume-05 | Two standard errors are called a 97.5% one-sided level, on a normal approximation (52) | Published statement | SOURCE-VERIFIED | Cross p. 3 and appendix C | Kept as the paper's words |
| quantum-volume-06 | Average 0.68: lower bound 0.587 on 100 circuits, 0.6668 on 5,000 (36) | Arithmetic | PROVEN | P1; tests | none |
| quantum-volume-07 | The bootstrap rule is tighter at usual shot counts; its authors' size-10 example passes after 213 circuits, not 707 (54) | Published result | SOURCE-VERIFIED | Baldwin section 6, pp. 18-21, figure 13 and the summary on p. 21 | The authors work for a vendor (Quantinuum) |
| quantum-volume-08 | Example 0.4, 0.3, 0.2, 0.1: median 0.25, ideal 0.7, half noise 0.6 (32) | Arithmetic | PROVEN | P4 with f = 0.5 | none |
| quantum-volume-09 | Ideal heavy share tends to (1 + ln 2)/2, about 0.847, for wide circuits; a random answer gives about one half (6, 18, 56) | Published asymptotic result | SOURCE-VERIFIED; the random-state case PROVEN | Cross p. 2; P2 | Not proved for model circuits themselves |
| quantum-volume-10 | For a uniformly random state the average is 1/2 + (H_D - H_{D/2})/2, 0.792 at two qubits (56) | Theorem | PROVEN | P2, P3; test with 20,000 circuits | none |
| quantum-volume-11 | The lab's averages are 0.774, 0.831, 0.843 at 2, 3, 4 qubits; "about 84" at 4 (18, 56) | Model output | PROVEN | Tests rebuild the states entry by entry; a separate Python program with 6,000 to 20,000 circuits gave 0.7925, 0.8479, 0.8401 | 100 circuits, so the second decimal depends on the seed |
| quantum-volume-12 | Under a uniform mix, an ideal share of 48% (wide circuits) or 49% (the lab at 4 qubits) reaches an average of 2/3 (6) | Theorem in the stated model | PROVEN | P4 | Passing needs a little more, because of the margin |
| quantum-volume-13 | The test needs qubit pairs to interact; missing links cost extra gates (28) | Fact | SOURCE-VERIFIED | Cross p. 2 (compiling) and p. 4-5 (connectivity) | none |
| quantum-volume-14 | It says nothing about speed, qubits beyond the square size, a single program or error-corrected qubits; heavy sets need classical simulation of all 2^m outputs (3, 22, 38, 58) | Limits of the definition | PROVEN from the definition; speed as a separate measure SOURCE-VERIFIED | Cross p. 2; Wack section III, p. 4 (CLOPS) | none |
| quantum-volume-15 | Dated values and the kind of source for each; the largest we found on 2026-12-24 is 2^25 (60-67) | Dated reports | SOURCE-VERIFIED as reports by these authors and vendors | Manifest below | Not independently reproduced. "Largest found" rests on three web searches |
| quantum-volume-16 | Lab rows, what-if lower bound, verdict, Guess answer "About 84 in 100", badge "Exact simulation", not-shown list (71-73) | Model output | PROVEN | Tests run all 36 settings; P1, P4 | The circuit count changes only the what-if bound |

## Proofs

**P1.** Let h = n_h/(n_c n_s). Then n_h (n_s - n_h/n_c) = h n_c n_s (n_s - h n_s) = n_c n_s^2 h(1 - h). Its square root is n_s (n_c h(1 - h))^(1/2). So (n_h - 2 (that root))/(n_c n_s) = h - 2 (h(1 - h)/n_c)^(1/2), and n_s is gone. At h = 0.68: n_c = 100 gives 0.68 - 2 x 0.046648 = 0.586705; n_c = 5,000 gives 0.68 - 2 x 0.006597 = 0.666806.

**P2.** A uniformly random state on D outputs can be drawn as D complex Gaussian numbers, normalised. The squared sizes of the Gaussians are independent exponential numbers E_i, so the chances are E_i divided by their sum S. With D even and no ties, the heavy outputs are the D/2 largest. By P3 the expected k-th largest chance is (1/D)(1/k + 1/(k+1) + ... + 1/D). Add this for k = 1 to D/2: the term 1/j appears min(j, D/2) times, so the sum is (1/D)[D/2 + (D/2)(H_D - H_{D/2})] = 1/2 + (H_D - H_{D/2})/2. At D = 4 this is 1/2 + (1/3 + 1/4)/2 = 19/24 = 0.7917. As D grows, H_D - H_{D/2} tends to ln 2. At width 2 the two layers act on the same pair, and a product of two independent Haar gates is Haar, so the lab's width-2 circuits have exactly this distribution. Wider model circuits need not.

**P3.** The direction E_i/S is independent of the sum S for independent exponentials, so E[k-th largest of E_i/S] = E[k-th largest E]/E[S]. E[S] = D. The gaps between ordered exponentials are independent with means 1/D, 1/(D-1), ..., 1 from the smallest up, so the k-th largest has mean 1/k + ... + 1/D.

**P4.** With output chance q(x) = f p(x) + (1 - f)/D and |H| = D/2 heavy outputs (no ties at the median), the heavy chance is f h + (1 - f)/2. It equals 2/3 at f = (1/6)/(h - 1/2). For h = (1 + ln 2)/2 this is 1/(3 ln 2) = 0.4809. For the lab's h = 0.84276 at 4 qubits it is 0.4862.

## Not used in the lesson

A calculation on the vendor's published data, kept out on purpose. Files from `github.com/Quantinuum/quantinuum-hardware-quantum-volume`, commit 3d537ae85f08a0e8eb6f3d7fe635247395faad02, not stored in this repository.

| File | Bytes | SHA-256 | Circuits x shots | Heavy average | 2019 lower bound | My bootstrap lower bound |
|---|---|---|---|---|---|---|
| n6_H0.json | 6462202 | `44a341d24d0ddd3e8f68b5c66c16989c392dcd560d91a54ae0f95a15785a9197` | 398 x 100 | 0.7295 | 0.6849 | 0.7225 |
| n20_H1-1.json | 93506650 | `4107dd556f2d0417ec45eea42ea94dea0e22bd8e07d46013ffd2a479a190e3b1` | 495 x 100 | 0.692 | 0.6505 | 0.6864 |
| n24_H2-2.json | 96818544 | `d9e1d3918731b61de66ead1f128b78fb3e82ef9c49328ca0f4aae1df843d5fa3` | 110 x 100 | 0.694 | 0.6061 | 0.6809 |
| n25_H2-2.json | 101198971 | `cbce91cd3a88d31428f23406d3d2b9278d80961d400078e4f93f0da0134bc86e` | 196 x 90 | 0.6884 | 0.6223 | 0.6784 |

Uncertainty: this rests on my own reading of the raw file layout (`raw_results` taken as one list of shot strings per circuit, `heavy_outputs` as each circuit's heavy count or share), which the files do not document here. The 2025 file lists 200 circuits and holds 196 results. The bootstrap is my own, with seed 1 and 2,000 resamples. Under this reading the last three files do not pass the 2019 rule and do pass a bootstrap rule. Nothing in the lesson says or hints this.

## Source errors and errata

- Cross, eq. (7): "log2 VQ = argmax min(m, d(m))" should be a maximum, not the m that gives it.
- Vendor dates differ: the Quantinuum glossary says the 2^25 value was reached in September 2025; the release note that announces it is dated 3 November 2025 and names H2-2. The lesson uses the release note.
- AQT's solution page for 32,768 is dated November 2026 and the press release May 5th, 2026. The lesson uses the release.
- On 2026-12-24 Crossref listed no "updated-by" notice for Cross, Baldwin, Jurcevic or Moses. That is not a full errata search.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. PDF text read with `pdftotext`. Web pages change on every load, so their size and hash describe that one copy.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| cross-2019-volume | https://arxiv.org/pdf/1811.12926v2 | arXiv v2 | 943512 | `e1afffd53a9df09dd46c146980be4835aa0dc65b2a405595fb5fcaece5f22a0b` | Title, authors, arXiv stamp; journal record at Crossref | pp. 1-5, 11 |
| baldwin-2022-volume | https://arxiv.org/pdf/2110.14808v3 | arXiv v3 | 1696162 | `2223650f3a8d324de917f54520d91857c2fe090400213010ad4956128a3dcbbe` | Title, authors, arXiv stamp; journal record at Crossref | pp. 2-3, 18-21 |
| jurcevic-2021-volume | https://arxiv.org/pdf/2008.08571v2 | arXiv v2 | 8353565 | `6e311785434925ed416f4160eff5104c8d74df5d7e34eeaf8462d9579f2bed05` | Title, authors, arXiv stamp | pp. 1, 6 |
| moses-2023-racetrack | https://arxiv.org/pdf/2305.03828v2 | arXiv v2 | 5027304 | `f92fefd0e9bbf959c03972ffc6bdfe08c4d6228ec4037363c1a5a6ce6d1e3b8b` | Title, authors, arXiv stamp | p. 1 |
| wack-2021-clops | https://arxiv.org/pdf/2110.14108v2 | arXiv v2 | 2348892 | `8beb61989e46a2ebc38573d443a26a937ebecc1976db7536d29e6d1de34f6510` | Title, authors, arXiv stamp | pp. 1, 4 |
| quantinuum-2025-volume-blog | https://www.quantinuum.com/blog/quantum-volume-milestone | page of 2026-12-24 | 204911 | `3c1634947c2f226add905aecc01dbcf43aa9cea1db1ed439e2678a6710c58b4e` | Page title; dated May 12, 2025 | 2^23 = 8,388,608 on H2 |
| quantinuum-2025-release | https://docs.quantinuum.com/product-updates/posts/systems_11_2025/ | page of 2026-12-24 | 104043 | `d82dc3c73d5314ff05d2d27621a93c545660c2976975cb50a18afc101a7bdac3` | Page title; dated 3 November 2025 | "33.5 million" and N=25 on H2-2 |
| aqt-2026-volume | https://www.aqt.eu/lynx-quantum-volume-record/ | page of 2026-12-24 | 618652 | `2fd7655d73fb89c3574c7da359a5a2a4287d02cf6d7cb6734cac0bc72ee71289` | Page title; dated May 5th, 2026 | 32768, LYNX |
| (not in the registry, date evidence only) Quantinuum glossary | https://www.quantinuum.com/glossary-item/quantum-volume | page of 2026-12-24 | 158114 | `cd5a593b68f7545d47a761384904c22edc796615b6b9b509a2a74c03ab705253` | Page title | 33,554,432 in September 2025 |

The three searches behind "largest we found": highest quantum volume announced in 2026; Quantinuum Helios or H2 at 2^25 or higher and its data repository; Quantinuum's September 2025 announcement of 2^25.

## Not checked

The journal bodies (preprints were read); the asymptotic result for model circuits was not re-proved; the vendor values were not reproduced; no full search of all makers.

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#150](https://github.com/alinademi/quantum-computing-central/issues/150).
