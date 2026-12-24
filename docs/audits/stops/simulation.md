# simulation: claim records for changed claims

The lesson's audit of record is [batch 09](../batch-09.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

Ticket #640. The course-site copies of Feynman 1982 and Lloyd 1996 were removed from `src/content/stops/simulation.mdx` (22, 43) and from its Learn more picks. No lawful free copy of either paper was reached, and neither was read from a lawful copy. Independent review passed on 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6: the `Review:` line on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

| ID | Claim (line) | Status | Source |
|---|---|---|---|
| simulation-r01 | "Feynman proposed quantum simulation" (22), "Feynman (1982) proposed using quantum systems as simulators." (43) | SOURCE-VERIFIED | [Georgescu, Ashhab and Nori v3](https://arxiv.org/pdf/1308.6253v3#page=2), PDF p. 2: it quotes Feynman, 1982, on building the computer from quantum elements. |
| simulation-r02 | "Lloyd showed that a quantum computer can act as a universal quantum simulator" (22, 43) | SOURCE-VERIFIED | Same, PDF p. 2: "it was shown (Lloyd, 1996) that a quantum computer … can indeed act as a universal quantum simulator". |

The polynomial gate cost on lines 22 and 43 is no longer put in Lloyd's name. Line 43 derives it from the product formula error bound.
