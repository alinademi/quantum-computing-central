# cryogenics: lesson build (#193)

[Issue #193](https://github.com/alinademi/quantum-algos/issues/193). Writer evidence for a new lesson. Audited 2026-12-24 at commit f9eaca6b3c24f0cc06e22801019d487f3aa68b49. Line numbers refer to `src/content/stops/cryogenics.mdx` at that commit. Model `src/lib/sims/cryogenics.ts`, tests `cryogenics.test.ts`.

**Scope:** how a dilution refrigerator reaches about 10 mK, why it needs helium-3, and the heat budget of wires. **Needs:** superconducting (built). Control electronics and helium-3 supply are planned lessons and are left to them.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cr-01 | Helium-3 crossing into the helium-4 rich layer takes up heat; it is pumped round; closed loop (3, 5-6, 30) | Source fact | SOURCE-VERIFIED | D'Andrea p.95-96 | A PhD thesis, said on the page |
| cr-02 | Swimming pool picture, floors, spoon; the picture's limit (16-22) | Teaching picture | SOURCE-VERIFIED | D'Andrea p.95 compares it with evaporation; Krinner p.4 | none |
| cr-03 | A 5 GHz photon matches about 0.24 K; about 4 in 100 billion thermal photons at 0.01 K (28) | Calculation | PROVEN | P1; tests | none |
| cr-04 | Aluminium is used in these chips and superconducts below about 1.2 K (28) | Source fact | SOURCE-VERIFIED | Kjaergaard p.3; Wan p.11 (bulk, about 1.21 K) | Wan is a preprint |
| cr-05 | The chip sits near 10 mK, for quiet more than for superconducting (28) | Source fact and inference | PROVEN | Kjaergaard p.4; cr-03 and cr-04 | none |
| cr-06 | Two layers; about 6.5% helium-3 stays near absolute zero; the still (30) | Source fact | SOURCE-VERIFIED | D'Andrea p.95 | none |
| cr-07 | Cooling power of one fridge at five temperatures (32-38) | Specification | SOURCE-VERIFIED | Krinner p.5, Table 1 | One fridge, said. The caption says specifications; Fig. 10 (p.25) calls them measured |
| cr-08 | A few tens of µW at 10 to 20 mK, about 1 mW near 100 mK (40) | Source fact | SOURCE-VERIFIED | Kawabata p.2 | Preprint, marked |
| cr-09 | Cables conduct heat; signal power turns into heat (42) | Source fact | SOURCE-VERIFIED | Krinner p.3-4 | none |
| cr-10 | Heat taken up is flow times enthalpy difference (48) | Theorem | SOURCE-VERIFIED | Melhuish p.1, Eq. 1 | none |
| cr-11 | Q = n(95 T^2 - 11 Tin^2), and 84 n T^2 when Tin = T (50-54) | Approximation | SOURCE-VERIFIED | D'Andrea p.96, Eqs. 5.9 and 5.10 | Cited, not derived; thesis |
| cr-12 | Quarter at half the temperature; 20 µW and 6.3 µW (56) | Calculation | PROVEN | P2; tests | none |
| cr-13 | Photon number formula; at least 60 dB at 6 GHz (58) | Theorem | SOURCE-VERIFIED | Krinner p.6 Eq. 2 and p.7; tests | none |
| cr-14 | 50 qubits, 124 lines, about 30% of two floors, 14 mK (60) | Prediction from measurements | SOURCE-VERIFIED | Krinner p.25 | Their setup only, said |
| cr-15 | Guess answer and lab values (lab) | Calculation | PROVEN | P2; tests | none |

## Proofs

**P1.** E = hf = kT gives T = hf/k = 0.23996 K at f = 5 GHz. h and k have exact SI values. The mean thermal photon number is 1/(e^(hf/kT) - 1); at 0.01 K this is 1/(e^23.996 - 1) = 3.8e-11.

**P2.** With Tin = T, 95 T^2 - 11 T^2 = 84 T^2. So at fixed flow Q(T/2) = Q(T)/4, and Q = L gives T = sqrt(L/(84 n)). At n = 600 µmol/s: Q(20 mK) = 20.16 µW; with Tin = 50 mK, Q = 6.3 µW.

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| krinner-2019-cryogenic | https://arxiv.org/pdf/1806.07862v1 | v1 | 200, 5210672 | `d0706dc8e4bf5fa35f74c1d3c385b45931bbd7d2412599f1af777898e84bce80` | arXiv identifier and title page | PDF pages 1-7, 22, 25, 26 |
| kjaergaard-2020-superconducting | https://arxiv.org/pdf/1905.13641v3 | v3 | 200, 4327899 | `26ab3c0bf7e27105e30b4b34547ff01b4a0ff6f5654272981607539b528d99f3` | arXiv identifier and title page | PDF pages 3, 4 |
| dandrea-2019-cryoac | https://arxiv.org/pdf/1904.03307v1 | v1 | 200, 14700306 | `208cc1d35b3c5a606b4cf23863cc7212facdfb6faf7769e6ceb52d02b033aaee` | arXiv identifier and title page | PDF pages 93-96 |
| melhuish-2013-dilution | https://arxiv.org/pdf/1212.2085v2 | v2 | 200, 1375868 | `308172d0a40a790e585d7919aeb6ec5542e24ea7a25fbf684a09d635b7ce262a` | arXiv identifier; Crossref title, authors, journal | Pages 1, 2 |
| wan-2026-aluminum | https://arxiv.org/pdf/2602.17249v1 | v1 | 200, 5746100 | `5d91c5cc3dbbf6a55a29f0c0840ab3d3b52cc57aa5073c9138241a7cdf819193` | Title on page 1; arXiv record | PDF pages 1, 4, 11 |
| kawabata-2026-cryoelectronics | https://arxiv.org/pdf/2601.03922v2 | v2, 3 May 2026 | 200, 1198272 | `5edb1a4f7426ffe2d014414ce896d3cec749b587ca6525d2c705e9df1a7f006e` | arXiv identifier and title page | Pages 1, 2 |

**Not checked:** journal versions against the preprints; errata; the reference behind the thesis's Eqs. 5.9 and 5.10. Why evaporating helium-4 alone stops near 1 K is not said, for lack of a source read.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#193](https://github.com/alinademi/quantum-algos/issues/193).
