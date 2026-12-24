# pqc-migration: lesson build (#209)

[Issue #209](https://github.com/alinademi/quantum-algos/issues/209). Writer evidence for a new lesson. Audited 2026-12-24 at commit 413f4fd0370fb7f6443e259e5b974dae09c788c3. Line numbers refer to `src/content/stops/pqc-migration.mdx` at that commit. Lookup `src/lib/sims/pqc-migration.ts`, tests `pqc-migration.test.ts`.

**Scope:** official dates for moving to post-quantum cryptography: US (NIST, Executive Order 14412, OMB), UK, EU, Canada. **Needs:** hndl, crypto-agility, post-quantum (built, linked). Mosca's rule with numbers stays with hndl.

**The NSA pages were not read** (403 on 2026-12-24, no workaround tried). The page says its dates are not there.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| pm-01 | No single deadline; documents differ in force and audience (3-6, 28-33) | Reading of pm-03 to pm-11 | SOURCE-VERIFIED | rows below | none |
| pm-02 | NIST's meaning of deprecated and disallowed (35) | Definition | SOURCE-VERIFIED | IR 8547 p.21 | none |
| pm-03 | IR 8547: ECDSA, EdDSA, RSA, DH, MQV, ECDH deprecated after 2030, disallowed after 2035; earlier federal dates limit use (47-50) | Status | SOURCE-VERIFIED | IR 8547 p.22-24, Tables 2 and 4 | final report, said; "ECDH" is the table's elliptic curve DH |
| pm-04 | EO 14412 of 22 June 2026: OMB guidance to require HVAs and high impact systems on PQC key establishment by 2030-12-31 and signatures by 2031-12-31, national security systems excluded; NIST pilot by 2027-12-31 (54-60) | Order | SOURCE-VERIFIED | EO PDF p.2, section 4(b), (c) | none |
| pm-05 | Definitions of high value asset and high impact system (57) | Definition | SOURCE-VERIFIED | EO PDF p.1, section 2(c), (d) | order's terms |
| pm-06 | Contractors: a proposed rule is asked for, within 180 days; none found (61) | Order and search | SOURCE-VERIFIED | EO PDF p.3, section 6(c); Federal Register API, term "post-quantum", type proposed rule, from 2026-06-22: one result, on emergency alerts | the search is by one term; said on the page |
| pm-07 | OMB M-26-15: scope; prioritized migration by 2030-12-31; TLS 1.3 by 2030-01-02; phases to 2035 (67-70) | Policy | SOURCE-VERIFIED | M-26-15 p.1, 2, 4, 5, 8 | phases are worded "should" |
| pm-08 | NCSC: audience; 2028, 2031, 2035 (74-79) | Guidance | SOURCE-VERIFIED | NCSC page, published 20 March 2025 | none |
| pm-09 | EU roadmap: recommendations to Member States; 2026, 2030, 2035 (83-88) | Recommendation | SOURCE-VERIFIED | roadmap p.2, 3, 7 | none |
| pm-10 | COM(2026) 13 would require national PQC migration policies (92-95) | Proposal | SOURCE-VERIFIED | proposal text, 20 January 2026 | legislative stage not checked, said |
| pm-11 | Canada: TBS notice dates and audience; Cyber Centre roadmap (99-108) | Policy and guidance | SOURCE-VERIFIED | notice sections 1, 4, 6; roadmap section 4 | none |
| pm-12 | NSA pages could not be opened (112) | Statement of what was not read | SOURCE-VERIFIED | two 403 answers on 2026-12-24 | said |
| pm-13 | Lab holds the same dates; Guess: 2035 does not bind every company (116-119) | Lookup | PROVEN | tests; pm-03, pm-08, pm-09 | no legal advice, said |

## Proofs

No theorem or calculation on this page. The lab splits a fixed list of dates at the chosen year; the tests check the split and every choice.

## Source errors and errata

None found. The draft of IR 8547 (12 November 2024, withdrawn) deprecated only the 112-bit strengths after 2030; the final of October 2026 deprecates all. The page uses the final.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out, from the URLs in `docs/references.md`. Source bodies are kept outside Git. Pages are PDF pages; web pages are saved HTML.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| moody-2026-ir8547 | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | title page | 8, 9, 21-24 |
| eo-2026-14412 | 91 FR, 25 June 2026 | 196046 | `b444eef342ad85f31f0e3bd5ca2485e7d58fed6f92c7abc47b9c1259df8496aa` | title and order number | 1-3 |
| omb-2026-m-26-15 | 24 June 2026 | 283167 | `515af70472d3a4a2107c61a1bc5f8014523d99feab9b2cf92a95e4bcc790da2c` | memo number and date | 1-5, 8 |
| ncsc-2025-pqc | 20 March 2025 | 264421 | `fd7f17ab714297cd4df0190768300b58a287f4d253dfbd76d1af03c8bb928157` | title and date | HTML |
| nis-cg-2025-pqc-roadmap | 1.1, 11 June 2025 | 553179 | `e76b0ea3abe5606e71d49c154a2fe1422413b5c31d0cc8dbf87a74263ead00ea` | title page | 1-3, 5-7 |
| ec-2026-nis2-proposal | 20 January 2026 | 100437 | `53ea338b257c39d4d07e6207caf732afe135c7f5ae4a7871f9c1667505f59b7f` | COM and procedure numbers | HTML |
| tbs-2025-spin-pqc | in effect 9 October 2025 | 36522 | `73b2c5d38c80be8951562a1eb838824d85b8dda4894bafa8c55f6e1ba35ac2f3` | title and effective date | HTML |
| cccs-2025-itsm40001 | 23 June 2025 | 145310 | `76a3b6d44a8b901e10de4ed0df83925a7b87f3c424626d6e9b1fec8aa149e692` | title and release date | HTML |
| Federal Register API search | 2026-12-24 | 1939 | `9bd94eee613f4b3f5b817540d062d690e891c67971049c87f01b06a725c5edb2` | query result | JSON |

**Not checked:** the NSA's dates; other countries and sector regulators; whether the EU proposal has moved; newer versions after 24 December 2026; screen readers (#587).

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#209](https://github.com/alinademi/quantum-algos/issues/209).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
