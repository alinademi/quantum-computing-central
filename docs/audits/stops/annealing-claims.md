# annealing-claims: lesson build (#171)

[Issue #171](https://github.com/alinademi/quantum-computing-central/issues/171). Writer evidence for a new lesson. Audited 2026-12-24 at commit b516dbf4cfe633d4c732b89ba941af7680d6ba39. Line numbers refer to `src/content/stops/annealing-claims.mdx`.

**Scope:** D-Wave's 2025 Science paper on spin-glass dynamics, the classical replies, and what is still argued. **Needs:** annealing, advantage (built). The curriculum line and sources were reworded in this build, as approved for this ticket round: the replies include variational and truncated Wigner methods besides tensor networks, and the HPCwire article listed before was not found and is replaced by D-Wave's own statement.

**Model (lab):** real data. For each lattice, the largest size each report ran and what it was compared with, copied from the report. No simulation, no ranking and no verdict. Sizes alone do not compare difficulty. The list is what was read on 2026-12-24, not every report.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ac-01 | March 2025: several leading classical methods could not match the annealer in reasonable time; "may remain out of reach for classical computation" (2, 3, 18, 28) | Claim, reported | SOURCE-VERIFIED | King p. 1, abstract, quoted | Experimental claim against the methods tried, not a proof |
| ac-02 | Model H(s), s = t/t_a; error measure ε_c (40-46) | Definition | SOURCE-VERIFIED | King p. 2, Eqs. (1), (2); Tindall v4 p. 6, Eq. (2) | Reports use different letters and sign conventions |
| ac-03 | Millions of years on Frontier per input, MPS only, not a lower bound for all classical methods (48) | Estimate, reported | SOURCE-VERIFIED | King p. 6, text: "millions of years on the Frontier supercomputer per input"; not a lower bound, same paragraph | Not run |
| ac-04 | Largest sizes of the original: 324, 432, 567, 96 (48; lab) | Run | SOURCE-VERIFIED | King p. 6 | D-Wave's comment later reports cubic runs to 3,367 on a newer processor; not in the lab |
| ac-05 | First reply: cylinder 324, diamond 50, cubic 54, no biclique (52; lab; guess) | Run | SOURCE-VERIFIED | Tindall v1 read in full: pp. 1-7, methods pp. 7-11, appendix; diamond and cubic Fig. 3 p. 5, 18 × 18 cylinder p. 6 | Cylinder MPS comparison stops at 8 × 8; 18 × 18 is used for the scaling fit |
| ac-06 | Journal version: diamond to 900 with no ground truth; cylinder and cubic as before; no biclique (56; lab) | Run | SOURCE-VERIFIED | Tindall v4 read in full: pp. 1-12 and supplement pp. 21-36; 900 at p. 9 | The supplement's lattice dimensions for "900" give 864 by its own counting; the paper's "900" is used |
| ac-07 | Mauron and Carleo: diamond to 128, 7 ns, annealer reference to 50, extrapolated above (53; lab) | Run | SOURCE-VERIFIED | Mauron pp. 1, 4, 5 | Preprint |
| ac-08 | D-Wave comment: what the first reply left out (54) | Reported | SOURCE-VERIFIED | King comment p. 1 | D-Wave coauthors |
| ac-09 | Nocera et al.: cubic to 128, annealer as reference above 54; error did not fall as predicted; diamond 50 (55; lab) | Run | SOURCE-VERIFIED | Nocera pp. 3, 5, Figs. 2, 4 | Preprint; D-Wave coauthors; the authors' reading of their data |
| ac-10 | D-Wave statement: published version does not reproduce the full scope (30, 57) | Vendor claim | SOURCE-VERIFIED | D-Wave press release, 26 May 2026 | none |
| ac-11 | Sels: plain biclique to 256 spins, exact check to 16, theory above (58; lab) | Run | SOURCE-VERIFIED | Sels pp. 1-4; footnote 19 says the pairing is not simulated | Preprint; not the same graph as the chip's |
| ac-12 | Wiersema: cylinder 64, diamond 128, cubic 54, biclique 72; coauthor of the original (59; lab) | Run | SOURCE-VERIFIED | Wiersema pp. 1, 6 (biclique 72, diamond 128), 11 (Table I, all four shapes); King p. 1 author list | Preprint |
| ac-13 | Worked example: error about 0.115 (32) | Arithmetic | PROVEN | P1; test | none |
| ac-14 | No listed item reruns every size, time, coupling type and quantity (61) | Logic | PROVEN | P2 | Limited to the listed items |

## Proofs

**P1.** Misses are 0, 0.1, 0: sum of squares 0.01. True values squared: 0.25 × 3 = 0.75. √(0.01 / 0.75) = 0.1155.

**P2.** Tindall (both versions), Mauron and Carleo and Nocera et al. run no biclique above what is listed, so none of them covers it. Sels runs only the biclique, without the pairing. Wiersema runs all four shapes but stops at 64, 128, 54 and 72 spins, below the original's 324, 567, 432 and 96.

## Test checks

The lab rows are checked against two independent published texts: D-Wave's comment on the first reply (no biclique, 3D up to 54, 2D at 14 × 14 and 18 × 18, Mauron up to 128) and D-Wave's statement that only the large diamond data changed in the journal version.

## Source errors and errata

- Tindall v1 writes Γ for the coupling term and J for the field in its Eq. (1); v4 swaps the letters. The lesson follows the original paper.
- The original's diamond size is 567 in its figure caption; Mauron and Carleo write 576. The lesson uses 567.
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| king-2025-beyond | https://arxiv.org/pdf/2403.00910 | v2 | 8346904 | `f606bf3df4f703af2243b83a4deb9106c5cbd18ef3c5eb4357424715bbc5f0b2` | pp. 1, 2, 6 |
| tindall-2025-dynamics | https://arxiv.org/pdf/2503.05693v1 | v1 | 7796723 | `59e3b07419fbf2dc64cbe3a34e112b5ead880ed7c1ac7b95955ee23fdcc8fbea` | full text |
| tindall-2025-dynamics | https://arxiv.org/pdf/2503.05693v4 | v4 | 4626043 | `fb2002a61ae51517ffe6c936e279faf833a358d9aa4d7cd3cf317fd9dda04eaa` | full text and supplement |
| mauron-2025-tvmc | https://arxiv.org/pdf/2503.08247 | v1 | 1562371 | `621ca1b4a8d927f10eea4da225df35fc92b3c16bc02813bbbc6953db02144ec6` | pp. 1-7 |
| king-2025-comment | https://arxiv.org/pdf/2504.06283 | v1 | 519933 | `5dac73e1794d1d47d4cb5c691baf6004bec34cd5d4208d78c0b1a32c23a97385` | pp. 1-4 |
| nocera-2025-evaluating | https://arxiv.org/pdf/2508.15759 | v1 | 602225 | `39c27d5276ad99d2a2ee0d2e5f403fcbc8e19923242020609a971a0b594ba784` | pp. 1-5 |
| dwave-2026-statement | https://www.dwavequantum.com/company/newsroom/press-release/d-wave-s-quantum-supremacy-result-stands/ | read 2026-12-24 | 195436 | `a919974014df220c26885b16f959ec78f3d1e3bc0da8619c54d990857ed1ad3a` | body |
| sels-2026-wigner | https://arxiv.org/pdf/2606.20187 | v1 | 558379 | `ccd6a6a326a325e5a6fa00fbe42fde79359ad9848cb6934199ff971742baaa33` | pp. 1-4 |
| wiersema-2026-tvmc | https://arxiv.org/pdf/2609.01719 | v1 | 906947 | `2f6bd641ed1ec61cc799058f3e556becf542c652bad6a7c2140c140d5791354a` | pp. 1-7 and appendices |

The journal reference and DOI of the Tindall paper were read on its arXiv abstract page.

**Not read:** the Science versions of King et al. and of Tindall et al.; version 1 of King et al.; other replies not listed.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#171](https://github.com/alinademi/quantum-computing-central/issues/171).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 50): "classical reports" now links `/learn/classical-pushback/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
