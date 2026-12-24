# modality-compare: lesson build (#201)

[Issue #201](https://github.com/alinademi/quantum-algos/issues/201). Writer evidence for a new lesson. Audited 2026-12-24 at commit bcad763ce4c2c67936495d0d78617966448a122d. Line numbers refer to `src/content/stops/modality-compare.mdx` at that commit. Model `src/lib/sims/modality-compare.ts`, tests `modality-compare.test.ts`.

**Scope:** side by side: gate speed, coherence, fidelity, links, temperature and how far each can grow. No ranking. **Needs:** superconducting, trapped-ions, neutral-atoms, photonic, spin-qubits (built, linked).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| mc-01 | 33 ns, one pair on a two-qubit device, best setting (44) | Experiment | SOURCE-VERIFIED | Marxer p.6 | best case, said |
| mc-02 | Helios gate about 70 µs; typical ion gates 10 to 100 µs; 225.8 µs record pair (45) | Experiment, review | SOURCE-VERIFIED | Ransford p.5; Bruzewicz p.3; Hughes p.6 | none |
| mc-03 | About 260 ns for the atom gate (46) | Calculation | PROVEN | Evered p.10 and p.3; P1 | our calculation, said |
| mc-04 | 103 ns CNOT, one silicon pair (47) | Experiment | SOURCE-VERIFIED | Noiri p.2 | none |
| mc-05 | Photons hardly interact; joined by fusion measurement, so no timed gate (48) | Review, design | SOURCE-VERIFIED | Slussarenko p.1; PsiQuantum p.4 | no number given |
| mc-06 | Helios 55 ms per layer of random pairs; 1.1 µs error-check round on the 72-qubit chip (50) | Experiment | SOURCE-VERIFIED | Ransford p.6; Google p.1 | none |
| mc-07 | 89 µs mean T2 (CPMG) on the 105-qubit chip (56) | Experiment | SOURCE-VERIFIED | Google p.2 | average, said |
| mc-08 | 4.60 ms Hahn echo, one qubit at 1.3 GHz (57) | Experiment | SOURCE-VERIFIED | Bahrami p.1 | preprint, best case, said |
| mc-09 | 5487 ± 668 s, one ion, fit to data up to 16 minutes (58) | Experiment | SOURCE-VERIFIED | Wang p.1, p.3 | extrapolated, said |
| mc-10 | 12.6 s over a 6100-atom array (59) | Experiment | SOURCE-VERIFIED | Manetsch p.1, p.5 | array figure, said |
| mc-11 | 35.6 s, one phosphorus nucleus (60) | Experiment | SOURCE-VERIFIED | Muhonen p.2 | not the qubit of mc-04, said |
| mc-12 | Photon loss is the main noise in optical circuits (61, 104) | Review | SOURCE-VERIFIED | Slussarenko p.8 | said there of cluster-state computing |
| mc-13 | 99.93% over 40 h, interleaved randomized benchmarking, one pair (65) | Experiment | SOURCE-VERIFIED | Marxer p.1, p.6 | none |
| mc-14 | Error 8.4 in 100,000, one pair, subspace leakage error benchmarking (66) | Experiment | SOURCE-VERIFIED | Hughes p.1, p.6 | estimate, said |
| mc-15 | 7.9 in 10,000 averaged over Helios's zones, randomized benchmarking (67) | Vendor experiment | SOURCE-VERIFIED | Ransford p.1, p.7 | average, said |
| mc-16 | 99.52% on pairs, up to 60 atoms; loss correction lowers it from 99.57% (68) | Experiment | SOURCE-VERIFIED | Evered p.1, p.14 | said |
| mc-17 | 99.51 ± 0.02%, one silicon pair (69) | Experiment | SOURCE-VERIFIED | Noiri p.4 | none |
| mc-18 | Fusion 99.22%, only runs with the photons detected (70) | Vendor experiment | SOURCE-VERIFIED | PsiQuantum p.4 | preprint; not a gate, said |
| mc-19 | Links: square grid; ions and atoms move to meet; exchange reaches neighbours; 99.72% chip link without loss (74-78) | Experiment, review | SOURCE-VERIFIED | Google p.1; Ransford p.1; Evered p.1; Burkard p.24; PsiQuantum p.1 | none |
| mc-20 | 10 mK; room-temperature ion trap or cooled; room-temperature vacuum for atoms; spin gate above 1 K at 98.92%; photonic cryostat about 2 K (82-86) | Review, experiment | SOURCE-VERIFIED | Kjaergaard p.4; Bruzewicz p.44; Henriet p.5; Huang p.1; PsiQuantum p.3 | none |
| mc-21 | 105 qubits; 98 ions; 6100 atoms trapped without gates; 60 atoms with gates; 54 dots for up to 18 qubits (90-93) | Experiment | SOURCE-VERIFIED | Google p.1; Ransford p.1; Manetsch p.1; Evered p.1; HRL p.1 | built, not promised |
| mc-22 | Limits to growth, one source each with its date (100-104) | Source view | SOURCE-VERIFIED | Kjaergaard p.23; Bruzewicz p.4; Henriet p.5; Burkard p.24; Slussarenko p.8 | views, said |
| mc-23 | About 2100 gates of 33 ns fit in 70 µs; lab times and chances (6, 32, lab) | Calculation | PROVEN | P2; tests | simple model, said on the page |
| mc-24 | No type leads on all; fastest, fewest errors, most trapped among the experiments listed (3, 6) | Reading of mc-01 to mc-22 | PROVEN | the lists above | limited to the listed experiments, said |

## Proofs

**P1.** The paper gives the gate duration as ΩT/2π = 1.215 and the drive as Ω/2π = 4.6 MHz. So T = 1.215 / 4.6 MHz = 264 ns.

**P2.** 70 µs / 33 ns = 2121. For the lab: n gates one after another take n times one gate time. If each gate fails with chance e, independently, the chance that none fails is (1 - e)^n. Here e is one minus the published fidelity, which treats an average infidelity as a chance of failure: a simple model, not a prediction for any device.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl` from `https://arxiv.org/pdf/`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| marxer-2025-gates | 2508.16437v1 | 3678633 | `091d92aad4d4f24525c767bc0a0e6894f8ebebe28b6d81b5bc68ce75054149c6` | arXiv identifier | 1, 2, 6 |
| ransford-2025-helios | 2511.05465v1 | 4014095 | `7c28ed055a1ef74a5799779d2863dc0a9f2f08255df7b4695663e8e62dcc4117` | arXiv identifier | 1, 5, 6, 7 |
| hughes-2025-smooth | 2510.17286v1 | 1142187 | `ad655c3efcd3866090069b254561aa81ed1c9b2e99620bf0c724d2159577a07c` | arXiv identifier | 1, 5, 6, 7 |
| evered-2023-parallel | 2304.05420v1 | 3141016 | `7768023e52ce4627d61cb055d9ea16e55db49d760a95f1cba5d9536e81b41c57` | arXiv identifier | 1-3, 10, 11, 13, 14, 18 |
| noiri-2022-silicon | 2108.02626v2 | 2328419 | `fa2c2ca149d6b9c657a7d57b15a7bbf9185da1329bc551ea1351d586ba22b6a9` | title and authors; no version stamp in the text | 2, 4 |
| google-2024-threshold | 2408.13687v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | arXiv identifier | 1, 2 |
| bahrami-2026-transmon | 2612.10217v1 | 15735769 | `2e554045cafacd9d3fe90dd56dcbe35e88386999300fa53d4528773db8f233fd` | arXiv identifier | 1 |
| wang-2021-coherence | 2008.00251v1 | 1386402 | `8ca35c7847ca2db6a201558a07af39fd3f637416df774e373ab05d27d52d615d` | arXiv identifier | 1-4 |
| manetsch-2024-tweezer | 2403.12021v4 | 14686003 | `abd0eef3e6be178d68037230a4e8ec8b43e88c93881d5771377cc825ea78bb70` | arXiv identifier | 1, 2, 5 |
| muhonen-2014-seconds | 1402.7140v1 | 1755895 | `67053a1c94ef49a4b2d0b31f1a20a6aa189cd60f811478ddec42519e61311c3f` | arXiv identifier | 2 |
| slussarenko-2019-photonic | 1907.06331v2 | 1843370 | `05f15e504690e892a30bc06c6243cb3a60120ddcf4627d192d764b1fcb86e023` | arXiv identifier | 1, 2, 8, 10 |
| psiquantum-2025-platform | 2404.17570v1 | 13773004 | `8b603c62faee874e35eb070b0a6c3e67a71e6c7dd4b8f7ed00c12788578254e0` | arXiv identifier and title page | 1-4 |
| kjaergaard-2020-superconducting | 1905.13641v3 | 4327899 | `26ab3c0bf7e27105e30b4b34547ff01b4a0ff6f5654272981607539b528d99f3` | arXiv identifier | 4, 23 |
| bruzewicz-2019-ions | 1904.04178v1 | 7884880 | `120774f31a9ca8d6b0644ba7097d5e5ec40707dcdcf27b661825324fe2f60607` | arXiv identifier | 3, 4, 14, 44 |
| henriet-2020-neutral | 2006.12326v2 | 8032720 | `15da5c5074a1ae1d105ae4fc648ca5395b8aab7095a1931b3a45b2c706165b3b` | arXiv identifier | 5 |
| burkard-2023-spin | 2112.08863v1 | 13917043 | `ae2d529b0e198f73840745305588fcbd452e3f93fe927d164ec71509d92d46cc` | arXiv identifier | 3, 24 |
| huang-2023-kelvin | 2308.02111v2 | 6466140 | `d04c1433e77413f5044e0eb5179e8d4e5b2df35367836b1dc4f499fdd6cc2d63` | arXiv identifier and title page | 1, 6 |
| hrl-2026-processor | 2604.16216v2 | 21795751 | `987e53c52a13db2193210f678587c3c18e74647a07c1504b8f299b517627d78b` | arXiv identifier | 1, 2 |

**Not checked:** journal versions against the preprints; errata; a photon machine's clock rate (no free copy of the source found); spin results from other groups; newer records than the ones named.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#201](https://github.com/alinademi/quantum-algos/issues/201).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
