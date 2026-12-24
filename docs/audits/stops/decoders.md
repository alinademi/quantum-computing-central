# decoders: lesson build (#226)

[Issue #226](https://github.com/alinademi/quantum-computing-central/issues/226). Writer evidence for a new lesson. Audited 2026-12-24 at commit 8a4388b7bb4e8255f5efe23773dcb4c4c54b61ec. Line numbers refer to `src/content/stops/decoders.mdx` at that commit. Sim `src/lib/sims/decoders.ts`, tests `decoders.test.ts`.

**Scope:** turning syndromes into fixes: matching (MWPM), union-find, belief propagation plus OSD, and neural decoders like AlphaQubit. **Needs:** repeated-rounds (built). Rounds and detectors belong to repeated-rounds, the code to surface-code; real-time decoding (not built) gets one sentence.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dc-01 | Description and answer (2, 3) | Summary | covered by dc-04 to dc-12 | those rows | none |
| dc-02 | Myth: the decoder sees only the checks, several errors fit, it can be wrong (5, 6) | Derived | PROVEN | proof 1 | myth wording is a judgment about what readers believe |
| dc-03 | Kid picture (14-27) | Picture | covered by dc-04 to dc-09 | those rows | breaks stated |
| dc-04 | Student: job, patch, worked example (31-42) | Definition; derived | PROVEN | proof 1 | bit flips, perfect checks |
| dc-05 | Four methods; even the best decoder fails 17 in 10,000 at 1% (44-51) | Definition; computed | PROVEN (numerical) | tests; Higgott and Gidney p. 1; Delfosse and Nickerson p. 1; Roffe and others p. 7; Bausch and others p. 1 | 0.173% |
| dc-06 | Success criterion; best picks likeliest class; matching finds likeliest error (57, 59) | Theorem | PROVEN | proof 2 | independent flips |
| dc-07 | Uneven case: 0.65, 0.52, 0.78, 1.07 percent; equal chances of 1, 5, 10% matching equals best (61-67) | Computed | PROVEN (numerical) | proof 3; tests | at the three lab settings for the second part |
| dc-08 | Union-find rule; fails to take the two-flip fix when A, B, D light (69) | Definition; computed | PROVEN for this version; rule SOURCE-VERIFIED | Delfosse and Nickerson pp. 3, 5; test | edge rule is this version's own |
| dc-09 | Belief passing: qubits 1, 2 identical; 4 of 9 single flips unexplained (71) | Theorem for this schedule; computed | PROVEN | proof 4; tests | flooding, 30 rounds, sum-product |
| dc-10 | OSD order 0 steps; with it the patch result equals matching at the three settings (73) | Definition; computed | PROVEN (numerical); steps SOURCE-VERIFIED | Roffe and others p. 7; tests | their runs use min-sum, this sim sum-product |
| dc-11 | AlphaQubit ensemble 2.901% and 2.748%; tensor network, the best reported before on that data, 3.028% and 2.915%; plain matching 4.015% and 4.356% (75) | Experiment data, reported | SOURCE-VERIFIED | Bausch and others pp. 7, 8 | arXiv v1 of October 2023 |
| dc-12 | Reported figures: sparse blossom speed; union-find time and thresholds; BP and BP+OSD thresholds (77-81) | Simulation, reported | SOURCE-VERIFIED | Higgott and Gidney p. 1; Delfosse and Nickerson p. 1; Roffe and others pp. 8, 9 Table III | each tied to its set-up, not ranked |
| dc-13 | Google 2024: real-time, distance 5, 63 us average delay, 1.1 us cycle (83) | Experiment, reported | SOURCE-VERIFIED | Google p. 1 | one sentence by design |
| dc-14 | Lab rows, Guess, badge, not-shown list (87-90) | Model output | PROVEN (numerical) | tests | all 512 errors; ties broken by qubit order |

## Proofs

**1. Example.** Checks: A = 1,2,4,5; B = 5,6,8,9; C = 3,6; D = 4,7. Flip of 3 lights only C. Flips of 6 and 8 light only C (B gets two). Together 3, 6, 8 light nothing and flip the top row once, so correcting 3 when 6 and 8 flipped changes the stored qubit.

**2. Likeliest error and class.** A correction r succeeds on error e when r + e lights nothing and meets the top row an even number of times. So for a syndrome, all errors of one class succeed or fail together, and the success chance of choosing class L is the summed chance of errors in L: choose the larger. For independent flips P(e) = prod (1 - p_q) * prod_{q in e} p_q/(1 - p_q), maximal when the sum of ln((1 - p_q)/p_q) over e is least.

**3. Uneven case.** p = 0.1 except p_7 = 0.015, only D lit. Summed over the 32 fitting errors in the test: 0.0078 and 0.0107; single errors 0.0065 ({7}) and 0.0052 ({1,4}, {2,4}).

**4. Symmetry.** Qubits 1 and 2 have the same prior and sit only in check A. With all messages updated together, they receive the same message from A in every round, so their beliefs stay equal and they are flipped together or not at all. Both together give A even parity. The same for 8 and 9 in B. So patterns with only A lit (flips 1 or 2) or only B lit (8 or 9) are never explained.

## Figures computed first

Failure chances at 1, 5 and 10%, computed in Python before the model was written and repeated in the test: matching and OSD 0.001731, 0.036864, 0.119695; union-find 0.002004, 0.041486, 0.130643; belief passing alone 0.039765, 0.191170, 0.354009.

## Not used

- AlphaQubit 2 (arXiv:2512.07737): real-time decoding is left to its own lesson.
- The IBM course section listed before as a reading: not read, replaced by the three papers.

## What goes out of date

The neural and real-time figures.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| higgott-2023-blossom | https://arxiv.org/pdf/2303.15933v2 | 4871803 | `706cf03ee388fa418a2cac5275e2b8405512f5478eebd6e850a602d01804baf2` | title and authors on p. 1 | PDF pp. 1, 25 |
| delfosse-2021-unionfind | https://arxiv.org/pdf/1709.06218v3 | 3235313 | `fcb49a075d8cb706e73aeb7062301fc04ff85d7c81b2df90db95c4415972c9b3` | title and authors on p. 1 | PDF pp. 1-6 |
| roffe-2020-bposd | https://arxiv.org/pdf/2005.07016v2 | 452010 | `a0e3f76cfa6897287ab9c052ca9737f8042df422c9819fc3fba4cc8fb6679521` | title and authors on p. 1 | PDF pp. 1, 2, 6-9 |
| bausch-2024-alphaqubit | https://arxiv.org/pdf/2310.05900v1 | 2005758 | `6c38f70abfa12a3f622420fc0dc9ca18cc2086e9b0fc35014b3f6bcab298591c` | title and authors on p. 1 | PDF pp. 1, 7, 8, 16 |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | title and authors on p. 1 | PDF pp. 1, 6 |

Bodies fetched at unversioned addresses: the version is the stamp printed on p. 1. Journal versions identified through api.crossref.org, not compared.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#226](https://github.com/alinademi/quantum-computing-central/issues/226).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
