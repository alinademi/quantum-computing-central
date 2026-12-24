# trapped-ions: lesson build (#140)

[Issue #140](https://github.com/alinademi/quantum-algos/issues/140). Writer evidence for a new lesson. Audited 2026-12-24 at commit 86f3fa18403418da17d7098ceebf487e74bf2ea8. Line numbers refer to `src/content/stops/trapped-ions.mdx` at that commit. Sim `src/lib/sims/trapped-ions.ts`, tests `trapped-ions.test.ts`.

**Scope:** charged atoms held by electric fields and driven by lasers; long coherence and all-to-all links. **Needs:** qubit (built).

**Model:** equal point ions in a harmonic trap, small motions. Rest positions, motions along the line and across it, and the ratio below which the line bends. No lasers, gates, micromotion, heating or device.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ion-01 | An atom with one electron removed is charged; fields hold such ions away from walls; several line up (16-18) | Physics | SOURCE-VERIFIED | Bruzewicz et al. PDF p. 7; James p. 4 | Writer's plain words |
| ion-02 | Qubit in two states of one ion; lasers or microwaves change it; scattered light reads it (3, 18, 28) | Source statement | SOURCE-VERIFIED | Bruzewicz p. 3 | none |
| ion-03 | Paul traps use an oscillating field; hours, days or months in some cases (30) | Source statement | SOURCE-VERIFIED | Bruzewicz p. 7 | "In some cases" kept |
| ion-04 | N ions share 3N motions (32) | Source statement | SOURCE-VERIFIED | Bruzewicz p. 13 | none |
| ion-05 | Cirac and Zoller 1995 described the use of a shared motion; it acts as a bus (32) | History | SOURCE-VERIFIED in a review | Steane pp. 9-10 | The 1995 paper was not opened (no free copy found on arXiv) and is not linked |
| ion-06 | Every ion takes part in the slowest motion, so any two in a chain can be linked; fully connected (32) | Source statement and reasoning | SOURCE-VERIFIED | James p. 24 (equal components); Bruzewicz p. 26 | none |
| ion-07 | An experiment followed one ion's state for up to 16 minutes (34) | Experiment | SOURCE-VERIFIED | Wang et al. p. 3 | The longer figure is a fit, see ion-13 |
| ion-08 | Two ions: 1 MHz and about 1.73 MHz; 3.45 micrometres apart with ytterbium-171 (36) | Arithmetic | PROVEN | James eq. 2.4 (p. 4), tables pp. 22 and 24; tests | Labeled our arithmetic |
| ion-09 | Longer chains: gates generally slower, motions harder to tell apart (6, 38) | Review statement | SOURCE-VERIFIED | Bruzewicz p. 27 | Attributed, "generally" kept |
| ion-10 | First two squared frequencies are 1 and 3 (44) | Table and computation | SOURCE-VERIFIED and tested | James pp. 24-25 up to 10; tests up to 20 | none |
| ion-11 | Squared sideways frequencies β² + 1/2 − μ/2; line straight only while all are positive; limits 1 for 2 ions, 4.60 for 10 (46) | Derivation | PROVEN | P1; energy test independent of the matrices | Zhu et al. p. 1 quote a fit, 0.73 N^0.86, and 5.3 for 10 ions; the exact linear limit of this model is 4.60, so the fit is not used |
| ion-12 | At 1.5 times the limit the closest sideways pair differs by about 25% (2 ions) and 0.32% (20); at fixed ratio the top two do not move closer (48) | Arithmetic | PROVEN | P2; tests | The 1.5 is our choice and is said so |
| ion-13 | 5487 ± 668 s for superposition states, fitted to data measured up to 16 minutes (54) | Experiment | SOURCE-VERIFIED | Wang et al. p. 3 | Both in one sentence |
| ion-14 | One-qubit error 1.5 × 10⁻⁷ per gate of the benchmark, one calcium ion, microwaves (55) | Experiment | SOURCE-VERIFIED | Smith et al. p. 1 | none |
| ion-15 | Two-qubit error estimated 8.4 × 10⁻⁵, two ions, preparation and readout errors taken as negligible in the fit (56) | Preprint | SOURCE-VERIFIED (not peer checked) | Hughes et al. pp. 1 and 7 | "preprint", dated, "estimated" |
| ion-16 | Helios: 98 qubits, 2.5 × 10⁻⁵ and 7.9 × 10⁻⁴ over operation zones; all-to-all by moving ions; two-qubit gates in 4 of 8 zones (50, 57) | Preprint | SOURCE-VERIFIED (not peer checked) | Ransford et al. pp. 1, 5 | Said of this one machine only |
| ion-17 | Real traps have micromotion and electric noise that heats the motion (59) | Source statement | SOURCE-VERIFIED | Bruzewicz p. 7 (micromotion) and p. 14 (heating by electric-field noise) | none |
| ion-18 | Lab: 2 to 20 ions, ratio 1 to 50, one motion; "Math calculation" (63-65) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. Sideways motions and the line limit.** Zhu, Monroe and Duan eq. 1 (p. 1): with frequencies in units of the lengthwise one, the matrix for direction ξ has diagonal β_ξ² + Σ a_ξ/|u_j − u_p|³ and off-diagonal −a_ξ/|u_j − u_n|³, with a = −1 sideways and a = 2 lengthwise. Write L for the matrix with diagonal Σ 1/|u_j − u_p|³ and off-diagonal −1/|u_j − u_n|³. Then A = 1 + 2L lengthwise and B = β² − L sideways, so B = β² + 1/2 − A/2. They share eigenvectors, and B has eigenvalues β² + 1/2 − μ/2. A straight line is a minimum of the energy only while all are positive, that is β² > (μ_max − 1)/2. For 2 ions μ_max = 3, so β > 1. The tests also push the ions sideways and compare the total energy, without these matrices.

**P2. The top two sideways motions.** μ = 1 and 3 give β and √(β² − 1) for every N, so their difference over β is 1 − √(1 − 1/β²), independent of N at fixed β. At 1.5 times the limit, N = 2: β = 1.5, 1 − √(1 − 1/2.25) = 0.255. N = 20: β = 12.61, and the same formula gives 0.0032.

## Search for newer results

The lesson's numbers are "the best we found as of 24 December 2026". arXiv title and abstract searches that day: trapped-ion two-qubit fidelity (2025 to 2026), single-qubit gate error (2024 to 2026), coherence time of seconds or hours (2020 to 2026), trapped-ion computers with 98 or more qubits (2025 to 2026). Company announcements without a paper and journals not on arXiv are not covered. So the search cannot show that nothing better exists.

## Reported theorems

None used.

## Source errors and errata

Crossref listed no correction on 2026-12-24 for Wang et al., James, Steane, Zhu et al., Smith et al. or Bruzewicz et al. Hughes et al. and Ransford et al. are preprints. Journal texts were not compared with the arXiv versions.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| bruzewicz-2019-ions | https://arxiv.org/pdf/1904.04178v1 | arXiv v1 | 200, 7884880 | `120774f31a9ca8d6b0644ba7097d5e5ec40707dcdcf27b661825324fe2f60607` | Title and authors | PDF pp. 3, 7, 13-14, 26-27 |
| james-1998-ions | https://arxiv.org/pdf/quant-ph/9702053v1 | arXiv v1 | 200, 208268 | `cd438d67e90aa6ef92b036e7c9342258fc700de1847b9c5d64076e4a3480a0df` | Title and author | PDF pp. 4, 22, 24-25 |
| zhu-2006-transverse | https://arxiv.org/pdf/quant-ph/0601159v1 | arXiv v1 | 200, 199077 | `ea265f733656ae6218a00eb90eb3ac079d11bf21c4f4b868181bdb2095bc85b8` | Title and authors | PDF pp. 1-2 |
| steane-1997-ion | https://arxiv.org/pdf/quant-ph/9608011v2 | arXiv v2 | 200, 417337 | `022c4b1ec849b728fb85a95306f9429df18fa9bf8b410e1f915a33828765fb56` | Title and author | PDF pp. 9-10 |
| wang-2021-coherence | https://arxiv.org/pdf/2008.00251v1 | arXiv v1 | 200, 1386402 | `8ca35c7847ca2db6a201558a07af39fd3f637416df774e373ab05d27d52d615d` | Title and authors | PDF pp. 1-3 |
| smith-2025-gates | https://arxiv.org/pdf/2412.04421v3 | arXiv v3 | 200, 1188770 | `a88ec5f0a0b16aa90acfbada73dd9e0c50cc43f57a762840b7518751d961c554` | Title and authors | PDF p. 1 |
| hughes-2025-smooth | https://arxiv.org/pdf/2510.17286v1 | arXiv v1 | 200, 1142187 | `ad655c3efcd3866090069b254561aa81ed1c9b2e99620bf0c724d2159577a07c` | Title and authors | PDF pp. 1, 6-7 |
| ransford-2025-helios | https://arxiv.org/pdf/2511.05465v1 | arXiv v1 | 200, 4014095 | `7c28ed055a1ef74a5799779d2863dc0a9f2f08255df7b4695663e8e62dcc4117` | Title and authors | PDF pp. 1, 5, 7 |

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#140](https://github.com/alinademi/quantum-algos/issues/140).
