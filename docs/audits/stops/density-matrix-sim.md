# density-matrix-sim: lesson build (#274)

[Issue #274](https://github.com/alinademi/quantum-computing-central/issues/274). Writer evidence for a new lesson. Written 2026-12-24 for commit d0d90de2349dd482e6e6ebeab488d4a3b620c626. Line numbers refer to `src/content/stops/density-matrix-sim.mdx` at that commit.

**Scope:** density matrices or random trajectories with noise models that approximate real hardware. **Needs:** statevector-sim, noise-channels. **Neighbours:** noise-channels owns the channel types, density-matrix the matrix and its meaning; this lesson owns the two ways to simulate noise and what each costs.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dm-01 | A density matrix stored in full has 4^n complex entries, a statevector 2^n; a general state is fixed by 4^n - 1 real numbers; symmetry saves about half (3, 34, 35, 53) | Counting | PROVEN | P1 | none |
| dm-02 | At 16 bytes per complex number and 30 qubits: 16 GiB and 16 EiB, about a billion times apart (39, lab) | Arithmetic | PROVEN | P1; unit tests at 10, 20, 30 qubits | none |
| dm-03 | A random run picks K_i with probability <psi\|K_i^dag K_i\|psi> and renormalizes (35, 47) | Method | SOURCE-VERIFIED | Isakov p.4 | preprint |
| dm-04 | The expected final state of the random runs is the model's density matrix (18, 20, 49) | Theorem | PROVEN | P2; unit test over all 8 flip paths | none |
| dm-05 | One run returns a value in [-1, 1]; independent runs give a standard error at most 1/sqrt(r) (3, 37, 51) | Theorem | PROVEN | P3; Isakov p.4 | none |
| dm-06 | Worked example: exact 0.8, standard error 0.6/sqrt(r), 0.06 at 100 runs and 0.006 at 10,000 (37, 67 to 69) | Arithmetic | PROVEN | P3, unit tests | none |
| dm-07 | Gate by gate, order r 2^n for runs against 4^n for the matrix (55) | Operation count | PROVEN | P4 | order only, no crossing point claimed |
| dm-08 | Noise models approximate a chip; Aer's automatic device models are "only an approximation" (6, 22, 30, 41) | Software documentation | SOURCE-VERIFIED | Aer 0.18.4 device noise tutorial; Qiskit "Build noise models" says roughly approximates | dated on the page |
| dm-09 | Aer 0.18.4: statevector samples a noisy circuit per shot; density_matrix is a dense method (59) | Software documentation | SOURCE-VERIFIED | AerSimulator page | no program run, said |
| dm-10 | Cirq calls the method quantum trajectories (60); QuTiP has a master equation solver and a Monte Carlo solver (61) | Software documentation | SOURCE-VERIFIED | Cirq noisy simulation page; QuTiP 2, arXiv v1 p.2 | QuTiP 2 is the 2012 paper |
| dm-11 | In the authors' compared examples, their noise model was closer to Google hardware data than depolarizing noise (63) | Experiment | SOURCE-VERIFIED | Isakov p.11 | their own test, one chip family, preprint |
| dm-12 | Lab rows and the guess (67 to 69) | Calculation | PROVEN | P1 to P3; unit tests | seeded draws, made-up flip chance |

## Proofs

**P1.** A state of n qubits is a list of 2^n complex amplitudes. A density matrix is 2^n by 2^n, so 4^n entries, the length of a statevector of 2n qubits. It is Hermitian with trace 1: 2^n real diagonal entries with one constraint and (4^n - 2^n)/2 complex entries above the diagonal give 4^n - 1 real numbers for a general state. At 16 bytes each: 2^30 x 16 = 2^34 bytes = 16 GiB, and 4^30 x 16 = 2^64 bytes = 16 EiB. Their ratio is 2^30 = 1,073,741,824.

**P2.** Let sum_i K_i^dag K_i = I and draw i with p_i = <psi|K_i^dag K_i|psi>. The new state is K_i|psi>/sqrt(p_i). Then E[|psi'><psi'|] = sum over p_i > 0 of p_i K_i|psi><psi|K_i^dag / p_i. A term with p_i = 0 has K_i|psi> = 0, so E = sum_i K_i |psi><psi| K_i^dag, linear in |psi><psi|. Induction on the steps (gates are unitary and linear too) gives E[final |psi><psi|] = the final density matrix.

**P3.** One run gives x = <psi|O|psi> for the final state of that run, in [-1, 1] when the eigenvalues of O are. E[x] = tr(O E[|psi><psi|]) = tr(O rho). Var x <= E[x^2] <= 1, and independent runs add variances, so the mean of r runs has standard deviation at most 1/sqrt(r). For one qubit from |0> with bit flip chance p once, x is +1 with chance 1-p and -1 with p: mean 1-2p = 0.8 at p = 0.1, variance 1 - 0.64 = 0.36, standard error 0.6/sqrt(r). After k flips the exact mean is (1-2p)^k.

**P4.** A one-qubit operator applied to a list of 2^n amplitudes changes pairs, order 2^n work. On a density matrix it acts on the row and the column index of 4^n entries, order 4^n. r runs cost order r 2^n per gate or channel, which is below 4^n in order when r is far below 2^n.

## Source errors and errata

None found in the passages used.

## Registry changes

Added: isakov-2021-qsim. Already listed: johansson-2013-qutip, qiskit-docs, cirq-docs, qiskit-aer-simulator. The lesson already had three reading picks, unchanged. The curriculum row now says the noise models approximate hardware, and lists Isakov et al. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out. Web pages change between fetches, so their hashes identify this copy only.

| Key | Version | Bytes | SHA-256 | Read |
|---|---|---|---|---|
| isakov-2021-qsim | arXiv 2111.02396v1 | 791311 | `bf0b284782accee60826c5163c45014d7738a7855097d5cd6d49fdfb76a17956` | PDF pp. 1, 4, 11 |
| johansson-2013-qutip | arXiv 1211.6518v1 | 933634 | `bfaeb5108eff5ea27c569d8847dcc081cfdb028e4b8304844d9f06aad8c06d90` | PDF pp. 1, 2 |
| qiskit-aer-simulator | Aer 0.18.4, dated 17 November 2026 | 98125 | `f1e332fbbb5b8dd09ff45bf18310f21b8d49ca83ed1c8b5259c25360ad8b4bd0` | method list |
| Aer device noise tutorial | Aer 0.18.4, dated 17 November 2026 | 47881 | `dd61fd75a761c1037aef0cd69a2ba250060338f754e85b524d194efaa1d1ee4c` | introduction |
| cirq-docs (noisy simulation) | updated 10 December 2026 | 158370 | `7beabc2f3ca68e2b9451dfda40e4e27a4b2f31996ad4e4fb9581003a49fffc48` | trajectories passage |
| qiskit-docs (build noise models) | page | 731138 | `29c5956b6f676c5024def7f9dc63ae2c1d4b0ba19ceac9b64cc0d77f56e13321` | noise model passage |

**Not checked:** later versions of the preprint and of QuTiP; running any of the named simulators; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#274](https://github.com/alinademi/quantum-computing-central/issues/274).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
