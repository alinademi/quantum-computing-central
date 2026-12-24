# national-programs: lesson build (#246)

[Issue #246](https://github.com/alinademi/quantum-algos/issues/246). Writer evidence for a new lesson. Audited 2026-12-24 at commit 993113d81d5bf5bebcc8af1c624a665edd7a11f7. Line numbers refer to `src/content/stops/national-programs.mdx` at that commit.

**Scope:** named government programs, each sum with currency, years, kind and coverage; no ranking. **Needs:** history. **Neighbours:** roadmaps owns company plans; geopolitics and investment are not built.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| np-01 | Sums differ in currency, years, coverage and kind, so most cannot be added or ranked; myth (2-6) | Method | PROVEN | P1 | none |
| np-02 | Meaning of authorized, committed, expected, proposed, enacted, requested, released, spent, ceiling (student level) | Definitions | BACKGROUND | the sources below use these words | plain glosses |
| np-03 | US Act of 21 Dec 2018: up to $80 million a year at NIST, $10 million per NSF center, $25 million per DOE center, fiscal 2019-2023 | Law | SOURCE-VERIFIED | Pub. L. 115-368 pp.1, 9, 11, 12 | none |
| np-04 | US spent $456, $690, $851, $1,041, $1,036 million in fiscal 2019-2023; $1,006 million enacted 2024; $998 million requested 2025 | Official report | SOURCE-VERIFIED | NQI supplement pp.6, 9 | none |
| np-05 | No later US report found; a Senate committee reported S. 3597 (16 Nov 2026), a House committee approved H.R. 8462 (29 Apr 2026); no enacted reauthorization found | Status by search | SOURCE-VERIFIED for the bills; search for the rest | S. 3597 as reported; House committee page | said as what we found |
| np-06 | EU: Flagship from 2018, expected EU budget 1 billion euro over ten years; 152 million 2018-2022; over 400 million next phase; page undated | Official page | SOURCE-VERIFIED | Flagship page | undated said |
| np-07 | Quantum Act proposed 25 Nov 2026; a proposal; no money figure read | Official page | SOURCE-VERIFIED | proposal page | none |
| np-08 | UK: 2.5 billion pounds committed over ten years from 2024 (March 2023) | Official strategy | SOURCE-VERIFIED | strategy web version | none |
| np-09 | UK: program of up to 2 billion pounds announced 17 March 2026, including 1 billion for procurement; overlap with 2023 unknown | Press release | SOURCE-VERIFIED | release | "do not add" |
| np-10 | Canada: Budget 2021 proposed C$360 million over seven years, starting 2021-22; strategy launched 13 Jan 2023 | Official pages | SOURCE-VERIFIED | both pages | none |
| np-11 | India: Rs 6,003.65 crore approved 19 April 2023 for 2023-24 to 2030-31 | Official release | SOURCE-VERIFIED | PIB release | none |
| np-12 | India: released Rs 17.02 crore (2024-25) and 450.99 crore (2025-26) to hub institutes; used 12.86 (2024-25) and 55.44 (2025-26, till Nov 2025) | Official annexure | SOURCE-VERIFIED | annexure, Grand Total | hub institutes only, said |
| np-13 | China: our search found no official total | Search result | SEARCH | P2 | said as a fact about the search |
| np-14 | DARPA QBI asks about a useful machine by 2033; ceiling up to $300 million per team in the last stage | Official page | SOURCE-VERIFIED | DARPA page | not a national budget, said |
| np-15 | UN General Assembly proclaimed 2025 the International Year (7 June 2024) | Resolution | SOURCE-VERIFIED | A/RES/78/287 | none |
| np-16 | Worked example: the five US years total $4,074 million | Calculation | PROVEN | P1, test | none |
| np-17 | Lab rows and guess | Calculation | PROVEN | P1, tests | `notShown` said |

After review, three wording fixes in the commit that adds this line: India's use figures are dated as the annexure heads them, Canada's sum is called proposed, and the spelling is "program". The annexure's header was rendered and checked again.

## Proofs

**P1.** A sum of money amounts means something only in one currency, of one kind and for one coverage; years must not overlap. 456 + 690 + 851 + 1041 + 1036 = 4074. In the lab only the two US spent years pass all four.

**P2.** Searches on 24 December 2026, one per program: US supplement and reauthorization; UK funding after 2023; EU after the Flagship page; India releases; Canada; China official total. The China search returned consultancy and press estimates and no government total.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Registry changes

Added: us-2018-nqi-act, nstc-2024-nqi-supplement, us-2026-s3597, us-2026-hr8462-markup, ec-quantum-flagship, ec-2026-quantum-act, uk-2023-quantum-strategy, uk-2026-quantum-announcement, canada-2021-budget-innovation, canada-2023-quantum-strategy, india-2023-nqm, india-2025-nqm-releases, un-2024-iyq, and three picks. Curriculum line: Canada added; the OECD overview, which refused us (403), replaced by the sources used.

The historical note in `docs/references.md` that says gov.uk and govinfo.gov were blocked is left as it is. Both opened from this machine on 24 December 2026. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Web pages change with each load, so their hashes record the copy read.

| Key | Bytes | SHA-256 | Read |
|---|---|---|---|
| us-2018-nqi-act | 227011 | `9ce3e740a17f0b4e81c920143e676133ce523b64569a9dec174ee4c95cb462c4` | PDF pp. 1, 7, 9, 11, 12 |
| nstc-2024-nqi-supplement | 3527458 | `497786c08df5807fee1db4129d64ab4fd144aae0990b82353aa7bdcc8d65de59` | PDF pp. 6, 9, 11 |
| us-2026-s3597 | 781453 | `a0d076b48e7afe63def6ec5bcc0ee1db780409904a7826db2541a90ef6b29f60` | title page and sunset text |
| us-2026-hr8462-markup | 29680 | `79314f9e295d335d012274d48eacdb31c36d364924bdaeffb86023c2008e829c` | page |
| ec-quantum-flagship | 62270 | `244c105fddf0c1e82ba76ff25f827eba08f7db5a2eec30086bebeff4104fa0ca` | page |
| ec-2026-quantum-act | 53287 | `f7707bef261fc0ebde1c1b69bb17253c167828366327eb9e39f0e2f2e43306b3` | page |
| uk-2023-quantum-strategy | 464296 | `e662468a66415bda7cda10b2e3436bb8ab9be75881f849932465af78b88fb20b` | page |
| uk-2026-quantum-announcement | 117628 | `f8ea34e5a6f53c3f1920d16a1e979119fe2521f1e2a130fbe8a245e9036132fd` | page |
| canada-2021-budget-innovation | 35024 | `1dabea45124d0d0e8af5bceb543176c4c5689c14c9bfcfca2035a02b07b233b3` | page |
| canada-2023-quantum-strategy | 37650 | `f3fbea6c1c2c4e69c2ef0cffcb3db25ed26349e2a46fbb8d0d4cfb19574f3013` | page |
| india-2023-nqm | 89682 | `c92d576d591bd72bd65f692aa3d6064ea4949b1507a09a0f8af12be341f422c1` | page |
| india-2025-nqm-releases | 707018 | `b20a2153b9e67b1375ac9b1a4d3d0fc6a3d16eb9fd3f5c3c17f7f6347b9ea0f1` | PDF, institute rows and Grand Total |
| un-2024-iyq | 212759 | `b1d845efaec0e3112b1c67398196912d0234c5d54fbffcda37a67ece842f9529` | PDF pp. 1-2 |
| darpa-qbi | 51189 | `a2dfcdbd67c9e7d694714017de7e37fbf546b702f99bea99f57123b648e8455e` | page |

**Not checked:** other countries; programs' own accounts outside the US and India; the live link check; whether the two bills have moved since; screen readers (#587).

## Independent review, 2026-12-24, revision 74c2cf41cbab289cf3eed77573adc11e8b1e127d

PASS. The review is the `Review:` line for this revision on [#246](https://github.com/alinademi/quantum-algos/issues/246).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
