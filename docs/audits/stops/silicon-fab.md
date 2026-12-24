# silicon-fab: lesson build (#290)

[Issue #290](https://github.com/alinademi/quantum-computing-central/issues/290). Writer evidence for a new lesson. Written 2026-12-24 for commit 12964f3b7842523c96e3356ada7add9edfcebbe0. Line numbers refer to `src/content/stops/silicon-fab.mdx` at that commit.

**Scope:** making qubits on 300 mm CMOS lines, with yield and device-to-device spread as the hard parts. **Needs:** spin-qubits, scaling. The general chance that all of many parts work stays with the scaling lesson.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | 300 mm wafers are used in large chip factories; some spin and superconducting qubit chips are made on them (3, 17) | source | SOURCE-VERIFIED | arXiv:2410.15590v2, p. 1 ("300mm wafer-scale ... foundries"); arXiv:2307.04812v2, p. 2; arXiv:2403.01312v2, p. 1 | - |
| C2 | Intel made 12-dot devices with 4 sensor dots on 300 mm Si and SiGe wafers in its D1 factory (27) | dated report | SOURCE-VERIFIED | arXiv:2307.04812v2, p. 2 and Table 1, p. 5 (3,712 sites over 232 devices is 16 each, test 1) | - |
| C3 | measured at 1.6 K with a wafer prober; a representative wafer, outer ring of chips left out (29) | dated report | SOURCE-VERIFIED | arXiv:2307.04812v2, pp. 1, 5, 15 | one wafer, as the page says |
| C4 | table: 1,624 of 1,624, 10,208 of 10,208, 3,703 of 3,712, 223 of 232 (33 to 38) | dated report | SOURCE-VERIFIED | arXiv:2307.04812v2, Table 1, p. 5 | - |
| C5 | a good device has every contact, gate and dot site good; the four yield definitions (6, 42, 52) | definition, source | SOURCE-VERIFIED | arXiv:2307.04812v2, p. 15 | - |
| C6 | 99.8% per site, $(3703/3712)^{16} \approx 96.2\%$, 223/232 is 96.1% (44) | math | PROVEN | P1, tests 1 and 2 | - |
| C7 | a consistency check, weak with nine failures; not proof of independence (46) | math | PROVEN | P3, tests 2, 3 and 5 | - |
| C8 | nine failed sites and nine failed devices, so none had two; all failures on the sensor side; the 12 qubit sites passed in all 232 (54) | math from reported counts | PROVEN and SOURCE-VERIFIED | P2; arXiv:2307.04812v2, p. 15 | the 12-site statement is deduced, not printed in the paper |
| C9 | faults on the 4 sensor sites only give $(919/928)^4 \approx 96.2\%$ too (54) | math | PROVEN | P2, P3, test 2 | - |
| C10 | the authors blame a known weak step in gate patterning (54) | source | SOURCE-VERIFIED | arXiv:2307.04812v2, p. 15 ("known failure mode in the gate lithography process") | their attribution, not proved |
| C11 | 59 mV random spread of threshold voltage within devices, matched pairs over $\sqrt2$, at 1.6 K (58) | measured report | SOURCE-VERIFIED | arXiv:2307.04812v2, pp. 5 and 15 | - |
| C12 | 50 nm wafer: median device has 63% of qubit dots at one electron with one shared voltage (59) | authors' estimate | SOURCE-VERIFIED | arXiv:2307.04812v2, p. 7; method p. 18 | the page calls it an estimate |
| C13 | one Tunnel Falls device at 20 mK: $T_2^*$ 1.3 ± 0.5 µs (about 5 min of data), echo 112 ± 13 µs, about 0.54 µs with 12 h on similar devices, natural silicon (60) | measured report | SOURCE-VERIFIED | arXiv:2410.16583v2, pp. 1, 4, 5 | - |
| C14 | devices from these wafers work well as spin qubits, at 10 mK; no gate quality across the 232 devices (62) | source | SOURCE-VERIFIED | arXiv:2307.04812v2, pp. 7 and 19; every "fidelity" statement in the paper is introduction, one device (single qubit) or references, none across the 232 devices | "work well" is the paraphrase of the authors' "perform well" |
| C15 | an imec 300 mm two-qubit device with all gate fidelities above 99% at 10 mK (64) | measured report | SOURCE-VERIFIED | arXiv:2410.15590v2, pp. 1 to 3 (lowest listed: 99.37(5)%) | one device |
| C16 | imec transmons: 300 mm pilot line, 10 mK, no pre-selection, 394 of 400, median T1 75 µs for the best qubit per chip, 5% to 7% frequency spread (66) | dated report | SOURCE-VERIFIED | arXiv:2403.01312v2, pp. 1, 3, 5 | - |
| C17 | the counts should not be ranked (68) | judgment | SOURCE-VERIFIED | different devices and tests in C4, C15, C16 | - |
| C18 | kid level: many copies per wafer, devices differ, testing needs deep cold, qubit tests are colder and slower (17 to 21) | summary | SOURCE-VERIFIED | restates C1, C3, C11, C14; arXiv:2307.04812v2, p. 3 (prober is orders of magnitude faster) | - |
| C19 | answer, myth, description and guess (2 to 6, lab) | summary | SOURCE-VERIFIED and PROVEN | restates C1 to C8; guess from `model(9, 16)` | - |

## Proofs

- **P1.** $3712 - 3703 = 9$ and $232 - 223 = 9$. $3703/3712 = 0.99758$, and its 16th power is $0.9619$. $223/232 = 0.9612$.
- **P2.** All contacts and gates passed, so a device fails only through a dot site. Nine failed devices need at least one failed site each, and there are nine failed sites, so each has exactly one. All nine are on the sensor side (p. 15), so all $12 \times 232 = 2784$ qubit-row sites passed and $928 - 9 = 919$ sensor sites passed.
- **P3.** Model: $f$ failures among $N$ devices with $n$ sites that can fail. Each such site fails alone with $q = f/(Nn)$. A device is good with chance $(1-q)^n$, and has two or more failures with chance $1 - (1-q)^n - nq(1-q)^{n-1}$. For $f = 9$, $N = 232$: 96.2% and 0.16 devices with $n = 16$; 96.2% and 0.13 devices with $n = 4$. $q$ is taken from the same wafer, so agreement is a consistency check only.
- **P4** (lab, last line). Failed devices are at most $\min(f, N)$ and at least $\lceil f/n \rceil$, since one device holds at most $n$ failed sites. Both are reached, so good devices lie between $N - \min(f, N)$ and $N - \lceil f/n \rceil$. Test 4.

## Source errors and errata

- arXiv:2410.16583v2, p. 3, cites the wafer paper for "96%" of devices tuned to the single-electron regime at 1.7 K. The wafer paper's 96% is the share of devices whose contacts, gates and dot sites all yield, at 1.6 K. The page uses the wafer paper and does not repeat the other wording.
- Journal versions were not read, so no published corrections were searched.

## Registry changes

- Added `neyens-2024-wafer` and `vandamme-2024-transmon` to `docs/references.md`. Used existing `george-2024-cmos` / `george-2024-tunnel` and `steinacker-2025-foundry`.
- `docs/curriculum.md`, silicon-fab sources: now the three papers used. The Intel Tunnel Falls release is removed: the lesson does not use it (dropped at the plan stage) and it was not read at the source.

## Source manifest

Downloaded 2026-12-24 with curl, client name `reference-check/1.0`, logged out.

| Source | Bytes | SHA-256 | Pages used |
|---|---|---|---|
| arXiv:2307.04812v2 | 17522102 | cc62fd76f76f3d361e95058cc6cdef245e68112cd9d24854911d8ac0a517daa7 | 1 to 3, 5, 7, 15, 18, 19 |
| arXiv:2410.16583v2 | 21479003 | 7446556a638baceddaf68501cab90dcd47678bfae81ad62c45e4c71b9eaaf1d2 | 1, 3 to 5 |
| arXiv:2410.15590v2 | 8702239 | 0da12eeb2c1d3308ed61873f8a7ee6a2235dad36b11a9bdd9caf58ea525564ea | 1 to 3 |
| arXiv:2403.01312v2 | 1834685 | c50f03d4c699264332951054018d105ddb1045cd62490c3685b5e91bdfec92ca | 1, 3, 5 |

Not checked: journal versions, live links, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#290](https://github.com/alinademi/quantum-computing-central/issues/290).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
