# cuda-q: lesson build (#273)

[Issue #273](https://github.com/alinademi/quantum-computing-central/issues/273). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/cuda-q.mdx` at commit 03c7dd775b05725467a09d080168445ddc101b8c. Sim `src/lib/sims/cuda-q.ts`, tests `cuda-q.test.ts`.

**Scope:** NVIDIA's open platform for hybrid programs on GPUs, simulators and QPUs. **Needs:** hello-quantum (built).

**Model:** Lab: our own function (H, then a loop of CNOTs) on the site's state vector. It is not CUDA-Q.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cu-01 | CUDA-Q is NVIDIA's open (Apache-2.0) platform for programs using CPUs, GPUs and QPUs together (3, 16) | Description | SOURCE-VERIFIED | Repository page; `kernel_intro.rst` lines 6-7 | none |
| cu-02 | CUDA-Q does not need an NVIDIA graphics card: qpp-cpu is a CPU state vector simulator, and the macOS build of the pre-built binaries is CPU-only (5, 6, 36) | Description | SOURCE-VERIFIED | `simulators.rst` lines 23-27; `local_installation.rst` line 272 | none |
| cu-03 | CUDA-Q was not run by us; the page rests on version 0.17.0 documentation (24) | Statement | SOURCE-VERIFIED | Nothing installed | none |
| cu-04 | A kernel is a function run on a QPU or a simulated one; it can take a size and loop (16, 26) | Definition | SOURCE-VERIFIED | `kernel_intro.rst` line 4; the lab shows the idea | none |
| cu-05 | sample collects counts, run returns the value of each run, observe computes an expectation value (28) | Description | SOURCE-VERIFIED | `run_kernel.rst` lines 5-8 | none |
| cu-06 | H then a chain of CNOTs gives all zeros or all ones, half each, for any number of qubits (30) | Theorem | PROVEN | P1; test for 2 to 6 | none |
| cu-07 | Reading a qubit usually changes its state (18) | Theorem | PROVEN | P2 | none |
| cu-08 | The same kernel runs on the chosen target; the backends page lists GPU simulators and quantum computers (36) | Description | SOURCE-VERIFIED | Backends page | none |
| cu-09 | On 28 October 2025 NVIDIA announced NVQLink, an architecture connecting GPUs to QPUs, reached through CUDA-Q (38) | Announcement | SOURCE-VERIFIED | NVIDIA press release, said as the maker's own | none |
| cu-10 | No speed figures are given (40) | Statement | SOURCE-VERIFIED | The page | none |
| cu-11 | Lab rows, Guess, badge and not-shown list (46, 47) | Model output | PROVEN | P1; test | none |

## Proofs

**P1.** H on the first qubit gives (|0...0> + |10...0>)/sqrt2. Each CNOT down the line copies the bit of qubit i to qubit i+1, which is 0 until then. By induction the two terms end as |00...0> and |11...1>, each with chance 1/2.

**P2.** Reading a qubit in a state a|0> + b|1> with both a and b nonzero leaves |0> or |1>, not the state before. Only a state already equal to the result is left unchanged.

## The run

No CUDA-Q listing was run: CUDA-Q is not installed.

## What goes out of date

Version, target names, supported systems, the NVQLink announcement.

## Source errors and errata

- None found in the parts used.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| cuda-q-docs-0-17 | https://github.com/NVIDIA/cuda-quantum | 365482 | `4821292d43cc02ef8e1c6801b4cb31dacac3ee009c859756608c268313fa2519` | licence, what the platform is |
| cuda-q-docs-0-17 | https://raw.githubusercontent.com/NVIDIA/cuda-quantum/0.17.0/docs/sphinx/using/basics/kernel_intro.rst | 3151 | `cc1b5d51a806792a5f9d63e3bf6cb393ebd9e3d754396025fa008efa62023f24` | lines 4-7 |
| cuda-q-docs-0-17 | https://raw.githubusercontent.com/NVIDIA/cuda-quantum/0.17.0/docs/sphinx/using/basics/run_kernel.rst | 13063 | `cca6093408073cd459d21989282a05815495fd647e4ca5571c32f67a43b8cdbf` | lines 5-8 |
| cuda-q-docs-0-17 | https://raw.githubusercontent.com/NVIDIA/cuda-quantum/0.17.0/docs/sphinx/using/backends/simulators.rst | 2635 | `59e5fdefd44e7e692f3999472c008bf8af491dcc22afd1933d54a29118ab388f` | lines 23-27 |
| cuda-q-docs-0-17 | https://raw.githubusercontent.com/NVIDIA/cuda-quantum/0.17.0/docs/sphinx/using/install/local_installation.rst | 51693 | `9e49c8f2a6a1358ee770f71e598f306245bf5d60604d7d1309a3ffb673477a0f` | line 272 |
| cuda-q-docs-0-17 | https://nvidia.github.io/cuda-quantum/0.17.0/using/backends/backends.html | 129826 | `9402bf0e8e7784e360cbeb67ef970d4f4cb7415d0c162e3d50c775e1f5c0be8c` | simulators and hardware |
| cuda-q-docs-0-17 | https://nvidia.github.io/cuda-quantum/0.17.0/using/basics/kernel_intro.html | 127714 | `fad99e392daccf5c834aed3d2652d4fd06dce52186c845b95c75116c75a3135e` | reading pick |
| nvidia-2025-nvqlink-release | https://nvidianews.nvidia.com/news/nvidia-nvqlink-quantum-gpu-computing | 79763 | `caeae58abdef3a721b764083fca96d976024b002314ec2a511e1a753f21dd57b` | date, what NVQLink is, CUDA-Q |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#273](https://github.com/alinademi/quantum-computing-central/issues/273).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
