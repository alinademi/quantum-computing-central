# cirq: lesson build (#269)

[Issue #269](https://github.com/alinademi/quantum-computing-central/issues/269). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/cirq.mdx` at commit 50e9c435114a9926018e846183819453ce42d7bf. Sim `src/lib/sims/cirq.ts`, tests `cirq.test.ts`.

**Scope:** Google's Python SDK for near-term circuits with device-aware layers, paired with the qsim simulator. **Needs:** hello-quantum (built).

**Model:** Lab: two qubits on the site's own state vector; depolarizing errors after each of two time slices, summed exactly over every combination. No shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cq-01 | Cirq is Google's open-source Python library for quantum circuits, made for today's noisy intermediate-scale computers (3, 16) | Description | SOURCE-VERIFIED | Cirq home page; repository | none |
| cq-02 | A circuit is a list of moments; a moment holds operations of the same time slice (3, 16, 34) | Definition | SOURCE-VERIFIED | Circuits guide; `moment.py` line 53 | none |
| cq-03 | A real excited qubit can relax while it waits, with time scale T1 (5, 6, 18, 83) | Experiment and definition | SOURCE-VERIFIED | Krantz et al., arXiv:1904.06560v5, Fig. 5(a), p. 15 | none |
| cq-04 | In our run with_noise added noise after each moment, on every qubit, waiting or not (6, 41, 55, 64) | Recorded run | SOURCE-VERIFIED | The printed diagram | none |
| cq-05 | Device objects reject circuits that do not fit; qsim is a C++ simulator that works with Cirq (20, 85) | Description | SOURCE-VERIFIED | Devices guide; qsim overview | none |
| cq-06 | Depolarizing noise at set points is a simple model of real noise (22) | Description | SOURCE-VERIFIED | Krantz et al., §III.B.2 (relaxation and dephasing act in continuous time) | none |
| cq-07 | First listing: 2 moments become 4, with the printed diagram (49, 55) | Recorded run | SOURCE-VERIFIED | "The run"; test | none |
| cq-08 | Second listing: 00 0.490133, 01 and 10 0.009867, 11 0.490133; the bits differ with chance 0.019734 (72, 75) | Theorem and recorded run | PROVEN | P1; test sums all error patterns | none |
| cq-09 | depolarize applies X, Y or Z with p/3 each; only a flip on the waiting qubit matters after slice 1; differ chance (1-(1-4p/3)^3)/2 (81) | Theorem | PROVEN | P1; `common_channels.py` lines 347-360; test | none |
| cq-10 | Install line and versions (31, 87) | Recorded run | SOURCE-VERIFIED | Install page; "The run" | none |
| cq-11 | Lab rows, Guess, badge and not-shown list (91, 92) | Model output | PROVEN | P1; test | none |

## Proofs

**P1.** Depolarizing with chance p applies I with 1-p and X, Y, Z with p/3 each. X and Y flip a bit: chance q = 2p/3. After H on qubit a the state is (|0> + |1>)|0>/sqrt2. A Pauli on a there, then CNOT: X or Y flips a's bit before the copy, so both bits follow and they still agree; Z only changes a phase. X or Y on the waiting b before the CNOT, or on a or b after it, flips exactly one of the two bits' relation. So the bits differ when an odd number of three independent flips of chance q happen: (1 - (1 - 2q)^3)/2 = (1 - (1 - 4p/3)^3)/2. At p = 0.01: (1 - (74/75)^3)/2 = 0.019734. Each of 00 and 11 then has (1 - 0.019734)/2 = 0.490133, each of 01 and 10 has 0.009867. With no noise on the waiting qubit there are two places: (1 - (1 - 4p/3)^2)/2.

**Ledger note, not on the page.** The docstring of `ConstantQubitNoiseModel` (`noise_model.py` line 212, tag v1.8.0) says noise is applied at the start of every moment, but its code (line 249) puts it after unless `prepend` is set. The run shows after, and the page says what the run showed.

## The run

Python 3.12.13, cirq-core 1.8.0, NumPy 2.5.5, macOS, 24 December 2026, in a virtual environment made once for these builds. The listings were saved as files exactly as on the page and run with `python -I -B <file>`, with all network access denied (`sandbox-exec`, `(deny network*)`).

| File | SHA-256 | Printed |
|---|---|---|
| `moments.py` (line 41, 64) | `bc3ceb60e52892cd6ef73b3d765d52b69d103137958b490e1486bb7a1b3cfd87` | `2 4` and the diagram on the page |
| `noise.py` (line 65) | `1660f6096ceec83e3bb700d8bd5fba560a0cc4e250c10af91808d38747f2747a` | `[0.490133, 0.009867, 0.009867, 0.490133]` |

## What goes out of date

Version, method names, where with_noise places noise, the device and qsim pages.

## Source errors and errata

- `noise_model.py` line 212 (docstring) disagrees with line 249 (code) on where noise goes; see the note under Proofs.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`; the Krantz PDF is the pinned v5 copy saved earlier the same day for another audit. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/ops/common_channels.py | 37785 | `71b387536f088ab6c70869e934e70398691a5a0c50490a85966f49f1d9056598` | lines 347-360 |
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/circuits/moment.py | 32399 | `0cfb852cdeba837e2da1cc371e3b33f469838c934f7f15def7896f77127601d3` | lines 52-58 |
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/devices/noise_model.py | 11283 | `692a2345650e8a7d3f6d3c0f6b87be756d9e7784a104599185cfb07e8ec10a6e` | lines 212, 249 |
| cirq-docs | https://quantumai.google/cirq | 161350 | `4cd4b1ab497bd40a7569f5ffb779fdb9996915d7716d69acf1d9e47b62cbec9e` | what Cirq is |
| cirq-docs | https://quantumai.google/cirq/build/circuits | 160962 | `e404231087e75228d4760bc3eaebf344e3341936490af71ce43299c3dd4f18c9` | moments |
| cirq-docs | https://quantumai.google/cirq/hardware/devices | 128835 | `0825bc52680177231c57d64d750f7a986086472ce44ba8b5f9ea7c68da45b96f` | validation |
| cirq-docs | https://quantumai.google/cirq/start/install | 93746 | `6d7b0afa470ff9eb66e9951d5d362ad6321906393375b57bf1c7fca7c67bd962` | install command |
| qsim-docs | https://quantumai.google/qsim/overview | 71418 | `4fe7f95bae3ec5ae505a9487a3f645e4935d99a598afcf7fef57b1ea5512faca` | what qsim is, Cirq integration |
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | 5205132 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | Fig. 5(a), p. 15 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#269](https://github.com/alinademi/quantum-computing-central/issues/269).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
