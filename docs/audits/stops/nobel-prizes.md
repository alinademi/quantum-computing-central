# nobel-prizes: lesson build (#236)

[Issue #236](https://github.com/alinademi/quantum-computing-central/issues/236). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2b5337237d7005f89b720a2e8b4f4bcb46b5a329. Line numbers refer to `src/content/stops/nobel-prizes.mdx` at that commit. Model `src/lib/sims/nobel-prizes.ts`, tests `nobel-prizes.test.ts`, lab entry `src/lib/labs/nobel-prizes.ts`.

**Scope:** the 2012, 2022 and 2025 physics prizes and what each enabled. **Needs:** history (built). Bell tests, the Josephson junction, teleportation and trapped ions are linked, not repeated.

**Sources:** the Royal Swedish Academy of Sciences' own releases, popular texts and scientific backgrounds on kva.se. nobelprize.org was not requested: earlier notes in this repo record that it refuses automated requests.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| np-01 | Who got each prize and what for (3, 30, 36, 42) | Record | SOURCE-VERIFIED | The three releases | none |
| np-02 | No citation is for building a quantum computer (3-6) | Reading of three texts | SOURCE-VERIFIED | The three citations, quoted at 30, 36, 42 | They name methods, entangled photons and pioneering quantum information science, and tunneling and quantization |
| np-03 | Kid accounts of the three, and the picture's limit (16-22) | Teaching picture | SOURCE-VERIFIED | 2012 release and popular text p.2; 2022 release; 2025 release | none |
| np-04 | Citations word for word, names and institutions as printed (30, 36, 42) | Quotation | SOURCE-VERIFIED | Releases of 2012-10-09, 2022-10-04, 2025-10-07 | none |
| np-05 | 2012 for: ions controlled with light, photons probed with atoms (32) | Source fact | SOURCE-VERIFIED | 2012 release | none |
| np-06 | 2012 owed: Cirac and Zoller 1995; first controlled NOT, on one Be+ ion (34, 56) | Source fact | SOURCE-VERIFIED | 2012 background p.9 | none |
| np-07 | 2012: Haroche group's cat states and decoherence, 1996; introduction's sentence on computing and clocks (56) | Source fact | SOURCE-VERIFIED | 2012 background pp.3, 9 | none |
| np-08 | 2022 for: Clauser, Aspect, Zeilinger (38) | Source fact | SOURCE-VERIFIED | 2022 release | The release's wording on switched settings is used |
| np-09 | 2022 owed: entangled photons as a resource, central to quantum information science; no quantum computer claimed (40) | Source fact | SOURCE-VERIFIED | 2022 background p.12; all its sentences with "quantum comput" (p.16 only, twice) | The document draws no line from these experiments to a computer |
| np-10 | Freedman and Clauser 1972, six standard deviations; Aspect tens, 1981-82 (58) | Experiment | SOURCE-VERIFIED | 2022 background p.10; reference 12 on p.18 | none |
| np-11 | 400 m, teleportation 1997, loopholes 2015-17, other two-level systems (58) | Source fact | SOURCE-VERIFIED | 2022 background pp.11, 12, 16, 17 | none |
| np-12 | 2025 for: 1984 and 1985, Josephson junction circuit, tunneling, set amounts of energy (44) | Source fact | SOURCE-VERIFIED | 2025 release; popular text p.1 | none |
| np-13 | 2025 owed: superconducting circuits a possible platform, one of several (46) | Source fact | SOURCE-VERIFIED | 2025 background p.12 | none |
| np-14 | Nakamura 1999, 3 ns; phase qubit; circuit QED; transmon (60) | Source fact | SOURCE-VERIFIED | 2025 background p.12 | none |
| np-15 | 2025 - 1985 = 40 years (48) | Calculation | PROVEN | Subtraction; tests | none |
| np-16 | Lab years and gaps, guess, badge "Math calculation" (64-66) | Model output | PROVEN given np-06, np-07, np-10, np-11, np-12 | Tests; browser pass | Where only a publication year is given, it is used, and said |

## Proofs

Only subtraction: prize year minus experiment year. The tests list all six.

## Reported results

Everything about who did what comes from the academy's texts. They are the prize giver's account, not an independent history of the field, and the page does not compare the prizes.

## Source errors and errata

The 2022 background (p.10) says Aspect's settings "changed randomly" during the photons' flight. The page does not repeat "randomly"; it uses the release's wording. No search for errata was made.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL. The releases are web pages, so their hashes hold for that fetch only.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| kva-2012-release | https://www.kva.se/en/news/nobelpriset-i-fysik-2012-2/ | 2012-10-09 | 54045 | `a5720962da7bcbebb0d40e50e2dbd7ecb4000d3714b06817731d30794336d8fa` | whole page |
| kva-2022-release | https://www.kva.se/en/news/the-nobel-prize-in-physics-2022/ | 2022-10-04 | 80581 | `d601e44f5cb0302d78a229cec40520b74e6e521d797acba26f0f434948f87b41` | whole page |
| kva-2025-release | https://www.kva.se/en/news/the-nobel-prize-in-physics-2025/ | 2025-10-07 | 88687 | `6ec2a3456bd8339585c1dc87c6e6fc94b1c7bf9e34bf154910493016cf73ec48` | whole page |
| kva-2012-popular | https://www.kva.se/app/uploads/2012/10/globalassets-priser-nobel-2012-fysik-popfyen12.pdf | as served | 913074 | `10b813fd8220b80ed3018b584ccae042b079e8bd86707c7a084147f56ca0d98f` | 2-5 (passages) |
| kva-2012-background | https://www.kva.se/app/uploads/2012/10/globalassets-priser-nobel-2012-fysik-scibackfy12.pdf | as served | 426450 | `e61635a8a401ec85aa0fcda791a578e9875b3c529d47cd8fa9067b62805f2402` | 3, 9, 10; the rest searched |
| kva-2022-popular | https://www.kva.se/app/uploads/2022/11/popfyen22.pdf | as served | 469740 | `98375d9d8f118f49804daff78c24504199e0791226f2e0840278a22c05065262` | 1, 5 |
| kva-2022-background | https://www.kva.se/app/uploads/2022/10/scibackfyen22.pdf | as served | 904191 | `992559795da415a365d28b1f2ead88cdb6ca5f2e46dcf219fb16719e66522e7e` | 16, 17; passages of 3, 8-12; the rest searched |
| kva-2025-popular | https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-popular-science-5.pdf | as served | 552802 | `fe8e630da44091bc97adb16252e88105b06a6cc7fceafe082c61c280bc907b1f` | 1, 6 |
| kva-2025-background | https://www.kva.se/app/uploads/2025/10/nobel-physics-2025-scientific-background_ed8rhfgb03.pdf | as served | 648590 | `6e1bdd6f69fffe4203cf83f16fa594cbe3a15a72a9045854cead6ee047017bae` | 1, 12; reference list on 13-14 |

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#236](https://github.com/alinademi/quantum-computing-central/issues/236).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
