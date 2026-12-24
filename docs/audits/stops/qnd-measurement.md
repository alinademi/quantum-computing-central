# qnd-measurement: lesson build (#192)

[Issue #192](https://github.com/alinademi/quantum-algos/issues/192). Writer evidence for a new lesson. Audited 2026-12-24 at commit bf56c4d637896152be80be25777a61cd800c7cf6. Line numbers refer to `src/content/stops/qnd-measurement.mdx` at that commit. Model `src/lib/sims/qnd-measurement.ts`, tests `qnd-measurement.test.ts`.

**Scope:** what measuring changes, what a QND measurement keeps, and the trade-off for one qubit. **Needs:** measurement, quantum-sensing (both built). Readout of superconducting qubits is in the readout lesson and is linked.

The curriculum scope line was changed to match the lesson: it had said that every measurement kicks the system, but an ideal look does not change a state that already has a sure answer.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qn-01 | A QND measurement keeps the measured quantity, so a second sharp look finds the same value; it can still change the state (3, 30) | Source fact | SOURCE-VERIFIED | Clerk p.9-10; P1 | none |
| qn-02 | A non-fitting quantity is disturbed; an ideal look leaves a sure state alone (5-6, 28) | Theorem | PROVEN | P2; tests; Clerk p.9 | none |
| qn-03 | Two-question picture and its limit (16-22) | Teaching picture | PROVEN | P2 at g = 1; the limit is said | none |
| qn-04 | Right with chance (1+g)/2; X multiplied by sqrt(1 - g^2) when the result is not read; 90% and 60% at g = 0.8 (32-34, 52-56) | Theorem | PROVEN | P2; tests | Ideal meter |
| qn-05 | 80%, 98%, 13% and 74% (36) | Calculation | PROVEN | P3; tests list every history for small cases | Our model |
| qn-06 | Photons counted without absorbing them (40) | Experiment | SOURCE-VERIFIED | Guerlin p.1 | none |
| qn-07 | 99.94% fidelity by repeated readout through a helper ion (41) | Experiment | SOURCE-VERIFIED | Hume p.1 | Their fidelity, not called QNDness |
| qn-08 | Superconducting readout is designed to be close to QND (42) | Link to a built lesson | SOURCE-VERIFIED | readout lesson and its record | none |
| qn-09 | Commuting with system and coupling is sufficient; Clerk words the definition differently (48) | Theorem | PROVEN | P1; Clerk p.10 | Said to be sufficient, not the only wording |
| qn-10 | A real meter can destroy more; measurement rate at most dephasing rate for the meters Clerk treats (58) | Theorem | SOURCE-VERIFIED | Clerk p.15 Eq. 3.35 and p.24 | none |
| qn-11 | Flips change Z and leave X alone (60) | Model fact | PROVEN | P3; tests | Our model |
| qn-12 | Four readout settings: fidelity above 99.5%, leakage 0.12% to 7.76% (64) | Experiment | SOURCE-VERIFIED | Hazra p.1 | none |
| qn-13 | 99.931 ± 0.003% with 1 - Q = wrong reading + state change (65) | Experiment | SOURCE-VERIFIED | Kurilovich p.1 and p.4 Eq. 1 | Preprint, marked |
| qn-14 | Spin-flip 0.004(4) one trap, 0.012(3) array (66) | Experiment | SOURCE-VERIFIED | Huie p.1 | none |
| qn-15 | Guess answer and lab values (lab) | Calculation | PROVEN | P2, P3; tests | none |

## Proofs

**P1.** Let H = H_S + H_meter + H_int. A acts on the system only, so [H_meter, A] = 0. If [H_S, A] = 0 and [H_int, A] = 0 and A has no time dependence of its own, then dA/dt = (i/hbar)[H, A] = 0.

**P2.** K_+ = diag(a, b) and K_- = diag(b, a) with a^2 = (1+g)/2, b^2 = (1-g)/2. Then K_+^2 + K_-^2 = I. On state 0 the result + has chance a^2 and the state stays 0. Summed over results, the diagonal of rho is kept and the off-diagonal is multiplied by 2ab = sqrt(1 - g^2). n independent looks give (1 - g^2)^(n/2).

**P3.** The looks are diagonal in Z, so for the Z record the qubit is in one Z value at each look. With independent looks and flips only between them, the count of right answers follows the recursion in `majority`. A bit flip rho -> X rho X leaves tr(X rho) unchanged.

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| clerk-2010-noise | https://arxiv.org/pdf/0810.4729v2 | v2 | 200, 1576297 | `1cce1492df1940404923b55ff20a01d862d611d8f25f5f47b73e93d0abf0583d` | arXiv identifier and title page | PDF pages 9, 10, 15, 24 |
| guerlin-2007-collapse | https://arxiv.org/pdf/0707.3880v1 | v1 | 200, 483375 | `7b21238c783fcadfc18efd5e5e31b16803357ff2364b302df5532c2369f4a8f4` | Title and authors on page 1; arXiv record | PDF pages 1-5 |
| hume-2007-repetitive | https://arxiv.org/pdf/0705.1870v2 | v2 | 200, 151971 | `922a5f9daa9f9c3d15ecd81f3ce7b46ef0cfcdd87033b9c05660fef760da88e7` | arXiv identifier; Crossref 10.1103/PhysRevLett.99.120502 | Page 1 |
| hazra-2025-readout | https://arxiv.org/pdf/2407.10934v2 | v2 | 200, 10502543 | `d499bbca55404603d592033bfa75968a912fb7773c921b183da71e29bcc64815` | arXiv identifier; arXiv record gives the journal DOI | Pages 1, 2, 17 |
| kurilovich-2025-readout | https://arxiv.org/pdf/2501.09161v2 | v2, 12 November 2026 | 200, 13075646 | `7ffcd8bde2aa806ad9857c55fcf962b5a9ae637713ab3f2643072d54efb73eb2` | arXiv identifier and title page; no journal record found at Crossref | Pages 1-4 |
| huie-2023-readout | https://arxiv.org/pdf/2305.02926v4 | v4 | 200, 5535145 | `fe0da537869d2ad5376ae289cffcf39784df03b92a56bfd4940ba538ee269f4c` | arXiv identifier; arXiv record gives the journal DOI | Page 1 |

**Not read:** Braginsky and Khalili 1996 (not free) and Grangier, Levenson and Poizat 1998 (no reachable free copy used). Their DOIs, titles and pages were checked at Crossref. They are in the registry without a link and are not cited.

**Not checked:** journal versions against the preprints; errata.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#192](https://github.com/alinademi/quantum-algos/issues/192).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Lab label only (70): "Exact simulation" to "Math calculation", because not every row the lab prints is a probability. No claim or number changed.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
