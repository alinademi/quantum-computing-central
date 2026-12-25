# braket: lesson build (#271)

[Issue #271](https://github.com/alinademi/quantum-computing-central/issues/271). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/braket.mdx` at commit b8e568eb6ccb8da300f92dd89333037723437fd9. Sim `src/lib/sims/braket.ts`, tests `braket.test.ts`.

**Scope:** One Python SDK to reach several vendors' machines and simulators on AWS. **Needs:** hello-quantum, cloud (built).

**Model:** Lab: two atoms under one constant drive for the time of a half turn, exact in the three states that are symmetric in the two atoms, with the C6 of the Braket local simulator. No shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| bk-01 | The Braket SDK is an open-source Python kit; the same run call takes gate circuits and analog atom programs, on a local simulator or in the cloud (3, 18) | Description | SOURCE-VERIFIED | SDK README; local simulator and Hello AHS guides; the listing | none |
| bk-02 | A neutral-atom program gives atom positions and a drive over time, with no gates (5, 6, 16) | Description | SOURCE-VERIFIED | Hello AHS guide; the listing | none |
| bk-03 | Close atoms are almost never both excited, far atoms both are; in between it is chance (18, 20) | Theorem | PROVEN | P1; test | none |
| bk-04 | Install line and versions (26, 29, 88) | Recorded run | SOURCE-VERIFIED | README; "The run" | none |
| bk-05 | braket_sv is a gate simulator and braket_ahs a neutral-atom simulator, both local, with no account (32) | Description and recorded run | SOURCE-VERIFIED | Hello AHS guide; "The run" with network access denied | none |
| bk-06 | Printed counts; circuit counts changed between two runs; at 5 um no shot had both atoms excited, at 50 um every shot did (69, 70, 71, 74) | Recorded run | SOURCE-VERIFIED | "The run" | none |
| bk-07 | Hamiltonian with drive Omega and V = C6/d^6 per excited pair, C6 = 5.42e-24 in SI units (80) | Definition | SOURCE-VERIFIED | `constants.py` line 26; helpers lines 127 and 660 | none |
| bk-08 | Far apart both atoms turn fully; in strong blockade one excitation with chance sin^2(pi/sqrt2), about 0.633; V/Omega about 22 at 5 um (82) | Theorem | PROVEN | P1, P2; test | none |
| bk-09 | This local simulator does not offer shots=0 for atom programs (84) | Description | SOURCE-VERIFIED | `rydberg_simulator.py` lines 167-168 | none |
| bk-10 | With an AWS account the same call reaches AWS simulators and machines from AQT, IonQ, IQM, QuEra and Rigetti (86) | Description | SOURCE-VERIFIED | Devices page; README (account setup) | none |
| bk-11 | Lab rows, Guess, badge and not-shown list (92, 93) | Model output | PROVEN | P1; test | none |

## Proofs

**P1.** With Omega t = pi and no interaction, each atom is a two-level system driven for a half turn, so both end excited. From the start |gg> the drive and V keep the state symmetric, so three states are enough: |gg>, (|gr> + |rg>)/sqrt2 and |rr>. The drive couples neighbouring ones with sqrt2 Omega/2 and |rr> has energy V. As V grows, |rr> drops out and the two remaining states rotate at sqrt2 Omega: the chance of one excitation at time pi/Omega is sin^2(sqrt2 pi/2) = sin^2(pi/sqrt2) = 0.633.

**P2.** V/Omega = 5.42e-24 / (5e-6)^6 / 1.5708e7 = 346.9e6 / 15.708e6 = 22.1.

## The run

Python 3.12.13, amazon-braket-sdk 1.129.0, default simulator 1.43.4, NumPy 2.5.5, macOS, 24 December 2026, in a virtual environment made once for these builds. The listings were saved as files exactly as on the page and run with `python -I -B <file>`, with all network access denied (`sandbox-exec`, `(deny network*)`).

| File | SHA-256 | Printed |
|---|---|---|
| `two_programs.py` (line 36) | `c6d4578682aa92207785dd99b0613ffbd62208e367e61355143b2ad4bb5364d3` | `circuit {'00': 489, '11': 511}`, `atoms 5 um apart {'gg': 363, 'gr': 310, 'rg': 327}`, `atoms 50 um apart {'rr': 1000}`. The circuit counts differ between runs; the atom counts repeated |

## What goes out of date

Versions, device list and makers, method names, the C6 value, simulator options.

## Source errors and errata

- None found in the parts used.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| braket-sdk-1-129-0 | https://raw.githubusercontent.com/amazon-braket/amazon-braket-sdk-python/v1.129.0/README.md | 13027 | `1256c5844715586f12d4bd7a2e95aa18c02737a258528a3c6c5a10b0e0de83e7` | open source, install, account setup |
| aws-braket-ahs | https://docs.aws.amazon.com/braket/latest/developerguide/braket-get-started-hello-ahs.html | 41393 | `8b5850d7966ebd1ce3afc3f94805b71bac5a799c5c688924abe257905d80767b` | atom arrangement, drive, local simulator |
| aws-braket-local | https://docs.aws.amazon.com/braket/latest/developerguide/braket-send-to-local-simulator.html | 15627 | `55e33af19f3785fdd4a2ac17dfeb76583eef2696aca7a98727fd546e7d861658` | local simulators |
| aws-braket-devices | https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html | 34848 | `a5caf31fe37776431b5ec5b70c27e61fd3f4a15f9a6e0fa052dc52ebb6b8b904` | makers and simulators |
| braket-simulator-1-43-4 | https://raw.githubusercontent.com/amazon-braket/amazon-braket-default-simulator-python/v1.43.4/src/braket/analog_hamiltonian_simulator/rydberg/constants.py | 2455 | `385f1018a7a33314587463e671d53ec17372933fbfecd4fdf250bbbed1e44e77` | line 26 |
| braket-simulator-1-43-4 | https://raw.githubusercontent.com/amazon-braket/amazon-braket-default-simulator-python/v1.43.4/src/braket/analog_hamiltonian_simulator/rydberg/rydberg_simulator.py | 8574 | `53b79fc7753236f1ef18266de2dc9f52b15488d54358f74fc0b5f56eeaa671f0` | lines 167-168 |
| braket-simulator-1-43-4 | https://raw.githubusercontent.com/amazon-braket/amazon-braket-default-simulator-python/v1.43.4/src/braket/analog_hamiltonian_simulator/rydberg/rydberg_simulator_helpers.py | 25075 | `980ec0ce0391a8991794967e5245af70bf1ebaf8ef802d5d8ea6bb15f726f146` | lines 127, 660 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#271](https://github.com/alinademi/quantum-computing-central/issues/271).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
