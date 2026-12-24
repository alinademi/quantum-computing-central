# hello-quantum: lesson build (#227)

[Issue #227](https://github.com/alinademi/quantum-computing-central/issues/227). Writer evidence for a new lesson. Audited 2026-12-24 at commit bbf4c700632298087e63d1a2059c815d8e3d909d. Line numbers refer to `src/content/stops/hello-quantum.mdx` at that commit. Sim `src/lib/sims/hello-quantum.ts`, tests `hello-quantum.test.ts`.

**Scope:** write a Bell circuit in an SDK, run it on a simulator, read the counts. **Needs:** bell-states, software-stack (both built).

**Model:** two qubits on the site's own state vector, qubit 0 written on the left. The coin choice starts the qubits at 00 or 11, half each. Counts in the lab come from the site's seeded generator, not from Qiskit or Cirq.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hq-01 | A program builds a circuit, runs it many times on a simulator and counts results; H then CNOT from 00 gives 00 or 11, each with chance one half (3, 16, 28) | Theorem and definition | PROVEN | P1; tests | none |
| hq-02 | The simulator is a program on an ordinary computer; no quantum chip and no added noise (3, 20, 88) | Description | SOURCE-VERIFIED | The sampler docstring (full state vector simulation); the listings load no noise model and no hardware backend | none |
| hq-03 | The two listings, their output (38-56, 60-82) | Recorded run | SOURCE-VERIFIED | "The run" below; a test checks the listings' SHA-256 and the printed text | The counts hold for these versions and seed |
| hq-04 | `measure_all()` adds the measurements into a register named `meas`; `shots` and `repetitions` set the number of runs (36, 58, 94) | Description | SOURCE-VERIFIED | Qiskit 2.6.3 `quantumcircuit.py` line 4679; the two listings' output adds to 1000 | none |
| hq-05 | Qiskit writes bit 0 on the right; the Cirq listing writes qubits in the order named (86) | Description | SOURCE-VERIFIED | Qiskit bit-ordering guide; `text` joins the bits in measurement order; the X runs below | The Cirq order is that of this listing's `text`, and the page says so |
| hq-06 | `StatevectorSampler` cannot handle mid-circuit measurements; `histogram` without `fold_func` gives big-endian whole numbers (94) | Description | SOURCE-VERIFIED | Qiskit `statevector_sampler.py` lines 54-57; Cirq `result.py` lines 318-319 | none |
| hq-07 | The number of 00 in 1000 ideal shots is binomial, mean 500, standard deviation about 15.8; 507 is under half of one above (96) | Theorem | PROVEN | n = 1000, p = 1/2: np = 500, sqrt(np(1-p)) = sqrt(250) = 15.81; 7 / 15.81 = 0.44 | none |
| hq-08 | Both runs draw with NumPy `default_rng(1)` from the same four probabilities (98) | Mechanism | SOURCE-VERIFIED | Qiskit `quantum_state.py` lines 85 and 265; Cirq `random_state.py` line 105 and `state_vector.py` line 226 | Said as how these versions work; with others, may agree or differ |
| hq-09 | H on each qubit leaves the Bell pair's chances unchanged; the coin pair then gives all four results, each one quarter (6, 100) | Theorem | PROVEN | P2; tests; the H runs below | none |
| hq-10 | For every state that is not entangled, the two absolute agreements add to at most 1; the Bell pair gives 2; above 1 shows entanglement if the gates and measurements are as described and chance is ruled out (22, 102, 104) | Theorem | PROVEN | P3; test on 2000 random product states | Trusted devices are stated as the condition; link to the Bell test for less trust |
| hq-11 | Myth: 00 and 11 alone do not show entanglement (5, 6, 22) | Theorem | PROVEN | P2: the coin pair gives the same counts in the plain reading | none |
| hq-12 | Install line, versions, no account needed to run (30-34, 106) | Recorded run | SOURCE-VERIFIED | The run below, with no account; the two install pages | The environment used was made once for this build |
| hq-13 | Lab rows, Guess, badges, not-shown list (110-112) | Model output | PROVEN | Tests `hello-quantum.test.ts` | none |

## Proofs

**P1.** Start |00>. H on the first gives (|00> + |10>)/sqrt2. CNOT flips the second where the first is 1: (|00> + |11>)/sqrt2. The squared sizes are 1/2, 0, 0, 1/2.

**P2.** H on both sends |00> to the sum of all four with amplitude 1/2, and |11> to the same with signs +, -, -, +. So their average, the Bell state (|00> + |11>)/sqrt2, goes to (1/sqrt2)(|00> + |11>): unchanged. The coin pair is |00> or |11> with chance 1/2 each, and each gives all four results with chance 1/4, so the mixture does too.

**P3.** E plain is the mean of Z times Z, and E after H on both is the mean of X times X, since HZH = X. For a product state each is a product, z1 z2 and x1 x2, with zi = <Z>, xi = <X> of qubit i, and zi^2 + xi^2 <= 1 (the Bloch ball). By Cauchy-Schwarz, |z1||z2| + |x1||x2| <= sqrt(z1^2 + x1^2) sqrt(z2^2 + x2^2) <= 1. A separable state is a mixture of products, and the absolute value of an average is at most the average of the absolute values. The Bell state has <ZZ> = <XX> = 1.

## The run

Python 3.12.13, qiskit 2.6.3, cirq-core 1.8.0, NumPy 2.5.5, macOS, 24 December 2026, in a fresh virtual environment. The listings were saved as files exactly as on the page and run with `python -I -B <file>`.

| File | SHA-256 | Printed |
|---|---|---|
| `bell_qiskit.py` (lines 39-49) | `da91287dad83328b71ef5136abe40f2fc07f42b508775ffc18f73c1b5986abd5` | `{'11': 493, '00': 507}` |
| `bell_cirq.py` (lines 61-75) | `c0ced77a95ff12e6bb2c4bfc9687e5a72c3d0d56460f1ca6c9d8d4fa2488827a` | `Counter({'00': 507, '11': 493})` |

Changed copies, for the sentences at lines 86, 88 and 100:

| File | Change | SHA-256 | Printed |
|---|---|---|---|
| `x_qiskit.py` | the `h` and `cx` lines replaced by `circuit.x(0)` | `fa98d75d170aa502fbea9f730a99578b0a634f46c4c70eb64d89159b4b068907` | `{'01': 1000}` |
| `x_cirq.py` | the `H` and `CNOT` lines replaced by `cirq.X(a),` | `786d55bd5204b622f88a960a519c5007646f051c1d5335e1bb7b2f8bd57d325c` | `Counter({'10': 1000})` |
| `hh_qiskit.py` | `circuit.h(0)` and `circuit.h(1)` added before `measure_all` | `360f2e7af29a7ff9335173b18c5a727d2c8f9ed0c7589962db63aeba3f100fbd` | `{'11': 493, '00': 507}` |
| `hh_cirq.py` | `cirq.H(a),` and `cirq.H(b),` added after `CNOT` | `6bf8318f5e2456d22100195437a09c31d0d044f3951260471dbb67985745278e` | `Counter({'00': 507, '11': 493})` |
| `s2_qiskit.py` | `seed=1` changed to `seed=2` | `7078eb6510f20abb6df5a6147dc4c65820321eb04c537a2c9111341e94aa6427` | `{'00': 503, '11': 497}` |
| `s2_cirq.py` | `seed=1` changed to `seed=2` | `e9162a1a9830528409daa5d685425527151e7d08861d5ac92bd8777b212eba58` | `Counter({'00': 503, '11': 497})` |

## What goes out of date

Package names and versions, method names, the default bit order, the random generator each tool uses, and the install pages.

## Source errors and errata

- None found in the parts used.
- The Qiskit bit-ordering guide says `BitArray` defaults to big-endian; that concerns reading a `BitArray` as an array. The printed counts here have qubit 0 on the right, as the run shows.
- Errata search: not applicable to source code and documentation pages.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, user agent `reference-check/1.0`, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied. Web pages can change after this date; the two source files sets are pinned to release tags.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/quantum_info/states/quantum_state.py | 17645 | `d284f7f248e3e5658f5a09cf94ad4a5aa79552b2408881545af5dd27a7531ef5` | lines 67, 85, 265 |
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/primitives/statevector_sampler.py | 10890 | `5ce10cc66c91c042251736f48864c9c511b153bb244c11924bd9275c92b9e8b9` | lines 51-57, 140, 188 |
| qiskit-source-2-6-3 | https://raw.githubusercontent.com/Qiskit/qiskit/2.6.3/qiskit/circuit/quantumcircuit.py | 343482 | `130fff1c441a17a6d1ea8d134b56a63fab05f78041357dd0e20c349ee5dfde0d` | lines 4654-4680 |
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/sim/state_vector.py | 13249 | `ad07e9a8b6aff85a0155cc8e5bef63b453ea2d044ce975c7574c41a31da45c41` | lines 170-240 |
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/value/random_state.py | 4087 | `1de1b6eab9764b80d0f3266f9ecbc29cef577f2dbab4ca8af6c627c3f2a05777` | lines 83-111 |
| cirq-source-1-8-0 | https://raw.githubusercontent.com/quantumlib/Cirq/v1.8.0/cirq-core/cirq/study/result.py | 24446 | `84ce472413a24d370a1f19edd1f912bf47369f61bec0a19805cdea077b0ce50c` | lines 290-320 |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/bit-ordering | 474004 | `0f729336c0bd5bbca1e79e581a1d8ed0c25344d424e30f9dd6e40858fbfe0a39` | the text on integers and bit 0 |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/install-qiskit | 398421 | `874ca00b1235557c446baf95bff4c32b822e395daf93769f2749c05437a7a5c1` | install command |
| cirq-docs | https://quantumai.google/cirq/start/install | 93750 | `0f6782218749265ca17b600c0b79ae37161980f24ac5e82db60ff71d1bf409b7` | install command, virtual environment |

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#227](https://github.com/alinademi/quantum-computing-central/issues/227).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
