# control-electronics: lesson build (#224)

[Issue #224](https://github.com/alinademi/quantum-computing-central/issues/224). Writer evidence for a new lesson. Audited 2026-12-24 at commit 452e1d1cdc1ddd81c08c6b163036e5af4db15eeb. Line numbers refer to `src/content/stops/control-electronics.mdx` at that commit. Model `src/lib/sims/control-electronics.ts`, tests `control-electronics.test.ts`, lab entry `src/lib/labs/control-electronics.ts`.

**Scope:** signal sources, FPGAs, cables, cold CMOS chips, and why today's wiring and fridges cannot carry a million qubits. **Needs:** qubit-control and cryogenics, both built; pulses and cooling are linked, not repeated. The curriculum line changes "why one cable per qubit cannot reach a million" to "why today's wiring and fridges cannot carry a million qubits".

**Model:** a count of lines for one layout (Krinner and others, p.25) and two plain multiplications. Not a model of heat flow.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ce-01 | Pulses made in a warm room, cables down and back; about 2.5 lines per qubit in one 50 qubit plan (3, 16) | Source fact and calculation | SOURCE-VERIFIED; PROVEN | 1806.07862v1 p.25; P1 | 124/50 = 2.48 |
| ce-02 | A million wired that way need about 2.4 million lines, more than one fridge of today's kind can cool (3) | Derivation | PROVEN under P4's assumption | P1, P4 | An extrapolation, one layout; said at lines 38 and 73 |
| ce-03 | Myth: a cold chip still needs wires and makes heat; 23 mW, 23 kW, 1.5 W (5-6) | Source fact and calculation | SOURCE-VERIFIED; PROVEN | 2302.11538v1 pp.1, 33; 1806.07862v1 p.5; P2 | none |
| ce-04 | Puppet picture; warmth down the cables; sharing and cold chips; where the picture breaks (16-20) | Teaching picture | SOURCE-VERIFIED | 1806.07862v1 p.4; 1912.05114v1 p.2 | Sharing needs signals that can be told apart |
| ce-05 | Microwave pulses, flux pulses, readout tone (26) | Source fact | SOURCE-VERIFIED | 1910.11333v2 p.3 | Said of superconducting qubits |
| ce-06 | Converter, FPGA; Google: an FPGA on each converter module, more than 250 channels, 4 chassis (28) | Definition and source fact | SOURCE-VERIFIED | 1910.11333v2 p.3 | Dated 2019 |
| ce-07 | QICK: one FPGA board with converters, carriers up to 6 GHz (28) | Source fact | SOURCE-VERIFIED | 2110.00557v1 p.1 | Dated 2021 |
| ce-08 | 50 + 50 + 8 x 3 = 124 lines; at least 150 qubits if space is no issue (30-36) | Source fact and calculation | SOURCE-VERIFIED; PROVEN | 1806.07862v1 pp.2, 25; P1 | A plan with predicted loads, not a 50 qubit run |
| ce-09 | 2,428,574 lines for a million (38) | Calculation | PROVEN | P1; test | none |
| ce-10 | No coupler lines in this layout; Google's 54, 54, 88 and 9 signals (38) | Source fact | SOURCE-VERIFIED | 1910.11333v2 p.3 | Signals, not a count of cables |
| ce-11 | Reilly: at least as many signals as qubits, not one cable each; harder past a few hundred lines (40) | Opinion of a named author | SOURCE-VERIFIED | 1912.05114v1 pp.2, 3 | Attributed |
| ce-12 | Underwood: 4 K, two-qubit gate, 23 mW per qubit (44) | Experiment | SOURCE-VERIFIED | 2302.11538v1 p.1 | Preprint read |
| ce-13 | Bardin: 3 K, one qubit, under 2 mW, drive only (45) | Experiment | SOURCE-VERIFIED | 1902.10864v1 pp.2, 4, 6 | none |
| ce-14 | Xue: 3 K, two silicon qubits at 20 mK, 384 mW, 4 outputs of up to 32 (46) | Experiment | SOURCE-VERIFIED | 2009.14185v1 pp.1, 4 | "Built to serve" is design, two qubits were run |
| ce-15 | Pauka: near 0.1 K, four wires for commands, 32 outputs, quantum dot test chip (47) | Experiment | SOURCE-VERIFIED | 1912.01299v1 pp.1, 3 | Read in full |
| ce-16 | Ions: about 10 electrodes per qubit in two demonstrations; proposed switched design, about 200 sources for 1000 qubits (51) | Source fact and proposal | SOURCE-VERIFIED | 2305.12773v1 p.1 | Said to be a design, not built |
| ce-17 | Google's converter modules and mixers (57) | Specification | SOURCE-VERIFIED | 1910.11333v2 p.3 | none |
| ce-18 | L = 2N + 3 ceil(N/M), its assumptions and lower bound; up to 10 per readout line (59-63) | Derivation and source fact | PROVEN; SOURCE-VERIFIED | P1, P3; 1806.07862v1 p.17 | none |
| ce-19 | About 30% load on the two coldest floors at 14 mK, predicted (65) | Prediction from measurements | SOURCE-VERIFIED | 1806.07862v1 p.25 | Their fridge and cables, said |
| ce-20 | 1.5 W at 4.2 K; 27.27 mW with wiring; 65 channels; 23 kW (67) | Specification and calculation | SOURCE-VERIFIED; PROVEN | 1806.07862v1 p.5 Table 1; 2302.11538v1 p.33; P2 | Two setups, said; a size, not a limit |
| ce-21 | Clocks, oscillator, readout and an FPGA stayed at room temperature (69) | Source fact | SOURCE-VERIFIED | 2302.11538v1 p.33, Fig. 9 | none |
| ce-22 | Lab rows, guess, badge "Resource model" (73-75) | Model output | PROVEN for counts; cooling row under P4 | Tests; browser pass | Cooling row shown only for the paper's own wiring |

## Proofs

**P1.** In the layout of 1806.07862v1 p.25, each qubit has one drive line and one flux line, and each readout group has one read-in, one output and one pump line. N qubits in groups of at most M make ceil(N/M) groups. So L = 2N + 3 ceil(N/M). N = 50, M = 7: ceil(50/7) = 8, L = 100 + 24 = 124, the paper's count. N = 1,000,000, M = 7: ceil = 142,858, L = 2,000,000 + 428,574 = 2,428,574.

**P2.** 1.5 W / 23 mW = 65.2. 1,000,000 x 23 mW = 23,000 W.

**P3.** ceil(N/M) >= N/M, so L >= (2 + 3/M) N. At M = 10 this is 2.3 N.

**P4.** Assumption, not a theorem of the source: for the same cables, attenuators and groups, heat load grows in proportion to the number of qubits. Then 30% at 50 qubits becomes 30% x N/50: 90% at 150, which agrees with the paper's "at least 150", and 600,000% at a million.

## Reported results

The line count, the 30% load, the chip powers, the signal counts and the ion estimate are quoted from their papers with their setups. The loads are the authors' prediction from measured parts.

## Source errors and errata

None found on the parts used. No erratum was searched for. Only preprints were read; journal texts were not compared.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL. "Pages read" lists the pages whose passages were used; only the Pauka paper was read from start to end.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| krinner-2019-cryogenic | https://arxiv.org/pdf/1806.07862v1 | v1 | 5210672 | `d0706dc8e4bf5fa35f74c1d3c385b45931bbd7d2412599f1af777898e84bce80` | 2, 4-6, 11, 14, 17, 25 |
| arute-2019-supplementary | https://arxiv.org/pdf/1910.11333v2 | v2 | 8347960 | `c9872c1e058ddea06bbd55e9c86d5a515a7bd3aa14246c7a7c71a9689bf4f798` | 2-5 |
| stefanazzi-2022-qick | https://arxiv.org/pdf/2110.00557v1 | v1 | 2423438 | `3195b24140a8254dbf8a88e4c99b9d5502120ed9d43b749655880dc18e40058e` | 1-3 |
| reilly-2019-interface | https://arxiv.org/pdf/1912.05114v1 | v1 | 878825 | `8b6e3fce7f9199ab9d91da25d1324db9a62b951a501e18acedbb0260be623334` | 1-3 |
| underwood-2024-cryocmos | https://arxiv.org/pdf/2302.11538v1 | v1 | 4368112 | `80dd50b8dd6c7ef6ba2d94fbe14b516a890d28fd711b289a4da2c9cc4f953c14` | 1-2, 4, 11, 33 |
| bardin-2019-cryomodulator | https://arxiv.org/pdf/1902.10864v1 | v1 | 2262683 | `f28fe159b462f6fb1dce2394e69166f6494136229c6a85a5ca822ddae3dfa27f` | 2-6 |
| xue-2021-cryocontrol | https://arxiv.org/pdf/2009.14185v1 | v1 | 18309334 | `511b405e6f4dc40d0046022a5f37a3fd4db4f6cf25ba0d8ce83850bb31b21cc6` | 1-4, 6 |
| pauka-2019-cryocmos | https://arxiv.org/pdf/1912.01299v1 | v1 | 4877691 | `1f956792a668aa9470ddc835a98c7df816c7686ce16484a1e18b29000c994ea5` | 1-7 |
| malinowski-2023-wiring | https://arxiv.org/pdf/2305.12773v1 | v1 | 1257516 | `6d84a4a67e6c89b3a04fc5a30ad5bcdf33754870eb5c7d81e46e86231b142308` | 1-2 |

Not read: Reilly, npj Quantum Information 1, 15011 (2015), named by the curriculum. Its publisher site was not requested, and a U.S. government repository copy refused the request (HTTP 403).

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#224](https://github.com/alinademi/quantum-computing-central/issues/224).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
