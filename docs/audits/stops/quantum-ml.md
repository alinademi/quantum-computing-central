# quantum-ml: lesson build (#244)

[Issue #244](https://github.com/alinademi/quantum-algos/issues/244). Writer evidence for a new lesson. Audited 2026-12-24 at commit f3ebee86cb7fe710e58c8458e000f57e4dd4554c. Line numbers refer to `src/content/stops/quantum-ml.mdx` at that commit. Sim `src/lib/sims/quantum-ml.ts`, tests `quantum-ml.test.ts`.

**Scope:** promise and problems: loading data, barren plateaus and classical dequantized rivals. **Needs:** use-cases, variational (built). Each method has its own lesson and is linked: dequantization, hhl, qram, data-encoding, barren-plateaus, quantum-kernels, quantum-data-advantage.

## Claim ledger

Theorem statements marked "statement read" were read at the page given. Proofs are the papers' own; they are reported, not re-proved.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ml-01 | Summary (2, 3) | Summary | covered by ml-02 to ml-13 | those rows | none |
| ml-02 | Myth: not demonstrated for large models; loading work grows with data size without a large quantum memory; no full cost estimate (5, 6) | Reported; counting | SOURCE-VERIFIED; PROVEN | Dalzell p. 167; proof 1 | "not demonstrated" is as of 2026-12-24 and from the sources listed |
| ml-03 | Kid and student pictures: loading, read-out, flat slopes, dequantized rivals (16-26, 32-42) | Picture | covered by ml-04 to ml-07 | those rows | breaks stated |
| ml-04 | 20 qubits, about a million amplitudes; runtime can grow with qubits under strict conditions; one measurement gives 20 bits (32, 36) | Mathematics; reported | PROVEN; SOURCE-VERIFIED | proof 2; Aaronson pp. 1, 2 | none |
| ml-05 | Loading a million numbers one by one takes about a million steps (34) | Counting | PROVEN | proof 1 | none |
| ml-06 | Recommendation task: classical only polynomially slower with matching sampling (38, 52) | Theorem, reported | SOURCE-VERIFIED, statement read | Tang Theorem 1, p. 17; abstract p. 1 | polynomial powers can be large |
| ml-07 | Some circuits have exponentially flat slopes as qubits are added (40) | Review statement | SOURCE-VERIFIED | Cerezo p. 6 | theorem statements are on the barren-plateaus page |
| ml-08 | Nearest centroid, principal components and singular value transformation under sampling access; sparse high-rank matrices may keep a gap (52) | Theorem, reported | SOURCE-VERIFIED, statements read | Tang (PCA paper) Theorems 4 (p. 9) and 8 (p. 4); Chia Theorem 5.1 (p. 27); Dalzell p. 168 | Theorem 8 has a non-degeneracy condition and its proof is in a supplement, not read |
| ml-09 | Discrete logarithm kernel: separation under classical hardness, fault-tolerant (53) | Theorem, reported | SOURCE-VERIFIED, statements read | Liu et al. Theorem 1 (p. 3), Theorem 2 (p. 6), p. 1 | conditional |
| ml-10 | All Pauli observables: O(n) copies with joint measurements, exponentially many one by one; no large gap for small average error (54) | Theorem, reported | SOURCE-VERIFIED, statements read | Huang, Kueng and Preskill Theorems 2, 3 (p. 4), Theorem 1 (p. 3) | counts copies, not time |
| ml-11 | Benchmark: 12 quantum models, six tasks, 160 datasets, simulated to 18 qubits, tuned by grid search, simple classical models better overall; removing entanglement often as good or better (55) | Experiment (numerical), reported | SOURCE-VERIFIED | Bowles et al. pp. 1, 2, 8 | preprint by authors at a quantum company (Xanadu) |
| ml-12 | Engineered labels: the projected quantum kernel (each qubit measured on its own) led the classical models by more than 20% at large sizes, simulated to 30 qubits; the plain quantum kernel did not do better; the lead shrinks with more training data; data makes some hard problems easy (56) | Numerical, reported | SOURCE-VERIFIED | Huang et al. 2021 pp. 1, 7, 8 (kernel used: eq. L6, p. 30; data sets: p. 31) | plain kernel results reported only up to 28 qubits |
| ml-13 | Generative models: claim under conjectures, 68 qubits (57) | Preprint claim | SOURCE-VERIFIED as a claim | Huang et al. 2025 pp. 1, 3 | not assessed |
| ml-14 | Loading and read-out are the main caveats; memory needs O(N) qubits; no end-to-end estimate (59) | Survey statement | SOURCE-VERIFIED | Dalzell p. 167 | none |
| ml-15 | Lab rows, Guess, badge, not-shown list (63-65) | Model output | PROVEN (numerical) | proofs 1, 2; tests | idealized unit steps |

## Proofs

**1. Loading work.** An answer that can depend on each of N free numbers must be produced by a process that takes each of them in. If each elementary step takes in at most one number, at least N steps touch data. Doing steps side by side shortens the time, not the number of steps. A ready-made quantum memory moves this work into the hardware, which then needs about as many cells as numbers.

**2. Amplitudes and bits.** n qubits have 2^n basis states, 2^20 = 1,048,576. A measurement of n qubits in this basis returns one string of n bits.

**Lab count.** A run costs N (if it loads) plus ceil(log2 N); the number of runs equals the number of outputs. N = 10^6: 1,000,020 for one output loaded; 20 with memory ready; 20,000,000 for a million outputs. The classical count N is one pass, the least for a method that reads all the data; many tasks need more, so this favors the classical side. These are assumptions of the model, not theorems about any algorithm.

## What goes out of date

The generative and benchmark results, both preprints; whether newer classical methods close the remaining gaps.

## Source errors and errata

None noticed. No errata search was run. Journal texts were not read; arXiv versions and one author copy were.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| aaronson-2015-fineprint | https://www.scottaaronson.com/papers/qml.pdf | author copy | 105686 | `871734c175d555199e8314311c295a2bfbe7030b2afa293aee04bd0d6c639fba` | Registry row; title on p. 1 | PDF pp. 1-4 |
| biamonte-2017-qml | https://arxiv.org/pdf/1611.09347v2 | arXiv v2 | 547062 | `f6d77381228b86d8609e7205129b39b1a7f7820db133b46b7dc0e4119846b69d` | Title and authors on p. 1; Crossref 10.1038/nature23474 | PDF p. 9 |
| tang-2019-recommendation | https://arxiv.org/pdf/1807.04271v3 | arXiv v3 | 415567 | `80d1bb3edf38501c3ade003b6a4909c240023d1842b523da02df19db934d41a4` | Title and author on p. 1 | PDF pp. 1, 3-6, 17 |
| tang-2021-qpca | https://arxiv.org/pdf/1811.00414v3 | arXiv v3 | 529061 | `67baa09809403c5d02ee7480852b63f1683d448c5ec10f4780323c71a3ee6103` | Title and author on p. 1 | PDF pp. 1-4, 9 |
| chia-2022-dequantizing | https://arxiv.org/pdf/1910.06151v4 | arXiv v4 | 1234345 | `c9f13ef391d1f630d8916e253d358791d98f7cfd75ef26c4eeb44dc4a897f8ae` | Title and authors on p. 1 | PDF pp. 1, 3-7, 27 |
| liu-2021-kernel | https://arxiv.org/pdf/2010.02174v2 | arXiv v2 | 545362 | `3bf063fe9bc33db71f81f7dc4cd9b635c5421c8bcc7f7d973c499e6e767988c0` | Title and authors on p. 1 | PDF pp. 1, 3, 6, 9 |
| huang-2021-bounds | https://arxiv.org/pdf/2101.02464v2 | arXiv v2 | 1026312 | `51d3d528defc099d7dc10d90a695dff734e4c75aafa3e9afbaa95d9fd572fcb3` | Title and authors on p. 1 | PDF pp. 1, 3-5 |
| bowles-2024-benchmark | https://arxiv.org/pdf/2403.07059v2 | arXiv v2, preprint | 5845730 | `19ff6f619980cbb3f450f2fd27811fa6ff792f81fdb9cf74604f8220bc02a2de` | Title and authors on p. 1 | PDF pp. 1, 2, 6, 8-11 |
| huang-2021-power | https://arxiv.org/pdf/2011.01938v2 | arXiv v2 | 6156799 | `96728b4335a83135305fff83531b02ab064679af77d5ef2ee8c873942031b760` | Title and authors on p. 1; Crossref 10.1038/s41467-021-22539-9 | PDF pp. 1, 3, 7, 8, 30, 31 |
| huang-2025-generative | https://arxiv.org/pdf/2509.09033v1 | arXiv v1, preprint | 7953016 | `faef3a4dc98e017197a10c7e871c472b5c1d5d962cb18a03280ad6d1cc482bc2` | Title and authors on p. 1 | PDF pp. 1, 3-5 |
| cerezo-2022-qml | https://arxiv.org/pdf/2303.09491v1 | arXiv v1 | 4251000 | `32b6a223a67d20bc77044cfcd749d0c7da34bdf5595a4df6cb3154a21758f7a7` | Registry row; title and authors on p. 1 | PDF pp. 1, 6, 7 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | arXiv v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | Registry row | PDF pp. 158, 165-168 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#244](https://github.com/alinademi/quantum-algos/issues/244).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
