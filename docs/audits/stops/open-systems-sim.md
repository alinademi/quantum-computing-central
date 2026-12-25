# open-systems-sim: lesson build (#296)

[Issue #296](https://github.com/alinademi/quantum-computing-central/issues/296). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2d97522cbc64f84e602f5a1bd276de130a13674b. Line numbers refer to `src/content/stops/open-systems-sim.mdx` at that commit.

**Scope:** Simulate the physics under the gates: Hamiltonians, pulses, decay (QuTiP; Qiskit Dynamics is no longer maintained).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| os-01 | A pulse simulator steps a changing Hamiltonian with decay; its numbers are only as good as the model and the steps (lines 2-3, 16-25, 33-39) | Method | SOURCE-VERIFIED; PROVEN | Lambert v2 pp. 14-16; P2, P3 | none |
| os-02 | QuTiP is a Python library that solves the Lindblad equation; its version 5 paper is in Physics Reports, 2026 (lines 41, 58-60) | Report | SOURCE-VERIFIED | Lambert v2 pp. 1, 15 (eq. 3); Crossref record 10.1016/j.physrep.2025.10.001, January 2026 | the journal text was not read; said |
| os-03 | Qiskit Dynamics is archived and no longer maintained, as its page said on 24 December 2026 (line 41) | Dated fact | SOURCE-VERIFIED | repository page: archived on 31 October 2025, read-only | dated on the page |
| os-04 | Three-level model in the drive frame, eq. (3) of Motzoi and others; six-state gate error, eq. (6), level 2 counts as wrong (lines 56, 62) | Model and definition | SOURCE-VERIFIED; test | Motzoi v3 p. 2; test feeds the solver the pulse control lesson's samples and gets its numbers | none |
| os-05 | Lindblad terms: level 1 to 0 at rate 1/T1, level 2 to 1 at rate 2/T1, no 2 to 0; pure dephasing by level number with rate 1/T2 - 1/(2 T1); T1 = T2 chosen; T2 at most 2 T1 (lines 58-60) | Model | PROVEN (P4); stated as a choice | P4 | a chosen model, not a fitted chip; said |
| os-06 | Idle fidelity F = 1/2 + e^(-t/T1)/6 + e^(-t/T2)/3 (lines 64-66) | Theorem | PROVEN (P4); test | P4; test runs the solver with no drive | no drive and no level 2; said |
| os-07 | Worked example: 0.132%, 0.032%, 0.100% at 40 ns; 0.208%, 0.008%, 0.200% at 80 ns; 0.050% at 20 ns with the second signal; T1 = T2 = 20 µs (lines 43-48) | Model output | PROVEN under the model; test | test; P4 for the waiting numbers | made-up decay times; said |
| os-08 | The simplest rule keeps the total 1 but can give a chance below zero, and stretches a turning part by sqrt(1 + (w h)^2) a step; level 2 turns at about 2.5 rad/ns (lines 6, 23, 68) | Theorem | PROVEN (P2, P3); test | P2, P3; test | none |
| os-09 | The fine rule is fourth-order Runge-Kutta; steps half as long change no gate error in the lab by 1% (line 68) | Numerical check | PROVEN by running | all 42 settings run: worst change 0.11%; the test repeats 12 of them | none |
| os-10 | A solver that picks its own steps can jump past a short pulse in a long idle stretch; set max_step (line 70) | Report | SOURCE-VERIFIED | Lambert v2 p. 15 | the authors' advice for QuTiP |
| os-11 | Density matrix 4^n entries; the full map of one step 16^n; jump runs follow 2^n amplitudes (line 72) | Counting | PROVEN (P5) | P5 | dense form; libraries may store it sparsely |
| os-12 | Jump runs average to the master equation; error shrinks as one over the square root of the runs; mcsolve uses 500 by default (line 72) | Theorem and report | PROVEN (P1); SOURCE-VERIFIED | P1; Lambert v2 pp. 24-25 | P1 is for one small step; the statistical rate is that of any average of independent runs |
| os-13 | Myth, kid picture, limit and lab text (lines 5-6, 16-27, 50, 76-79) | Framing and model output | PROVEN under the model; tests | tests run every lab setting | not shown: two-qubit gates, noise with memory, line distortion, a real device |
| os-14 | Graphics chips can speed up such work; a program can search for better pulses (line 72) | Pointer to other lessons | SOURCE-VERIFIED | Lambert v2 p. 21 (section 3.2.5, GPU acceleration); the pulse search is the optimal control lesson's own audited subject | no speed figure given |

## Proofs

**P1.** Take a pure state r = |p><p| and a small step h. Jump n happens with chance h <p|Cn+ Cn|p> and leaves Cn p, normalized. Otherwise the state is (1 - i h K) p, normalized, with K = H - (i/2) sum Cn+ Cn. The squared length of (1 - i h K) p is 1 - h sum <p|Cn+ Cn|p> + O(h^2), which is the chance of no jump. So each branch's chance cancels its normalizing factor, and the average is h sum Cn r Cn+ + (1 - i h K) r (1 + i h K+) = r + h (-i [H, r] - {sum Cn+ Cn, r}/2 + sum Cn r Cn+) + O(h^2). Both sides are linear in r, so this holds for mixtures.

**P2.** The simplest rule adds h times a slope whose trace is zero, so the trace stays 1. Take H = (W/2) X, no decay, r = |0><0|. One step gives the matrix with rows (1, i h W/2) and (-i h W/2, 0). Its determinant is -(h W/2)^2 < 0, so it has a negative eigenvalue: a measurement in that basis has a negative "chance".

**P3.** For dz/dt = i w z the simplest rule gives z(k+1) = (1 + i h w) z(k), of length sqrt(1 + (h w)^2) times z(k), while the true solution keeps its length.

**P4.** With no drive and level 2 empty, nothing fills level 2 (decay only lowers). The equations are r11' = -r11/T1, r00' = r11/T1 and r01' = -(1/(2 T1) + g) r01 with g = 1/T2 - 1/(2 T1), so r01 decays as e^(-t/T2). Start |0>: fidelity 1. Start |1>: e^(-t/T1). Each of the four states on the equator: 1/2 + e^(-t/T2)/2. The average of the six is (1 + e^(-t/T1) + 2 + 2 e^(-t/T2))/6 = 1/2 + e^(-t/T1)/6 + e^(-t/T2)/3. For level numbers i and j, the dephasing term with C = sqrt(2 g) diag(0,1,2) multiplies r_ij by -g (i - j)^2.

**P5.** n qubits have 2^n basis states, so a density matrix has 4^n entries, and a linear map from such matrices to such matrices has 4^n × 4^n = 16^n.

## Source errors and errata

None found. The approved plan called the QuTiP 5 paper a preprint; a Crossref search shows it in Physics Reports (January 2026), and the page says so.

## Registry changes

Added lambert-2026-qutip5 and qiskit-dynamics-repo. The picks are QuTiP 5 sections 3.2.3 and 3.2.7 in place of the QuTiP 2 abstract page (the plan gave page 25 for the second; section 3.2.7 starts on page 24). The curriculum line and its source column were changed as approved.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| lambert-2026-qutip5 | https://arxiv.org/pdf/2412.04705v2 | 4322959 | `0c906cbfd73ce0bf588d6dce9049bf824eaf950e0e985afdf932e3716b8ba2af` | 1, 14-16, 21, 24-25 |
| motzoi-2009-drag | https://arxiv.org/pdf/0901.0534v3 | 232513 | `9a88f90c4e000e1a7a878ade24c98d47fd7096ecd5c6b6d57d3e444419e9988e` | 1-4 |
| qiskit-dynamics-repo | https://github.com/qiskit-community/qiskit-dynamics | 272131 | `87416872ca1cd6617ab9d79a90610ed9c28b3bb222325cfa00daacc84c8d335d` | the front page (a web page) |

**Not checked:** the journal text of the QuTiP 5 paper; QuTiP itself was not run; no chip data; screen readers (#587).

**Join:** pulse-control, open-systems and density-matrix-sim could link `/learn/open-systems-sim/`.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#296](https://github.com/alinademi/quantum-computing-central/issues/296).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Registry note only: `docs/references.md` now says that the "One pick only" note is out of date for this stop. No lesson text and no claim changed.
