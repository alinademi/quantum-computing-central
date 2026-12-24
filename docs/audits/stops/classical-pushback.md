# classical-pushback: lesson build (#278)

[Issue #278](https://github.com/alinademi/quantum-computing-central/issues/278). Writer evidence for a new lesson. Audited 2026-12-24 at commit 53defe1af0ba9185852560ed2028deb1e353343d. Line numbers refer to `src/content/stops/classical-pushback.mdx` at that commit.

**Scope:** Advantage claims can meet better classical methods later, so the line between quantum and classical keeps moving.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cp-01 | A claim is about the methods known that day; later methods can change it; several times they did; some claims are open (description, answer, kid, student, engineer opening) (lines 2-3, 16-22, 28-30, 44, 71) | Framing | REPORTED from the cases below | rows cp-03 to cp-11 | no general law is claimed: "can", "several times" |
| cp-02 | Date rule: a claim is dated by the first day its paper was public (first arXiv version, or journal if no preprint came first), a reply by its first arXiv version (lines 46) | Method | CHECKED | v1 stamps: Google supplement 23 Oct 2019, King 1 Mar 2024, Kerenidis 29 Mar 2016, Tang 10 Jul 2018, Pan 4 Nov 2021, Tindall 26 Jun 2023, Oh 6 Jun 2023, Tindall (spins) 7 Mar 2025; journal dates at Crossref: Kim 14 Jun 2023, Madsen 1 Jun 2022 (Madsen p. 1 read) | Jiuzhang 2.0 v1 file has no visible stamp: its file date is 29 June 2021, as is the date in LaRose Table 1 |
| cp-03 | 2019: 10,000 years estimated at XEB about 0.2%; chip 200 s for one million samples and 600 s for three million (lines 48) | Claim and estimate | SOURCE-VERIFIED | Google supplement v2 p. 57 (table); Zhao p. 1; LaRose v3 p. 3 | an estimate, said so |
| cp-04 | IBM estimated 2.5 days with disk storage, not run; first version dated 21 October 2019, before the journal publication (lines 50) | Estimate | SOURCE-VERIFIED | Pednault and others v1 (stamp 21 Oct 2019) and v2 p. 1 | none |
| cp-05 | Pan, Chen, Zhang: about a million independent samples, estimated fidelity 0.37%, 15 h on 512 GPUs, slower than the chip (lines 34, 51) | Run | SOURCE-VERIFIED | Pan v2 p. 1; v1 stamp 4 Nov 2021 | fidelity is an estimate, said so |
| cp-06 | Zhao and others: 3 million independent samples, 86.4 s, 1,432 GPUs, XEB 0.2%, computed state fidelity 0.018%, score raised by post-selecting the strings computed as most likely; this time is under the chip 600 s (lines 52) | Run | SOURCE-VERIFIED | Zhao v1 pp. 1, 2, 5 | only the timed task is compared |
| cp-07 | 127 qubits: experiment published 14 June 2023; Tindall posted a computation of the same averages 26 June, on a laptop; Begusic, Gray, Chan 9 August: error estimated below 0.01; no exact value for the deepest circuit; most but not all experimental points agree (lines 35, 54) | Run | SOURCE-VERIFIED | Tindall v3 p. 3; Begusic v3 pp. 1, 8, 9; Kim date at Crossref | never "matched exactly"; the Nature article is linked, not reread for this ledger (utility-2023 ledger holds it) |
| cp-08 | Oh and others (6 June 2023): sampler using photon loss; Jiuzhang 2.0 and Borealis among the experiments; correlation tests for the largest runs, XEB too costly, as good or better there; about 10 and 62 minutes for the most costly (lines 36, 56) | Run | SOURCE-VERIFIED | Oh v2 pp. 2, 8, 9; v1 p. 9 already simulates Jiuzhang 2.0 and Borealis | Oh did not benchmark Jiuzhang 1.0 (2020), so it is not used as a case |
| cp-09 | Jiuzhang 4.0 authors estimate more than 10^42 years on El Capitan to build the tensor network for this method (lines 56) | Estimate, preprint | SOURCE-VERIFIED, reported | arXiv 2508.09092v3 p. 1 | their own estimate, said so; the 2026 journal version was not read |
| cp-10 | Spin glasses: claim and reply in 15 words each; the authors answered that the reply did not try the most complex shape or the largest 3D cases; a preprint of September 2026 simulated one 72-spin biclique instance (the shape the comment says the reply did not treat) in close agreement on two-spin correlations, with cost and size limits its author names; still argued on 24 December 2026 (lines 37, 58-63) | Claim and dispute | SOURCE-VERIFIED, reported | King v1 p. 1; Tindall 2503.05693v1 p. 1; King comment 2504.06283v1 p. 1; Wiersema 2609.01719v1 pp. 1, 6, 7; comment p. 1 (most complex geometry not attempted) and item 1 (biclique: no results) | no verdict given |
| cp-11 | Recommendations: no advantage claim on a machine; Kerenidis and Prakash (March 2016) exponentially faster than known classical; Tang (July 2018) only polynomially slower with comparable access; polynomially slower can still be much slower (lines 38, 65) | Theorem, reported | SOURCE-VERIFIED | Kerenidis and Prakash p. 1; Tang v3 p. 1 | last clause is the meaning of "polynomial": a high power of a number can be large |
| cp-12 | Open: the table of the review version of August 2026 marks Google 67 and 70 qubit runs of 2023 and the D-Wave claim of March 2024 unrefuted; its D-Wave section says there was no challenging literature at the time of writing; the table ends at March 2024 (lines 67) | Report | SOURCE-VERIFIED, dated | LaRose v3 p. 3 (Table 1) and p. 16 (section 2.9) | the review table ends in March 2024; newer claims are not covered and none is called open here |
| cp-13 | Myth truth: a reply can cover part of a claim and be disputed (2024 spin glass); newer experiments make new claims (lines 5-6) | Report | SOURCE-VERIFIED | rows cp-09, cp-10 | none |
| cp-14 | Lab, guess (12 days, journal to preprint), badge Math calculation; six cases (lines 69, 75-78) | Arithmetic | PROVEN (P1); tests | tests; dates of row cp-02 | badge is not Real data: the dates come from many papers |

## Proofs

**P1.** Days between two dates are the difference of their day counts. 14 June to 26 June 2023 is 26 - 14 = 12. The six counts 743, 12, 707, 370, 371 and 833 were also computed with Python `datetime.date`.

## Source errors and errata

None found.

## Registry changes

No new rows. The three reading picks now point at exact PDF pages (LaRose v3 p. 3, Pan v2 p. 1, Tindall v3 p. 3). The curriculum line is replaced by the approved one.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| arute-2019-supplementary | https://arxiv.org/pdf/1910.11333v2 | 8347960 | `c9872c1e058ddea06bbd55e9c86d5a515a7bd3aa14246c7a7c71a9689bf4f798` | 1, 57 |
| pednault-2019-sycamore | https://arxiv.org/pdf/1910.09534v1 | 768734 | `fff046e944e8c0a59899d965e7c79ef30cc18bfc2169cc1e8195910456bb9f28` | 1-3 |
| pednault-2019-sycamore | https://arxiv.org/pdf/1910.09534v2 | 872025 | `1e173f6301fab652424a5b10c733aa336e0fbe41b91ef99a26dd35a86e2de1dc` | 1 |
| pan-2022-sycamore | https://arxiv.org/pdf/2111.03011v2 | 2359508 | `e37d2b18d1a7f6679afee79387702d220a5785406e646aad31eac3f62d06408a` | 1-2 |
| zhao-2024-leapfrogging | https://arxiv.org/pdf/2406.18889v1 | 2473497 | `7d34aba22922f1c80262c53c2f3ff78d11dd9eea96ad5cd090681c5264e3fed8` | 1-6 |
| tindall-2024-kicked | https://arxiv.org/pdf/2306.14887v3 | 1763209 | `eb93b5d42ffb80173fe618b431e35521be8feab2615800eb34113f8cc8d150a5` | 1-3 |
| begusic-2024-converged | https://arxiv.org/pdf/2308.05077v3 | 6921854 | `d9b184ac4517043527cf7f6a7f7508bca0b1a9750842441dddf72473405bfed7` | 1, 2, 8, 9 |
| oh-2024-gbs | https://arxiv.org/pdf/2306.03709v1 | 11573853 | `592d8563c31e5f0117356d7a736e821dad91ea5be4f81b5d117b9addf88f25bc` | 1-4, 9 |
| oh-2024-gbs | https://arxiv.org/pdf/2306.03709v2 | 11233261 | `bb2c52ac4cdc6b21c71dbf5692ff7ec75914b033006ecf902f601957feda7540` | 1, 2, 4, 8, 9, 11 |
| zhong-2021-jiuzhang2 | https://arxiv.org/pdf/2106.15534v1 | 1472175 | `4af144ba2650cab7a677f3760bd1f1722c158c1e0867c308bce39fec9ff3c480` | 1 |
| madsen-2022-borealis | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=933674 | 2791358 | `b5826a010d497b3c3779819264104763884d67b0f00a5580b9b9714f50ae9c4d` | 1 |
| wiersema-2026-tvmc | https://arxiv.org/pdf/2609.01719v1 | 906947 | `2f6bd641ed1ec61cc799058f3e556becf542c652bad6a7c2140c140d5791354a` | 1, 6, 7 |
| liu-2025-jiuzhang4 | https://arxiv.org/pdf/2508.09092v3 | 8986872 | `525f4d50af43ec8c5803422f428a802ce975f19d2f7a55990cc51b5e972bae71` | 1, 6 |
| king-2025-beyond | https://arxiv.org/pdf/2403.00910v1 | 8032163 | `024c7e066ae9f4333ebc920092932521aae3be398f3cde36499bd10d7f0283da` | 1-6 |
| tindall-2025-dynamics | https://arxiv.org/pdf/2503.05693v1 | 7796723 | `59e3b07419fbf2dc64cbe3a34e112b5ead880ed7c1ac7b95955ee23fdcc8fbea` | 1 |
| king-2025-comment | https://arxiv.org/pdf/2504.06283v1 | 519933 | `5dac73e1794d1d47d4cb5c691baf6004bec34cd5d4208d78c0b1a32c23a97385` | 1-2 |
| kerenidis-2017-recommendation | https://arxiv.org/pdf/1603.08675v3 | 257169 | `913a895aaa11007500bb7b595b2cf50fdc70bd2d2a1481d0aac6f8d29f7cd110` | 1 |
| tang-2019-recommendation | https://arxiv.org/pdf/1807.04271v3 | 415567 | `80d1bb3edf38501c3ade003b6a4909c240023d1842b523da02df19db934d41a4` | 1 |
| larose-2024-history | https://arxiv.org/pdf/2412.14703v3 | 841209 | `a5076f216ba4ac31fbd9ec2740ecc85ef7711c65b2c7e1df42f9f9dc8014cc06` | 1, 3, 16 |

**Not checked:** no reply was rerun; journal versions of the preprints; replies after the ones named were not searched for beyond the review and the annealing lesson; screen readers (#587).

**Join:** sycamore-2019, utility-2023 and annealing-claims could link `/learn/classical-pushback/` under their replies.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#278](https://github.com/alinademi/quantum-computing-central/issues/278).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
