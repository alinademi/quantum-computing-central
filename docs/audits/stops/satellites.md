# satellites: lesson build (#301)

[Issue #301](https://github.com/alinademi/quantum-computing-central/issues/301). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2507808b439a0ac23bef2a30b4cb72d0cc439274. Line numbers refer to `src/content/stops/satellites.mdx` at that commit.

**Scope:** Micius (launched 2016) sent entangled photon pairs to stations 1200 km apart. Jinan-1 relayed a key between Beijing and South Africa, 12,900 km apart (published 2025), with the satellite trusted.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sa-01 | A satellite sends entangled pairs to two places at once, or makes a key with each in turn and combines them, and then must be trusted (lines 3, 18-21, 35) | Framing and theorem | SOURCE-VERIFIED; PROVEN (P4) | Yin v1 p. 3; relay v1 pp. 2, 4; P4 | none |
| sa-02 | From 500 km up, places more than about 4,890 km apart never see it together; 3,126 km at 10 degrees (lines 3, 33, 55) | Theorem | PROVEN (P2); test | P2; test | round Earth, geometry only; said on the page |
| sa-03 | Myth truth: relays with the satellite knowing both keys; the untrusted entanglement run cited covered 1120 km (line 6) | Report | SOURCE-VERIFIED | relay v1 p. 2; Lu v1 pp. 29-31 | no claim of a first or record |
| sa-04 | Fiber at 0.2 dB/km: 1200 km passes 1 photon in 10^24 (line 31) | Calculation | PROVEN | 0.2 x 1200 = 240 dB | loss value from the fiber-loss lesson |
| sa-05 | Needs a clear sky, night and a pass; only a short time each day (lines 23, 37) | Report | SOURCE-VERIFIED | four-agency paper p. 4 (weather, short time a day); Lu v1 p. 4 (daytime operation still a challenge) | none |
| sa-06 | Distance, central angle, largest separation and pass time formulas and values 1695 km, 3126 km, 443 s, 4891 km (lines 43-55) | Theorem | PROVEN (P1-P3); tests | P1-P3; tests by coordinates; NASA fact sheet for R and GM | the 94 minute period the relay paper gives agrees with the formula |
| sa-07 | Launched 16 August 2016; 2017: 1203 km, 1.1 pairs/s, fidelity at least 0.87 +- 0.09 from raw counts, background not subtracted; Bell score 2.37 +- 0.09 (line 59) | Experiment | SOURCE-VERIFIED | Lu v1 p. 21; Yin v1 pp. 3, 6, 7 | the text read does not say whether background was subtracted for the Bell score, so the page does not say |
| sa-08 | Downlink key: 645 to 1200 km, 300,939 final bits, finite run, failure 1e-9, side channels not counted (line 60) | Experiment | SOURCE-VERIFIED | Liao downlink v1 pp. 8, 9 | none |
| sa-09 | Relay: China to Austria 7,600 km, satellite trusted, final keys, errors 1.0 to 2.4%, about 300 s a night (line 61) | Experiment | SOURCE-VERIFIED | relay v1 pp. 2, 4 | the main text read does not say how finite runs were handled |
| sa-10 | 1120 km entanglement key: source need not be trusted, ground detectors must be, measures against known detector attacks; errors 4.5%; 0.43 bit/s endless run, 0.12 finite (line 62) | Experiment, as reviewed | SOURCE-VERIFIED (review); journal paper not opened | Lu v1 pp. 29-31 | the review does not say there which attacks the finite figure covers; no security claim added |
| sa-11 | Jinan-1: launched 27 July 2022, about 23 kg payload; best single pass 592,384 final bits, finite run, failure 1e-10; trusted relay (line 63) | Experiment | SOURCE-VERIFIED (preprint) | Jinan v1 pp. 4, 10, 11, 39 | one best pass, not an average |
| sa-12 | Reported by the university on 20 March 2025: Beijing and Stellenbosch, 12,900 km, shared a secure key with the satellite as trusted relay (line 64) | Institute report | REPORTED | USTC news of 20 March 2025; also the Academy release of 24 March 2025 | the journal paper was not opened; the preprint of August 2024 does not contain this; the release rate of up to 1 Mbit a pass left out so it is not mixed with the preprint figure |
| sa-13 | SpooQy-1: pairs made and measured on board, S = 2.60 +- 0.06 from visibilities corrected for chance pairs, no light to the ground; SOCRATES 2017: faint light to a ground station, under 5% errors, not a key (line 66) | Experiment | SOURCE-VERIFIED | SpooQy v1 pp. 1, 6; SOCRATES v1 p. 1 | none |
| sa-14 | Eagle-1 planned for late 2027, as the ESA page said on 24 December 2026 (line 68) | Plan | REPORTED | ESA page | nothing said about whether it will happen |
| sa-15 | Lab and guess: distance, pass time, largest separation, both at once or not (lines 72-75) | Model output | PROVEN; tests | tests | geometry only, said in the lab |

## Proofs

**P1.** Earth's center O, station S, satellite T: OS = R, OT = R + h, and the angle at S is 90 + e degrees. Law of cosines: (R+h)^2 = R^2 + d^2 + 2 R d sin e. The positive root is d = sqrt((R+h)^2 - R^2 cos^2 e) - R sin e. Law of sines: sin(angle at T) = R cos e / (R+h). The angles add to 180, so the angle at O is g = 90 - e - arcsin(R cos e/(R+h)) = arccos(R cos e/(R+h)) - e.

**P2.** The elevation falls as the angle at O grows, so a station sees the satellite at e or more exactly when it is within g of the point under the satellite. If two stations both do, the triangle inequality on the sphere puts them within 2g of each other. If they are within 2g, the satellite over the midpoint serves both. Along the ground that is 2 R g.

**P3.** Circular orbit: GM/r^2 = w^2 r with r = R + h, so w = sqrt(GM/r^3). On a pass straight overhead with the Earth held still, the point under the satellite runs along a great circle through the station, within g of it for an angle 2g, which takes 2g/w.

**P4.** The satellite holds K_A and K_B and announces K_A xor K_B. The second station gets K_A by adding its K_B. With K_B uniform and independent of K_A, the announcement is uniform whatever K_A is, so it tells a listener nothing. The satellite knows both.

## Source errors and errata

None found.

## Registry changes

Added liao-2017-satellite-qkd, liao-2018-relay, li-2025-microsatellite, villar-2020-cubesat, takenaka-2017-socrates (DOIs checked at Crossref), ustc-2025-jinan and esa-2022-eagle1. Picks pinned to page; the Pirandola and Yin picks replaced by the relay and small satellite papers. Curriculum line changed from "sent entangled photons" and "Jinan-1 made a 12,900 km key in 2025": it now says photon pairs, that the key was relayed between Beijing and South Africa, and that the satellite was trusted, because the old words could read as one direct link. All Scope facts are kept.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| yin-2017-satellite | https://arxiv.org/pdf/1707.01339v1 | 1410199 | `9aec57ed86d6e900d6c5568ad3a9c1a36406235e37415bc241aef7a0032e9d18` | 1, 3, 5-7 |
| liao-2017-satellite-qkd | https://arxiv.org/pdf/1707.00542v1 | 1039892 | `af4d502fc291440b3223dcf992c257ca434f322db53a747b491d6fc8445f8647` | 2-4, 8-9 |
| liao-2018-relay | https://arxiv.org/pdf/1801.04418v1 | 3702580 | `0924d9240477d9c9a122affa18e7305e2607e54fd6257358c6b00ced27066aa8` | 2-5, 8 |
| lu-2022-micius | https://arxiv.org/pdf/2208.10236v1 | 38589334 | `eaafb9f4afe53e6b5dbe05bb056bd899765928ed411f9bd58bbfecb079d5fecc` | 4, 21, 26, 29-31 |
| li-2025-microsatellite | https://arxiv.org/pdf/2408.10994v1 | 7845075 | `3ca954799a390d10a2f3556d5a05181def525cc28ac6d4b9166137307fe78ee0` | 2, 4, 10-11, 39 |
| villar-2020-cubesat | https://arxiv.org/pdf/2006.14430v1 | 2286457 | `1addb9f4a72c76ccd6c7cd94701c1703f5527c2cb98147ca8838eaf443d9978d` | 1-7 |
| takenaka-2017-socrates | https://arxiv.org/pdf/1707.08154v1 | 1178896 | `59afeec1238283c14b821acf54b957527e89ab6869de8400bbe2ebcc3221d352` | 1-2 |

**Not checked:** the journal versions, among them the 1120 km paper and the published Jinan-1 paper; the university, ESA and NASA pages were read through a page reader, not saved as files; the Stellenbosch University news page answered 403 and was not tried again; no run was repeated; screen readers (#587).

**Join:** This branch does not hold the trusted-nodes lesson (#303): after both are on main, this page can link `/learn/trusted-nodes/` where it says trusted relay. The curriculum lines of #301 and #303 are neighbors, so the second merge needs both new lines kept.

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#301](https://github.com/alinademi/quantum-computing-central/issues/301).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
