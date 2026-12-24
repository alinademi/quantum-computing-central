# resource-estimation: lesson build (#151)

[Issue #151](https://github.com/alinademi/quantum-computing-central/issues/151). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3c0b0d3d7b813128da9ebd36b4b91f2b7c220911. Line numbers refer to `src/content/stops/resource-estimation.mdx`.

**Scope:** counting logical qubits, T gates and run time for a real task; RSA-2048 estimates fell from 20 million to under 1 million noisy qubits; a 2026 preprint claims under 100,000 qubits with qLDPC codes (not yet reviewed). **Needs:** magic-states, lattice-surgery, shor (built).

**Model (lab):** the surface-code model of Beverland and others for gate-based qubits. Distance, data qubits and run time are computed from its formulas with the logical qubits, time steps and failure budgets of its Table IV. Totals with T factories are copied from Table IV; factories are not modelled.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| resource-estimation-01 | An estimate counts logical qubits, costly gates, physical qubits and run time, under stated assumptions (2, 3, 16, 18, 30) | Definition | SOURCE-VERIFIED | Beverland p. 18, Table IV, and pp. 29-31; Gidney and Ekerå p. 1 | none |
| resource-estimation-02 | RSA-2048: 20 million qubits for 8 hours (2019), under 1 million for under a week (2025), same assumptions: square grid, 0.1% gate error, 1 µs cycle, 10 µs reaction (3, 20, 34, 56, 57, 60) | Published estimate | SOURCE-VERIFIED as estimates | Gidney and Ekerå p. 1; Gidney 2025 p. 1, pp. 18 and 20 | Gidney's "one million" and "a week" are rounded up on purpose (p. 20: 897,864 qubits) |
| resource-estimation-03 | Pinnacle: under 100,000 qubits, about a month, qLDPC codes, links of bounded length, same error rate and cycle, not yet reviewed (20, 34, 58) | Preprint claim | SOURCE-VERIFIED as a claim | Webster pp. 1-2 and Table VI p. 18: 94,000 qubits at a runtime of one month or less | arXiv lists no journal reference. Not reproduced |
| resource-estimation-04 | A Toffoli gate is often built from T gates; Pinnacle counts four (30, 60) | Fact | SOURCE-VERIFIED | Webster p. 18 | none |
| resource-estimation-05 | 2d^2 physical qubits per logical qubit, step time (4 t_gate + 2 t_meas)d, P(d) = 0.03 (p/0.01)^((d+1)/2), a fit (42-48) | Published model | SOURCE-VERIFIED | Beverland Table V, p. 21; Table II, p. 12 | A model, labelled as one |
| resource-estimation-06 | A third of the failure budget goes to logical errors; budgets 1/3, 1 in 100, 1 in 1,000 (48; lab) | Published choice | SOURCE-VERIFIED | Beverland p. 31 and pp. 33-34 | none |
| resource-estimation-07 | d is the smallest odd distance with P(d) Q C <= budget/3; factoring at 0.1% gives 27 (48) | Algebra on the model | PROVEN | P1; tests give the published distance in all 16 gate-based rows | none |
| resource-estimation-08 | Q = 2 Q_alg + ceil(sqrt(8 Q_alg)) + 1 = 25,481 from 12,581 (32, 48) | Published formula | SOURCE-VERIFIED; arithmetic PROVEN | Beverland eq. (D1), p. 29, and p. 34 | none |
| resource-estimation-09 | 1,458 per logical qubit, about 37 million, 1.5 days with 50 ns gates, 6.2 years with 100 µs (32, 36, 48, 54) | Arithmetic on the model | PROVEN | P1; tests; Table IV p. 18 | none |
| resource-estimation-10 | 1.5 x 10^10 T states for factoring, one per T gate (48; lab) | Published count | SOURCE-VERIFIED | Beverland Table IV p. 18 (column M) and p. 34 | The Toffoli count printed on p. 34 is wrong by ten; see errata |
| resource-estimation-11 | 3n + 0.002 n lg n logical qubits and 0.3 n^3 + 0.0005 n^3 lg n Toffolis, before error correction; 6,189 and about 2.6 billion at 2048 (50) | Published fit and arithmetic | SOURCE-VERIFIED; arithmetic PROVEN | Gidney and Ekerå p. 1; P2 | none |
| resource-estimation-12 | Cain: about 102,000 atomic qubits for 97 days, 13,255 for about 27 years, about 11,000 for more than 100 years; 1 ms cycle, high-rate codes, movable atoms, 0.1% error (6, 55) | Preprint claim | SOURCE-VERIFIED as a claim | Cain Fig. 3, p. 6; p. 3 (cycle); pp. 5 and 12 (error rate); P4 | The authors call the fast settings preliminary. Not reproduced |
| resource-estimation-13 | Bitcoin's curve: minutes with under 500,000 qubits, surface code, planar grid, 0.1%, 1 µs, 10 µs (62) | Preprint claim | SOURCE-VERIFIED as a claim | Babbush pp. 1, 8, 9 | Not RSA; kept apart |
| resource-estimation-14 | Myth: no fixed number; the lesson's estimates run from about 11,000 atomic qubits and more than 100 years to 37 million and 1.5 days (5, 6) | Summary of the rows | SOURCE-VERIFIED | Rows 02, 03, 09, 12 | It speaks only of the estimates in the lesson, not all ever published |
| resource-estimation-15 | These are designs that differ in many things at once, so qubit counts alone do not rank them (64) | Reasoning | PROVEN from the rows | The rows differ in circuit, code, links and cycle | none |
| resource-estimation-16 | Lab rows, the published column, its note that three rows do not add up, badge "Resource model" (68-70) | Model output | PROVEN for computed rows; SOURCE-VERIFIED for published ones | Tests run all 16 settings against Table IV | See errata |
| resource-estimation-17 | Guess: about 2 times more physical qubits per logical qubit, for about 10 million times more logical work (lab) | Model output | PROVEN | P3; test | The two runs have different budgets, said in the answer |
| resource-estimation-18 | A large building as the everyday picture, and where it breaks (16, 22) | Analogy | SOURCE-VERIFIED (as an analogy) | No science claim beyond rows 01 and 02 | none |
| resource-estimation-19 | Lab, both spin settings: 2,400,000 T states is copied from the paper; its formula gives 602,000 from the counts it prints; the published totals fit the printed count; which is right is not known (lab) | Published count and arithmetic | SOURCE-VERIFIED for the printed number; 602,000 PROVEN from eq. (D4) | Beverland Table IV p. 18 and p. 33; eq. (D4) p. 30; P5; tests. Totals: the factory numbers of p. 33 for the 50 ns, 0.01% runs, 199 factories of 46.8 µs in 0.55 s (about 2.3 x 10^6 states) and, slowed, 17 in 6.78 s (about 2.5 x 10^6), one state per factory run | The paper does not agree with itself; see errata. The printed count stays, with this note (#638) |

## Proofs

**P1.** Factoring: Q = 25,481, C = 1.2 x 10^10, budget 1/3, so the allowed P(d) is (1/9)/(Q C) = 3.6 x 10^-16. With p = 0.001, P(d) = 0.03 x 10^(-(d+1)/2). d = 27 gives 3 x 10^-16, which fits; d = 25 gives 3 x 10^-15, which does not. So d = 27, 2 x 27^2 = 1,458, and 1,458 x 25,481 = 37,151,298. One step with 50 ns gates and 100 ns measurement is (4 x 50 + 2 x 100) ns x 27 = 10.8 µs, and 1.2 x 10^10 x 10.8 µs = 129,600 s = 1.5 days. With 100 µs for both, a step is 600 µs x 27 = 16.2 ms and the run is 1.944 x 10^8 s = 6.16 years.

**P2.** lg 2048 = 11. 3 x 2048 + 0.002 x 2048 x 11 = 6,144 + 45.1 = 6,189. 0.3 x 2048^3 = 2.577 x 10^9 and 0.0005 x 2048^3 x 11 = 4.7 x 10^7, together 2.62 x 10^9.

**P3.** At p = 0.001 the spin run has Q C = 230 x 1.5 x 10^5 and budget 0.001, which gives d = 19 (722 per logical qubit). Factoring gives d = 27 (1,458). 1,458/722 = 2.02. The work ratio is (25,481 x 1.2 x 10^10)/(230 x 1.5 x 10^5) = 8.9 x 10^6.

**P4.** 4.3 x 10^4 days / 365.25 = 118 years. 1.0 x 10^4 days / 365.25 = 27 years.

**P5.** Eq. (D4), p. 30: T states = k M_R + 4 M_Tof + M_T with k = ceil(0.53 lg(M_R / eps_syn) + 5.3). For the spin run M_R = 30,100, M_Tof = M_T = 0 and eps_syn = 0.001/3 (p. 31: each part at most a third). lg(30,100 / 0.000333) = 26.43, so k = ceil(19.31) = 20 and the count is 20 x 30,100 = 602,000. The printed 2.4 x 10^6 is 4 times that. Eq. (D3) with the printed 1,400,000 measurements and D_R = 501 gives 1,400,000 + 30,100 + 20 x 501 = 1,440,120 steps, against the printed 1.5 x 10^5.

## Source errors and errata

- Beverland v1, p. 34: "MTof = 3.73 x 10^10" cannot be right. The same paragraph gives C_min = 1.23 x 10^10 and M = 1.49 x 10^10 T states, which fit 3.73 x 10^9. Checked on the page image. The lesson does not use the Toffoli count.
- Beverland v1, p. 33 and Table IV, spin simulation, T states: the printed 2.4 x 10^6 does not follow from eq. (D4) with the printed counts, which gives 602,000 (P5). The same formula gives 5.45 x 10^11 for chemistry against the printed 5.44 x 10^11. Which spin number is right is not known. Resting on the printed 2.4 x 10^6: the lab's T count for both spin settings, and, as far as the factory numbers on p. 33 show (199 factories of 46.8 µs in 0.55 s make about 2.3 x 10^6 states), the published physical qubit totals and factory shares of the spin runs. Distance, data qubits and run time do not use the T count.
- Beverland v1, p. 33, spin simulation, measurements: 1,400,000 printed measurements give 1.44 x 10^6 steps by eq. (D3), not the printed 1.5 x 10^5 (P5). The printed run time of 0.55 s fits 1.5 x 10^5, so the measurement count looks wrong. The lesson does not show the measurement count.
- A second version of the paper was not found on arXiv (the v2 PDF address returned 404).
- Beverland v1, Table IV: in three gate-based rows the printed total and factory share leave less room than 2 d^2 Q data qubits need: chemistry (µs, 10^-4) 1.58 million data qubits against 1.6 million total with 5.9% factories; factoring (µs, 10^-4) 8.61 against 8.6 with 0.8%; factoring (ns, 10^-3) 37.15 against 37 with 1.3%. Each is within 3%. The tests pin these three and the lab says so.
- Cain v1: the title says "as few as 10,000"; its Fig. 3 gives 11,033 qubits as the smallest RSA-2048 setting.
- Webster v2 says it corrects a technical error in v1. v2 is cited.
- Full errata searches were not made.

## Source manifest

PDFs fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| beverland-2022-estimation | https://arxiv.org/pdf/2211.07629v1 | arXiv v1 | 4047190 | `61e443fac514aa7a1073b381e70da8795c7a3fb1a823b8f45bcd7186389ad5c8` | Title, authors, arXiv stamp | pp. 12, 18, 21, 29-31, 33-34 |
| gidney-2021-rsa | https://arxiv.org/pdf/1905.09749v3 | arXiv v3 | 1285111 | `297bfeafbc0705e915e2c886103e77676cd0b483699a79bb51ea75a077727912` | Title, authors, arXiv stamp | pp. 1, 11 |
| gidney-2025-million | https://arxiv.org/pdf/2505.15917v1 | arXiv v1 | 4175818 | `3c42eedf9aa4a060d3ffb587dbcebb926e015a20113672c025b6cd32fbc8f189` | Title, author, arXiv stamp | pp. 1, 18, 20 |
| webster-2026-pinnacle | https://arxiv.org/pdf/2602.11457v2 | arXiv v2 | 1188743 | `912b37f47e311f3b88ce22d3c885f09fddd0fec4960049d47f638e441f2408ec` | Title, authors, arXiv stamp | pp. 1-2, 18 |
| cain-2026-atoms | https://arxiv.org/pdf/2603.28627v1 | arXiv v1 | 5297101 | `9e38a056179ed432e34642744de74521e91b14e45a1a6f860014221f90a39180` | Title, authors, arXiv stamp | pp. 1, 3, 5, 6, 12 |
| babbush-2026-ecc | https://arxiv.org/pdf/2603.28846v2 | arXiv v2 | 1964648 | `1f59d951d24f360bb5fd89a25b22f28825519c65e17428f5ab204e7c2106ae99` | Title, authors, arXiv stamp | pp. 1, 4, 8, 9 |

## Not checked

Journal versions, including the Quantum version of Gidney and Ekerå (the arXiv v3 was read); none of the estimates was reproduced beyond the arithmetic above; Pinnacle Table VI beyond its 1 µs rows.

## Changed claims, 2026-12-24 (#638)

Added row 19, proof P5 and two errata. The lab gained one result row for the two spin settings; no other number and no lesson text changed. Code and tests at revision 3ff88daadf66f3a4f5cf413ccad2e3c12d62a80a; the source file is the one in the manifest (same SHA-256). The review below is of the earlier revision and does not cover this change.

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#151](https://github.com/alinademi/quantum-computing-central/issues/151).
