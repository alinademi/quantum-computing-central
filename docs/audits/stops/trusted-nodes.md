# trusted-nodes: lesson build (#303)

[Issue #303](https://github.com/alinademi/quantum-computing-central/issues/303). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2507808b439a0ac23bef2a30b4cb72d0cc439274. Line numbers refer to `src/content/stops/trusted-nodes.mdx` at that commit.

**Scope:** Long QKD networks built so far chain shorter links through relay stations that must be trusted.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tn-01 | A direct link reaches only so far; long networks built so far join shorter links through relay stations (lines 3, 16-18, 30) | Framing | SOURCE-VERIFIED | four-agency paper p. 4; Salvail v1 p. 2 | limited to networks built so far; twin-field links with an untrusted middle station are a single link, not a network |
| tn-02 | Each hop makes its own key and the stations pass one key along; every station on a single chain learns it (lines 3, 18-20, 32-39, 49, 53) | Theorem and report | PROVEN (P1); SOURCE-VERIFIED | P1; test; Salvail v1 p. 2 | none |
| tn-03 | Outsiders who hear only the announcements learn nothing, with uniform independent hop keys (lines 39, 51) | Theorem | PROVEN (P1); test | P1 | ideal hop keys; said in the model |
| tn-04 | Myth truth: QKD protects each hop; inside every station the key is ordinary data (lines 5-6) | Report | SOURCE-VERIFIED | SECOQC p. 8 (keys kept in node memory and re-encrypted); P1 | no claim that QKD is or is not secure |
| tn-05 | Each bit of end key uses one bit of every hop key, so a chain is no faster than its slowest hop (line 55) | Counting | PROVEN | one-time pad relay: hop i spends one key bit per end-key bit | none |
| tn-06 | Separate paths: XOR of independent uniform keys; with authenticated messages and one path of only honest stations, the other stations learn nothing; a dishonest station can still stop or spoil the key (lines 22, 41, 43, 57) | Theorem | PROVEN (P2); SOURCE-VERIFIED | P2; Salvail v1 p. 13 | conditions stated on the page |
| tn-07 | Toy risk model (1-(1-q)^n)^m with an invented q; 18.5%, 33.7%, 3.4%; correlated failures can make it far too low (lines 59-65) | Model | PROVEN (P3); test | P3; test counts every set of taken-over stations | q said to be made up on the page, in the lab label and in the guess |
| tn-08 | Vienna, October 2008: six nodes, eight links, demonstration; average link 20 to 30 km, longest 83 km; one-time pad relay (line 69) | Experiment | SOURCE-VERIFIED | SECOQC pp. 4, 8, 10 | lengths only, no rate given |
| tn-09 | Geneva, March 2009 to January 2011: three nodes, more than a year and a half, reliability test, trusted nodes (line 70) | Experiment | SOURCE-VERIFIED | Stucki v1 pp. 1, 2 (p. 2 says almost two years; the page uses the abstract) | no rate given |
| tn-10 | Tokyo, October 2010: six nodes, links 1 to 90 km, video conference over two relayed routes with one trusted node each, rerouting on detected eavesdropping (line 71) | Experiment | SOURCE-VERIFIED | Sasaki v1 pp. 4, 19, 20 | the 304 kbit/s of p. 10 left out: the page does not say what its security analysis covers |
| tn-11 | China, as the institute reported on 7 January 2021: over 700 ground fibers, two ground-to-satellite links, trusted relays, 4,600 km in all, over 150 industrial users (line 72) | Institute report | REPORTED | Chinese Academy of Sciences release | journal paper not opened, no free copy found; the release rate of 47.8 kbit/s left out because it does not say what kind of key it is |
| tn-12 | January 2024: four agencies wrote that long distances need trusted nodes and that fiber QKD cannot for now give end-to-end security over long distances (line 76) | Attributed position | SOURCE-VERIFIED | position paper p. 4 | attributed, no verdict added |
| tn-13 | Lab rows: hop length, light per hop at 0.2 dB/km, key links, stations that learn the whole key, exposure (lines 80-83) | Model output | PROVEN; tests | tests; loss rule from the fiber-loss lesson | none |

## Proofs

**P1.** n stations, hop keys k1..k(n+1) uniform, independent, equally long. Station i announces ci = ki xor k(i+1). Then k(n+1) xor cn xor ... xor c1 = k1. For fixed c1..cn and any value of k1, the keys k2 = k1 xor c1, k3 = k2 xor c2, ... are the only ones that fit, and every key list has the same chance; so each value of k1 has the same chance given the announcements. Station i knows ki and c1..c(i-1), and ki xor c(i-1) xor ... xor c1 = k1.

**P2.** Keys K1..Km uniform and independent, one per path, the paths sharing no station; K = K1 xor ... xor Km. Let path j have only honest stations. What the stations of the other paths hold is made from the Ki with i not j and what is announced; by P1 the announcements on path j say nothing about Kj. So Kj is uniform and independent of all they hold, and therefore so is K. Authentication is needed so that nobody can pose as a station of path j.

**P3.** Each station is taken over with chance q, independently. A path of n stations has none taken over with chance (1-q)^n, so at least one with chance 1-(1-q)^n. The paths share no station, so all m have at least one with chance (1-(1-q)^n)^m. With one share of the key per path, that is when the taken-over stations hold every share.

## Source errors and errata

None found.

## Registry changes

Added salvail-2010-trusted, peev-2009-secoqc, sasaki-2011-tokyo, stucki-2011-swissquantum (DOIs checked at Crossref) and cas-2021-network. The SECOQC pick is now the free repository copy, so its row in the blocked-link table is gone. Curriculum line changed from "Today's long QKD networks chain short links" to "Long QKD networks built so far chain shorter links": the page reports networks up to early 2021 and does not test what is run today. In the source column the NSA statement, which could not be opened, is replaced by the four-agency paper of January 2024.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| salvail-2010-trusted | https://arxiv.org/pdf/0904.4072v1 | 356793 | `286c0438cbaf8d5ba7a815f85673d792d0495b1b38b2cecd891088992daa7a54` | 1-2, 13 |
| peev-2009-secoqc | https://iogs.hal.science/hal-00559693v1/document | 4531984 | `5433ab5531948ad62888959f3bcf907361b7237a9f10d027f78646f581f03637` | 4, 8, 10 |
| sasaki-2011-tokyo | https://arxiv.org/pdf/1103.3566v1 | 2311342 | `81bfb402230f04e79351753eb273bfd45608f3dc0f44afd0e9cf43532e828d7a` | 1, 4-5, 8-10, 19-20 |
| stucki-2011-swissquantum | https://arxiv.org/pdf/1203.4940v1 | 2900091 | `a2d0d63d24490789fa46ca92f72d77689d5bd1a214a8390cf44f25a7e712bc29` | 1-2 |
| anssi-2024-qkd-position | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.pdf?__blob=publicationFile&v=4 | 475650 | `628a2b0552cdb7175ef8e40e2239044643e4a247677f17f48842c50b94d927c3` | 4 |
| azuma-2023-repeaters | https://arxiv.org/pdf/2212.10820v2 | 14420039 | `c2cb2bd70519786b3eba25502e54e0874a3fba2ed969285fa5370d302ca09fcf` | 45 |

**Not checked:** the journal versions of Salvail, Sasaki and Stucki; the journal paper on the China network (the release was read through a page reader, not saved as a file); no network was tested; screen readers (#587).

**Join:** network-milestones and quantum-internet could link `/learn/trusted-nodes/`.

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#303](https://github.com/alinademi/quantum-computing-central/issues/303).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
