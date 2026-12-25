# deferred-measurement: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). It was read only after the attack and the lab run below.

L = `src/content/stops/deferred-measurement.mdx`, S = `src/lib/sims/deferred-measurement.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dm-01 | Measurements with finitely many outcomes in a finite ideal circuit can move to the end, with records and quantum control (L3, L16, L22, L28) | Theorem | PROVEN; the answer did not say what stays the same | 1,500 random adaptive circuits with two measurements and reuse, complex gates: joint odds and conditional states agree | Proofs 1 and 2; F1 |
| dm-02 | Myth: the joint state is not the same; final statistics and reduced state are (L5, L6) | Counterexample and theorem | PROVEN | \|+⟩\|0⟩ | Proof 3 |
| dm-03 | A CNOT, then measuring both, gives the joint odds of measure and flip (L22) | Example | PROVEN | All settings | Proof 1 |
| dm-04 | If q0 is used again, copy its label to a helper; ignoring the helper removes the interference (L22, L28) | Theorem | PROVEN | Random gates on q0 after the copy | Proof 1 |
| dm-05 | With no copy, \|+⟩\|+⟩, CNOT and H on q0 give 0 every time, not 50/50 (L22, L28) | Example | PROVEN | By hand | CNOT\|++⟩ = \|++⟩, H\|+⟩ = \|0⟩ |
| dm-06 | XX is 0 after early measurement of \|+⟩\|0⟩ and +1 for the Bell pair (L22, L28) | Example | PROVEN; XX was not defined for the student | By hand | Proof 3; F3 |
| dm-07 | Kraus form, V isometric, extends to a unitary, gives the early instrument, repeat (L28) | Theorem; finite dimension, finitely many outcomes | PROVEN | Random instruments in dimension 2 and 3 | Proof 2 |
| dm-08 | Can add qubits, gates and time (L28) | Cost | PROVEN by construction | None found | One helper for each kept result; IBM course, "an additional qubit for each standard basis measurement" |
| dm-09 | "q0 P(0), omit helper (incorrect alternative)" (S:16) | Lab label | FALSE for 10 of 12 starts | With target \|0⟩ or \|1⟩ the chance without the helper is right, because the target holds the record; it is wrong only for target \|+⟩ with control \|+⟩ or \|−⟩ | 1/2 + 2xyuv; F4 |
| dm-10 | Lab, Guess "50%" (L32 to L35, S) | Exact simulation and samples | PROVEN | See Lab | F2 |

## Proofs

1. Let the state be Σ_m\|m⟩\|ψ_m⟩. Early: result m with chance ‖ψ_m‖², rest U_m\|ψ_m⟩/‖ψ_m‖. Deferred: Σ_m\|m⟩U_m\|ψ_m⟩, and a measurement of the first register gives the same chance and state. With reuse, the copy gives Σ_m\|m⟩\|m⟩_R\|ψ_m⟩. Later gates G_m on the rest and the first register, controlled by R, give Σ_m\|m⟩_R G_m(\|m⟩\|ψ_m⟩), so measuring R gives branch m of the early circuit. The partial trace over R has no terms with m ≠ m′.
2. V†V = Σ_{m,r,m′,r′} ⟨m\|m′⟩⟨r\|r′⟩K†_{m,r}K_{m′,r′} = Σ_{m,r} K†_{m,r}K_{m,r} = I. V maps an orthonormal basis to an orthonormal set. Extend both to bases of the space with fresh workspace, which gives a unitary. Measuring R projects on m, and the trace over E gives Σ_r K_{m,r}ρK†_{m,r}. A later step that depends on earlier results is Σ_m\|m⟩⟨m\| ⊗ (step for m), which keeps the records. Induction over a finite list of measurements defers them all. A classical function of the records is a reversible gate \|m, y⟩ to \|m, y ⊕ g(m)⟩.
3. Early: ½(\|00⟩⟨00\| + \|11⟩⟨11\|), and XX swaps \|00⟩ and \|11⟩, so ⟨XX⟩ = 0. The Bell state is an eigenstate of XX with value +1. For control x\|0⟩ + y\|1⟩ and any target of the menu the deferred value is 2xy (real x, y).
4. Measurements on different registers have commuting projectors, so the order does not change the joint odds. Σ_m(P_m ⊗ I)ρ(P_m ⊗ I) has the same partial trace over the first register as ρ, because tr(P_mA) summed over m is tr(A). So a result that nobody reads can be left out.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost | page of that day | `08710f21c39dbb5b9ed9e88c50d15ee0f064734f9ab83489c9c3aa854ec3a5a0` | "The principle of deferred measurement" |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture2.pdf | Spring 2009 | `f1cc313409123fb1a1a188f11bc38bc189d044cdb26eeb9a00e0615a5966d040` | Section 2, PDF pp. 2 and 3 (printed 2 and 3): H, measurement, H against H, CNOT to a fresh qubit, H |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 24 settings, each to the last step, with 100 shots. The odds agree with the hand values within the page's rounding, no shot fell on an impossible result, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 141 changes, 4 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the order of two arguments inside a real part, + against − for an average that is 0, a missing absolute value for rounding dust in the gap, and the rounding of an exact 1 in the Guess index.

## Findings

- F1, P2, L3, L16, L22: the answer did not say that the joint odds stay the same, and the kid and student levels did not say that the other qubits are left in the same state for each result (Scope: conditioned outputs). Fixed in abf266469ba68a02e8c043cdacadf712755b110d.
- F2, P2, L22, L28: the text above the lab gave the answer to the Guess. New Guess: no helper, target \|0⟩. Fixed in the same commit.
- F3, P2, L22, S: XX and ZXX were used and explained nowhere on the page. Fixed in the same commit.
- F4, P2, S: the label in dm-09. It now says "no helper (not safe in general)". Fixed in the same commit.
- F5, P2, L22: the price (helpers, two-qubit gates, longer life, no reuse) stood only at the engineer level, and only in part. Fixed in the same commit.
- F6, P3: "joint odds" was not explained, the kid level did not explain the gap row, and "Kraus operators" had no link. Fixed in 669edecb7aa9e77183abf9a614c2ecf8d6d733bc.
- F7, P3, kid level: the starts + and − were not explained. Fixed in aa24c10b6c3411bfaa0b0bbc768c9dd1897c6e7d.

The strongest attack that failed: a second measurement that depends on the first result, on a qubit that is used again (Proof 1, Proof 2).

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed. The shared lab shows ideal odds as whole percents, under the heading "ideal probability (rounded)". Here an exact 12.5% shows as 13%. The rounding is in shared files, was left alone, and has its own ticket, #650.
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| dm-11 | For each result, the other qubits are left in the same state | PROVEN | Proof 1 |
| dm-12 | The order of the final measurements does not matter, and a result nobody reads can be left out | PROVEN | Proof 4 |
| dm-13 | Deferring gives up the qubits that early measurement and reset would save | PROVEN by construction | A deferred result needs its own register until the end |
| dm-14 | Guess: \|+⟩\|0⟩, no helper, gives q0 = 0 with chance 50%, and 100% for \|+⟩\|+⟩ | PROVEN | (\|00⟩ + \|10⟩ + \|01⟩ − \|11⟩)/2; dm-05 |
| dm-15 | Later measurements that depend on m, and classical processing, are covered | PROVEN | Proof 2 |
| dm-16 | The joint odds are the chances of every combination of results; the largest gap between the two ways is 0 (answer, kid, student) | PROVEN; tested | Proof 1 |
| dm-17 | + is equal parts of 0 and 1, and − has the 1 part upside down (kid) | PROVEN | Definition |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 24 settings of the lab again with separate code and found no wrong value. It checked the isometry built from the Kraus operators by hand.
