# benchmark-tools: lesson build (#237)

[Issue #237](https://github.com/alinademi/quantum-computing-central/issues/237). Writer evidence for a new lesson. Audited 2026-12-24 at commit c78c136a9a03b7d42476babc17676039ddb1770c. Line numbers refer to `src/content/stops/benchmark-tools.mdx` at that commit. Sim `src/lib/sims/benchmark-tools.ts`, tests `benchmark-tools.test.ts`.

**Scope:** shared test sets for devices and compilers: QED-C suite, SupermarQ, MQT Bench, Benchpress. **Needs:** quantum-volume, transpilation (built). The one-number volume test belongs to quantum-volume, chip-wide speed and layer scores to system-metrics. No suite or machine is ranked and no vendor score is quoted.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| bt-01 | Description and answer (2, 3) | Summary | covered by bt-03 to bt-11 | those rows | none |
| bt-02 | Myth: one score does not say which machine is best (5, 6) | Judgment from scope of each score | PROVEN for the part 'a score covers its circuits and scoring' | proof 2; Lubinski p. 2 | 'may change' is not a claim that it always does |
| bt-03 | Kid picture (16-22) | Picture | covered by bt-09, bt-10 | those rows | break stated |
| bt-04 | Idea: one test one number; a suite collects circuits with rules (28) | Definition | SOURCE-VERIFIED | Lubinski p. 2; Tomesh p. 2 | none |
| bt-05 | QED-C: quality and run time against width and depth; known algorithms; focus on quality (30-33) | Reported design | SOURCE-VERIFIED | Lubinski pp. 2, 5, 6, 7 | arXiv v3, January 2023 |
| bt-06 | SupermarQ: eight applications on real machines, six features; error-correction items correct nothing (35-38) | Reported design | SOURCE-VERIFIED | Tomesh pp. 2, 4, 5, 7 | arXiv v3, April 2022 |
| bt-07 | MQT Bench: circuits for testing design tools, over 70,000, 2 to 130 qubits, July 2023 (40-43) | Reported design | SOURCE-VERIFIED; second bullet derived | Quetschlich p. 1 | dated |
| bt-08 | Benchpress: software kits, time, gate count, depth; not run on hardware; authors at IBM, maker of one kit (45-48) | Reported design | SOURCE-VERIFIED | Nation pp. 1, 2, 4 | affiliations on p. 1 |
| bt-09 | Worked example 0.5625, 0.125, 0.5 (50) | Computed | PROVEN | proof 1; tests | plain mix only |
| bt-10 | Plain score and QED-C formulas, limits, undefined case (58-70) | Definition; derived | PROVEN; rule SOURCE-VERIFIED | Lubinski p. 9; proof 1 | none |
| bt-11 | Flat ideal answer: plain = (1-s)+sk/N, corrected = 1-s; not the share of good runs on hardware (72-80) | Theorem | PROVEN | proof 1; tests | last sentence is a limit of the model |
| bt-12 | Cost of scoring; depth basis (82-84) | Reported | SOURCE-VERIFIED | Lubinski pp. 6, 9 | none |
| bt-13 | SupermarQ features, program communication formula (86) | Definition | SOURCE-VERIFIED | Tomesh pp. 4, 5 | none |
| bt-14 | MQT four levels (88) | Definition | SOURCE-VERIFIED | Quetschlich p. 3 | none |
| bt-15 | Benchpress has 1,066 tests, tried with seven kits (versions of 30 August 2024), and skips some per kit; overdone noise-aware choices can hurt; output quality not measured (90) | Reported | SOURCE-VERIFIED | Nation p. 2 (with Fig. 1b: statuses, 22 tests skipped for every kit), p. 4 | preprint v2, February 2025; wording corrected after review |
| bt-16 | Lab rows, Guess, badge, not-shown list (94-96) | Model output | PROVEN (numerical) | proof 1; tests | 16 results, flat ideal answers |

## Proofs

**1. Flat answer mixed with noise.** P = 1/k on k of N results, Q = (1-s)P + sU with U = 1/N. On each of the k results Q = (1-s)/k + s/N; elsewhere P = 0. So the sum of square roots is k * sqrt((1/k)((1-s)/k + s/N)), and its square is k((1-s)/k + s/N) = (1-s) + sk/N. F(P,U) = k/N, so the corrected score is ((1-s) + sk/N - k/N) / (1 - k/N) = 1 - s for k < N. For k = N the denominator is zero. With k = 2, N = 16, s = 1/2: 0.5625, 0.125, 0.5.

**2. Scope of a score.** A score is computed from the outputs of the circuits run. It is a function of those circuits, their sizes, the compiled form that ran and the scoring rule, and of nothing else.

## Figures computed first

Proof 1 was done on paper before the model; the test checks k = 1, 2, 8 and five noise shares.

## Not used

- The competing-interests statement of the Benchpress paper.
- Any score of a named machine or software kit from the four papers.
- Run results of SupermarQ on named devices.

## What goes out of date

The counts, kit versions and suite contents, each dated on the page.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| lubinski-2023-benchmarks | https://arxiv.org/pdf/2110.03137v3 | 2062784 | `b05b558d23567fc664b4c2c9a142c6a8469e37d78f6ade6b5fdc3568b58eec1e` | title and authors on p. 1 | PDF pp. 1, 2, 5-7, 9 |
| tomesh-2022-supermarq | https://arxiv.org/pdf/2202.11045v3 | 1313262 | `a6f9dbbbc762f144caf261079825878c13905e56e33bd1c4731b99e28dead83c` | title and authors on p. 1 | PDF pp. 1-7, 9, 10 |
| quetschlich-2023-mqtbench | https://arxiv.org/pdf/2204.13719v3 | 864969 | `cdf01c8900fb37c71d9fe7d956a805241507cb940309c8b8fa0caf7109e6b5d4` | title and authors on p. 1 | PDF pp. 1-3 |
| nation-2025-benchpress | https://arxiv.org/pdf/2409.08844v2 | 1184999 | `25f89f033562f0b1b2af7b0de90ff05967fc60cdae79266cc2bd8e6be8fc27c3` | title and authors on p. 1 | PDF pp. 1, 2, 4, 10 |

Versions are the stamps on p. 1. Journal versions: IEEE TQE, HPCA and Quantum as in the registry; Benchpress is in Nature Computational Science (10.1038/s43588-025-00792-y, found through api.crossref.org). No journal text was read or compared.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#237](https://github.com/alinademi/quantum-computing-central/issues/237).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
