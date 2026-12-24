# geopolitics: lesson build (#282)

[Issue #282](https://github.com/alinademi/quantum-computing-central/issues/282). Writer evidence for a new lesson. Written 2026-12-24 for commit bd906eeec72a9f3cedef7bfc79495134ed761c26. Line numbers refer to `src/content/stops/geopolitics.mdx` at that commit.

**Scope:** why states treat quantum technology as strategic: the risk to codes, export controls, supply chains. **Needs:** national-programs, rsa. **Neighbours:** national-programs owns programs and money, rsa the break, pqc-migration the dates, crypto-coins the risk to coins, supply-chain (not on this branch) the parts.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ge-01 | Order of 22 June 2026: large quantum computers will pose a significant threat; data collected now may be decrypted later (32) | Presidential order | SOURCE-VERIFIED | EO 14412 p.1 | worded without naming who |
| ge-02 | A 2016 report names systems a powerful quantum computer would break (3, 22, 32) | Official report | SOURCE-VERIFIED | NIST IR 8105 p.6 | none |
| ge-03 | A second order asks for a plan that analyzes quantum supply chains (33) | Presidential order | SOURCE-VERIFIED | EO 14413 pp.3-4, Sec. 6 | none |
| ge-04 | Some quantum computers and parts such as very cold fridges are on control lists (20) | Law | SOURCE-VERIFIED | 89 FR 72926 p.29; UK note p.2 | none |
| ge-05 | No machine that can break the encryption is built yet (24) | Status | SOURCE-VERIFIED | EO 14412 p.1 ("once ... operational"); 91 FR 82664 p.2 | none |
| ge-06 | Reasons in the US rule, the UK note and the Commission page (39 to 41) | Law; official statements | SOURCE-VERIFIED | 89 FR 72926 p.10; UK note p.3; Commission news of 8 September 2025 | the EU sentence is about such goods in general, said so |
| ge-07 | US lines added with effect from 6 September 2024; rule of 15 December 2026 adds other items and leaves them unchanged (45) | Law | SOURCE-VERIFIED | both rules p.1; P2 | none |
| ge-08 | UK amendment in force 1 April 2024; later changes not read (46) | Law | SOURCE-VERIFIED | SI 2024/346 p.1 | limit said |
| ge-09 | EU update adopted 8 September 2025 adds quantum computers and related items; date in force not read; further update adopted 14 September 2026 (47) | Official page | SOURCE-VERIFIED | the two Commission news pages | adoption dates only |
| ge-10 | Lines a.1 to a.8, terms, scope notes, parts b and c, related entries (57 to 70) | Law | SOURCE-VERIFIED | 15 CFR 774 Supp. 1, ECCN 4A906, text as of 22 December 2026 | none |
| ge-11 | Reasons for control, worldwide license requirement, exceptions (72) | Law | SOURCE-VERIFIED | same entry, License Requirements | exceptions named, not explained |
| ge-12 | UK PL9014 has the same eight lines and leaves out annealing machines (74) | Law | SOURCE-VERIFIED | SI 2024/346 pp.10-12 | none |
| ge-13 | The newer US rule adds closed-loop helium refrigeration of 1,500 W or more at 4.5 K (76) | Law | SOURCE-VERIFIED | 91 FR 82664 p.5 | none |
| ge-14 | That is far larger than a dilution refrigerator's cold stage (76) | Physics | PROVEN | P3 | none |
| ge-15 | Myth, worked example, lab and guess (4 to 6, 49 to 51) | Reading of the lines | PROVEN | P1, tests | numbers only, said |

## Proofs

**P1.** A line matches when the qubit count is in its range and the error is at most its value; a.8 has no value. 150 qubits lie in a.2 (100 to 199): 0.1% matches, 0.2% does not, and no other range holds 150. 2,000 qubits lie in a.8 at any error. The errors 10^-4 and 10^-3 are 0.01% and 0.1%.

**P2.** The text of ECCN 4A906 in the code of 10 September 2024 and of 22 December 2026 was compared line by line: no difference. A correction of 27 December 2024 (89 FR 105448) fixes cross-references and entries 2B910 and 3C908, not 4A906. The rule of 15 December 2026 does not contain "4A906". A rule of 21 December 2026 (91 FR 84322, space items) does not contain it either. A Federal Register search on 24 December found two later rules of the same bureau, both of 22 December, on critical minerals and the Entity List.

**P3.** A dilution refrigerator removes tens of microwatts or less at 20 mK ([dilution refrigerators](/learn/cryogenics/): 19 µW at 20 mK for one system). The listed systems give 1,500 W or more at 4.5 K. The two numbers are at different temperatures, so the lesson only says the plant is far larger.

## Source errors and errata

The 2024 rule had errors, corrected by 89 FR 105448; none is in the passages used.

## Registry changes

Added: bis-2024-quantum-rule, bis-2026-quantum-rule, ecfr-2026-15-774, eo-2026-14413, uk-2024-export-regulations, uk-2024-export-memorandum, ec-2025-dual-use-update, ec-2026-dual-use-update, and two picks. Already listed: eo-2026-14412, chen-2016-ir8105. The curriculum row's sources column now names the rule, the UK regulations and the two orders. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out. Web pages change with each load, so their hashes record the copy read.

| Key | Bytes | SHA-256 | Read |
|---|---|---|---|
| bis-2024-quantum-rule | 716247 | `428bd2ec8224a06e8458588159cd9e3e5ff8518dd7890e784b8759cb1d5f64e2` | PDF pp. 1, 10, 29 |
| bis-2026-quantum-rule | 341240 | `6ac62592ae040242c13c4142a572d699cd7f53c32c4b156907cfb4cc51f9748a` | PDF pp. 1-6 |
| ecfr-2026-15-774 (XML, part 774, 2026-12-22) | 2146492 | `e1fadba2c32c927d67034a11cdf5030f973dd54c457670a82667492119418e7f` | ECCN 4A906 |
| eo-2026-14412 | 196046 | `b444eef342ad85f31f0e3bd5ca2485e7d58fed6f92c7abc47b9c1259df8496aa` | PDF p. 1 |
| eo-2026-14413 | 200429 | `376c95d5c815bec396d468d7599025f3d10a7b81950411edd612618810058f5c` | PDF pp. 1, 3-4 |
| uk-2024-export-regulations | 524409 | `0a13523b47a30e49d10b708f9f7d288b6c4287530c66f93c58aa6985cad1b4d4` | PDF pp. 1, 10-13 |
| uk-2024-export-memorandum | 45245 | `99c3d4a619a4c107980e8e6b92b1146aebfbd8262f5f31260480bfe11f66397e` | PDF pp. 1-4 |
| ec-2025-dual-use-update | 78382 | `60e2ec42a0ecdea1b8b29712c6388d2a4ac68da0c03d6bfea9aec7980d960311` | page |
| ec-2026-dual-use-update | 81396 | `11c23fd6deaaaec5382a63b257f86ccc828eeb766e6284a86325ee0a8f8ad350` | page |
| chen-2016-ir8105 | 199673 | `da3c1c6915e4043131a901d487c7a06de3b88d2e05ffe8a083e800f4e752559a` | PDF p. 6 |

**Not checked:** other countries' rules; license exceptions and end-user rules; whether the EU update of 2025 or 2026 is in force (the Official Journal site refused an earlier request); UK changes after April 2024; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#282](https://github.com/alinademi/quantum-computing-central/issues/282).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
