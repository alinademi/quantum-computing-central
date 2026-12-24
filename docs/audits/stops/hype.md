# hype: lesson build (#245)

[Issue #245](https://github.com/alinademi/quantum-algos/issues/245). Writer evidence for a new lesson. Audited 2026-12-24 at commit c2208a82714509c10c65180099028271b27cdbb0. Line numbers refer to `src/content/stops/hype.mdx` at that commit.

**Scope:** how to read a headline: what ran, compared with what, checked by whom, useful for what. **Needs:** advantage, use-cases. Four dated cases, three that did not last as heard and one that held up.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hy-01 | Four questions; they show what is still unknown and give no score (16-23, 29-35, 46) | Method | PEDAGOGICAL | - | said to prove nothing |
| hy-02 | December 2022 preprint, universities and institutes in China: 48-bit number, 10 qubits; "372 physical qubits and a depth of thousands" (37) | Reported claim | SOURCE-VERIFIED | Yan p.1 | preprint said |
| hy-03 | Hybrid method; the chip was used to get one sr-pair in each of three cases, the others obtained numerically; 221 independent relations listed for the 48-bit case (39) | Method report | SOURCE-VERIFIED | Yan p.1, p.3, p.25 | said as one step for one relation; 221 is the number listed, not claimed as the minimum |
| hy-04 | A 48-bit number is easy for a laptop: at most about 17 million trial divisions (39) | Calculation | PROVEN | P1, test | none |
| hy-05 | Compared with earlier numbers factored on quantum devices (40) | Report | SOURCE-VERIFIED | Yan p.3 | none |
| hy-06 | July 2023 preprint, two authors at Google (US, Ireland): built the method; at the problem size said to be enough it works to 70 bits and fails from 80 (41) | Reported result | SOURCE-VERIFIED | Khattar p.1, p.3 Table I | see source errors |
| hy-07 | No quantum chip used; quantum step simulated, and replaced by checking every candidate (44) | Method report | SOURCE-VERIFIED | Khattar p.3 | scope given |
| hy-08 | The finding is about this method; Shor's algorithm is different (44) | Scope | SOURCE-VERIFIED | Khattar p.1 | none |
| hy-09 | "Quantum advantage" has no standard definition (52) | Survey statement | SOURCE-VERIFIED | LaRose p.1 | none |
| hy-10 | 372 is 2n/log2 n at n = 2048, rounded; it counts qubits only (56) | Calculation | PROVEN | Yan p.5 Table I; P2, test | none |
| hy-11 | Sycamore: 53 qubits, a million samples in about 200 s, 10,000 years estimated; matched by 2024 (58) | Repeated from our page | AS AUDITED | `sycamore-2019.mdx` answer | not rechecked here |
| hy-12 | 127-qubit experiment 2023: beyond brute force; other classical methods within weeks, mostly agreeing (60) | Repeated from our page | AS AUDITED | `utility-2023.mdx` answer and myth | not rechecked here |
| hy-13 | Delft 2015: known gaps closed; 245 trials, S = 2.42 ± 0.20, bound 2, p = 0.039 (62) | Experiment report | SOURCE-VERIFIED | Hensen p.1 | "modest" said of p = 0.039 |
| hy-14 | Vienna and NIST, later in 2015, photons, main gaps closed, far stronger evidence (62) | Experiment reports | SOURCE-VERIFIED | Giustina p.1 (most significant loopholes), p.5 (p = 3.74 x 10^-31); Shalm p.1 (p as small as 5.9 x 10^-9) | none |
| hy-15 | Small data and better than quadratic speedups for practical advantage (64) | Published conclusion | SOURCE-VERIFIED | Hoefler p.1 | attributed |
| hy-16 | Myth, answer (3-6) | Summary | SOURCE-VERIFIED | Khattar p.1 | none |
| hy-17 | Lab rows and guess: the chip's largest case is 48 bits, 10 qubits, for one relation of many (70-73) | Calculation and reports | PROVEN | P1, P2, tests; Yan p.1, p.3; Khattar p.1 | `notShown` said |
| hy-18 | Pointer to the break-even lesson (66) | Link | PEDAGOGICAL | `speedup-check.mdx` | added at the join |

## Proofs

**P1.** If N is composite, it has a factor at most the square root of N. N below 2^48 gives a factor below 2^24, about 16.8 million. The number in the paper is 261980999226229 = 15538213 x 16860433, 48 bits. The test finds the first factor by trial division.

**P2.** 2n / log2 n for n = 128, 256, 512, 1024, 2048 is 36.6, 64, 113.8, 204.8, 372.4. Rounded: 37, 64, 114, 205, 372, as in the paper's Table I.

## Source errors and errata

- Khattar and Yosri, p.2, say their implementation factors "upto 80-bits" and fails beyond. Their abstract (p.1) and Table I (p.3) show success up to 70 bits and failure from 80. The page follows the abstract and table.
- No erratum was searched for.

## Registry changes

Picks for `hype`: added khattar-2023-factoring, kept larose-2024-history and hoefler-2023-disentangling. No new source rows.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| yan-2022-factoring | https://arxiv.org/pdf/2212.12372v1 | 6510078 | `57c8c0cf7a25abb92e42ed8f5dad43e2938f1825f21ebfabc77002a555f5620d` | 1-3, 5, 25 |
| khattar-2023-factoring | https://arxiv.org/pdf/2307.09651v2 | 154259 | `efe360b2fe43c918eb521033f7d2b93f6d13af34ff1971cf815a36d4633a7b8a` | 1-4 |
| larose-2024-history | https://arxiv.org/pdf/2412.14703v3 | 841209 | `a5076f216ba4ac31fbd9ec2740ecc85ef7711c65b2c7e1df42f9f9dc8014cc06` | 1, 2 |
| hensen-2015-loophole | https://arxiv.org/pdf/1508.05949v1 | 3314850 | `c4acd5fca880cdc64fd3273f6d80e0c7d3055954b4522f1aa89111891f212d06` | 1, 6 |
| giustina-2015-bell | https://arxiv.org/pdf/1511.03190v2 | 1976120 | `f2eea302004982f418fc6ae68ad2ab4ec72d4f67e23d39cbcc61add2c6e13684` | 1, 2, 5 |
| shalm-2015-bell | https://arxiv.org/pdf/1511.03189v2 | 1105224 | `e4f16a8d1ea736cab1befbd67f95f4eee051df7ee4bf8c519afd1992496baaeb` | 1, 3 |
| hoefler-2023-disentangling | https://arxiv.org/pdf/2307.00523v1 | 529057 | `9abd1adbd4cd1dffd0b45111c8e33ab1504b1281126e84ac27dfb7d63bc979b2` | 1 |

**Not checked:** journal versions; the Sycamore and utility figures beyond what our pages say; the reply's code; anything about Majorana 1 or the news report named in the curriculum line, which the page does not use; screen readers (#587).

**Join:** `speedup-check` is on main; linked at line 66.

## Independent review, 2026-12-24, revision 74c2cf41cbab289cf3eed77573adc11e8b1e127d

PASS. The review is the `Review:` line for this revision on [#245](https://github.com/alinademi/quantum-algos/issues/245).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
