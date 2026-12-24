# entanglement-routing: lesson build (#305)

[Issue #305](https://github.com/alinademi/quantum-computing-central/issues/305). Writer evidence for a new lesson. Written 2026-12-24 for commit 60b9a22a9d5a49cd69cc631e9e57aa0544869fab. Line numbers refer to `src/content/stops/entanglement-routing.mdx` at that commit.

**Scope:** choosing paths and swap order to deliver Bell pairs across a mesh network. **Needs:** network-stack, repeaters. How links are made and how a swap works are linked, not repeated.

## Claim ledger

Sources: P = pant-2019-routing (arXiv:1708.07142v2), I = pirandola-2017-repeater-chains (arXiv:1601.00966v4), V = vanmeter-2012-path-selection, H = shchukin-2021-swapping, M = mai-2025-swapping-orders, R = kozlowski-2023-rfc9340. PDF page numbers.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | four paths of 3, 3, 3 and 5 links; 0.175 fixed, 0.392 chosen after hearing (30, 31, 45) | math | PROVEN | P1, tests 1 to 3 | - |
| C2 | two links at 0.3 give 0.081, four at 0.8 give 0.30 (6, 33) | math | PROVEN | p^L q^(L−1): 0.09 × 0.9 = 0.081; 0.4096 × 0.729 = 0.2986 | two separate paths, not the grid of C1 |
| C3 | chain means 20.6, 40.1, 20.8; 11.2 and 10.3 (35, 60) | math | PROVEN under the model | P2, tests 5 to 8: exact chain and 200,000 played games within 1% | holds for this rule only |
| C4 | on a square grid, shortest working paths first reaches at least a quarter of the best rate with global link knowledge; the best rule is open (54) | source | SOURCE-VERIFIED | P p. 5 | their model and as of their paper |
| C5 | ideal stations, one route: the best route is the widest path, for distillable networks, which include pure loss (54) | source | SOURCE-VERIFIED | I p. 24, Corollary 13 | capacity, not a rate of real hardware |
| C6 | Dijkstra with seconds per pair as link cost works well in their simulations (54) | source | SOURCE-VERIFIED | V p. 1 | simulation |
| C7 | halving again and again is not always fastest; best scheme found as a Markov decision process (56) | source | SOURCE-VERIFIED | H p. 1 | chains, their model |
| C8 | a greedy rule for the order in longer unequal chains (56) | source | SOURCE-VERIFIED | M p. 1 | a heuristic, not proved best |
| C9 | routing may be central or distributed; signaling needs classical messages; a thought experiment (58) | source | SOURCE-VERIFIED | R section 7 | Informational RFC, not a standard |

## Proofs

**P1 (grid).** Stations A, B, C above D, E, F; links AB, BC, DE, EF, AD, BE, CF. Paths from A to F: 1 = AB BC CF, 2 = AB BE EF, 3 = AD DE EF, 4 = AD DE BE BC CF. One attempt delivers one pair, along one working path; the shortest working one is taken, the first listed if several are equally short (they succeed with the same chance).
Some 3-link path works: inclusion and exclusion over paths 1, 2, 3. Each alone needs 3 links: 3p^3. Paths 1 and 2 need AB BC CF BE EF (5), paths 2 and 3 need AB BE EF AD DE (5), paths 1 and 3 need six links. All three need all seven. So the chance is 3p^3 − 2p^5 − p^6 + p^7, times q^2.
Only path 4 works: its five links are up. Then BC and CF are up, so path 1 fails only if AB is down. With AB down path 2 fails too. AD and DE are up, so path 3 fails only if EF is down. Chance p^5 (1−p)^2, times q^4.
At p = 0.6, q = 0.9: 0.4738176 × 0.81 + 0.0124416 × 0.6561 = 0.391955. Fixed path: 0.216 × 0.81 = 0.17496.

**P2 (chain).** State: which links hold a pair and whether two neighbors are already joined. In each round each free link tries; then the swaps the rule allows are made, the second one in the same round if its pair is ready. A failed swap removes both pairs it used. The number of states is finite and success has positive chance from each, so the mean rounds E(x) = 1 + Σ P(x → y) E(y) has one solution, found by elimination. With swaps that never fail and all links at 1/2, every order gives the mean of the longest of three waits, 6 − 4 + 8/7 = 22/7 (test 5).

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Added sources vanmeter-2012-path-selection, shchukin-2021-swapping and mai-2025-swapping-orders. This stop's Learn more links are now Pant p. 5, Shchukin and van Loock p. 1 and RFC 9340 section 7. In the curriculum the 2014 book, which was not read, is replaced by the 2012 paper by Van Meter and others.

## Source manifest

| File | Bytes | SHA-256 |
|---|---|---|
| P, arXiv 1708.07142v2 | 2772709 | 37a46a7b1a2f439bd0797a8f4b7a01a55e8b8cdc6891f5a2c115174e7e04ecd6 |
| I, arXiv 1601.00966v4 | 1205867 | 21b1906ae0334bdf6b671dd6bbb84a505077ed6595a1398b01d033f5f5b7524d |
| V, arXiv 1206.5655v1 | 444560 | 045fb3a0d7a56046d9bfcf3970d55b9ac6566eedac64f0b29503d5f86da346a0 |
| H, arXiv 2109.00793v1 | 566702 | 6870b194e1fe12cba50044fbb22a564cf31fd52a08b1aecb7f75c9e7063b8d46 |
| M, arXiv 2504.14040v3 | 991647 | bbaefb3ef3256ed759aae2a8fdba803c9db5bc29a6ac699a0054f2bb87f1b86d |
| R, RFC 9340 text | 112593 | bf6bbca87bd56bc31a22b4ba6e1c7e230041b943d05f8a597b28c7a7eefb0257 |

Not checked: the journal versions of P, I, V and M, live link replay, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#305](https://github.com/alinademi/quantum-computing-central/issues/305).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
