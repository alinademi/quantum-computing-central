# careers: lesson build (#247)

[Issue #247](https://github.com/alinademi/quantum-algos/issues/247). Writer evidence for a new lesson. Audited 2026-12-24 at commit c2208a82714509c10c65180099028271b27cdbb0. Line numbers refer to `src/content/stops/careers.mdx` at that commit.

**Scope:** job types and who hires. **Needs:** use-cases. **Neighbours:** skills (not built) owns what to learn and where; who-builds names the builders, linked at line 63.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ca-01 | Job types named by studies; US data 2019 and 2020, Europe 2023; myth (2-6) | Report | SOURCE-VERIFIED | Fox p.6; Hughes p.2, p.5; Greinert p.31 | age said first |
| ca-02 | Plain picture of the kinds of work; no count of jobs today (kid level) | Picture | PEDAGOGICAL | as above | break said |
| ca-03 | Fox: 21 US companies, fall 2019; Hughes: survey 2020, 57 of 131 asked; Greinert: 34 interviews, Europe, summer 2023 | Study method | SOURCE-VERIFIED | Fox p.1; Hughes p.2, p.3; Greinert p.31 | none |
| ca-04 | 95% had engineers: 20 of 21 companies; not a share of jobs; shares add to 353% | Report and calculation | SOURCE-VERIFIED; PROVEN | Fox p.6 Fig. 2(a); P1 | main point |
| ca-05 | 95% of companies (20 of 21) expected new employees to learn on the job | Report | SOURCE-VERIFIED | Fox p.10 | said of companies |
| ca-06 | Companies only; no universities or government laboratories | Scope | SOURCE-VERIFIED | Fox p.1; Hughes p.2; Greinert p.6 | none |
| ca-07 | Degrees and skills per role: test or measurement engineer, technician, programmer, error correction scientist, solutions architect, sales and marketing | Survey table | SOURCE-VERIFIED | Hughes p.3 (rule: more than half), p.5 Table I | none |
| ca-08 | Quantum skills are not needed for all jobs; unknown bias in who answered | Report | SOURCE-VERIFIED | Hughes p.3, p.4 | none |
| ca-09 | Europe: most interviews in Germany (13), then France (6); all companies already working on quantum technology | Study method | SOURCE-VERIFIED | Greinert p.6, p.7 | kept apart from US figures |
| ca-10 | 12 of 34 companies spoke of a shortage; greatest shortage seems to be of engineers; shift from PhD to master's, above all in start-ups | Interview findings | SOURCE-VERIFIED | Greinert p.8, p.9, p.31 | the authors' "seems" kept |
| ca-12 | A PhD was marked (more than half of those answering) for error correction scientist, experimental physicist, theoretical physicist, computational chemist, photonics or optics engineer or scientist, quantum algorithm developer (also master's), data scientist (also master's), control systems engineer (also master's and bachelor's); myth says "many research roles" | Survey table | SOURCE-VERIFIED | Hughes p.5 Table I, page rendered | 8 of 19 named roles; the "other" row is not named |
| ca-13 | 95% of the 21 companies (20) had at least one employee with a physics PhD | Report | SOURCE-VERIFIED | Fox p.9 Fig. 3, page rendered; text p.8 | said as companies, not jobs |
| ca-11 | Lab rows and guess | Calculation | PROVEN | P1, tests | `notShown` said |
| ca-14 | Pointer to the builders lesson (63) | Link | PEDAGOGICAL | `who-builds.mdx` | added at the join |

## Proofs

**P1.** Percent times 21, rounded: 95 gives 20, 86 gives 18, 57 gives 12, 43 gives 9, 33 gives 7, 19 gives 4, 10 gives 2. Each count divided by 21 rounds back to the printed percent. The shares add to 353, above 100, so they cannot be parts of one total of jobs.

## Source errors and errata

- Fox and others: Fig. 2(a) (p.6) gives 57% of 21 companies for theorists, which is 12; the supplement heading (p.16) gives N = 13. The page follows the figure.
- No erratum was searched for.

## Registry changes

Added greinert-2024-industry and its pick. Curriculum line: the consultancy report it named (McKinsey 2025), which was not read, replaced by the three studies used.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| fox-2020-industry | https://arxiv.org/pdf/2006.16444v2 | 3023785 | `45b85e2af1cd4bab939c5988a8b5041acd85e9de6270094744ade1ce3a75183b` | 1, 3, 5, 6, 8-11, 15, 16 |
| hughes-2021-needs | https://arxiv.org/pdf/2109.03601v1 | 481278 | `38670ce76109e8c30e9a853b2e7b0433ff53339d9ab6657954cbdcd075a035db` | 1-5, 7, 9 |
| greinert-2024-industry | https://arxiv.org/pdf/2407.21598v1 | 3809730 | `72c817eadecf7dd0948f30e190b302acddf97c2267d16d5d3786312aa69eb6d8` | 1, 6-9, 31 |

**Searched:** one extended search on 24 December 2026 for a newer employer study. Greinert and others (2024) was used. Goorney and others, an analysis of 3,641 job posts (arXiv:2503.19004), was found and not used: it counts posts, not employers' answers, and was not checked.

**Not checked:** journal versions; current job numbers and pay; employers outside companies; screen readers (#587).

**Join:** `who-builds` is in the same batch; linked at line 63.

## Independent review, 2026-12-24, revision 74c2cf41cbab289cf3eed77573adc11e8b1e127d

PASS. The review is the `Review:` line for this revision on [#247](https://github.com/alinademi/quantum-algos/issues/247).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
