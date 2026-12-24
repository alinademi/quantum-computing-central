# repeaters: lesson build (#255)

[Issue #255](https://github.com/alinademi/quantum-algos/issues/255). Writer evidence for a new lesson. Audited 2026-12-24 at commit ce3b20f012abb4bb069e0ad5564515e3c0b69778. Line numbers refer to `src/content/stops/repeaters.mdx` at that commit. Sim `src/lib/sims/repeaters.ts`, tests `repeaters.test.ts`.

**Scope:** beat loss by chaining swaps and distillation; three generations, up to all-photonic designs. **Needs:** entanglement-swapping, entanglement-distillation, quantum-memories, repeaterless-bound (built). Loss, the bound, swapping, distillation and memories are linked, not taught again.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| re-01 | Description and answer: what a repeater does; parts shown, no full gain found (2, 3) | Summary | covered by re-02 to re-18 | those rows | the last part is a search result, not a proof of absence |
| re-02 | Myth: a repeater is not an amplifier (5, 6, 28) | Theorem | PROVEN elsewhere | the no-amplification proof on the fiber-loss lesson | myth wording is a judgment about what readers believe |
| re-03 | Kid picture: two halves, a memory, joining (16-22) | Picture | covered by re-04 to re-07 | those rows | breaks stated |
| re-04 | Links, memory, swapping, distillation; noise adds at each join (30, 36, 44) | Physics; reported | SOURCE-VERIFIED | Briegel pp. 1-3; Azuma review p. 17 | none |
| re-05 | 1 in 10 per link: 100 rounds without memory, about 15 with (32, 34) | Derived | PROVEN | proof 1 | ideal memory |
| re-06 | Repeaterless bound -log2(1 - eta) per use (42) | Theorem, reported | SOURCE-VERIFIED elsewhere | the repeaterless-bound lesson and its ledger | not re-audited here |
| re-07 | Nested levels give polynomial growth of resources, for their error model (44) | Theorem, reported | SOURCE-VERIFIED | Briegel p. 3 | depends on the error model, said so |
| re-08 | DLCZ proposal with atomic ensembles and linear optics (44) | Proposal | SOURCE-VERIFIED | Duan and others pp. 1, 2 | none |
| re-09 | Waiting times 1/p^2 and (3 - 2p)/(p(2 - p)); rate s over that per round; square root against linear in eta (46-52) | Derived | PROVEN | proofs 1, 2; tests; Sangouard p. 45 | two links only |
| re-10 | With the ends of a link really apart, a round lasts at least link length over v (52) | Derived under that assumption | PROVEN | proof 2 | no such bound on spools with a short way back |
| re-11 | Three generations; all-photonic is a proposal (54) | Survey; proposal | SOURCE-VERIFIED | Muralidharan pp. 2, 3; Azuma review p. 17; Azuma, Tamaki and Lo pp. 1, 2 | none |
| re-12 | A three-node network has swapped entanglement (56) | Experiment, reported | covered elsewhere | the network-milestones lesson | not re-audited here |
| re-13 | 2020: emulated loss, key per use 4.1 +/- 0.5 times the memoryless ideal, above the repeaterless bound at 99.2% (58) | Experiment, reported | SOURCE-VERIFIED | Bhaskar pp. 1-3 | per channel use, emulated loss, said so |
| re-14 | 2023: 50 km of spools, 128 times over the same hardware without memory; beating direct still open (59) | Experiment, reported | SOURCE-VERIFIED | Krutyanskiy pp. 1-3, 28 | the open statement is as of that paper |
| re-15 | Herald chance per try above the repeaterless bound past about 230 km; one laboratory; 420 km concurrence 0.016 +/- 0.022 and 0.046 +/- 0.022; fiber is coils plus 10.1 km of field fiber (60) | Experiment, reported | SOURCE-VERIFIED | Luo pp. 1, 2, 3, 5, 6 | heralds, not distilled pairs; PRL text not read |
| re-16 | 2026: stored entanglement 550 ms against 450 ms average to make it, 10 km (61) | Experiment, reported | SOURCE-VERIFIED | Liu pp. 4, 8, 9 | preprint; fiber on spools |
| re-17 | 2026: one distillation step midway succeeds more often than direct sending at about the same fidelity, added loss on a table (62) | Experiment, reported | SOURCE-VERIFIED | Ghafari pp. 1, 4, 5 | heralded states keep a large empty part; no memory, no chain |
| re-18 | No chain of swapped links found that delivers usable pairs better than direct (64) | Search result | UNRESOLVED as a fact about the world; reported as not found | sources above and one search for the newest result | dated in the text |
| re-19 | Lab rows, Guess, badge, not-shown list (68-70) | Model output | PROVEN (numerical) | proofs 1, 2; tests | counts per round, not per second |

## Proofs

**1. Waits.** Without memory both links must work in the same round, chance p^2, so the mean wait is 1/p^2 rounds. With ideal memory the wait is max(X, Y) of two independent waits, each with chance p per round. max = X + Y - min(X, Y), and min(X, Y) has chance 1 - (1 - p)^2 = p(2 - p) per round. So the mean is 2/p - 1/(p(2 - p)) = (3 - 2p)/(p(2 - p)). At p = 0.1 it is 2.8/0.19 = 14.7; at p = 0.01 it is 2.98/0.0199 = 149.7.

**2. Rate, distance, time.** If a failed swap means starting again, the number of tries of the whole process is geometric with chance s, so the mean total wait is the mean above divided by s. A link over half the fiber has p proportional to sqrt(eta). The memory rate is then about 2 p s / 3, proportional to sqrt(eta); without memory s p^2, proportional to eta. These are pairs per round. Time: assume the two ends of a link really are its length apart, with its station between them. Then the light travels half the link to the station and the answer half the link back, so a round that waits for the answer lasts at least (link length)/v. On spools with a short way back there is no such bound.

## Not used

- A 2025 review of quantum dot repeaters (arXiv:2503.13775) led to the 420 km paper; no claim rests on it.

## What goes out of date

The whole "shown so far" list and the "not found" sentence.

## Source errors and errata

None noticed. No errata search was run. Journal texts were not read; arXiv versions were. The journal titles of the 2026 ion paper and of the 420 km paper differ from the preprint titles; they were matched by title or authors in the Crossref records, not by reading the journal text.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| briegel-1998-repeaters | https://arxiv.org/pdf/quant-ph/9803056 | arXiv v1 | 126647 | `c4fb1fae108fdb47c8dcd123162721f467677211c8ccaa03f949482602226e42` | title and authors on p. 1 | PDF pp. 1-5 |
| duan-2001-dlcz | https://arxiv.org/pdf/quant-ph/0105105 | arXiv v1 | 651799 | `182977e31ec71fdbd6656d0ba4dc0b53a20ff8841b9ed676d38127eaf23f06f8` | title and authors on p. 1 | PDF pp. 1, 2, 5 |
| muralidharan-2016-architectures | https://arxiv.org/pdf/1509.08435 | arXiv v1 | 3397370 | `7e38a22c87f6e09e59cb9747c4c9bf0cb6c2dc68fb4dc714d6fcb18d70b177d8` | title and authors on p. 1 | PDF pp. 1-5 |
| azuma-2015-all-photonic | https://arxiv.org/pdf/1309.7207 | arXiv v1 | 516142 | `d1288991b159b64ec1674fb8d000bdaf77b6627189ccf80cf2c290cfdb6d9274` | title and authors on p. 1 | PDF pp. 1-3 |
| sangouard-2011-ensembles | https://arxiv.org/pdf/0906.2699 | arXiv v2 | 7954222 | `d10c7f462463ff758b38e21218ef91ec4df3fd97fdd120bfeb56215ffbcd19b2` | title and authors on p. 1 | PDF pp. 44, 45 |
| azuma-2023-repeaters | https://arxiv.org/pdf/2212.10820 | arXiv v2 | 14420039 | `c2cb2bd70519786b3eba25502e54e0874a3fba2ed969285fa5370d302ca09fcf` | title and authors on p. 1 | PDF pp. 1, 2, 17, 18, 21, 22 |
| bhaskar-2020-memory | https://arxiv.org/pdf/1909.01323 | arXiv v1 | 5340002 | `845638e6e7893faec4b1e1bf71c714650dae3fae9311f57e2f7e527d776efa0d` | title and authors on p. 1 | PDF pp. 1-4 |
| krutyanskiy-2023-node | https://arxiv.org/pdf/2210.05418 | arXiv v2 | 3382697 | `4122c9035d2014d7bf3f8d3883572a58bc11a81d07ab5a0d6b892d3e020cc3ce` | title and authors on p. 1 | PDF pp. 1-3, 28 |
| luo-2026-420km | https://arxiv.org/pdf/2504.05660 | arXiv v1 | 6401667 | `50283dc0b7572a7437d083b579035a2c031a2bbac66491f191397d87f8972877` | title and authors on p. 1 | PDF pp. 1-6 |
| liu-2026-ion-memory | https://arxiv.org/pdf/2602.08472 | arXiv v1 | 4659790 | `57aa0c3e050d8860da0d2c583d6d234b606e53155b3447badcde0d06817e5f4b` | title and authors on p. 1 | PDF pp. 1-5, 8, 9, 18 |
| ghafari-2026-distillation | https://arxiv.org/pdf/2503.21133 | arXiv v1 | 3896001 | `e4ee85b504d8bc9e4bb4aac7f318f9a3c71c3d6da250c1de1390ff9a288b6ab6` | title and authors on p. 1 | PDF pp. 1-5 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#255](https://github.com/alinademi/quantum-algos/issues/255).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
