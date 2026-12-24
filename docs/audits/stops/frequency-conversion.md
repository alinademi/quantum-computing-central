# frequency-conversion: lesson build (#186)

[Issue #186](https://github.com/alinademi/quantum-algos/issues/186). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3a470a4270455c2510d1bf6650ad17f789f7acba. Line numbers refer to `src/content/stops/frequency-conversion.mdx` at that commit. Sim `src/lib/sims/frequency-conversion.ts`, tests `frequency-conversion.test.ts`.

**Scope:** shift photons to telecom colors, and work toward turning superconducting chip signals into light. The curriculum line was changed from "convert microwave qubits ... to light" because no experiment found does that with a chosen qubit state. **Needs:** flying-qubits, superconducting (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fc-01 | An ion used in networks emits 854 nm; fiber about 3 dB/km there, 0.18 dB/km at 1550 nm (28) | Data | SOURCE-VERIFIED | Krutyanskiy p. 1 | approximate values |
| fc-02 | 50 km: about 1 in 10^15 unconverted; about 3% after a 25% converter (30) | Calculation | PROVEN | proof 1; tests | loss only |
| fc-03 | A pump takes the energy difference; 854 nm with 1902 nm gives 1550 nm (3, 32) | Method | SOURCE-VERIFIED; PROVEN (energy) | Krutyanskiy p. 1; 1/854 - 1/1902 = 1/1550.0 | none |
| fc-04 | H = i hbar g (b^dag a - a^dag b) gives eta = sin^2 gt; one converter follows that shape with a maximum below 1 (42-46) | Model | PROVEN; SOURCE-VERIFIED | proof 2; van Leent 2020 p. 3 | ideal model, assumptions on the page |
| fc-05 | A converter that treats both qubit states alike keeps the qubit of a photon that comes through (3, 32, 48) | Theorem | PROVEN | proof 3 | stable phase assumed |
| fc-06 | Ion converter 25%, fiber in to filtered light out, 40 noise counts/s in 250 MHz (52) | Experiment | SOURCE-VERIFIED | Krutyanskiy pp. 1, 6 | total fibre-coupled device; classical light |
| fc-07 | Atom converter 57%, input fiber to first waveplate with 50 m fiber; 160-170 counts/s background (53) | Experiment | SOURCE-VERIFIED | van Leent 2022 p. 2; 2020 p. 2 | definition is from the earlier paper, at 1522 nm, said on the page |
| fc-08 | Microwave to optical, no qubit: up to 47%, noise down to 3.2 photons (54) | Experiment | SOURCE-VERIFIED | Brubaker pp. 1, 2 | best values, not claimed together |
| fc-09 | Qubit excitation to detected optical photon (0.88 +- 0.16) x 10^-5, noise 0.57 +- 0.2 (55) | Experiment | SOURCE-VERIFIED | Mirhosseini p. 5 | none |
| fc-10 | Microwave and optical fields entangled (59) | Experiment | SOURCE-VERIFIED | Sahu p. 1 | fields, not qubits |
| fc-11 | Microwave and optical photonic qubits entangled, lower bound 0.794 (+0.048, -0.071), on runs with an optical click (60) | Experiment | SOURCE-VERIFIED | Meesala p. 5 | none |
| fc-12 | Chip qubit read by light: 81% (microwave drive), 82% (all optical) (61) | Experiment | SOURCE-VERIFIED | van Thiel pp. 1, 4; Arnold pp. 3, 4 | reading is not moving a state |
| fc-13 | Photons made by a qubit converted and counted (62) | Experiment | SOURCE-VERIFIED | Mirhosseini p. 5; Werner p. 6 (preprint) | none |
| fc-14 | No experiment found moves a chosen chip qubit state into light and reports fidelity, as of 2026-12-24 (3, 34, 63) | Status | SOURCE-VERIFIED as a search result | search below; Sekine p. 15 | a search cannot prove absence |
| fc-15 | A microwave photon has tens of thousands of times less energy than a telecom photon (34) | Calculation | PROVEN | E = h f: 193.4 THz / 5 to 9 GHz = 2 x 10^4 to 4 x 10^4 | none |
| fc-16 | Pure loss of half or more, no shared entanglement, nothing sent back: an unknown qubit cannot be recovered arbitrarily well (36, 65) | Theorem | PROVEN | proof 4 | memoryless pure loss |
| fc-17 | Heralding sends a message back, so at any efficiency above zero: try, share entanglement, teleport (67) | Method | PROVEN | proof 5 | pure loss, ideal gates and memory |
| fc-18 | Myth: the efficiency figure is not the share of qubits that arrive (4-6) | Statement | SOURCE-VERIFIED | fc-06, fc-07 | none |
| fc-19 | Kid picture and its break (16-22) | Picture | PROVEN | plain form of fc-01, fc-03, fc-14, fc-16 | none |
| fc-20 | Lab rows, Guess, badge, not-shown list (71-74) | Model output | PROVEN | frequency-conversion.test.ts | break-even about 2.13 km at 25% |

## Proofs

**1. Fiber numbers.** A loss of D dB passes 10^(-D/10). At 3 dB/km, 50 km is 150 dB: 10^-15. At 0.18 dB/km it is 9 dB: 10^-0.9 = 0.1259, times 0.25 = 0.0315. Converting wins when eta 10^(-0.018 L) > 10^(-0.3 L), that is L > -10 log10(eta) / (3 - 0.18).

**2. Conversion.** With H = i hbar g (b^dag a - a^dag b) and da/dt = (i/hbar)[H, a]: [b^dag a, a] = 0 and [a^dag b, a] = -b, so da/dt = -g b. In the same way db/dt = g a. Hence b(t) = b cos gt + a sin gt. With vacuum in b, <b^dag b>(t) = sin^2 gt <a^dag a>.

**3. The qubit.** In the Schrodinger picture each input photon goes a_k^dag -> cos(theta) a_k^dag + sin(theta) b_k^dag. With the same theta and phase for k = 1, 2, (alpha a_1^dag + beta a_2^dag)|0> goes to cos(theta)(alpha a_1^dag + beta a_2^dag)|0> + sin(theta)(alpha b_1^dag + beta b_2^dag)|0>. Keeping only the new color gives the same qubit with probability sin^2(theta).

**4. Half or more lost.** Pure loss of transmission eta is a beam splitter with vacuum in the other port; the environment gets the channel of transmission 1 - eta. Transmissions of successive pure losses multiply, so if eta <= 1/2 the environment can apply loss eta / (1 - eta) <= 1 to each of its modes and hold, mode by mode, the state the receiver holds. This works for any encoding and any number of uses, and for messages from the sender, which can be copied to both. With no shared entanglement and no message back, the receiver's decoder applied to the environment's state gives a second output with the same map as the first. If for every epsilon some code recovered every qubit state with fidelity at least 1 - epsilon, there would be channels from one qubit to two whose two outputs each approach the input. These channels form a compact set, so a limit channel has both outputs exactly equal to any pure input |psi>. A pure marginal forces a product state, so the output is psi x psi. But the map |psi><psi| -> |psi><psi| x |psi><psi| is not linear. Contradiction.

**5. With a message back.** Make an entangled pair, one half as a photon in two modes, and send it. By proof 3 applied to pure loss with equal transmission, a photon that arrives carries the pair intact; the receiver says so. Repeat until one arrives, which happens with probability 1 for eta > 0, then teleport.

## Search for results, 2022 to 2026 (condition set on the ticket)

Web searches and an arXiv query (abstract has "superconducting qubit", "optical" and "transducer" or "transduction", 2024-01-01 to 2026-12-24) on 2026-12-24. Read and not cited: Delaney 2110.09539 (optical readout, 2021), Warner 2310.16155 (optical control, up to 1.18%), Wu 2602.24098 (readout through two converters), Pan 2512.21199 (two-qubit control and readout). Two March 2026 APS talk abstracts report correlations only. No experiment found moves a chosen qubit state into light with a fidelity.

## What goes out of date

fc-12 to fc-14 first: this field moves quickly.

## Source errors and errata

Sekine p. 13 and p. 15 say transduction from a superconducting qubit to optical photons is yet to be realized, which conflicts with Mirhosseini 2020; only the p. 15 statement about sending states is used. Errata search: not run. Kumar 1990 (the curriculum's source) was not read: paid journal.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| krutyanskiy-2019-50km | https://arxiv.org/pdf/1901.06317v1 | arXiv v1 | 735627 | `4d4bfbc8c7136849f9a82556183c9fe31b3afc4bd10a82b75f099a162d1124c2` | arXiv record read through export.arxiv.org; authors in the body | PDF pp. 1, 2, 6 |
| vanleent-2022-33km | https://arxiv.org/pdf/2111.15526v1 | arXiv v1 | 1087500 | `a228be3d643b98375663351041e2b44d625767506b33be76a309c2a63b9e61e7` | arXiv record read through export.arxiv.org; authors in the body | PDF p. 2 |
| vanleent-2020-20km | https://arxiv.org/pdf/1909.01006v1 | arXiv v1 | 903980 | `34b0284ae182a46d17d20c9d9a915fc9473d4e4dbab8fae2133d22ebe9976959` | arXiv record read through export.arxiv.org; authors in the body | PDF pp. 1-3 |
| brubaker-2022-transducer | https://arxiv.org/pdf/2112.13429v1 | arXiv v1 | 2250245 | `5a36bd5cbf1c092aacdcc7f9e1cd425bc0344e9238d84c00d74839e247ac8c10` | arXiv record read through export.arxiv.org; authors in the body | PDF pp. 1-3 |
| mirhosseini-2020-transducer | https://arxiv.org/pdf/2004.04838v1 | arXiv v1 | 9931119 | `7a5e04d9bf3171c1cbbe44d385f7554bcdaca75207b0337180f3e168f573f9b7` | arXiv record read through export.arxiv.org; authors in the body | PDF p. 5 |
| sahu-2023-entangle | https://arxiv.org/pdf/2301.03315v1 | arXiv v1 | 4091149 | `3280e125576b2ce676c32a6d50875a0947dad547dc78e9a1dc768ea40cb4fffb` | arXiv record read through export.arxiv.org; authors in the body; Crossref 10.1126/science.adg3812 | PDF p. 1 |
| meesala-2024-entangle | https://arxiv.org/pdf/2312.13559v2 | arXiv v2 | 5014791 | `b78c0dee1197a514586769316349718906d4b52e16a6825160d7ce02ef3b109e` | arXiv record read through export.arxiv.org; authors in the body; Crossref 10.1103/PhysRevX.14.031055 | PDF pp. 1, 5 |
| vanthiel-2025-readout | https://arxiv.org/pdf/2310.06026v4 | arXiv v4 | 8183445 | `6683125d9969737a71ade331617f28a5914cc5d6b40a90f9a06add88768324ff` | arXiv record read through export.arxiv.org; authors in the body; Crossref 10.1038/s41567-024-02742-3 | PDF pp. 1, 4 |
| arnold-2025-readout | https://arxiv.org/pdf/2310.16817v1 | arXiv v1 | 2989046 | `ae1a1efda0a882720cc4982a04330fa49461026a7d778ed12a1259458ab7b52e` | arXiv record read through export.arxiv.org; authors in the body; Crossref 10.1038/s41567-024-02741-4 | PDF pp. 3, 4 |
| werner-2026-fock | https://arxiv.org/pdf/2602.00928v1 | arXiv v1 | 1981601 | `44b3afd3d499ec78852f98cdd77e1391a9bf1b8a55f7cff6b392425b4571e4ab` | arXiv record read through export.arxiv.org; authors in the body | PDF pp. 1, 2, 6 |
| sekine-2026-transduction | https://arxiv.org/pdf/2509.26349v3 | arXiv v3 | 41910728 | `3443ee402a46d08655eb2e9c4d8e8de40a51131632e6a9906eda5d04f9f6f205` | arXiv record read through export.arxiv.org; authors in the body | PDF p. 15 |
| lauk-2020-transduction | https://arxiv.org/pdf/1910.04821v1 | arXiv v1 | 1770879 | `6ffc920a5e4c6fb6e6c4e08c4ca50c6db41b3be8c4dc56ad57b433aa56add7f0` | arXiv record read through export.arxiv.org; authors in the body | reading pick only, no claim rests on it |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#186](https://github.com/alinademi/quantum-algos/issues/186).
