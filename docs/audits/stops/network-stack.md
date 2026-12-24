# network-stack: lesson build (#287)

[Issue #287](https://github.com/alinademi/quantum-computing-central/issues/287). Writer evidence for a new lesson. Audited 2026-12-24 at commit e2bb19627b52c0b9280050c85e1d23183c7d7afb. Line numbers refer to `src/content/stops/network-stack.mdx` at that commit.

**Scope:** Layers and protocols for quantum networks, like the internet's TCP/IP stack.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ns-01 | A stack splits the work into layers that each use the one below; neighbors get pairs, a higher layer joins them, programs sit on top (description, answer, kid, student) | Definition and report | SOURCE-VERIFIED | Dahlberg and others p. 2, figure 2; RFC 9340 | none |
| ns-02 | Entangled pairs carry no header, so control goes over separate classical channels; an unknown qubit cannot be copied | Report and theorem | SOURCE-VERIFIED; cited lesson no-cloning | RFC 9340 Section 5.1 | none |
| ns-03 | RFC 9340, March 2023, is a research group document for information, not an Internet standard | Status | SOURCE-VERIFIED | RFC 9340, header and Status of This Memo | none |
| ns-04 | Dahlberg layers: physical, link, network, transport, application; link layer takes a number of pairs, minimum fidelity and longest wait; tested in a simulator checked against hardware | Report of a design | SOURCE-VERIFIED | pp. 2, 10 | called a design |
| ns-05 | Pirker and Dur, 2018: physical, connectivity, link, network layers with a different link layer | Report of a design | SOURCE-VERIFIED | p. 7, figure 2 | none |
| ns-06 | Kozlowski, Dahlberg and Wehner, 2020: network layer protocol over a virtual circuit, swaps, cutoff at middle nodes, tested in a simulator | Report of a design | SOURCE-VERIFIED | pp. 1, 6, 7 | none |
| ns-07 | Swapping two Werner form pairs with a perfect Bell measurement multiplies the weights; n equal links give 1/4 + 3/4 ((4F-1)/3)^n | Theorem | PROVEN (P1); test on state vectors | P1; test | model said: white noise, equal links, perfect swaps |
| ns-08 | Worked: F = 0.95 gives 0.819 for 4 links and 0.781 for 5, so 0.80 allows 4 | Arithmetic | PROVEN (computed twice) | tests | none |
| ns-09 | Pompili and others, November 2021: physical and link layer on two diamond nodes; 0.783 after readout correction and dropping wrong charge state events, 0.681 without either | Experiment | SOURCE-VERIFIED | pp. 1, 7-8, 16 | numbers are from v2 (25 November 2021); v1 (22 November) prints 0.793 |
| ns-10 | QNodeOS, July 2024: ran high level programs on two diamond nodes, among them a delegated computation, and different programs side by side | Experiment | SOURCE-VERIFIED | p. 1 | no number used; no claim of priority |
| ns-11 | Lab, guess (4 links), badge Math calculation, three picks | Model output | PROVEN | tests | notShown said |

## Proofs

**P1.** A pair of weight w is w Phi + (1-w) I/4. Take pairs (A, B1) and (B2, C) and a Bell measurement on B1 B2 followed by the correction on C. The result is linear in each pair, so look at the four products. Phi with Phi: entanglement swapping, every outcome has chance 1/4 and after correction A C is in Phi. (B2, C) equal to I/4: C is not touched by the measurement and is independent of A and B1, so it stays fully mixed and independent. B2 is fully mixed and independent of A, B1, so the Bell outcome on B1 B2 acts on B1 as I/4, a multiple of the identity, and leaves A in its reduced state I/2; hence A C is I/4. (A, B1) equal to I/4: the same with the roles of the ends exchanged; a Pauli correction leaves I/2. Both I/4: I/4. So the outcome is w1 w2 Phi + (1 - w1 w2) I/4. By induction n links have weight w^n. Fidelity with Phi is w + (1-w)/4 = (3w+1)/4, so w = (4F-1)/3 and F_end = (3 w^n + 1)/4.

## Source errors and errata

None found.

## Registry changes

Added pirker-2019-stack, kozlowski-2020-protocol and delledonne-2025-qnodeos; DOIs checked at Crossref. Two abstract page picks are now exact PDF pages.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| kozlowski-2023-rfc9340 | https://www.rfc-editor.org/rfc/rfc9340.txt | 112593 | `bf6bbca87bd56bc31a22b4ba6e1c7e230041b943d05f8a597b28c7a7eefb0257` | header, Status, 5.1 |
| dahlberg-2019-linklayer | https://arxiv.org/pdf/1903.09778v1 | 4203040 | `e2967cc2d897e3fa81abe60376db49575726f56482c4f7ab9add15961148a68b` | 1, 2, 5, 10 |
| pirker-2019-stack | https://arxiv.org/pdf/1810.03556v1 | 2326802 | `12b31a62b8e7bd120f7b41f04b3d86de91b4c479c0d75334fa3558509d05e875` | 1, 7, 8 |
| kozlowski-2020-protocol | https://arxiv.org/pdf/2010.02575v1 | 981897 | `cca07775e306fdfc07381e9fd203c743b23d466b11d18bfde0c46395b98818b5` | 1, 5-7 |
| pompili-2022-stack | https://arxiv.org/pdf/2111.11332v2 | 4251108 | `fdf4d0190902a85dbfeff5e25e84f5e365e25ab7792b6814c1bd3f2f8955f85c` | 1, 2, 7, 8, 15, 16 |
| delledonne-2025-qnodeos | https://arxiv.org/pdf/2407.18306v1 | 5306989 | `9dc7dc45ed6fefc188f7e173a49495c2be0e941633a9ac6aae85a17601f7c970` | 1-3 |

**Not checked:** journal versions; a full search for lab runs of network layer protocols (one web search on 2026-12-24 found none, and the page says nothing either way); screen readers (#587). Dates are the stamps on the first arXiv versions; for Pirker and Dur the stamp of v1.

**Join:** quantum-internet, repeaters and entanglement-swapping could link `/learn/network-stack/`.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#287](https://github.com/alinademi/quantum-computing-central/issues/287).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
