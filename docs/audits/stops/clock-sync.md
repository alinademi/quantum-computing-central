# clock-sync: lesson build (#253)

[Issue #253](https://github.com/alinademi/quantum-computing-central/issues/253). Writer evidence for a new lesson. Audited 2026-12-24 at commit 022e21a88640686c7a394f946ce74ef5892e174b. Line numbers refer to `src/content/stops/clock-sync.mdx` at that commit. Model `src/lib/sims/clock-sync.ts`, tests `src/lib/sims/clock-sync.test.ts`.

**Scope:** use shared entanglement to sync and combine distant clocks. **Needs:** entanglement-distribution and atomic-clocks, built.

**Model:** ideal two-qubit odds for the shared-pair protocol. No noise or sampling.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cs-01 | In theory, shared pairs and ordinary messages give the offset with no timing signal and no knowledge of distance or path (3, 18, 36) | Theory, reported and derived | PROVEN in the ideal model | Jozsa p.1; P2 | Said to be theory |
| cs-02 | An unknown phase looks exactly like an offset (3, 22, 38, 58) | Derivation | PROVEN | P3; Jozsa p.4; Preskill p.5; tests | none |
| cs-03 | No experiment found that set two distant clocks with shared pairs this way, 24 December 2026 (3, 42) | Dated search | SEARCHED | Search note below | A fact about the search |
| cs-04 | Myth: nothing syncs before the message; without it Bob's results are coin flips (5-6) | Derivation | PROVEN | P4 | none |
| cs-05 | Kid picture and where it breaks (16-26) | Teaching picture | PROVEN as a picture | P2, P3, P5 | "Pendulum" is a picture, said |
| cs-06 | Two-way formula and its equal-trip assumption; used by network time protocols and satellite time transfer (32) | Derivation and source fact | PROVEN | P1; Lee p.1 | none |
| cs-07 | Worked example 3, and 1 with unequal trips (34) | Calculation | PROVEN | P1; tests | none |
| cs-08 | State, odds on x and y, sign convention (48) | Derivation | PROVEN | P2; Jozsa p.1; tests against a two-qubit calculation | none |
| cs-09 | At rest, known frequency, a shared x axis needs a phase lock; a differing axis acts like the phase (52-54) | Source facts and derivation | PROVEN | Jozsa p.4; Preskill p.7; P6 | none |
| cs-10 | Offset only modulo 108.8 ps; y separates t from -t; 1 degree is 0.30 ps (56) | Calculation | PROVEN | P5; tests | none |
| cs-11 | Purification gains nothing against zero-mean phase noise; with a fixed unknown phase the result is set by the offset (58) | Source facts | SOURCE-VERIFIED | Preskill pp.4-5 | Reported, not re-proved |
| cs-12 | Unequal trips put over 25 ns between two rubidium clocks, unseen by the proposed check (60) | Experiment, reported | SOURCE-VERIFIED | Lee p.1 | none |
| cs-13 | Network proposal: one entangled state, near the quantum limit, trusts the center (40, 62) | Proposal, reported | SOURCE-VERIFIED | Komar pp.1, 4 | Named a proposal |
| cs-14 | Oxford: frequency comparison, lab, entangled, uncertainty down by close to root 2 (40, 66) | Experiment | SOURCE-VERIFIED | Nichol pp.1-2 | Statistical uncertainty, not accuracy |
| cs-15 | 50 km: time transfer, lab as read, entangled, time deviation 54.6 and 89.5 fs at 57300 s (67) | Experiment | SOURCE-VERIFIED | Hong pp.1, 3 | The paper does not say the fiber was installed |
| cs-16 | 7 km: time transfer, field, entangled, 32 ps at 30 s and 1.9 ps (68) | Experiment | SOURCE-VERIFIED | Quan v2 pp.1-2 | v1 prints 1.95 ps |
| cs-17 | Satellite: time transfer, field, not entangled, precision 30 to 60 ps after averaging 300 points (69) | Experiment | SOURCE-VERIFIED | Dai p.7 | "Precision", not stability or accuracy |
| cs-18 | 300 km: time transfer, field, frequency combs, 35 as at 3 s and 220 as near 300 s (70) | Experiment | SOURCE-VERIFIED | Caldwell pp.1, 11 | Stability |
| cs-19 | Lab rows, guess, badge "Ideal probabilities" (74-77) | Model output | PROVEN | P2, P3; tests; browser pass | none |

## Proofs

**P1 (two-way).** Let Bob's clock be ahead by c, the trip to him take a and the trip back b. Then t2 - t1 = a + c and t4 - t3 = b - c. Half their difference is c + (a - b)/2: exact when a = b, and wrong by half the difference of the trips otherwise.

**P2 (odds).** |0> and |1> are energy levels hbar Omega apart, and as in Jozsa's eq. (1) |1> gains e^{i Omega t} against |0>. |01> and |10> have the same energy, so (|01> - |10>)/sqrt2 is stationary. Alice's + on x applies <+| to her qubit and leaves Bob (|1> - |0>)/2: chance 1/2, state (|0> - |1>)/sqrt2 up to sign. After t it is (|0> - e^{i theta}|1>)/sqrt2 with theta = Omega t. Its overlap with (|0> + |1>)/sqrt2 has squared size |1 - e^{i theta}|^2/4 = (1 - cos theta)/2; with (|0> + i|1>)/sqrt2 it is |1 + i e^{i theta}|^2/4 = (1 - sin theta)/2. The two measurements act on different qubits and commute, so t may have either sign.

**P3 (phase and offset).** (e^{i delta}|01> - |10>)/sqrt2 is, up to an overall phase, the singlet with Bob's qubit already turned for the time delta/Omega. So every statistic of any local measurements on it, at any times, equals that of the true singlet with Bob's time shifted by delta/Omega. No number of pairs or choice of axis separates delta from Omega t.

**P4 (no message).** Bob's qubit alone is half of a maximally entangled pair: its reduced state is I/2 at all times, so his results are fair coin flips until Alice's message sorts them.

**P5 (period).** The odds depend on theta modulo 2 pi, so on t modulo 1/9192631770 s = 108.78 ps; one degree is 0.3022 ps. cos is even, so x alone gives theta and -theta the same odds; cos and sin together fix theta modulo 2 pi.

**P6 (axis).** If Bob's x axis is turned by phi, the chance is (1 - cos(theta - phi))/2: the same effect as a phase.

## Search note

Web searches on 2026-12-24 for experiments of the Jozsa protocol with separated clocks found two-way schemes with entangled or correlated photons and a bench-scale NMR test of multiparty versions (arXiv:1708.06050, seen in search results only, not read). None set two distant clocks with shared pairs alone. This is what the search found, not proof that none exists.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL. All are arXiv preprint versions; journal versions were not read.

| Key | URL | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| jozsa-2000-clock | https://arxiv.org/pdf/quant-ph/0004105v3 | 102874 | `694d78121370476b1aa7c0ad1303b95d670923d632c98e76c0780fa67ebc6c93` | 1-4 |
| preskill-2000-clock | https://arxiv.org/pdf/quant-ph/0010098v1 | 156730 | `a5f456c632974f2e4104d2845cebb27fa9e2812df0519796b7bda0385f0b8750` | 4, 5, 7 |
| komar-2014-clocks | https://arxiv.org/pdf/1310.6045v1 | 1213845 | `fffcc38277c63f390670feaece3b98d5ed373b7220658a08991b6b574c6391ca` | 1, 4 |
| nichol-2021-clocks | https://arxiv.org/pdf/2111.10336v1 | 741241 | `ffd9edc912991a9a18d9b112069027ed3211633c5e8476352a24473f7ec49bf0` | 1-2 |
| hong-2021-qttime | https://arxiv.org/pdf/2111.00380v1 | 5102167 | `1ed55cd716e6b4b0068e9b668f09e40190728b001309ee1bef6f8e946aecd184` | 1, 3 |
| quan-2021-field | https://arxiv.org/pdf/2109.00784v2 | 819086 | `9a6c3cbddfcf62bfd4449b6f636825acffb097d27d339079e460183a99d07e18` | 1-2 |
| dai-2020-satellite | https://arxiv.org/pdf/2006.00666v1 | 3234045 | `6c6b74f80515095400325cbf523e3680ffd1b0b39e9b8b8bcb24c0f48289adcf` | 1-2, 7, 14 |
| caldwell-2022-ott | https://arxiv.org/pdf/2212.12541v1 | 3090003 | `7ecea0b243b71f38c5335cf42df82287afaf334c7c7cb944aec2aa882111067f` | 1, 11 |
| lee-2019-asymmetric | https://arxiv.org/pdf/1907.09661v1 | 874309 | `959da51e251362a8745cc1409ca51731778806a26e225966e5ca0ffa95136be7` | 1 |

## Checks

`src/lib/sims/clock-sync.test.ts`: 8 tests, one of them a two-qubit calculation independent of the formulas. Changing the sign in the y formula makes 3 tests fail.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#253](https://github.com/alinademi/quantum-computing-central/issues/253).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
