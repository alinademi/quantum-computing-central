# history: lesson build (#165)

[Issue #165](https://github.com/alinademi/quantum-algos/issues/165). Writer evidence for a new lesson. Audited 2026-12-24 at commit aa4c0cb9d9132ee2e15c82ef589d63f09306fd34. Line numbers refer to `src/content/stops/history.mdx` at that commit. Sim `src/lib/sims/history.ts`, tests `history.test.ts`.

**Scope:** from Feynman's 1981 idea and Shor's 1994 algorithm to first chips, cloud access and error correction. **Needs:** qubit (built).

**Model:** a short dated list, each step an idea, a proof or theory, an experiment or a claim; the only calculation is a difference of publication years.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hi-01 | Idea, proof, experiment and claim are different kinds (3, 18, 32) | Definition | PROVEN | Definitions on the page, used consistently in the lab (tests) | none |
| hi-02 | Manin 1980: a theory of quantum automata is needed; state space grows far faster (20, 34, 56) | Historical | SOURCE-VERIFIED | His 1999 talk, appendix, PDF pp. 25-26 | 1980 Russian book not read; the author's own English passage |
| hi-03 | Benioff 1980: a quantum model of a computer, mainly about losing no energy (36, 56) | Historical, as reported | SOURCE-VERIFIED | Preskill, PDF p. 4; Manin's bibliography; Crossref date May 1980 | **Benioff's body unread** (Springer 503, ResearchGate 403, not retried). The page says "as reported" |
| hi-04 | Feynman: May 1981 talk, printed 1982, proposes quantum computers to simulate quantum systems (20, 34, 56) | Historical, as reported | SOURCE-VERIFIED | Preskill, PDF p. 3; Crossref date June 1982 | **Feynman's body not used as evidence**: the only free copy found is a course-site copy (owner decision, #504) |
| hi-05 | Deutsch 1985: universal quantum computer (3, 6, 36, 56) | Historical | SOURCE-VERIFIED | Author's copy, abstract | none |
| hi-06 | Shor 1994: factoring in polynomial steps; short version 1994, journal 1997 (21, 38, 58) | Theorem, historical | SOURCE-VERIFIED | Shor, abstract and footnote; [shor audit](shor.md) | none |
| hi-07 | Shor 1995: nine qubits protect one against any one-qubit error (46, 58) | Theorem, as reported | SOURCE-VERIFIED | Gottesman §2.1; APS abstract page (received 17 May 1995) | **Shor 1995 body unread** (paid). The page says "as reported" |
| hi-08 | Threshold theorem, its model and cost; estimate 10^-6; KLZ independently (58) | Theorem, reported | SOURCE-VERIFIED | Aharonov and Ben-Or, pp. 1 and 4 | Kitaev's work not read, so not named |
| hi-09 | 1995 gate on one trapped ion; their "first" (40, 60) | Experiment, their claim | SOURCE-VERIFIED | Monroe and others, p. 1 | none |
| hi-10 | 1998: two NMR runs; Jones and Mosca's "first" (40) | Experiment, their claim | SOURCE-VERIFIED | Chuang and others; Jones and Mosca, p. 1 | none |
| hi-11 | 1999 one superconducting qubit; 2009 two-qubit processor with two algorithms (22, 40) | Experiment | SOURCE-VERIFIED | Nakamura and others; DiCarlo and others, p. 1 | none |
| hi-12 | 2001: 15 factored with seven nuclear spins; a simple case with a shortened circuit; 7 years (42, 60) | Experiment; calculation | SOURCE-VERIFIED; PROVEN | Vandersypen and others, pp. 2, 3, 7, 8; 2001 - 1994 = 7 | none |
| hi-13 | Bristol 2013 and IBM 4 May 2016, each in its own words (23, 44) | Historical, their claims | SOURCE-VERIFIED | Both releases | No verdict on who was first |
| hi-14 | 1998 error correction with nuclear spins (46) | Experiment | SOURCE-VERIFIED | Cory and others, p. 1 | none |
| hi-15 | 2024 memory below threshold: distance 7, 101 qubits, 0.143%, factor 2.14; 10^-10 (24, 46, 60) | Experiment | SOURCE-VERIFIED | Google Quantum AI, p. 1 | arXiv copy; Nature version not read |
| hi-16 | 2019 "quantum supremacy" title; a reply estimating 2.5 days, not run (48, 62) | Claim and reply | SOURCE-VERIFIED | Supplement title; Pednault and others, p. 1 | Nature article not read; preprint said so |
| hi-17 | Myth: Feynman did not invent it alone (5-6) | Statement | PROVEN | Follows from hi-02, hi-03, hi-05 | none |
| hi-18 | Lab rows, gaps, Guess, badge, not-shown list (68-70) | Model output | PROVEN | history.test.ts against years typed from publisher records | none |
| hi-19 | Kid picture and its break (16-26) | Picture | PROVEN | Plain-word form of hi-01 to hi-15 | none |
| hi-20 | Years agree with the site timeline where both list a source (64) | Consistency | PROVEN | Test reads `src/lib/timeline.ts` | No year differs |

## Proofs

The only calculations are differences of publication years: factoring 2001 - 1994 = 7; machine 1995 - 1980 = 15; error correction 1998 - 1995 = 3. No theorem is proved on this page; theorems are stated as their sources state them, and earlier lesson audits cover the textbook ones ([shor](shor.md), [shor-code](shor-code.md)).

Publication years come from the publishers' records (Crossref, 2026-12-24) for the journal papers, from the FOCS footnote for Shor 1994, from the preprint for Aharonov and Ben-Or (STOC version 1997; the timeline also uses 1996).

## What goes out of date

The 2024 error correction numbers and "below threshold" results: newer ones will follow. All service and history statements are dated.

## Source errors and errata

- Manin's bibliography gives 1980 for Benioff's Physical Review Letters paper; that paper is from 1982. The page does not use it.
- Errata search: not run for the historical papers.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| preskill-2021-forty | https://arxiv.org/pdf/2106.10522v3 | arXiv v3 | 558756 | `5de7995c308b6b762309d7171dd8040b772e4d9aa1bf7efd3fdfbd47393db105` | Title and author in the body | Sections 1.1-1.3, PDF pp. 3-5 |
| manin-1999-computing | https://arxiv.org/pdf/quant-ph/9903008v1 | arXiv v1 | 243117 | `dfd911cfc25fc3eeef796b8e89ee20f68116095cebff502f3d5d6209a65644bc` | Title and author in the body | Appendix and bibliography, PDF pp. 25-27 |
| deutsch-1985-universal (author copy) | https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf | 1999 typeset copy | 200676 | `18b422fdcbfa29098c65ecbe90797883d38ba8b065064b0234cbae0f48c26e43` | Author's own site; journal line, pages and received date in the body | Abstract, PDF p. 1 |
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2 | arXiv v2 | 315663 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | Title and author in the body | Abstract and footnote, PDF p. 1 |
| shor-1995-memory (abstract page only) | https://journals.aps.org/pra/abstract/10.1103/PhysRevA.52.R2493 | publisher page | 80085 | `0615a4409df1edac3bba072b968891db06b69bbf1532bfce494484deb6520661` | APS record | Received and published dates; body unread |
| gottesman-2009-intro | https://arxiv.org/pdf/0904.2557v1 | arXiv v1 | 513193 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | Title and author in the body | Section 2.1, PDF p. 2; reference 43, PDF p. 45 |
| aharonov-1996-threshold | https://arxiv.org/pdf/quant-ph/9611025v2 | arXiv v2 | 257845 | `3588fba3cd955931381eca0b7b5c5917a8065a767039462f8214fb2a71db7761` | Title and authors in the body | Abstract, p. 1; model and related work, p. 4 |
| monroe-1995-gate | https://tf.nist.gov/general/pdf/140.pdf | journal pages, NIST copy | 171530 | `8048326ecce27219fb4452eb359e56b129c48b635f2c7a1772f2fc1692441e4f` | Journal header in the body; Crossref | PDF p. 1 |
| chuang-1998-algorithm | https://arxiv.org/pdf/quant-ph/9801037v2 | arXiv v2 | 340085 | `ae6ce3a7ab15f44185613cbbaf63c8afe5dc55405f703b5ddc66a6495430c367` | Title and authors in the body; Crossref | PDF p. 1 |
| jones-1998-deutsch | https://arxiv.org/pdf/quant-ph/9801027v2 | arXiv v2 | 194471 | `f08a1323bee51ba54245b8ad0aae7548226c92a5a6b0e6580adaf25e4d9d215c` | Title and authors in the body; Crossref | Abstract, PDF p. 1 |
| nakamura-1999-coherent | https://arxiv.org/pdf/cond-mat/9904003v1 | arXiv v1 | 115218 | `eef42e2cb2d0b2cc07d27990de151f25fdd0058d70786f30ad0617545de2cbd1` | Title and authors in the body; Crossref | PDF p. 1 |
| dicarlo-2009-processor | https://arxiv.org/pdf/0903.2030v2 | arXiv v2 | 1972160 | `44fef674c304a3e80ed2e7ee93f5d66a87903c90921b0d0957397683fd978d9c` | Title and authors in the body; Crossref | PDF p. 1 |
| vandersypen-2001-shor | https://arxiv.org/pdf/quant-ph/0112176v1 | arXiv v1 | 517856 | `4816cfcc0a41cb70980698ed796cf06669484633fdb94f85915ee62086fc46e2` | Title and authors in the body; Crossref | PDF pp. 2, 3, 7, 8 |
| cory-1998-correction | https://arxiv.org/pdf/quant-ph/9802018v1 | arXiv v1 | 131282 | `c2c8d36b8a479968487df072e25490d6a193c66b4a9cc50d7de8a58de0083cb7` | Title and authors in the body; Crossref | Abstract, PDF p. 1 |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | arXiv v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | Title in the body; Crossref | Abstract and introduction, PDF p. 1 |
| arute-2019-sycamore (supplement) | https://arxiv.org/pdf/1910.11333v2 | arXiv v2 | 8347960 | `c9872c1e058ddea06bbd55e9c86d5a515a7bd3aa14246c7a7c71a9689bf4f798` | Title in the body | Title, PDF p. 1; the Nature article was not read |
| pednault-2019-sycamore | https://arxiv.org/pdf/1910.09534v2 | arXiv v2 | 872025 | `1e173f6301fab652424a5b10c733aa336e0fbe41b91ef99a26dd35a86e2de1dc` | Title, authors and affiliation in the body | Abstract, PDF p. 1 |
| bristol-2013-qcloud | https://www.bristol.ac.uk/news/2013/9720.html | release of 6 September 2013 | 77535 | `8fbf233dd6a28c89e7239a51c12019011258c906e15314a4cfdbb6404d5d4bc5` | University news page | Whole release |
| ibm-2016-cloud | https://uk.newsroom.ibm.com/2016-May-04-IBM-Makes-Quantum-Computing-Available-on-IBM-Cloud-to-Accelerate-Innovation | release of 4 May 2016 | 52439 | `d389f70075c6d41758057fafaa37a477ac747631cea6430f1688d6cfa08d0ecb` | IBM's newsroom | Opening; five-qubit paragraph |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#165](https://github.com/alinademi/quantum-algos/issues/165).
