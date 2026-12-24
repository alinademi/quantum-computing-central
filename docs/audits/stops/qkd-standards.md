# qkd-standards: lesson build (#298)

[Issue #298](https://github.com/alinademi/quantum-computing-central/issues/298). Writer evidence for a new lesson. Written 2026-12-24 for commit 2507808b439a0ac23bef2a30b4cb72d0cc439274. Line numbers refer to `src/content/stops/qkd-standards.mdx` at that commit.

**Scope:** who writes the rules for QKD: ETSI specifications, ITU-T Y.3800 and ISO/IEC 23837, with ETSI GS QKD 016 and the BSI certification report added for the certification part (approved in the plan). **Needs:** qkd. Choosing between QKD and post-quantum cryptography stays with its own lesson.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | three jobs: interface, architecture, security evaluation (3, 19, 27) | summary | SOURCE-VERIFIED | C2 to C8 | the three-way split is the lesson's |
| C2 | GS QKD 014 V1.1.1, February 2019: an application asks for keys; relaying keys across the network is outside its scope (29) | standard | SOURCE-VERIFIED | GS QKD 014, pp. 6 and 8 | - |
| C3 | Y.3800, 2019 with Corrigendum 1, 2020: overview of networks that support QKD; details of security outside its scope (30) | standard | SOURCE-VERIFIED | Y.3800 Cor.1 file, pp. 7 and 10 | - |
| C4 | ISO/IEC 23837 parts 1 and 2, 2023: security requirements; test and evaluation methods (31, 62, 63) | standard | SOURCE-VERIFIED | free previews, part 1 p. 7, part 2 p. 9; cover dates 2023-08 and 2023-09 | **preview only**; nothing else is claimed from them |
| C5 | a protection profile is a list of security requirements for a kind of product; ETSI's is GS QKD 016 V2.1.1, January 2024 (33, 64) | definition, standard | SOURCE-VERIFIED | GS QKD 016, p. 10; BSI report p. 6 | - |
| C6 | BSI certified the profile on 18 January 2024, valid until 17 January 2034; not a device or link; products need their own evaluation (33, 65) | certificate | SOURCE-VERIFIED | BSI report, pp. 3 and 6; BSI page `PP_0120.html` (certification date and validity) | - |
| C7 | SAE, KME, REST-style API over HTTPS, three call names, trusted nodes assumed securely operated (56) | standard | SOURCE-VERIFIED | GS QKD 014, pp. 7, 8, 11 to 13 | - |
| C8 | Y.3800: the parts of a QKD network; trusted node an essential assumption; trusted relaying the only widely adopted solution for long fibre networks then (58) | standard | SOURCE-VERIFIED | Y.3800 Cor.1 file, pp. 10 and 14 | dated: "at the time it was written" |
| C9 | 016 covers a pair of prepare-and-measure modules on a point-to-point link; EAL4 with AVA_VAN.5 and ALC_DVS.2; what the first requires (64) | standard | SOURCE-VERIFIED | GS QKD 016, pp. 10 and 16 | the two names are not explained further on the page |
| C10 | a delivered key is removed from that manager's store, for both calls; the worked example (35 to 48) | standard and bookkeeping | SOURCE-VERIFIED and PROVEN | GS QKD 014, pp. 10, 12, 13; P1, tests 1 to 3 | equal starting stores are the example's assumption |
| C11 | versions seen on 2026-12-24 (67) | observation | SOURCE-VERIFIED | ETSI delivery folders for 014 and 016; ITU pages for Y.3800 and its corrigendum | ISO editions not looked for |
| C12 | answer, myth, kid level and guess (3 to 6, 17 to 21) | summary | SOURCE-VERIFIED and PROVEN | C1 to C6; guess from `pools(5, 2, true)` | - |

## Proofs

- **P1** (key bookkeeping). Each side starts with $s$ keys. *Get key* removes $t \le s$ keys from side A, leaving $s - t$. *Get key with key IDs* removes the same $t$ keys from side B, leaving $s - t$. Before that call side B still holds $s$. No step adds a key.

## Source errors and errata

- Y.3800 is cited from the Corrigendum 1 file, which carries the corrected text. It changes "IT-secure keys" to "secure keys" in places and leaves the security demarcation boundary's place open.
- No errata for the ETSI documents were searched for beyond the version folders.

## Registry changes

- Added `itu-2020-y3800` (with a Learn more pick), `etsi-2024-qkd016`, `bsi-2024-pp0120`, `iso-2023-23837-1`, `iso-2023-23837-2`. Used existing `etsi-2019-qkd014`.
- Kept the two existing picks; the ETSI white paper's page 20 was checked for its heading.
- Removed the "Could not verify" row for Y.3800: `www.itu.int` served it on 2026-12-24.
- `docs/curriculum.md`: added GS QKD 016 and the BSI report to the sources.

## Source manifest

Downloaded 2026-12-24 with curl, client name `reference-check/1.0`, logged out.

| Source | Bytes | SHA-256 | Pages used |
|---|---|---|---|
| ETSI GS QKD 014 V1.1.1 | 458831 | 682518ac3348c7df68e220c5b7aeb3175a6045dff3b0880cc218a16dcac07bd9 | 6 to 8, 10 to 13 |
| ETSI GS QKD 016 V2.1.1 | 891377 | 66117b2181e0a346ef84b7d648e434205f2015552b4be72ebe13f2e4a1eda32c | 10, 16 |
| ITU-T Y.3800 (2019) Cor.1 | 1170522 | 6fe79f3cd63b01718e27e4862a4bbdeaf4ed078257d9626a42ac6f4e1c240c57 | 7, 10, 14 |
| BSI certification report BSI-CC-PP-0120-2024 | 255233 | 6316214d70ac9ccb1b264ad69d8bef549d553e2a83e4583bb91dbd76b259005b | 3, 6 |
| ISO/IEC 23837-1:2023, preview | 863532 | e3ebbc9f98ed87726dca3a32d4a714c2469cf08e0735d730d367da927276151f | 1, 7 |
| ISO/IEC 23837-2:2023, preview | 907221 | 40d95a99f4a77db0a5673a1c2d88a3157defa73bd08abb3fc11077a2b32a98be | 1, 9 |
| ETSI White Paper 27 (listed reading only) | 1290781 | 1d7bc6a0950fe81ef8ac5e2426cac9d704043ac3ba5fabf7d44554dabfb3b337 | 20 |

Not checked: the full ISO texts, the rest of the long documents, live links, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#298](https://github.com/alinademi/quantum-computing-central/issues/298).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
