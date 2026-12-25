# mid-circuit: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). It was read only after the attack and the lab run below.

L = `src/content/stops/mid-circuit.mdx`, S = `src/lib/sims/mid-circuit.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| mc-01 | A result found during a circuit can choose a later gate or reset a qubit; measuring only at the end is a false belief (L2, L3, L5, L6, L16) | Definition and example | PROVEN | None found | Proof 2; Córcoles et al., PDF p. 1, "circuits in which future states depend on outcomes of measurements that happen during the circuit" |
| mc-02 | Kid: reading the quantum part changes its state (L16) | Born rule, projection | FALSE without a condition | \|0⟩ read in the 0/1 basis stays \|0⟩ | F2 |
| mc-03 | Bell pair: the result is 0 or 1 with chance 1/2, and the pair goes to 00 or 11 (L22) | Example | PROVEN | By hand | Proof 1 |
| mc-04 | X on q1 after a 1 gives q1 = 0 always; X on q0 resets q0; neither brings back the superposition (L22) | Example | PROVEN | All 12 settings | Proof 2 |
| mc-05 | p_m = ⟨ψ\|P_m\|ψ⟩, state P_m\|ψ⟩/√p_m, average Σ U_mP_mρP_mU_m† (L28) | Formula; orthogonal projectors that sum to I | PROVEN from the projection postulate | p_m = 0 is excluded in the text | Proof 1 |
| mc-06 | Reset is ρ to \|0⟩⟨0\|, not unitary; linear extension A to tr(A)\|0⟩⟨0\| (L28) | Channel | PROVEN | 2,000 random complex states of 2 and 3 qubits | Proof 2 |
| mc-07 | Resetting one part leaves the other part's reduced state unchanged and removes the correlations (L28) | Theorem | PROVEN only when averaged over the result; the page did not say so | With the result kept, an entry of the partner's state moved by up to 0.756 in 2,000 random cases; for a Bell pair it goes from I/2 to \|m⟩ | Proof 3; F1 |
| mc-08 | The gate must follow within the coherence times (L28) | Hardware condition | SOURCE-VERIFIED | Read the body | Córcoles et al., PDF p. 3 (printed 3) |
| mc-09 | Córcoles et al. 2021 showed real-time feedback and feed-forward in adaptive phase estimation on superconducting qubits, Figs. 1 to 3 (L28) | Experiment | SOURCE-VERIFIED | Read the body and the figures | PDF pp. 1 to 4 |
| mc-10 | Lab, Guess "0%" (L32 to L35, S) | Exact simulation and samples | PROVEN | See Lab | F3 |

## Proofs

1. P_mP_n = 0 for m ≠ n and ΣP_m = I, so Σp_m = 1. The branch after U_m is U_mP_m\|ψ⟩/√p_m, and its projector times p_m is U_mP_mρP_mU_m†. Repeating the measurement on P_m\|ψ⟩/√p_m gives m with chance ⟨ψ\|P_mP_mP_m\|ψ⟩/p_m = 1. For (\|00⟩ + \|11⟩)/√2 and P_m on q0 the branches are \|00⟩ and \|11⟩, 1/2 each.
2. X^m\|m⟩ = \|0⟩, so Σ_m X^m\|m⟩⟨m\|ρ\|m⟩⟨m\|X^m = tr(ρ)\|0⟩⟨0\|. Orthogonal inputs go to one output, so no operation undoes it. The X on q1 sends the Bell branches to \|00⟩ and \|10⟩; the average is diagonal, not the superposition.
3. On qubit A of ρ_AB the same sum is Σ_m \|0⟩⟨0\| ⊗ ⟨m\|ρ_AB\|m⟩ = \|0⟩⟨0\| ⊗ ρ_B. For one kept result the other part is ⟨m\|ρ_AB\|m⟩/p_m, which is ρ_B for both results only if the measurement of A tells nothing about B.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| corcoles-2021-dynamic | https://arxiv.org/pdf/2102.01682v1 | v1, the only version listed; PRL 127, 100501 was not opened | `c2caa7e7d3c8863ff01b643e8aed6de2f931a4c56c2f53f2d344617ed898fe7e` | PDF p. 1: definition; p. 2: Fig. 1; p. 3: IPE, pointer qubit, feedback and feed-forward; p. 4: Fig. 3 ("total qubit reset latency of 1.4 µs"), reset error 0.01 after two cycles; p. 8 (supplement): median T2 echo 59.93 µs and 41.92 µs |
| ibm-feedforward | https://quantum.cloud.ibm.com/docs/en/qiskit/classical-feedforward-and-control-flow | page of that day | `113c8f8368d3369755bf370356bdb56263b7bdd066ce9ec4c840894a63992c67` | "if statement": measure, X if the result is 1, measure again |

IBM's page "Execute dynamic circuits" (SHA-256 `054537f0af6e3c1c9d455d01128e3e3a6a62faa872cd1430656ab1472e3936ba`) was read too: on 2026-12-25 it lists limits on the number of if statements and on nested conditions. The lesson does not repeat them, because they change often.

## Lab

A separate script with its own closed forms drove the page in Chromium: all 12 settings, each to the last step, with 100 shots. The odds agree with the hand values, no shot fell on an impossible result, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 49 changes, 3 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the rounding of an exact 0, + against − for a chance of 0, and an unknown action name in the Guess that falls to the same branch. (A fourth change, the text before the result, is seen by a test added after that run.)

## Findings

- F1, P2, L28: the claim on resetting one part (mc-07) left out "averaged over the result". Fixed in 4363d990953e34165a010bb5b5bab217d9b9ee7b.
- F2, P2, L16: mc-02. It now says "usually changes". Fixed in the same commit.
- F3, P2, L22: the student text gave the answer to the Guess ("X on q1 makes q1 zero in either case"). The worked example is now the reset. Fixed in the same commit.
- F4, P2, L16, L22: "while the circuit runs" needs a time limit, which only the engineer level had. Now at every level, with the numbers of Córcoles et al. at the engineer level. Fixed in the same commit.
- F5, P3, S: the step for a result did not say that its state is before the action, and the last title said "feed-forward" also for "Do nothing". Fixed in the same commit.
- F6, P3: one reading pick was about the next lesson, and one opened an abstract. Fixed in 7a0c5553a0353a44556df18f3cff8b030f04c3b5 and 02df3f6128aec8b21e2db4bb123f549eadc4bb6c.
- F7, P3, kid level: "branch probability" was not explained, and "density matrix" and "reduced state" had no link. Fixed in 669edecb7aa9e77183abf9a614c2ecf8d6d733bc and 05e7b44330ecd9b4deeb01a18e17986ab64f0b8d.
- F8, P3, kid level: the starts + and − were not explained. Fixed in aa24c10b6c3411bfaa0b0bbc768c9dd1897c6e7d.

The strongest attack that failed: a joint state whose other part changes on average after a reset (Proof 3).

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed. The shared lab shows ideal odds as whole percents, under the heading "ideal probability (rounded)". No chance in this lab falls on a half percent. The rounding is in shared files, was left alone, and has its own ticket, #650.
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| mc-11 | The same measurement at once gives the same result, in the ideal case | PROVEN | Proof 1 |
| mc-12 | Averaged over the result, ρ_AB goes to \|0⟩⟨0\| ⊗ ρ_B; with the result kept, a Bell partner is in \|m⟩ | PROVEN | Proof 3 |
| mc-13 | A qubit that was reset can be used again, so a circuit may need fewer qubits | PROVEN by example | Córcoles et al., PDF pp. 2 and 3: one pointer qubit for all bits of the phase |
| mc-14 | Measuring and resetting twice took 1.4 μs with reset error 0.01; median echo coherence times about 60 and 42 μs | SOURCE-VERIFIED | Córcoles et al., PDF pp. 4 and 8 |
| mc-15 | Teleportation ends with two results that choose the last gates | PROVEN in the lesson teleportation | [Its ledger](teleportation.md) |
| mc-16 | The branch probability is the chance of the result named in that step (kid) | PROVEN | Born rule; tested |
| mc-17 | + is equal parts of 0 and 1, and − has the 1 part upside down (kid) | PROVEN | Definition |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 12 settings of the lab again with separate code and found no wrong value. It opened Córcoles et al. at p. 4 and p. 8 and compared the numbers.
