# di-qkd: lesson build (#307)

[Issue #307](https://github.com/alinademi/quantum-computing-central/issues/307). Writer evidence for a new lesson. Audited 2026-12-24 at commit d527e6b54ce48ad5e53875a2972c8ea56230071d. Line numbers refer to `src/content/stops/di-qkd.mdx` at that commit.

**Scope:** Security from a Bell violation, without trusting how the boxes work inside; lab demos published in 2022.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| di-01 | A high Bell score limits what others know about the results, however the boxes are built; some things stay trusted (lines 2-3) | Theorem | SOURCE-VERIFIED | Pironio v1 pp. 1, 9 | under the listed assumptions |
| di-02 | Still assumed: quantum theory, no leaks, private random choices, trusted computers, authenticated line with a starting key (lines 5-6, 30) | Assumption | SOURCE-VERIFIED | Nadlinger v2 p. 1 (i)-(iv), p. 3 (pre-shared key) | the myth |
| di-03 | CHSH at most 2 for fixed answers and 2 sqrt 2 for quantum boxes; near the top pins down the pair (line 28) | Theorem | SOURCE-VERIFIED | bell-test and self-testing lessons; test enumerates all fixed answers | none |
| di-04 | Lost clicks as +1: S 2.558, error 4.75%, key 0.251 at 95%; S 2.311 and no key at 90% (line 32) | Model output | PROVEN (P1); test | P1; test | none |
| di-05 | With rounds thrown away, silent boxes with fixed answers can copy an honest pair and know every bit (lines 20, 34) | Theorem | PROVEN (P2); test | P2 | none |
| di-06 | Key rate against collective attacks, very long runs (lines 40-46) | Reported theorem | SOURCE-VERIFIED | Pironio v1 p. 9, eq. 12; p. 1 | used, not proved; said |
| di-07 | No key above about 7.1% error; 82.8% to pass the test, about 92.3% for this formula (line 46) | Computation | PROVEN (P1, P3); SOURCE-VERIFIED | Pironio v1 pp. 10, 20; P3; test | the paper prints 92.4% (p. 20); our evaluation of its formula gives 92.31%; reason of the difference not known |
| di-08 | Strongest skipping box reaches S = 4 (line 48) | Theorem | PROVEN (P2); test | P2 | none |
| di-09 | A box with memory can leak an earlier key in a later run (line 50) | Reported result | SOURCE-VERIFIED | Barrett v6 p. 1 | none |
| di-10 | Nadlinger: 2 m, 95,628 net bits, 1.5 million pairs, eight hours, general attacks with finite data, not space-like separated (line 54) | Experiment | SOURCE-VERIFIED | Nadlinger v2 pp. 1, 2, 5 | none |
| di-11 | Zhang: 400 m, S 2.578 plus or minus 0.075, error 7.8 plus or minus 0.9%, long-run estimate, no finite key (line 55) | Experiment | SOURCE-VERIFIED | Zhang v1 pp. 1, 5 | none |
| di-12 | Liu: 87.49% detection, long-run rate against collective attacks, settings alternated, calculated long-run rate, no key handed out (line 56) | Experiment | SOURCE-VERIFIED | Liu v1 pp. 1, 3 | none |
| di-13 | Kid story, lab rows, lab text and guess (lines 16-22, 60-63) | Model output | PROVEN under the model; tests | tests | finite runs and memory not played; said |

## Proofs

**P1.** For the pair (|00> + |11>)/sqrt(2) with measurements at angles a and b in the x-z plane, the correlation is cos(a - b) and each side alone is fair. White noise of share 1 - v multiplies it by v. With Alice at 45 and -45 degrees and Bob at 0 and 90, three terms are v cos 45 and the subtracted one is v cos 135, so S = 2 sqrt(2) v. A round with a missing click reported as +1: both click (chance eta^2): correlation as above. One clicks: the other answer is fair, so correlation 0. None (chance (1 - eta)^2): correlation 1, which adds 1 + 1 + 1 - 1 = 2. So S = 2 sqrt(2) v eta^2 + 2 (1 - eta)^2. Key rounds (0 and 0): the answers differ with chance eta^2 (1 - v)/2 when both click, 1/2 when one clicks (chance 2 eta (1 - eta)), 0 when none does. So Q = eta^2 (1 - v)/2 + eta (1 - eta).

**P2.** The maker picks x0 (one of Alice's three questions) and a (+1 or -1), each at random. Alice's box answers a if asked x0 and is silent otherwise. Bob's box answers a, or -a when x0 is Alice's second test question and he is asked his second. Keeping only rounds where Alice's box answered means x = x0, so the choice of x does not bias the kept settings. The products are then +1, except -1 for that one pair of questions: S = 1 + 1 + 1 - (-1) = 4, the key rounds agree, and the maker knows a. If Bob instead tosses a coin with chance 1 - w in the test rounds (1 - v in key rounds), each correlation is multiplied by w or v. With w = v/sqrt(2) the counted statistics equal those of the honest pair of P1 without lost clicks. The maker chooses the coin too, so he still knows every bit.

**P3.** With v = 1, S > 2 means 2 sqrt(2) eta^2 + 2 (1 - eta)^2 > 2, that is eta > 2/(1 + sqrt(2)) = 0.828. The point where eq. 12 reaches zero is found numerically: 0.9231. The test brackets both.

## Source errors and errata

None found.

## Registry changes

Proposed: add barrett-2013-memory, liu-2022-diqkd-photons, zhang-2022-diqkd (journal records checked at Crossref). Picks: Pironio replaces the Pirandola row; exact pages. Curriculum line changed as approved. The Primaatmaja pick keeps its file, with #page=1: opened, first page read (title and abstract match the row).

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| pironio-2009-diqkd | https://arxiv.org/pdf/0903.4460v1 | 292035 | `228cbed3286d3a49c5f7eea7b5c2696f5d642c8463186a466fbf31396564f74e` | 1, 9-10, 20 |
| nadlinger-2022-diqkd | https://arxiv.org/pdf/2109.14600v2 | 5646340 | `d7c044ce8aa31915cd393d5606532cfea3b14f6a1ba77d7d6959a07b13d0d013` | 1-3, 5 |
| zhang-2022-diqkd | https://arxiv.org/pdf/2110.00575v1 | 4607768 | `51555088cb44f30f30cb37bf98d9ab9a35216a180ec15976d1f48ff42aff624c` | 1, 5 |
| liu-2022-diqkd-photons | https://arxiv.org/pdf/2110.01480v1 | 985812 | `468425a35e43c53ed4e4b80882ab91428986349c4f3e52d2ec8181b9e78b4746` | 1, 3 |
| barrett-2013-memory | https://arxiv.org/pdf/1201.4407v6 | 226994 | `6c0d8ec26c20b602bcbd6fa4870eafce75fd02fec2d565d2a9fdc72c1e0360a5` | 1 |
| primaatmaja-2023-diqkd | https://quantum-journal.org/papers/q-2023-03-02-932/pdf/ | 1688555 | `25e567d9bb5c3c1088a1dc3b2e7f7347059992f40e97ad1e196e285aa82de47a` | 1 |

**Not checked:** the journal versions; the security proofs; the review by Primaatmaja and others beyond its first page; no real device; screen readers (#587).

**Join:** Needs e91, self-testing, bell-test and qkd-hacking (all on main). e91 could link `/learn/di-qkd/` (not edited here). Coverage ID and lesson counts are left to the join.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#307](https://github.com/alinademi/quantum-computing-central/issues/307).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
