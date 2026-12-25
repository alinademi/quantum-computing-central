# qkd-hacking: lesson build (#295)

[Issue #295](https://github.com/alinademi/quantum-computing-central/issues/295). Writer evidence for a new lesson. Audited 2026-12-24 at commit dc72468cb0a7152edff90617eb55a78c9557cf44. Line numbers refer to `src/content/stops/qkd-hacking.mdx` at that commit.

**Scope:** Real devices leak: photon-number splitting, detector blinding, Trojan horse and timing attacks.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qh-01 | A proof is about a model; a difference between model and device can let a spy learn bits without the errors the users look for (lines 2-3, 16-27, 35) | Framing | SOURCE-VERIFIED; model case PROVEN (P1) | BSI study p. 8 (definition of implementation attacks); P1 | "may", not "always" |
| qh-02 | Myth truth: the assumption is that the spy cannot set whether detectors click; bright light broke it in 2010 (lines 5-6) | Report | SOURCE-VERIFIED | Lydersen v2 p. 1; Gerhardt v2 p. 1 | none |
| qh-03 | Photon number splitting: multi-photon pulses, decoy states as the main fix; Brassard November 1999: analysis, weak pulse schemes of the time usually insecure, not an attack run (lines 37, 50) | Analysis, reported | SOURCE-VERIFIED | Brassard v1 pp. 1, 2; decoy states: the qkd lesson and its ledger | none |
| qh-04 | August 2010: bright light controlled the detectors of two commercial systems in the lab; no full spy station built for them; makers told first, one added countermeasures; March 2011: the other said the unit was discontinued (lines 38, 52) | Experiment and vendor reply | SOURCE-VERIFIED, reported | Lydersen v2 pp. 1, 3, 4; v1 (26 August 2010) already holds the first reply, the discontinued sentence is not in v1 | no vendor named on the page |
| qh-05 | October 2010: full spy station in a running research link, 290 m of fiber; whole key; watched values showed nothing; a watchdog detector could detect the light; no fix in the security proofs yet (line 52) | Experiment | SOURCE-VERIFIED | Gerhardt v2 pp. 1, 2, 4 | none |
| qh-06 | Trojan horse: July 2005 analysis with countermeasures; August 2014 component measurements and proposed isolator, monitor, filters; not attacks on a running link (lines 39, 54) | Analysis and component tests | SOURCE-VERIFIED | Gisin v2 p. 1; Jain v2 pp. 1, 8; August 2014 from the preprint number and the v1 file date | no "succeeded" claimed |
| qh-07 | April 2007 time shift on a modified commercial setup; shifts mixed to balance 0 and 1; 106 of 2,844 calibrations (about 4%); 1,297 bits by the usual analysis against at most 1,131 secret, computed in the March 2008 version (not in v1 of April 2007), ideal decoys assumed; part of the key only (lines 40, 56) | Experiment | SOURCE-VERIFIED | Zhao v3 pp. 2, 3, 4; v1 has the 106 of 2,844 and about 4%, v2 (17 March 2008) first has the two key lengths | 4% is the share of calibrations, not of signals |
| qh-08 | September 2011 measurement-device-independent QKD removes all detector side channels; sources must still match their model (line 58) | Theorem, reported | SOURCE-VERIFIED | Lo, Curty and Qi v2 p. 1 | the source condition is the usual limit of that design |
| qh-09 | BSI study, December 2023: mostly proofs of concept in university labs; does not judge how well fixes work; detector control and Trojan horse with fixes likely best understood (line 60) | Official review | SOURCE-VERIFIED, reported | BSI study pp. 9, 149 | none |
| qh-10 | Steered detector, noiseless toy model: no kept bit wrong, all known, half the clicks; click count can be restored if the line passes at most half (lines 42, 62) | Theorem in a model | PROVEN (P1); tests | P1; test counts all cases | said to be the model, not every system |
| qh-11 | Unequal detectors, mirrored shifts mixed equally: 0 and 1 balanced, 1-h(1/(1+r)) bits per click, no errors; 0.56 bits at r = 0.1 (line 64-70) | Theorem in a model | PROVEN (P2); tests | P2; test | a mirrored pair is an assumption; the experiment used unequal weights to balance |
| qh-12 | Measure and send on: 25% of kept bits wrong (line 42) | Theorem in a model | PROVEN (P3); test | P3; bb84 lesson | none |
| qh-13 | These studies and units are from 1999 to 2014; no test of current products (line 44) | Scope statement | CHECKED | dates of rows qh-03 to qh-07 | none |
| qh-14 | Lab, guess (0%), badge Math calculation, four choices (lines 74-77) | Model output | PROVEN; tests | tests | none |

## Proofs

**P1.** Noiseless BB84. The spy measures each signal in a random basis e and gets a result s. Bob, with basis b, gets a click only if b = e, and then reads s. A bit with Alice's basis a is kept when a = b and there was a click. Then a = b = e, so the spy measured in Alice's basis and s is Alice's bit. Bob reads s: no error, and the spy holds every kept bit. Bob clicks only when b = e, half the time. If the line passes a share t of photons, Bob without a spy clicks on a share t of signals. A spy at Alice's end, with no loss before her, who sends on a share 2t of signals gets Bob to click on 2t/2 = t, possible when 2t <= 1.

**P2.** Detector efficiencies (for 0 and for 1) are (1, r) at shift A and (r, 1) at shift B, each picked with chance 1/2. Alice's bit is uniform. Chance per signal of a click reading 0: (1/2)(1/2 x 1 + 1/2 x r) = (1+r)/4; of reading 1 the same. Given shift A and a click, the bit is 0 with chance (1/2)/(1/2 + r/2) = 1/(1+r); given shift B it is 1 with that chance. Knowing the shift, the spy's doubt about the bit is h(1/(1+r)) in both cases, so she gains 1 - h(1/(1+r)) bits per click. A photon in the matched basis reaches only the right detector, so no errors are added.

**P3.** The spy uses Alice's basis with chance 1/2: no error. With the other basis she sends on a state that gives Bob, in Alice's basis, either bit with chance 1/2. So the error share is 1/2 x 1/2 = 1/4.

## Source errors and errata

None found.

## Registry changes

Added brassard-2000-limitations, gisin-2006-trojan, gerhardt-2011-eavesdropper, zhao-2008-time-shift, jain-2015-trojan (DOIs checked at Crossref) and bsi-2023-implementation. Picks: the review section pinned to PDF p. 25, the Pirandola pick replaced by the detector paper.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| brassard-2000-limitations | https://arxiv.org/pdf/quant-ph/9911054v1 | 117686 | `03a89423ebae7fd9cf4189d2b47b58f0a2bf4bb68259fbc1e0c734108a7672dd` | 1-3 |
| lydersen-2010-blinding | https://arxiv.org/pdf/1008.4593v1 | 159747 | `9de7336a04927f35b790e4087c376d5cdf8f01de448f07eaa3483975b4dae7c5` | whole, for the vendor sentences |
| lydersen-2010-blinding | https://arxiv.org/pdf/1008.4593v2 | 166962 | `f96600953cbfe130ae5dd9524da19fdfe906a9653e4ab5974829b637dfad2fe3` | 1-4 |
| gerhardt-2011-eavesdropper | https://arxiv.org/pdf/1011.0105v2 | 818768 | `08ca03d89509202cfd27311cc383632192af06529e29f1dd99c336256d732673` | 1-4 |
| gisin-2006-trojan | https://arxiv.org/pdf/quant-ph/0507063v2 | 484436 | `c921f908fbcdd2584bfc7eb9bb38ba3e0662de4ce3c6052dcf2fe827b6182f78` | 1 |
| jain-2015-trojan | https://arxiv.org/pdf/1408.0492v2 | 1371249 | `08cbe5646e8e3065a845e5a771454bcf51b4db4f18dcd873833b838f895e495d` | 1, 8 |
| zhao-2008-time-shift | https://arxiv.org/pdf/0704.3253v3 | 230835 | `06db97eb984b2903966ea15ad6778b2a2ecbbb2b3d01f253792e8c82a4675b36` | 1-4 |
| zhao-2008-time-shift | https://arxiv.org/pdf/0704.3253v1 | 253311 | `a8382bd4afa502d4e3b0d9e6da5b8d0448fed9ee3a26f62c20ca97440bf45983` | whole, searched |
| zhao-2008-time-shift | https://arxiv.org/pdf/0704.3253v2 | 230985 | `17d2670c8d04caed371790a216a2b221f1b85cbaa48897b80dab49d564f540e5` | whole, searched |
| lo-2012-mdi | https://arxiv.org/pdf/1109.1473v2 | 271146 | `352aba1e2019fea5bdf80c37842f05876c8d68f4be32eaa6b17e8a6e8b5eddbf` | 1 |
| xu-2020-realistic | https://arxiv.org/pdf/1903.09051v3 | 9558609 | `acff52e806a3203c52c109ab06d06c4a863daa35fd7ce55175c2b0dde11f1175` | 25 |
| bsi-2023-implementation | https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/Studies/QKD-Systems/QKD-Systems.pdf?__blob=publicationFile&v=3 | 2930696 | `4e6b0be16143059520a72acdf535f53aae2c43fc03281ddd204518ff36c046e4` | 1-9, 148-149 |

**Not checked:** journal versions; no experiment was repeated; no device was tested; attacks and fixes after 2014 beyond the BSI summary; the version 1 files of Gerhardt and Gisin were compared with the linked versions only for the fiber length and the monitor detector; screen readers (#587).

**Join:** qkd and qkd-security-proofs could link `/learn/qkd-hacking/` where they mention the 2010 detector work.

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#295](https://github.com/alinademi/quantum-computing-central/issues/295).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

| ID | Claim or change (line) | Status | Proof or source |
|---|---|---|---|
| qkd-hacking-r01 | Added: Jain and others concluded that a sender protected only by an isolator could be breached with bright pulses around 1300 nm, far from the 1550 nm the part is designed for (54) | SOURCE-VERIFIED | [Jain and others](https://arxiv.org/pdf/1408.0492v2#page=8), PDF p. 8: isolators measured, about 30 dB in the spy's favor near 1300 nm; "could be breached" is their inference from component measurements, not an attack that was run. Same file as in the source manifest above. |

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
