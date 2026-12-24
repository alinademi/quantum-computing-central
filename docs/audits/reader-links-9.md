# Reader links: where each one opens (ticket 9)

Date: 2026-12-23. Base: `origin/main` at `1fa29eae`. Record: [reader-links-9.jsonl](reader-links-9.jsonl), one line per use.

This shows that a link opens and where the named place is. It does not show that any claim is proved. No claim was checked here.

## Totals

2,158 reader uses, 992 files or pages:

| Where | Uses |
|---|---|
| Learn more rows | 1,383 |
| Lesson links | 725 |
| Word page links | 46 |
| Blog post links | 4 |

| Result in the record | Uses | What it means |
|---|---|---|
| `place` | 1,149 | A numbered section, statement, heading or page text was found. |
| `words` | 188 | The words of the Part are on that page or line. Weaker than `place`. |
| `whole-work` | 776 | The link names no place. The title is on PDF page 1 or 2. |
| `cited-page` | 45 | A lesson link names only the work, with a page. Read by hand: on topic. |

2,030 lines say `by: script`, 128 say `by: hand`. In 24 lines `also` names a second place of the Part that is not on the recorded page (most are a later section or theorem). In four of them the script had said "not found". The places exist, and a hand search gave their pages: Cleve et al. Section 5 on p10 (two lines, the second has Appendix C on p17 as the second place), Broadbent et al. Appendix B on p19, Clerk et al. Appendix B.1 on p56.

## Method

- Bodies: saved by the full replay of ticket 554 on 2026-12-22 and 23, logged out. Pages fetched by hand on 2026-12-23 are marked in the record. Each line has the SHA-256 of the body it was read from.
- PDF text by `pdftotext`, OCR for scanned pages, section numbers by the PDF bookmarks where they exist. HTML by the `#id` or the headings.
- A link without a version shows the version that arXiv served on that date.
- The scripts were working files and are not in the repository.

## Section numbers, checked again

The script could join the heading of one section with the letter or number of the next. It could also take a contents page or a list item. All 273 lines whose Part names a roman or letter section were checked again against the bookmark tree, the headings or the page. 13 were wrong:

- 4 gave readers a wrong section: Vedral et al. (III.A, not II.A), Häner et al. (II.B and II.C, not II.2 and II.3), Laakkonen et al. (the crossover is in IV, not II.C), Clerk et al. (II.B has no II.B.1).
- 8 had a wrong page in the record only: Gisin et al. (2), Scarani et al. (2), Pirandola et al. (2), Childs and Goldstone, Google Quantum AI.
- 1 had a wrong heading text in the record: Wack et al., Quantum volume.

## Failures of the replay

The local replay at `c40ed33a` reported 184 problems.

- 156: the arXiv API did not answer for a versioned link. These are limits of that run. The files themselves were saved and read here.
- Reader links, opened by hand: 10 Error Correction Zoo pages (the right code page; the title rule of the checker fails them), `web2.ph.utexas.edu` and `quantummechanics.ucsd.edu` (TLS check of the checker; curl opened both, HTTP 200), `www.kth.se` (39 MB, over the checker's limit; page 54 is the no-cloning paper).
- Catalogue rows only, no reader link: Benioff 1980, Eckmann 1979, Stinespring 1955 and Choi 1975 answer 403; Uhlmann 1976 does not connect. These are access limits, not wrong links. The other catalogue rows that failed open with HTTP 200.
- Over 32 MB: the arXiv files 2208.10236 (behind two reader links) and 2409.13025 (catalogue row). Both opened by hand, HTTP 200.
- MacKay: the row had an `http` address. Fixed.
- Verstraete and Verschelde: the row linked v2, which has another title. v2 holds parts I and II; v3 is part I, the published paper, with the row's title and the same Lemma 1. The row now links v3. Batch 05 read v2, and its record stays as it is.
- The two new Pell links open at page 3 with Theorem 1.1 and Corollary 1.1 (De Boer and Felderhoff), and with the answer about Biasse and Song (arXiv:2510.02280v2, Section 1).

## Fixed links

| Link | Was | Now |
|---|---|---|
| povm: Watrous, Naimark | page 341, after the statement | page 340 |
| double-slit: Bach et al., Sections 2–3 | page 3, contents and Section 1 | page 4 |
| pell-number-fields row: Biasse and Song | page 1 | page 2, the theorems |
| collision-finding row: Kutin, Section 3 | page 4 | page 5 |
| qtm lesson: Yao, Theorem 3 | page 3, shows Theorem 2 | page 4 |
| graph-queries row and lesson: Furrow, §3.6 | arXiv v1, which has no §3.6 or §2.4 | journal PDF, page 14 |
| error-mitigation lesson: Kim et al. | PubMed Central, which showed a reCAPTCHA page to the checker and to curl (not worked around) | the publisher PDF, open access, opened logged out. The article web page also opened, but `check-ref.py` rejects that address as a possible paywall |
| toffoli row: Shi | Theorem 1 | Theorem 1.1, the arXiv number (the Part text, not the link) |
| quantum-arithmetic row: Vedral et al. | Section II.A | Section III.A (Part text) |
| discrete-log row: Häner et al. | Sections II.2–II.3, tables 1–3 | Sections II.B–II.C, Tables I–III (Part text) |
| jones-polynomial row: Laakkonen et al. | Section II.C for both | Sections II.C and IV (Part text) |
| noise-sources lesson: Clerk et al. | §II.B.1 | §II.B (link text) |

## Limits

- `check-ref.py` did not report the old PubMed Central link for Kim et al., because the reCAPTCHA page has HTTP 200. Other pages like that may pass it too.
- `check-ref.py` does not open word page links or blog post links. They were read here only.
- Some Parts use roman numbers where the linked arXiv copy uses arabic ones (Barenco et al., Farhi et al.). The section is the same; the record notes it.
- A script result can be wrong: it matches numbers and words. Hand reading was done for unplaced uses, weak heading matches and `cited-page` uses, not for all 2,158.
- Compared with `inventory.tsv` at `21f41e12`: of its 1,408 unchecked reader uses, 1,338 are unchanged and have a result, 6 now open another page of the same file, and 64 are no longer linked by that lesson.
- Screen-reader checks: not run, see #587.
