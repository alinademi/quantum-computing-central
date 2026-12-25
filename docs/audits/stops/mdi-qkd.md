# mdi-qkd: lesson build (#309)

[Issue #309](https://github.com/alinademi/quantum-computing-central/issues/309). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0d431d460b898158217e5715afd9e334dae9b7d0. Line numbers refer to `src/content/stops/mdi-qkd.mdx` at that commit.

**Scope:** Let an untrusted middle station do the measuring, which removes all detector attacks.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| md-01 | Both users send a photon to a middle station that says only how the two relate; all detectors sit there and none is trusted (lines 2-3, 16-22, 32-37) | Protocol | SOURCE-VERIFIED; PROVEN | LCQ v2 pp. 1-2; P1-P3 | none |
| md-02 | Alice and Bob sources must still be trusted and must not leak (lines 5-6, 43, 49) | Assumption | SOURCE-VERIFIED | LCQ v2 p. 1 (almost perfect state preparation) | the myth |
| md-03 | Four states, Bell measurement naming two of four states, bases told, Bob flips (lines 34-37) | Protocol | SOURCE-VERIFIED; test | LCQ v2 p. 2, Table I; test with the Born rule; bell-measurement lesson | none |
| md-04 | A station reading both in 0/1 makes no 0/1 errors, knows those bits, and shows in half of +/- rounds (line 39) | Theorem | PROVEN (P2); test | P2 | none |
| md-05 | Worked example: share 20%, errors 0 and 10%, key 0.531 per announced 0/1 round (line 41) | Model output | PROVEN under the model; test | P2; test | none |
| md-06 | Time reversal: preparing is the same as measuring half of a pair later, so the station only chooses the state (line 49) | Theorem | PROVEN (P1); test | P1; test with four qubits | perfect state preparation assumed; said |
| md-07 | Single photons, unlimited runs: key at least 1 - H(eX) - H(eZ) per announced 0/1 round; weak pulses: LCQ eq. 1 (line 51) | Reported theorem | SOURCE-VERIFIED | LCQ v2 p. 2, eq. 1 and Appendix A | used, not proved; said |
| md-08 | Both photons must arrive: chance at most the whole line transmission; LCQ simulation: more than 40 dB, 200 km at 0.2 dB/km (line 53) | Theorem; reported computation | PROVEN (P3); SOURCE-VERIFIED | P3; LCQ v2 p. 3 | their simulation and detector numbers |
| md-09 | Two preprints of September 2011; the second uses quantum memories (line 55) | History | SOURCE-VERIFIED | arXiv stamps 7 and 11 Sep 2011; BP v3 p. 1 | no claim of who was first |
| md-10 | Rubenok: 81.57 km spooled, 18.6 km deployed, rates that would give key, proof of principle (line 57) | Experiment | SOURCE-VERIFIED | Rubenok v1 pp. 3-4 | their word; not yet key distribution |
| md-11 | Yin: 2584 key bits over 404 km of very low-loss fiber in three months, finite data (line 57) | Experiment | SOURCE-VERIFIED | Yin v1 p. 6 | no record claim |
| md-12 | Lab rows, lab text and guess (lines 61-64) | Model output | PROVEN under the model; tests | tests run all four stations | loss, noise, weak pulses not modelled; said |

## Proofs

**P1.** Alice holds (|00> + |11>)/sqrt(2) on qubits A and a. Measuring A in 0/1 gives x = 0 or 1 with chance 1/2 and leaves a in |x>. The same pair equals (|++> + |-->)/sqrt(2), so measuring A in +/- gives + or - with chance 1/2 and leaves a in that state. So the pair and a later measurement send the same states with the same chances as preparing them. Whatever the station (and Eve) does is an operation on a, b and her own systems. It commutes with measurements on A and B, so the joint chance of her announcement k and the results x, y does not depend on the order. Measure last: for each k the station has only prepared some state of A, B and Eve. The protocol is then entanglement-based QKD with a source chosen by Eve.

**P2.** Station reads both in 0/1 and announces Psi+ or Psi- (half each) only when the results differ. 0/1 rounds: it reads x and y exactly, the results differ with chance 1/2 averaged over bits, and Bob flips, so no errors; it knows both bits. +/- rounds: its two results are independent and uniform whatever was sent, so the announced Bell state is unrelated to x and y, and Bob's bit is right with chance 1/2. With a share f of such rounds the +/- error is f/2.

**P3.** An announced round needs both photons to reach the detectors (without dark counts). The two arrivals are independent with chances at most eta_A and eta_B, and eta_A eta_B is the transmission of the whole line.

## Source errors and errata

None found.

## Registry changes

Proposed: add braunstein-2012-side-channel, rubenok-2013-mdi, yin-2016-mdi (journal records checked at Crossref). Picks: the same three rows, now with exact pages. Curriculum line unchanged.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| lo-2012-mdi | https://arxiv.org/pdf/1109.1473v2 | 271146 | `352aba1e2019fea5bdf80c37842f05876c8d68f4be32eaa6b17e8a6e8b5eddbf` | 1-3 |
| braunstein-2012-side-channel | https://arxiv.org/pdf/1109.2330v3 | 226461 | `4335b797f2bed42397609ec15e2e8ffeff10d919da95d6de4bc58996484d77cb` | 1 |
| rubenok-2013-mdi | https://arxiv.org/pdf/1304.2463v1 | 3583426 | `9eeda2b2ccb43bbfacf03be082b1eb4d60f9fe95477a3aff02a1de5faa85e015` | 1, 3-4 |
| yin-2016-mdi | https://arxiv.org/pdf/1606.06821v1 | 422601 | `60d1969ac90ba1535a88a0666d9e7d10beb739f252fe187e2d48931ac616a9fe` | 1-2, 5-6 |
| xu-2020-realistic | https://arxiv.org/pdf/1903.09051v3 | 9558609 | `acff52e806a3203c52c109ab06d06c4a863daa35fd7ce55175c2b0dde11f1175` | 36 |
| pirandola-2020-advances | https://arxiv.org/pdf/1906.01645v1 | 3523508 | `ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014` | 22 |

**Not checked:** the journal versions; the security proof behind the rate; no real device; screen readers (#587).

**Join:** Needs decoy-states, entanglement-swapping and bell-measurement (all on main). qkd-hacking and qkd could link `/learn/mdi-qkd/` (not edited here). Coverage ID and lesson counts are left to the join.

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#309](https://github.com/alinademi/quantum-computing-central/issues/309).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
