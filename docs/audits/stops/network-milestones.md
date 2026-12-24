# network-milestones: lesson build (#135)

[Issue #135](https://github.com/alinademi/quantum-algos/issues/135). Writer evidence for a new lesson. Audited 2026-12-24 at commit 83c4a0d6354439c701a59b2d524971b2bc76dd96. Line numbers refer to `src/content/stops/network-milestones.mdx` at that commit. Sim `src/lib/sims/network-milestones.ts`, tests `network-milestones.test.ts`.

**Scope:** three milestones: the DARPA key network (in the lab 2003, over city fiber from June 2004), the Delft three-node entanglement network (2021), and the Boston memory link through 35 km of city fiber (2024). **Needs:** none. Entanglement, swapping and BB84 are linked on the page.

The old curriculum line called all three "key firsts". The Boston paper claims no first, so the line now says milestones.

**Model:** the decibel rule for loss in fiber, with each paper's measured loss.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| nm-01 | DARPA: its builders call it the world's first quantum cryptography network (42) | Reported priority | SOURCE-VERIFIED | Elliott and others 2005, abstract, PDF p. 1 | Stated as their claim; their further "perhaps also" claim is left out |
| nm-02 | Fully working in BBN's laboratory October 2003; 6 nodes over fiber between Harvard, Boston University and BBN from June 2004 (3, 32, 42) | History | SOURCE-VERIFIED | Elliott and others 2005, abstract and PDF p. 2 | none |
| nm-03 | Multi-user quantum key distribution on optical fiber was studied in the 1990s by Townsend and colleagues (42) | Context | SOURCE-VERIFIED (through a review) | Gisin and others, Section IV.F, PDF p. 30 | Townsend's papers not read |
| nm-04 | The design mixes optical switches with trusted relays that hold key material in the clear; keys, with photons on one light path at a time (32, 42) | Design | SOURCE-VERIFIED | Elliott, Pearson and Troxel 2003, PDF p. 10; Elliott and others 2005, PDF pp. 10-11 (2x2 switch, key relay) | Stated as the design |
| nm-05 | February 2005: Harvard to BBN about 1,000 secret bits per second at 3% errors; BBN to Boston University no secret key (42) | Result | SOURCE-VERIFIED | Elliott and others 2005, PDF p. 11 | Dated on the page |
| nm-06 | Delft: three NV-diamond nodes in two labs, 7 m and about 2 m apart, up to 30 m of fiber (33, 44) | Setup | SOURCE-VERIFIED | Pompili and others, Fig. 1 and supplement | none |
| nm-07 | Three-party GHZ state with fidelity 0.538(18), above 0.5, heralded; swapped state 0.551(13) about once per 40 s (44) | Result | SOURCE-VERIFIED | Pompili and others, main text | Preprint v1; the published text is paywalled and was not read |
| nm-08 | The authors call it the first entanglement swapping "from previously stored remote entangled states" (44) | Reported priority | SOURCE-VERIFIED | Pompili and others, PDF p. 6 | The abstract claims no first for the network itself, so the page does not |
| nm-09 | Boston: two silicon-vacancy nodes with nuclear spin memories in labs 6 m apart; 35 km deployed loop, 17 dB; conversion efficiency 5.4% (5-6, 34, 46) | Setup | SOURCE-VERIFIED | Knaut and others, PDF pp. 1-2 and 5, Fig. 4 | The loop goes out and comes back |
| nm-10 | The memories were entangled with fidelity 0.69(7) with error detection (46) | Result | SOURCE-VERIFIED | Knaut and others, PDF p. 6, Fig. 4c | none |
| nm-11 | The Boston paper claims no "first" (46) | Negative | SOURCE-VERIFIED | Text search of all pages of arXiv v2 for "first"; the uses are about order or about an ordinal, not priority | Checked in the preprint, not the Nature text |
| nm-12 | Worked example: 17 dB leaves about 0.02, one photon in 50 (36) | Calculation | PROVEN | P1 | none |
| nm-13 | Lab rows and Guess; badges; source link; not shown list (50-52) | Model output | PROVEN and SOURCE-VERIFIED | Tests; losses from Elliott 2005 PDF pp. 10-11 and Knaut PDF p. 2 | The standard-fiber length is labelled a comparison |
| nm-14 | Kid and Student summaries and the myth (3-6, 16-36, 50) | Summary | SOURCE-VERIFIED | nm-01 to nm-10 | none |

## Proofs

**P1.** A loss of L decibels means the power out over power in is 10^(−L/10). For 17 dB that is 10^(−1.7) = 0.01995. For single photons it is the chance that one comes out. A fiber losing 0.21 dB per km loses L dB over L/0.21 km: 24.3, 54.8 and 81 km for 5.1, 11.5 and 17 dB. The first two equal the lengths Elliott and others give.

## Source errors and errata

- Errata search, 2026-12-24: Crossref `filter=updates:` for DOIs 10.1145/863955.863982, 10.1117/12.606489, 10.1126/science.abg1919 and 10.1038/s41586-024-07252-z returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; licenses not all checked for redistribution, so nothing is copied.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| elliott-2005-darpa | https://arxiv.org/pdf/quant-ph/0503058 | arXiv v2 | 200, 364189 | `50617b03a94b7e2ef47b2e8e41d9413064a4475771938504f09c3aa9211082b8` | Title and authors | PDF pp. 1-2, 10-12 |
| elliott-2003-quantum | https://arxiv.org/pdf/quant-ph/0307049 | arXiv v1 | 200, 217170 | `7fd1e637947b30f4223a68ea1d27dfb0e8d6edba56eca2e27e4f9b2f90ba7f31` | Title and authors | PDF pp. 1-2, 10-11 |
| pompili-2021-multinode | https://arxiv.org/pdf/2102.04471 | arXiv v1 | 200, 4375137 | `e32c7a0dec5b226d4125d69d9e5f5e081e13039ae3be20f919badb558e2ee8ad` | Title and authors | Main text and supplement setup |
| knaut-2024-memory | https://arxiv.org/pdf/2310.01316 | arXiv v2 | 200, 11859772 | `46e126618c87fa8e1bbd93fb9410bfb2ba0c2ca44424e057a90df51a647178e3` | Title and authors | PDF pp. 1-6, Figs. 1-4 |
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098 | arXiv v2 | 200, 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | Title and authors | PDF p. 30 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#135](https://github.com/alinademi/quantum-algos/issues/135).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 42): "trusted relays" now links `/learn/trusted-nodes/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
