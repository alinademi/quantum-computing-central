# certified-randomness: lesson build (#222)

[Issue #222](https://github.com/alinademi/quantum-algos/issues/222). Writer evidence for a new lesson. Audited 2026-12-24 at commit ffb66c5fc1c1d887fe5d37d99514e968a09b9366. Line numbers refer to `src/content/stops/certified-randomness.mdx` at that commit. Sim `src/lib/sims/certified-randomness.ts`, tests `certified-randomness.test.ts`.

**Scope:** random circuit sampling on a remote quantum computer gives randomness a classical check can certify. **Needs:** di-randomness, advantage (built). The March 2025 run's numbers and the "how strong a cheater" lab are on `verifiable-advantage`; this page owns why a classical score can certify and what must be believed.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cr-01 | Guarantee only under assumptions: client, secret seeds, clock, checking computer; server cannot fake the score in time (2, 3, 47) | Model statement | SOURCE-VERIFIED | Liu p. 11 (seeds, timer), p. 24 (honest client), p. 28 (server and channel not trusted), p. 35 (seeds hidden from the adversary) | none |
| cr-02 | A server with enough time can always send the likeliest string; it scores higher on a random circuit and its answer is predictable from the circuit (5, 6) | Mathematics | PROVEN | proof 1; test "likeliest string scores at least as high" | "higher" means strictly, unless all odds in use are equal |
| cr-03 | Kid picture: puzzles with their own favorite answers; a slow cheater answers too late; nobody has proved no cheater can be fast (16-22) | Picture | SOURCE-VERIFIED | AH pp. 6, 35 | the break is stated |
| cr-04 | The loop: seeded circuits, time limit, later scoring, extractor (28-33) | Protocol | SOURCE-VERIFIED | AH p. 6; Liu p. 11 | none |
| cr-05 | Worked example: 0.38 and 1 bit; 1.0 and 0 bits (35) | Arithmetic | PROVEN | proof 2 | made-up odds, said so |
| cr-06 | For the one cheater shown, the time limit does the work: it computes all 2^n odds (37) | Model statement | PROVEN about that cheater only | it is defined so | no claim about other cheaters |
| cr-07 | Certified: within epsilon of an ideal that stops or gives uniform bits unrelated to the side information (39) | Definition | SOURCE-VERIFIED | Liu p. 4; p. 24, Definition 1 | none |
| cr-08 | Bell tests need no computing assumption but need separated devices (41) | Comparison | SOURCE-VERIFIED | AH pp. 5-6; amplification p. 2 | details on `di-randomness` |
| cr-09 | Trace-norm definition (49) | Definition | SOURCE-VERIFIED | Liu p. 24 | none |
| cr-10 | Honest score N sum p^2 - 1, likeliest N p_max - 1, never lower (51) | Mathematics | PROVEN | proof 1 | none |
| cr-11 | LLHA; Theorem 5.11 without entanglement; Theorem 7.17 with entanglement in the random oracle model; both conditioned on the client not aborting, on smooth min-entropy given the circuits (7.17: also the eavesdropper's system), with a lost term that depends on the chance p of passing and the smoothing error (5.11: sqrt(m log(2/(eps^2 p^2))); 7.17: sqrt(m (1 + log(1/(p eps))))); checking about 2^n (53) | Research theorem | SOURCE-VERIFIED, reported not re-proved | AH pp. 35, 34, 41, 70, 1, 7 | unproven assumption said so |
| cr-12 | March 2025 cheater model on H2-1 (55) | Experiment | SOURCE-VERIFIED | Liu p. 11 (model), p. 4 (perfect quantum computer), p. 28 (same simulation method) | no numbers repeated |
| cr-13 | November 2025 preprint: 98-qubit Helios, 64 qubits, 276 two-qubit gates, 11,961 pairs on Aurora, score 0.586, 30 ms average, weak randomness in, claim needs fast answers (57) | Experiment, preprint | SOURCE-VERIFIED | amplification pp. 1-3 | marked preprint |
| cr-14 | Lab rows, Guess, badge, not-shown list (61-63) | Model output | PROVEN (numerical) | proof 3; tests | certifies nothing, said so |

## Proofs

**1. Scores.** Let p(x) be the circuit's output odds, N = 2^n, and the score of an answer x be N p(x) - 1. An honest server draws x with odds p, so its expected score is sum_x p(x)(N p(x) - 1) = N sum p^2 - 1. A server that always sends an x with p(x) = p_max scores N p_max - 1. Since p(x) <= p_max, sum p^2 <= p_max sum p = p_max, so this cheater never scores lower; equality needs every nonzero p(x) to equal p_max. A server sending uniform strings expects (1/N) sum_x (N p(x) - 1) = 0. Min-entropy of one answer given the circuit is -log2 of the largest chance of any answer: -log2 p_max, 0 and n bits.

**2. Worked example.** Odds 0.5, 0.25, 0.15, 0.1: sum p^2 = 0.345, so the honest score is 4 x 0.345 - 1 = 0.38 and min-entropy -log2 0.5 = 1 bit. Always sending the first string: 4 x 0.5 - 1 = 1, 0 bits.

**3. Lab.** A line of n = 4 to 10 qubits, 4n layers of seeded random one-qubit turns RZ RY RZ, each followed by CZ on alternate neighbors, simulated exactly. The test re-simulates the listed gates with its own state-vector code and agrees to 1e-10. With 2n layers the average honest score was still about 1.1 to 1.15; with 4n it is about 1, so 4n is used.

## What was searched

One web search on 2026-12-24 (certified randomness from random circuit sampling, follow-up attack or improvement, 2025 and 2026) found no published attack on the protocol or the experiment. That is a search result, not a proof; the page says nothing about it.

## What goes out of date

The November 2025 preprint (journal version, new numbers) and the assumptions of the March 2025 cheater model.

## Source errors and errata

None found that affects the page. Errata search: not run. All three were read as arXiv versions; the Nature text of the March 2025 paper and the STOC text of Aaronson and Hung were not read.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| aaronson-2023-certified | https://arxiv.org/pdf/2303.01625v1 | arXiv v1 | 938750 | `8b154b2206aca3a98d886d41d79265cf1af4cc5c2c48f201750c0fedcc7428d1` | Registry row; title and arXiv stamp on p. 1 | PDF pp. 1, 5-7, 9-10, 34-35, 41, 70 |
| liu-2025-certified | https://arxiv.org/pdf/2503.20498v1 | arXiv v1 | 1898247 | `0b000ca0a4f5cea53befce6028a85b5f93006114fa58ee8ce0806cd9ed3b87c0` | Registry row; title and arXiv stamp on p. 1 | PDF pp. 2-6, 11, 23-24, 28-30, 35 |
| liu-2025-amplification | https://arxiv.org/pdf/2511.03686v1 | arXiv v1 (5 Nov 2025), preprint | 7687220 | `a28c2a94b957b1589314dee1e4cc6548c11f5a03283438d31ab12276f1499b82` | Title, authors and arXiv stamp on p. 1 | PDF pp. 1-4 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#222](https://github.com/alinademi/quantum-algos/issues/222).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
