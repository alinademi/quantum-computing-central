# superconducting: lesson build (#141)

[Issue #141](https://github.com/alinademi/quantum-algos/issues/141). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3657c79ec8367993c31dece1b82def339183fcea. Line numbers refer to `src/content/stops/superconducting.mdx` at that commit. Sim `src/lib/sims/superconducting.ts`, tests `superconducting.test.ts`.

**Scope:** qubits made from small chip circuits that act like artificial atoms near absolute zero. **Needs:** qubit (built).

**Model:** H = 4 E_C (n − n_g)² − E_J cos φ in the charge basis, −30 to 30 pairs (the tests compare with −60 to 60). The three lowest levels, exactly to numerical tolerance. The charging energy is a made-up 200 MHz. No loss, noise over time, resonator or pulses.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sc-01 | Superconductors carry current without resistance; circuits on a chip with separate energy levels work as qubits (16-18) | Physics | SOURCE-VERIFIED | Krantz et al. PDF pp. 2, 5 | Writer's plain words |
| sc-02 | Uneven steps let a pulse pick out one (3, 20, 28) | Source statement | SOURCE-VERIFIED | Krantz p. 5 | none |
| sc-03 | A capacitor and a Josephson junction, two superconductors with a thin insulating layer (28) | Source statement | SOURCE-VERIFIED | Kjaergaard et al. p. 4; Krantz p. 5 | none |
| sc-04 | The transmon is a charge qubit with a large capacitor added; second step about 200 MHz smaller, a few percent (5-6, 30) | Source statement | SOURCE-VERIFIED | Kjaergaard p. 5 | Said of this design only |
| sc-05 | Two-level treatment needs steps that differ enough; this limits how short a pulse can be (32) | Source statement | SOURCE-VERIFIED | Krantz p. 5 | qubit-control states that it neglects other levels; no conflict |
| sc-06 | About 10 mK; heat rarely excites the qubit (34) | Source statement | SOURCE-VERIFIED | Kjaergaard p. 4; Krantz p. 14 | none |
| sc-07 | 200 MHz, ratio 50: 3.79 GHz, 230 MHz smaller (about 6%), at most 7.9 kHz; ratio 5: 1129 MHz at charge 0, 914 MHz at 0.5 (36) | Exact numbers | PROVEN | P1; tests | Charge stated where it matters |
| sc-08 | The Hamiltonian (44) | Source statement | SOURCE-VERIFIED | Koch et al. p. 3, eq. 2.1 | none |
| sc-09 | Large-ratio formulas; exact difference 1.15 E_C at ratio 50 at any charge; 1.46 and 1.15 E_C at 20 for charge 0 and 0.5 (46) | Limit formulas and exact numbers | SOURCE-VERIFIED and PROVEN | Koch p. 6, eqs. 2.11-2.12; P1; tests | Formulas said to be limits |
| sc-10 | Charge effect falls exponentially, step difference slowly; 50 or more usual (48) | Source statement | SOURCE-VERIFIED | Koch p. 4; Krantz p. 6 | Koch p. 6 puts the transmon range from 20 |
| sc-11 | Long lifetimes with more charge-sensitive transmons (48) | Preprint | SOURCE-VERIFIED (not peer checked) | Bahrami et al. p. 1 | Dated, "preprint" |
| sc-12 | Model against two measured qubits: 48 against 52 kHz (53 to 44 across the rounding); 4.2 against 6.8 kHz (3.9 to 4.6) (50-53) | Check of the model | PROVEN (model) and SOURCE-VERIFIED (measured) | Bahrami pp. 2, 3, 12; P2; tests | The second gap is not explained; the lesson says so. Table 1 lists 90 MHz for the first qubit, the text 92 MHz; with 90 the model gives 47 kHz |
| sc-13 | One transmon: T1 up to 4.58 ms, echo T2 up to 4.60 ms, average T1 2.72 ms (57) | Preprint | SOURCE-VERIFIED (not peer checked) | Bahrami p. 12, Table 1 | Maximum and average both given |
| sc-14 | T1 up to 1.68 ms, mean 0.45 ms over 45 qubits; 105-qubit chip mean 68 µs (58) | Experiment | SOURCE-VERIFIED | Bland et al. p. 1; Google p. 2 | arXiv versions; journal texts not compared |
| sc-15 | Error 1.24 × 10⁻⁵ on one qubit (59) | Preprint | SOURCE-VERIFIED (not peer checked) | Bahrami p. 1 | Their "lowest reported" is left out |
| sc-16 | 99.93% two-qubit fidelity, two transmons, 40 h average (60) | Experiment | SOURCE-VERIFIED | Marxer et al. p. 1 | none |
| sc-17 | Median 99.25% over 72 two-qubit gates on 84 qubits (61) | Preprint | SOURCE-VERIFIED (not peer checked) | Zhang et al. p. 1 | none |
| sc-18 | 105 qubits; a 120-qubit IBM chip (62) | Examples | SOURCE-VERIFIED | Google p. 2; Gauthier pp. 1-2 | Said to be examples |
| sc-19 | The circuit has many levels (5-6) | Consequence | PROVEN | P1 | none |
| sc-20 | Lab: ratio 1 to 100, charge 0, 0.25 or 0.5; "Math calculation" (66-68) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. Exact levels.** In the basis of n pairs, the operator of charge is diagonal and cos φ moves n by one with weight 1/2, so H is tridiagonal with diagonal 4 E_C (n − n_g)² and off-diagonal −E_J/2. Its eigenvalues are found by Sturm counting and bisection. Truncation: the three lowest levels change by less than 1e-9 E_C from −30..30 to −60..60 at ratios 1 to 100 (tests). With E_J near 0 the levels are 4 (n − n_g)² (tests). Levels repeat in n_g with period 1 and are even in n_g, so 0 to 0.5 covers every charge.

**P2. The measured qubits.** E_J/E_C and E_C from the paper; the move is the change of the step from charge 0 to 0.5, which the paper calls the largest splitting. Ratio 36 and 92 MHz: 48 kHz. Ratio 49 and 90 MHz: 4.2 kHz. Ratios half a unit higher and lower give the ranges in the lesson.

## Search for newer results

The lesson's numbers are "the best we found as of 24 December 2026". arXiv title and abstract searches that day: transmon coherence in milliseconds (2024 to 2026), two-qubit gate errors of superconducting qubits, transmon and fluxonium (2024 to 2026), single-qubit gate errors (2024 to 2026), processors with about 100 qubits or more (2024 to 2026). Company announcements without a paper and journals not on arXiv are not covered. So the search cannot show that nothing better exists.

## Reported theorems

None used.

## Source errors and errata

Crossref listed no correction on 2026-12-24 for Koch et al., Krantz et al., Kjaergaard et al. or Bland et al.; its lookup for the Google paper was refused (rate limit). Marxer et al.: the arXiv record names PRX Quantum 7, 020333 (2026); that text was not compared. Bahrami et al., Zhang et al. and Gauthier are preprints.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | arXiv v5 | 200, 5205132 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | Title and authors | PDF pp. 2, 5-6, 14 |
| kjaergaard-2020-superconducting | https://arxiv.org/pdf/1905.13641v3 | arXiv v3 | 200, 4327899 | `26ab3c0bf7e27105e30b4b34547ff01b4a0ff6f5654272981607539b528d99f3` | Title and authors | PDF pp. 4-5 |
| koch-2007-transmon | https://arxiv.org/pdf/cond-mat/0703002v2 | arXiv v2 | 200, 1239657 | `d46c9a6a9e5a1c09d2026c1a8f7e289223d71882ac7e5203702dde4846bc2b77` | Title and authors | PDF pp. 1, 3-4, 6 |
| bahrami-2026-transmon | https://arxiv.org/pdf/2612.10217v1 | arXiv v1 | 200, 15735769 | `2e554045cafacd9d3fe90dd56dcbe35e88386999300fa53d4528773db8f233fd` | Title and authors | PDF pp. 1-3, 12 |
| bland-2025-transmon | https://arxiv.org/pdf/2503.14798v1 | arXiv v1 | 200, 7888235 | `9ab45518bf152739728fdaf878acda9f684cbf3474b95e7161ce415c113a80dd` | Title and authors | PDF p. 1 |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | arXiv v1 | 200, 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | Title and authors | PDF p. 2 |
| marxer-2025-gates | https://arxiv.org/pdf/2508.16437v1 | arXiv v1 | 200, 3678633 | `091d92aad4d4f24525c767bc0a0e6894f8ebebe28b6d81b5bc68ce75054149c6` | Title and authors | PDF p. 1 |
| zhang-2026-calibration | https://arxiv.org/pdf/2607.01422v1 | arXiv v1 | 200, 17520727 | `ab72804b68951e2637f21b14dce26f823604b505774a79de604557de07060698` | Title and authors | PDF p. 1 |
| gauthier-2026-ghz | https://arxiv.org/pdf/2612.37127v1 | arXiv v1 | 200, 459635 | `448652d6781c4d2614503d7e9755c616d1ed363a2f5075b98ca6ad66f4f06196` | Title and author | PDF pp. 1-2 |

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#141](https://github.com/alinademi/quantum-algos/issues/141).
