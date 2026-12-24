# crypto-agility: lesson build (#132)

[Issue #132](https://github.com/alinademi/quantum-computing-central/issues/132). Writer evidence for a new lesson. Audited 2026-12-24 at commit 359e9424304f92aec533b2f05db8a0def852ccda. Line numbers refer to `src/content/stops/crypto-agility.mdx` at that commit. Sim `src/lib/sims/crypto-agility.ts`, tests `crypto-agility.test.ts`.

**Scope:** know where cryptography is used and build systems whose algorithms can be replaced without large changes. **Needs:** crypto-basics (built).

**Model:** two sides, two algorithm names ("old", "new"), "new" preferred; "switched off" applies to both sides; one possible change to the offer (removing "new"); a protected choice stops when the offer that arrived differs from the one sent. No real protocol.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| agility-01 | Definition: replace and adapt algorithms while keeping security and operations (3, 32) | Definition | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 7, section 1 | none |
| agility-02 | It takes an inventory and a design that allows replacement (3, 18-22, 34, 43) | Guidance | SOURCE-VERIFIED | CSWP 39-upd1, PDF pp. 8, 27-28 | none |
| agility-03 | The move to post-quantum cryptography will not be the last transition (6) | Forecast by NIST | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 7: "will certainly not be the last transition required" | Reported as NIST's statement |
| agility-04 | In June 2026 NIST replaced the December 2025 version with CSWP 39-upd1 (32) | Dated fact | SOURCE-VERIFIED | Withdrawal notice on the first page of CSWP 39 (withdrawn 29 June 2026); upd1 title page | The curriculum row and two reading picks named the withdrawn file; fixed |
| agility-05 | Inventory entries: use, what is protected, algorithm and key size, where set, how long it matters (34) | Guidance | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 28 (assets, criticality of data, algorithms and key lengths); how long data stays secret: Mosca's rule, `hndl` | none |
| agility-06 | Worked example: a made-up school (36-41) | Illustration | PROVEN | Stated as made up; web servers and browsers must share an algorithm (agility-09); a method fixed in a program or chip needs that part replaced (CSWP 39-upd1, PDF p. 7, hardware) | none |
| agility-07 | Triple DES to AES took 23 years (43) | Historical | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 9, section 2.1 | none |
| agility-08 | Swapping adds complexity (45, 59) | Guidance | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 21 | none |
| agility-09 | Identifiers, cipher suites or version numbers; identifiers make agility easier (53) | Protocol | SOURCE-VERIFIED | CSWP 39-upd1, PDF pp. 12-13, sections 3 and 3.1 | none |
| agility-10 | A mandatory-to-implement set, which has to change over time (55) | Protocol | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 13, section 3.1.1 | none |
| agility-11 | Unprotected negotiation allows downgrade; one fixed integrity algorithm is a problem if it breaks (57) | Protocol | SOURCE-VERIFIED | CSWP 39-upd1, PDF p. 16, section 3.2.3; P1 for the toy | none |
| agility-12 | A crypto API separates applications from algorithm implementations, under a policy (59) | Design | SOURCE-VERIFIED | CSWP 39-upd1, PDF pp. 21-22 | none |
| agility-13 | Strategic plan cycle (61) | Guidance | SOURCE-VERIFIED | CSWP 39-upd1, PDF pp. 27-28 | none |
| agility-14 | NCSC: full discovery exercise by 2028, guidance of 20 March 2025 (47) | Dated fact | SOURCE-VERIFIED | NCSC page, "By 2028" | none |
| agility-15 | SP 1800-38 is a preliminary draft of 19 December 2023 with a part on cryptographic discovery (47) | Dated fact | SOURCE-VERIFIED | CSRC publication page | The PDFs are on nccoe.nist.gov, which answered HTTP 403; only the CSRC page was read |
| agility-16 | Lab results, Guess, "Classical demo", not-shown list (65-67) | Model output | PROVEN | Tests run all 72 settings | none |

## Proof

**P1.** In the model the client offers the allowed algorithms it supports. If the offer is changed and nothing protects it, the server chooses from what arrived, so with "new" removed it can only choose "old", which it does exactly when both sides still allow and support it. If the choice is protected, the two sides see that the offers differ and nothing is used.

## Source errors and errata

- CSWP 39 (December 2025) is withdrawn and superseded by CSWP 39-upd1; appendix C of upd1 describes the change (section 2.3).
- No other erratum search was made.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, no cookies, logged out, all HTTP 200. Bodies kept outside Git; licenses not checked.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| barker-2025-cswp39 | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf | upd1, updates as of 29 June 2026 | 1083017 | `e6b147d23eba193653f2abb3abe03fc25e63a9a91df918440b5445f9f58e9ac6` | Title page and publication history | PDF pp. 7-9, 12-13, 16, 21-22, 27-28, 47 |
| ncsc-2025-pqc | https://www.ncsc.gov.uk/guidance/pqc-migration-timelines | published 20 March 2025 | 264421 | `fd7f17ab714297cd4df0190768300b58a287f4d253dfbd76d1af03c8bb928157` | Page title | "By 2028" |
| newhouse-2023-sp1800-38 | https://csrc.nist.gov/pubs/sp/1800/38/iprd-(1) | preliminary draft, 19 December 2023 | 45774 | `6228dcd1ab99edd4f10f7a9ea74f7954c15eb38578a667f72a63055cb86619ec` | Page title | Announcement text |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#132](https://github.com/alinademi/quantum-computing-central/issues/132).
