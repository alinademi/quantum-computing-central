# shot-noise-limit: lesson build (#188)

[Issue #188](https://github.com/alinademi/quantum-algos/issues/188). Writer evidence for a new lesson. Audited 2026-12-24 at commit e76512188b6da1ecbfc97899af9da63627f43f5f. Line numbers refer to `src/content/stops/shot-noise-limit.mdx` at that commit. Model `src/lib/sims/shot-noise-limit.ts`, tests `shot-noise-limit.test.ts`.

**Scope:** why the error of N independent probes shrinks like 1 over sqrt N, what that assumes, and where it stops. **Needs:** measurement, quantum-sensing (both built). The spread of a finite number of shots is in the shots lesson; entangled probes and their noise are in quantum-sensing; both are linked. heisenberg-limit is planned, so it is not linked from the text.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sn-01 | With N independent probes the error shrinks like 1 over sqrt N (2-3, 28) | Theorem | SOURCE-VERIFIED | Giovannetti 2004 p.3-4; P1 | none |
| sn-02 | Noise shared by all probes does not average out (5-6, 18-20, 32, 34) | Model fact | PROVEN | P2; tests | none |
| sn-03 | Jar and wrong clock picture (16-22) | Teaching picture | PROVEN | Follows from P1 and P2; the picture's limit is said | none |
| sn-04 | Called the standard quantum limit; in optics also shot noise; comes from random single answers (30) | Source fact | SOURCE-VERIFIED | Giovannetti 2011 p.1 and footnote 1; Degen p.32 (projection noise) | none |
| sn-05 | 0.141 and 0.100 rad at 0.1 rad jitter; 0.0141 after 100 runs (34) | Calculation | PROVEN | P2; tests | Our model |
| sn-06 | Not a law of nature; entangled probes can do better, up to 1/N without noise (36) | Theorem | SOURCE-VERIFIED | Giovannetti 2004 p.3-4 ("not fundamental") | Noise is left to quantum-sensing |
| sn-07 | Real ensembles sometimes miss 1 over sqrt N because they need a steadier instrument (38) | Source fact | SOURCE-VERIFIED | Degen Section IX.A, p.32 | none |
| sn-08 | Derivation with its assumptions (44-54) | Theorem | PROVEN | P1; tests | none |
| sn-09 | Quantum Cramer-Rao bound for N copies, any measurement, locally unbiased estimator; F = 1 here; going beyond needs entanglement (56) | Theorem | SOURCE-VERIFIED | Degen Eqs. 51 to 56, p.18-19; P3 | none |
| sn-10 | Jitter formula, floor, average over R runs (58-62) | Calculation | PROVEN | P2; tests list every result for small N | Said to be our model |
| sn-11 | Correlated atoms can give larger or smaller noise (64) | Source fact | SOURCE-VERIFIED | Itano Section II.B, p.3559 (PDF p.6) | none |
| sn-12 | Guess answer and lab values (lab) | Calculation | PROVEN | P2; tests | none |

## Proofs

**P1.** Each x_i is 0 or 1 with chance p = (1 + sin phi)/2, so Var x_i = p(1 - p) = cos^2(phi)/4. For independent x_i the covariances are zero and Var of the mean is cos^2(phi)/(4N). The slope of p is cos(phi)/2. Where it is not zero, the straight-line error is sqrt(Var)/|slope| = 1/sqrt(N).

**P2.** Let theta be N(0, s^2), shared in a run, and phi = 0. E sin(theta) = 0 and E sin^2(theta) = (1 - e^(-2s^2))/2. So the mean share is (1 + e^(-s^2/2) sin phi)/2 with slope e^(-s^2/2)/2 at 0. By the law of total variance, Var share = V + (1/4 - V)/N, where V = Var p(theta) = (1 - e^(-2s^2))/8 and E p(1 - p) = 1/4 - V. Dividing by the squared slope gives 4 e^(s^2) (V (1 - 1/N) + 1/(4N)) = sinh(s^2) + cosh(s^2)/N. Runs are independent, so the mean of R runs has variance divided by R.

**P3.** For (|0> + e^(i phi)|1>)/sqrt 2, F = 4(<psi'|psi'> - |<psi|psi'>|^2) = 4(1/2 - 1/4) = 1.

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| giovannetti-2004-enhanced | https://arxiv.org/pdf/quant-ph/0412078v1 | v1 | 200, 571316 | `ec2cf9a62c956d55010a82f1777b9dbb03179aa6f9ffec48ad1c8f78512038ac` | arXiv identifier and title page | PDF pages 1-4 |
| giovannetti-2011-metrology | https://arxiv.org/pdf/1102.2318v1 | v1 | 200, 302528 | `3ec4542bb8bb73d589dc12fff9bf9ed845ce6d394014eaee79a32651d906016e` | arXiv identifier and title page | Page 1 |
| degen-2017-sensing | https://arxiv.org/pdf/1611.02427v2 | v2 | 200, 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | arXiv identifier and title page | Sections V.A.1, V.D and IX.A |
| itano-1993-projection-noise | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104953 | Phys. Rev. A 47, 3554 (scan) | 200, 1619577 | `c2c8aa81d3ffe9a464b6230e80961a4be01f8a2546a0dc9b6086a5e2f5ec0cfe` | Title page; Crossref title, authors, volume and page | PDF pages 1-7 |

**Not checked:** journal versions against the preprints; errata.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#188](https://github.com/alinademi/quantum-algos/issues/188).
