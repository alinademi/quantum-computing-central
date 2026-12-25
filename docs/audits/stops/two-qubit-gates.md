# two-qubit-gates: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md), findings F06-TQ-01 to F06-TQ-05. It was read only after the attack below.

L = `src/content/stops/two-qubit-gates.mdx`, S = `src/lib/sims/two-qubit-gates.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| tq-01 | iSWAP sends 01 to i·10 and 10 to i·01 (L18, L24, L32) | Definition, one of two signs in use | PROVEN | The cited review has −i. The page did not say so: finding T2 | Proof 1 |
| tq-02 | √SWAP squares to SWAP; eigenvalue 1 on the symmetric space, i on the antisymmetric one (L18, L24, L32) | Theorem | PROVEN | −1 has two roots; the page names the root i it uses | Proof 2 |
| tq-03 | R_PP(θ) = e^(−iθP⊗P/2); RZZ changes phases only and can entangle ++ (L6, L24, L32) | Definition, theorem | PROVEN | The four odds after RZZ at 90° on ++ stay 1/4 | Proof 3 |
| tq-04 | MS(θ) = RXX(θ) here, maximal at 90° on 00, not on every input; phase conventions vary (L18, L24, L32) | Convention, theorem | PROVEN | On ++ it gives only a global phase | Proof 3; Sørensen and Mølmer p. 2 and Eq. (5) |
| tq-05 | fSim block (cos θ, −i sin θ), 1 on 00 and e^(−iφ) on 11 (L34) | Definition | SOURCE-VERIFIED | Compared each sign | Foxen et al., Eq. (1), PDF p. 1 |
| tq-06 | ECR = (XI − YX)/√2 with q0 on the left; IBM's convention, order changed (L34) | Convention | SOURCE-VERIFIED | Swapped the wires of IBM's (IX − XY)/√2, and compared all 16 entries | IBM ECRGate page |
| tq-07 | ECR on 00 gives a product state; on \|+⟩\|0⟩ it entangles (L24) | Example | PROVEN | Lab concurrence 0 and 1 | Proof 4 |
| tq-08 | ECR is an echo: two opposite cross-resonance pulses and a flip (L18, L24) | Source | SOURCE-VERIFIED | Looked for one pulse only: the figure shows two halves and the echo pulse | Sheldon et al., Fig. 1(a), PDF p. 1 |
| tq-09 | C = 2\|ad − bc\| is 0 exactly for product states and 1 for maximal entanglement (L34) | Theorem; pure, normalized, two qubits | PROVEN | 20,000 random states against 2√det ρ_A | Proof 5 |
| tq-10 | RZZ on 00 adds only a global phase; at 90° on ++ the concurrence is 1 (L34) | Example | PROVEN | By hand | Proof 3 |
| tq-11 | Trapped ions use MS-like gates, some superconducting devices ECR, tunable couplers exchange and fSim-like gates (L18, L26) | Hardware, no numbers | SOURCE-VERIFIED | No claim of "all" or "best" | Kirchmair et al., Sections 2 to 4, PDF pp. 2, 7 and 8; Sheldon et al.; Foxen et al., Figs. 3 and 4, PDF pp. 4 and 5; Krantz et al., PDF pp. 31 to 33 and 37 to 38 |
| tq-12 | A controlled gate is block-diagonal by control; exchange gates couple only 01 and 10 (L36) | Definition | PROVEN | Matrix entries | Direct |
| tq-13 | Lab: eight families, matrices, inverse, second use, concurrence (L40 to L43, S) | Exact calculation | PROVEN | See Lab | Lab |
| tq-14 | Guess: RZZ at 90° on ++ (S) | Guess | FALSE as a question | The myth line and L34 give the answer in the same words | Finding T1 |

## Proofs

1. The matrix is a permutation with phases (1, i, i, 1), so it is unitary. Its inverse has −i in place of i. With θ = 90° and φ = 0 the fSim block is (0, −i; −i, 0) and the other entries are 1: that is this inverse. On |++⟩ it gives (1, i, i, 1)/2, so C = 2|1/4 − i²/4| = 1. SWAP gives (1, 1, 1, 1)/2 and C = 0.
2. SWAP has eigenvalue 1 on 00, 11, 01+10 and −1 on 01−10. The page's gate is (1+i)/2·I + (1−i)/2·SWAP: eigenvalues 1 and i, squares 1 and −1. On 01 it gives (1+i)/2 on 01 and (1−i)/2 on 10; each has squared size 1/2.
3. (P⊗P)² = I, so R = cos(θ/2) I − i sin(θ/2) P⊗P. For Z the entries are e^(∓iθ/2) on the diagonal, so no odds change. At 90° on ++, ad − bc = (e^(−iπ/2) − e^(iπ/2))/4 = −i/2, so C = 1. RXX is the same with H on both wires, so it takes 00 to C = 1, and ++ is an eigenvector.
4. XI maps 00 to 10 and YX maps 00 to i·11, so ECR on 00 is |1⟩(|0⟩ − i|1⟩)/√2, a product. On (00 + 10)/√2 it gives (1, i, 1, −i)/2: ad − bc = (−i − i)/4, so C = 1.
5. ρ_A = MM† for the coefficient matrix M = (a, b; c, d), so det ρ_A = |ad − bc|². The eigenvalues are λ and 1−λ, and C = 2√(λ(1−λ)): 0 only if one of them is 0 (a product), 1 only if both are 1/2.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | v5, 7 Jul 2021 | 2026-12-25 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | 200 | PDF p. 32 (Eq. (110), iSWAP with −i), 31 to 33 (IV.E), 36 (couplers that switch the interaction on and off), 37 and 38 (IV.G; p. 37: qubit 1 driven at the frequency of qubit 2); printed the same |
| sorensen-1999-ions | https://arxiv.org/pdf/quant-ph/9810039v2 | v2, 26 Jan 1999 | 2026-12-25 | `cbd3194cb9d2b82fdabcfb850bde4718ac96ab406f95d1c7b4e44d06978a2586` | 200 | PDF p. 2 and Eq. (5) |
| kirchmair-2009-ion-entanglement | https://arxiv.org/pdf/0810.0670v2 | v2, 8 Sep 2009 | 2026-12-25 | `8497631d9ede46d3ea7badf27ac35fb5358fbcb95a01ed4f3f715c857057034e` | 200 | Sections 2, 3 and 4 start on PDF pp. 2, 7 and 8 |
| sheldon-2016-cr | https://arxiv.org/pdf/1603.04821v1 | v1, 15 Mar 2016 | 2026-12-25 | `386feedc3dcefe08052455359e05c56db7ac5341e4e19808de98e894abdb1449` | 200 | Fig. 1(a), PDF p. 1 |
| foxen-2020-fsim | https://arxiv.org/pdf/2001.08343v2 | v2, 3 Feb 2020 | 2026-12-25 | `91c063faa7ac86b08e5f45982195e3512023e41f35da0daac80ed70fff368095` | 200 | Eq. (1), PDF p. 1; Fig. 3, p. 4; Fig. 4, p. 5 |
| IBM ECRGate | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.ECRGate | page of 2026-12-25 | 2026-12-25 | `daf7306b621e847662939ef9b0af4e3fe9e4e90e383befbd6c1c1bf7bed7dcef` | 200 | (IX − XY)/√2 and both printed matrices |

Title and author on each body match the registry. Not committed: no license to redistribute was checked.

## Lab

A separate Python script recomputed every state, matrix entry, concurrence and row for all 1,792 settings. No difference. SWAP on 20,000 random product states left the concurrence below 1e-15.

In Chromium, on the built candidate at 390 px: every step of all 1,792 settings (5,376) had the expected title, note, rows and percentages, and each Guess choice gave the right verdict. No console errors. The page check at its set widths found 0 problems.

One-place changes of the final lab file: 140 tried, 8 passed the tests: three orders of arguments inside |ad − bc|, three unused inputs of the Guess, and the two choices that the Guess does not take. Over the 1,792 settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step, none changed a text, a number or a draw.

On the joined build every step of all 1,792 settings (5,376 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

## Findings

- **T1, P2, S, fixed in `82126a0bf20836d8ea759c3ee7dfb55f440c5ea2`.** The page answered its own Guess. It now asks what iSWAP does to ++.
- **T2, P2, L32, fixed in `ea3bd4922106cc8eb1e19c9466e7893439169905`.** The page's iSWAP has i. The review it cites, and its own fSim at 90° and 0, have −i. A reader who compared them found a clash with no word about it.
- **T3, P2, L24, fixed in `d76877255fe16864dbb3412968a04c83e652fca4`.** Student level had no worked numbers for any gate.
- P3, fixed in `7d0cab123752b5bff6a8dc9ad652b8f20e51fbd8`: "amplitudes" at kid level.
- **T4, P2, L24, fixed in `567e6a2df1029a7ceb30e5b0ce899793acd917fe` and `9258b6a9123c7e61d64c107bd35327ab5596f0dc`.** The student level named RXX, RZZ and fSim without saying what they do to a state. The lab shows a concurrence that only the engineer level defined. Cross-resonance and tunable couplers were names only.
- **T5, P2, kid level and S, fixed in `567e6a2df1029a7ceb30e5b0ce899793acd917fe`.** The lab words θ, φ, Inverse, † and concurrence were not explained there, and a lab note said "exact adjoint". The answer did not name the gates of the Scope.

## Changed claims, 2026-12-25, revision 05e7b44330ecd9b4deeb01a18e17986ab64f0b8d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| tq-15 | Krantz et al., Eq. (110), write iSWAP with −i | SOURCE-VERIFIED | PDF and printed p. 32 |
| tq-16 | That gate is the inverse of the one here, and equals fSim at θ = 90°, φ = 0 | PROVEN | Proof 1 |
| tq-17 | √SWAP on 01 gives (1+i)/2 on 01 and (1−i)/2 on 10, each with chance 1/2 | PROVEN | Proof 2 |
| tq-18 | Guess: iSWAP makes ++ maximally entangled, SWAP leaves it as it is | PROVEN | Proof 1; literal values in the test |
| tq-19 | RXX(θ) on 00 gives cos(θ/2) on 00 and −i sin(θ/2) on 11; RZZ(θ) multiplies 00 and 11 by e^(−iθ/2), 01 and 10 by e^(iθ/2) (student) | PROVEN; tested | Proof 3 |
| tq-20 | fSim(θ, φ) on 01 gives cos θ on 01 and −i sin θ on 10, and e^(−iφ) on 11 (student) | SOURCE-VERIFIED; tested | tq-05 |
| tq-21 | The concurrence 2\|ad − bc\| is 0 for a product state and 1 for a maximally entangled one (kid, student) | PROVEN | Proof 5 |
| tq-22 | Cross-resonance drives one qubit at the frequency of the other; a tunable coupler switches the link on and off (student) | SOURCE-VERIFIED | Krantz et al., PDF pp. 37 and 36 (printed the same) |

## Not checked

- Screen reader (#587).
- Which machines use which gate today. The page says "some" and gives no date.
