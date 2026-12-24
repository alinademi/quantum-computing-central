# spin-qubits: lesson build (#147)

[Issue #147](https://github.com/alinademi/quantum-algos/issues/147). Writer evidence for a new lesson. Audited 2026-12-24 at commit c68edf093f038995aad44153261bed121c77e79d. Line numbers refer to `src/content/stops/spin-qubits.mdx` at that commit. Sim `src/lib/sims/spin-qubits.ts`, tests `spin-qubits.test.ts`.

**Scope:** qubits made from electron or nuclear spins in silicon dots or donors, one spin or a few per qubit, close to normal chip making. The curriculum row said "Single electron or nuclear spins", which left out qubits of two or three spins, and is changed here. **Needs:** qubit (built).

**Model:** two spins 1/2 with H/h = J S1·S2 + D (S1z − S2z)/2 plus a common field term, J and D constant. No noise, pulse shape, phase gate, readout, electron motion or valley states.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sp-01 | A spin qubit is stored in electron or nuclear spins in silicon, held by electrodes or a donor; exchange couples neighbours (3, 16-22) | Source statement | SOURCE-VERIFIED | Burkard et al. pp. 1, 5-6 | Kid text is the writer's plain words |
| sp-02 | Steady exchange swaps fully only at equal spin frequencies; a large difference blocks it and is used for other gates (5-6, 39) | Theorem and experiment | PROVEN and SOURCE-VERIFIED | P1; Noiri et al. p. 3; Mills et al. p. 2 | none |
| sp-03 | Quantum dot spin qubits proposed by Loss and DiVincenzo (28) | Source statement | SOURCE-VERIFIED | Loss and DiVincenzo p. 3 | none |
| sp-04 | Four types: single spin, donor, singlet-triplet, exchange-only; Kane proposed the nucleus (28-33) | Source statement | SOURCE-VERIFIED | Burkard et al. pp. 1, 5 | none |
| sp-05 | Other host materials exist and are not covered (35) | Scope | SOURCE-VERIFIED | Burkard et al. pp. 1-2 | No numbers given for them |
| sp-06 | Exchange for a set time swaps; half of it gives the square root of swap, which with one-qubit gates builds a controlled-NOT (37) | Theorem | SOURCE-VERIFIED and PROVEN | Burkard et al. p. 28; Loss and DiVincenzo p. 4; P1 | Their XOR is the controlled-NOT |
| sp-07 | Noiri's device: difference about 300 MHz, used for a controlled-rotation gate; J = 18.85 MHz (39, 55) | Experiment | SOURCE-VERIFIED | Noiri et al. pp. 3-4 | No phase gate is claimed for this device |
| sp-08 | 4.7% of natural silicon is 29Si and can be removed (41) | Source statement | SOURCE-VERIFIED | Burkard et al. p. 43 | none |
| sp-09 | J = 10 MHz: full swap in 50 ns, half in 25 ns; difference 100 MHz: never above 1% (43) | Exact numbers | PROVEN | P1; tests | 1/101 |
| sp-10 | One chip ran at about 0.15 K; a control line per electrode limits the layout (45) | Experiment | SOURCE-VERIFIED | HRL p. 1; IBM p. 1 | none |
| sp-11 | Model, formula and 0.39% for Noiri's numbers (51-55) | Theorem and consequence | PROVEN | P1; tests; Burkard et al. p. 29 | The device also drives the spins; 0.39% is the model only |
| sp-12 | Five results above 99%, each with its method (59-63) | Experiments | SOURCE-VERIFIED | Xue p. 1; Noiri p. 4; Mills p. 3; Mądzik p. 1; Steinacker p. 1 | One device each; not a ranking |
| sp-13 | 12-dot rows; 11 qubits at 99.5% to 99.99%; 54 dots, up to 18 exchange-only qubits, CNOT error 0.3% mean, 0.09% lowest (65) | Experiments | SOURCE-VERIFIED | George p. 1; Edlbauer p. 1; HRL pp. 1, 3 | "Largest we found" is dated |
| sp-14 | 35.6 s for an ionized donor nucleus (31P+) and 0.56 s for an electron with refocusing pulses (67) | Experiment | SOURCE-VERIFIED | Muhonen et al. p. 2 | One device (device B) |
| sp-15 | IBM preprint: three codes at distance 3; repetition codes to distance 9 with factor about 9.5, about 12 with leakage warnings used; larger surface codes only modelled, factor short of 1 (69-73) | Preprint | SOURCE-VERIFIED | IBM pp. 2, 4-6 | Not peer reviewed; dated |
| sp-16 | 99.99920% quarter-turn fidelity in tuned conditions (75) | Preprint | SOURCE-VERIFIED | Takeda et al. p. 1 | "Newest we found" |
| sp-17 | Lab: J 1, 3, 10, 19 MHz; D 0, 10, 100, 300 MHz; 0 to 1000 ns; up-down or up-up; "Exact simulation" (79-82) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1. The swap chance.** J S1·S2 = J [S1z S2z + (S1+ S2− + S1− S2+)/2]. Up-up and down-down are eigenstates. In the basis up-down, down-up, H/h has diagonal entries −J/4 ± D/2 and both other entries J/2. Drop the common −J/4: what is left is (D σz + J σx)/2, which squares to (D² + J²)/4. So U = cos(πWt) − i sin(πWt)(D σz + J σx)/W with W = √(J² + D²), and the chance to go from up-down to down-up is (J²/W²) sin²(πWt). The largest value is J²/(J² + D²), first at t = 1/(2W). With D = 0 it is 1 at t = 1/(2J), and 1/2 at t = 1/(4J). The tests also solve the four-state equation step by step, apart from the formula.

**P2. The guess.** With D = 10 J the largest chance is 1/101.

## Reported results

All device numbers are reported by their authors and were not re-measured. The IBM team's projection to larger codes is their model's result.

## Source errors and errata

Crossref listed no correction on 2026-12-24 for Loss and DiVincenzo, Xue, Noiri, Mills, Muhonen, Mądzik, Steinacker (Nature 646, 81) or Edlbauer (Nature 648, 569). Burkard et al. (Rev. Mod. Phys.) has a correction of 15 September 2023; a mirrored copy says it fixes a reference article number only, not confirmed at the publisher. Journal texts were not compared with the arXiv versions read. Noiri's arXiv title says "control" where the journal says "gate".

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| burkard-2023-spin | https://arxiv.org/pdf/2112.08863v1 | arXiv v1 | 200, 13917043 | `ae2d529b0e198f73840745305588fcbd452e3f93fe927d164ec71509d92d46cc` | Title and authors | PDF pp. 1-2, 5-6, 28-29, 43 |
| loss-1998-dots | https://arxiv.org/pdf/cond-mat/9701055v3 | arXiv v3 | 200, 199717 | `d813088857b97c04ef91995aff64c431a42a188517636a6f36fbfadd1a01e378` | Title and authors | PDF pp. 3-4 |
| noiri-2022-silicon | https://arxiv.org/pdf/2108.02626v2 | arXiv v2 | 200, 2328419 | `fa2c2ca149d6b9c657a7d57b15a7bbf9185da1329bc551ea1351d586ba22b6a9` | Authors; arXiv title differs | PDF pp. 1-4 |
| xue-2022-threshold | https://arxiv.org/pdf/2107.00628v1 | arXiv v1 | 200, 2408497 | `03a2ee005ee4b868eeac6a6c0dfc36341921204bcc17c0073f04e7ff8ceeb134` | Authors; arXiv title differs | PDF pp. 1-4 |
| mills-2022-silicon | https://arxiv.org/pdf/2111.11937v1 | arXiv v1 | 200, 870847 | `2f94b273ac3d322520f4afda0f73d618aed4e949368bf7928c60f0020fc66430` | Title and authors | PDF pp. 1-3 |
| madzik-2022-donor | https://arxiv.org/pdf/2106.03082v3 | arXiv v3 | 200, 24787246 | `ca16b25634c41ad29d46480760bb110403c23f68bccdff461cbb5eff2d081151` | Title and authors | PDF pp. 1, 5 |
| steinacker-2025-foundry | https://arxiv.org/pdf/2410.15590v2 | arXiv v2 | 200, 8702239 | `0da12eeb2c1d3308ed61873f8a7ee6a2235dad36b11a9bdd9caf58ea525564ea` | Authors; arXiv title differs | PDF pp. 1-2, 8 |
| george-2024-tunnel | https://arxiv.org/pdf/2410.16583v2 | arXiv v2 | 200, 21479003 | `7446556a638baceddaf68501cab90dcd47678bfae81ad62c45e4c71b9eaaf1d2` | Title and authors | PDF p. 1 |
| edlbauer-2025-atoms | https://arxiv.org/pdf/2506.03567v1 | arXiv v1 | 200, 1637827 | `67449aeeb75f15fbfb99cebd8be419be43b0471c1f2039d7e2f467e9b3f621f0` | Title and authors | PDF pp. 1-3 |
| hrl-2026-processor | https://arxiv.org/pdf/2604.16216v2 | arXiv v2 | 200, 21795751 | `987e53c52a13db2193210f678587c3c18e74647a07c1504b8f299b517627d78b` | Title and authors | PDF pp. 1, 3 |
| muhonen-2014-seconds | https://arxiv.org/pdf/1402.7140v1 | arXiv v1 | 200, 1755895 | `67053a1c94ef49a4b2d0b31f1a20a6aa189cd60f811478ddec42519e61311c3f` | Title and authors | PDF p. 2 |
| ibm-2026-spin-qec | https://arxiv.org/pdf/2612.31343v2 | arXiv v2 | 200, 2741593 | `04c24d7092a45d1f80b5ab705e961aad59e464ea4a5c7ddb6eba332fe12c3de2` | Title and authors | PDF pp. 1-6 |
| takeda-2026-fidelity | https://arxiv.org/pdf/2608.11072v1 | arXiv v1 | 200, 6281757 | `281dc4d25f4b3bb146c34500e8204bb61801c8501fdfad042e32cd62edff28bb` | Title and authors | PDF p. 1 |
| harvey-2022-spin | https://arxiv.org/pdf/2204.04261v1 | arXiv v1 | 200, 1775971 | `3a08bd43e1f8183b692338c81cfc81e23b12afb4e7817627743a31029b159720` | Title and author | Reading pick: section III, single-spin qubits |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#147](https://github.com/alinademi/quantum-algos/issues/147).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

| ID | Claim or change (line) | Status | Proof or source |
|---|---|---|---|
| spin-qubits-r01 | Lab label "Math calculation" (79), and the first readout names its start state: up-up, or up-down turned into down-up | PROVEN | Same numbers as before; `spin-qubits.test.ts` checks both labels. Not every row the lab prints is a probability. |

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
