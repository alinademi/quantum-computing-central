# scaling: lesson build (#267)

[Issue #267](https://github.com/alinademi/quantum-computing-central/issues/267). Writer evidence for a new lesson. Audited 2026-12-24 at commit c40b73fdcfdc0025a9a0c375fe18817f96fb96c5. Line numbers refer to `src/content/stops/scaling.mdx` at that commit. Sim `src/lib/sims/scaling.ts`, tests `scaling.test.ts`.

**Scope:** what breaks going from 100 to a million qubits: wiring, heat, yield, size, calibration time. **Needs:** control-electronics, connectivity (built). Line counts belong to control-electronics, cooling to cryogenics, tuning steps to calibration, company dates to roadmaps (none repeated), qubit counts for tasks to resource-estimation. Figures are for superconducting chips. No forecast is made.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sc-01 | Description and answer (2, 3) | Summary | covered by sc-04 to sc-11 | those rows | none |
| sc-02 | Myth: costs and rare faults grow with the count (5, 6) | Derived | PROVEN for faults (proof 1); SOURCE-VERIFIED for wires and tuning | Reilly p. 3; Klimov p. 7 | the belief wording is a judgment |
| sc-03 | Kid picture (16-20) | Picture | covered by sc-04 to sc-08 | those rows | break stated |
| sc-04 | Other machines meet other limits (26) | Scope statement | SOURCE-VERIFIED by the linked lessons | trapped-ions, neutral-atoms pages | no figure claimed |
| sc-05 | Wiring and heat, one sentence each, linked (28, 29) | Reported | covered by the linked lessons; wiring also Reilly pp. 2, 3 | control-electronics, cryogenics | no figure here |
| sc-06 | Yield meaning, 8 mm connector, tuning need (30-32) | Definition; reported | SOURCE-VERIFIED | Hertzberg p. 1; Reilly p. 3 | none |
| sc-07 | Worked example 37%; limit (34, 36) | Theorem; limit | PROVEN | proof 1; tests | independence assumed, said so |
| sc-08 | p^N, N(1-p), needed p = 0.5^(1/N) (42-50) | Theorem | PROVEN | proof 1; tests | none |
| sc-09 | 132 MHz as made, 14 MHz after trimming 31 qubits, 100-200 qubits, factor two for 1,000, plot to 6 MHz (52) | Experiment and simulation, reported | SOURCE-VERIFIED | Hertzberg pp. 2, 6 | fixed-frequency qubits only |
| sc-10 | 68 qubits, 3.6 s per qubit, 1.4 hours for 1,057 against 0.5 hours, regions for about 10,000 (54) | Experiment and simulation, reported | SOURCE-VERIFIED | Klimov pp. 1, 7 | one tuning step, said so |
| sc-11 | Capacitor size; 0.16 m^2; faults seen only cold; module plan (56-60) | Reported; arithmetic; plan | SOURCE-VERIFIED; arithmetic PROVEN | Hertzberg p. 3; Bravyi pp. 9-11; proof 2 | plan marked as a promise |
| sc-12 | Lab rows, Guess, badge, not-shown list (64-66) | Model output | PROVEN | tests | independent faults only |

## Proofs

**1. Independent parts.** The chance that N independent events of chance p all happen is p^N. The expected number of failures is N(1-p). p^N = 1/2 gives p = 0.5^(1/N): 0.999307 for N = 1,000 and 0.99999931 for N = 1,000,000. 0.999^1000 = 0.3677.

**2. Area.** 500 um x 320 um = 0.16 mm^2; times 10^6 = 1.6 x 10^5 mm^2 = 0.16 m^2.

## Curriculum

The stop's source "Reilly (2015)" (a journal on nature.com, not read) is replaced in `docs/curriculum.md` by "Reilly, IEEE IEDM (2019)", the paper read here.

## Not used

- Preskill 2018 and Krinner 2019, listed before as readings: replaced by the three picks.
- Any company roadmap date.

## What goes out of date

The yield, tuning and connector figures, each dated on the page.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| reilly-2019-interface | https://arxiv.org/pdf/1912.05114v1 | 878825 | `8b6e3fce7f9199ab9d91da25d1324db9a62b951a501e18acedbb0260be623334` | title and authors on p. 1 | PDF pp. 2, 3 |
| hertzberg-2021-lasiq | https://arxiv.org/pdf/2009.00781v4 | 1474050 | `8bdd70736b5b7c6fb4283c2a5943c5ebd6584e8b64bd042931dc6ff73b60beff` | title and authors on p. 1 | PDF pp. 1-6 |
| klimov-2024-snake | https://arxiv.org/pdf/2308.02321v3 | 9602610 | `68ac76610fae4e1314ac472e3a04518661b84929d4f08bc2fb0f8500100c62f5` | title and authors on p. 1 | PDF pp. 1-7 |
| bravyi-2022-future | https://arxiv.org/pdf/2209.06841v2 | 28094915 | `81d0594675b40693de5f33cdb832d52185a6279e10ea685b8d1cd3c001ca7a55` | title and authors on p. 1 | PDF pp. 1, 9-11 |

Versions are the stamps on p. 1. Journal versions identified through api.crossref.org, not compared.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#267](https://github.com/alinademi/quantum-computing-central/issues/267).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 60): "long links" now links `/learn/modularity/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
