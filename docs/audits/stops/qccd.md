# qccd: lesson build (#198)

[Issue #198](https://github.com/alinademi/quantum-algos/issues/198). Writer evidence for a new lesson. Audited 2026-12-24 at commit 26e6d2e16d880c6f5d6bec33624e505eab7d21de. Line numbers refer to `src/content/stops/qccd.mdx` at that commit. Model `src/lib/sims/qccd.ts`, tests `qccd.test.ts`, lab entry `src/lib/labs/qccd.ts`.

**Scope:** the QCCD design, where ions are shuttled between trap zones to grow past one chain. **Needs:** trapped-ions, native-gates (both built).

**Model:** a chosen number of each primitive, times its duration in Pino and others, Tables II and III, added end to end. No parallel moves, no electronics delay, no routing, no errors.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qc-01 | Small groups of ions in separate zones, moved by changing voltages, brought together for a gate; costs time and motion to cool (3, 16-20, 57) | Description | SOURCE-VERIFIED | Kielpinski pp. 1-2; Pino p. 2 | none |
| qc-02 | In a long chain, gates generally get slower and shared motions harder to tell apart (26) | Reported statement | SOURCE-VERIFIED | Bruzewicz p. 27, as in the trapped-ions lesson | Scoped with "generally" |
| qc-03 | 2002 proposal: zones for storage and gates, ions shuttled; single-trap schemes looked limited to tens of ions; the name; qubits stored in two ions against phase drift (26, 57) | Proposal | SOURCE-VERIFIED | Kielpinski p. 1 ("scaling arguments suggest"), p. 2 (decoherence-free subspace) | NIST copy |
| qc-04 | H-series and Helios are built this way (26) | Vendor design | SOURCE-VERIFIED | Moses p. 2; Helios data sheet p. 3 | none |
| qc-05 | Shift, split, combine, swap, junction (28, 57) | Definition | SOURCE-VERIFIED | Pino p. 2 names linear transport, split or combine, swap; Burton p. 1 junction | none |
| qc-06 | 283, 128, 550, 850, 650, 25 µs; Yb-Ba pairs; Quantinuum calls this trap design its first generation (30-38) | Experiment | SOURCE-VERIFIED | Pino p. 8, Tables II and III; Moses p. 2 | Upper layer of electronics delay (about 10%) left out by the paper |
| qc-07 | Sum 2614 µs, gate about 1%; the paper uses stages 1 and 2 while ions move and runs moves in parallel (40) | Derivation and source | PROVEN | Test: 283 + 2 × 128 + 2050 + 25 = 2614, 25/2614 = 0.96%; Table III caption; p. 2 | Said "a sum, not the machine's schedule" |
| qc-08 | Vibration comes in quanta; gates use shared motion; these machines cool before a gate (42) | Background and source | SOURCE-VERIFIED | Pino p. 8 (cooling before gates); trapped-ions lesson | none |
| qc-09 | 2002, Be+: 1.2 mm in 54 µs, about 22 m/s, 0.01 ± 0.03 axial quanta for the round trip; 28 µs gives 0.6 ± 0.2 (46) | Experiment | SOURCE-VERIFIED | Rowe p. 7, Table 2; ion p. 3 | 22 m/s is 1.2 mm / 54 µs. Radial gain under 1 quantum is not quoted |
| qc-10 | 2021: 110 µm in 58 µs, under 1 quantum per mode (47) | Experiment | SOURCE-VERIFIED | Pino p. 8, Table II: axial < 1, radial < 0.5, fitted bounds | none |
| qc-11 | 2022, Ca+: 210 µm, 35 m/s, at most 0.36 ± 0.08 quanta, round trip (48) | Experiment | SOURCE-VERIFIED | Sterk pp. 1-2 | none |
| qc-12 | X junction: 4 m/s average, zones 375 µm from centre; Yb alone 0.013-0.014, with Ba 0.013-0.030 quanta per round trip in the in-phase mode (49) | Experiment | SOURCE-VERIFIED | Burton v1 p. 1 | Preprint version read; journal 2023 |
| qc-13 | Two chip modules: 684 µm, 2424 per second, loss infidelity below 7 × 10⁻⁸; coherence checked at 1250 per second; no heating figure (50) | Experiment | SOURCE-VERIFIED | Akhtar v3 pp. 1, 3, 5. No heating figure: text search of the whole preprint | The two rates are kept apart |
| qc-14 | Grid trap: 62.5 µm, 6 m/s, about 12 thousandths of a quantum per round trip, in-phase mode, two ion pairs (51) | Experiment | SOURCE-VERIFIED | Delaney v2 p. 4 (11.7 ± 0.5 and 12.5 ± 0.7) | none |
| qc-15 | Cooling light on barium, away from ytterbium resonance (57) | Experiment | SOURCE-VERIFIED | Pino pp. 2, 3 | none |
| qc-16 | A sum over primitives, if nothing overlapped; about 10% delay; cooling the runtime bottleneck of that machine (59) | Model and source | SOURCE-VERIFIED | Pino p. 8 caption, p. 3 | Bound to that machine |
| qc-17 | 2023 racetrack: transport 60% of circuit time on average; 32-qubit random circuit 1/67/32, 0.72 s (6, 61) | Vendor experiment | SOURCE-VERIFIED | Moses v2 p. 4, p. 5 Table I | Reported figures, not lab output |
| qc-18 | Two-qubit error 7.9(4) × 10⁻³, one zone at a time, transport between zones left out (63) | Experiment | SOURCE-VERIFIED | Pino p. 3, p. 4 Table I | none |
| qc-19 | Helios data sheet, June 2026: memory error per qubit at average depth-1 circuit 6 × 10⁻⁴ typical, 10 × 10⁻⁴ max (63) | Vendor claim | SOURCE-VERIFIED | Data sheet v1.2, PDF p. 4 | Vendor figure, named as such |
| qc-20 | Myth: in the 2021 and 2023 machines cooling and moving took far longer than gates (5-6, 18) | Myth | SOURCE-VERIFIED | qc-06, qc-07, qc-17; Pino p. 3 | Scoped to those two machines and years |
| qc-21 | Lab, guess, "Resource model" (69-72) | Model output | PROVEN | Tests; browser pass | none |

## Reported results

Every number is from one machine, trap and year, and is not ranked against another. The speeds measure different things, and the lesson says so.

## Source errors and errata

None found. No search for errata beyond the arXiv listing pages and Crossref update records. Journal versions of the arXiv bodies were not read.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out, HTTP 200. Bodies are kept outside Git; re-fetch from the URL.

| Key | URL | Version | Bytes | SHA-256 | PDF pages read |
|---|---|---|---|---|---|
| kielpinski-2002-qccd | https://tf.nist.gov/general/pdf/1566.pdf | NIST copy of the journal article | 157926 | `90e548e3a15d4850e5f4a33aba42d12d195baebdcd7b49b67a554a7d3cdb7870` | 1-3 |
| rowe-2002-transport | https://arxiv.org/pdf/quant-ph/0205094v1 | v1 | 254263 | `5c1b014d901091f9379d5c8e70864a69d3b7ce60012d45484cf63849fbb04ded` | 1, 3, 6, 7 |
| pino-2021-qccd | https://arxiv.org/pdf/2003.01293v4 | v4 | 7604697 | `4aa1b07488cd3b81ba9242ae0cd976903a253a1edf04bf76c2c4dcd46776c525` | 1-4, 7, 8 |
| sterk-2022-shuttling | https://arxiv.org/pdf/2201.07358v1 | v1 | 1044986 | `9608489ab3052f5fb198c3a1e0e6fdacd1d78c5dfb40bc2c39d39c1d32b9c579` | 1, 2 |
| burton-2023-junction | https://arxiv.org/pdf/2206.11888v1 | v1 | 563001 | `bf3f22c41bcb3054dafb13adc240ee48441fc7d891f8c514943ed9727df515ea` | 1 |
| akhtar-2023-link | https://arxiv.org/pdf/2203.14062v3 | v3 | 2745470 | `f8dd69e52d7cc25e8bef43e0cbf29c21080fd17cc02eb3d38deae47d87fa53e9` | 1, 3, 5 |
| delaney-2024-grid | https://arxiv.org/pdf/2403.00756v2 | v2 | 1744919 | `51d861909416a24c62321bbb54075ab072a1f897ade574b0783a49f97951a2ac` | 1, 4 |
| moses-2023-racetrack | https://arxiv.org/pdf/2305.03828v2 | v2 | 5027304 | `f92fefd0e9bbf959c03972ffc6bdfe08c4d6228ec4037363c1a5a6ce6d1e3b8b` | 1, 2, 4, 5 |
| bruzewicz-2019-ions | https://arxiv.org/pdf/1904.04178v1 | v1 | 7884880 | `120774f31a9ca8d6b0644ba7097d5e5ec40707dcdcf27b661825324fe2f60607` (from the trapped-ions record, not refetched) | 27, as recorded there |
| quantinuum-2026-helios-sheet | https://docs.quantinuum.com/systems/data_sheets/Quantinuum%20Helios%20Product%20Data%20Sheet.pdf | 1.2, 9 June 2026 | 722111 | `3bc08d79e78d0cce39cba453fd283af4713182c827228b48fae7cd6805864430` | 3, 4 |

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#198](https://github.com/alinademi/quantum-algos/issues/198).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
