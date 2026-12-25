# parity-measurement: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). A few of its headline lines were seen in a search before the attack was finished; its text was read only after the attack and the lab run below.

L = `src/content/stops/parity-measurement.mdx`, S = `src/lib/sims/parity-measurement.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pm-01 | A ZZ parity measurement tells if two qubits agree or differ and measures neither bit (L3, L28) | Definition and theorem; ideal circuit | PROVEN; "two data bits agree" also held only for 0 and 1 values, not for the qubit states | \|+⟩\|+⟩: equal qubits, yet each result has chance 1/2 | Proof 1; F2 |
| pm-02 | Myth: measuring both bits gives the same parity statistic but can destroy coherence (L5, L6) | Theorem | PROVEN | Random mixed states | Proof 2 |
| pm-03 | Kid: "yes" alone does not say which bits; a known card gives the other; both possibilities can still cancel later (L16) | Theorem | PROVEN | None found | Proof 1 |
| pm-04 | Two CNOTs write the XOR; 0 is even, 1 is odd (L22, L28) | Theorem | PROVEN | All four basis inputs, then random complex ones | Proof 1 |
| pm-05 | \|++⟩ gives a Bell state for each result (L22) | Example | PROVEN; the states and the chance 1/2 were not written out | By hand | Proof 1; F1 |
| pm-06 | "so coherence survives" (L22) | Theorem | PROVEN only inside one parity; for a state of mixed parity it is lost, and the student text did not say so | \|+⟩\|0⟩ ends as \|00⟩ or \|10⟩ | Proof 1; F1 |
| pm-07 | XX is +1 after each result for \|++⟩, and 0 after both Z values (L22, L28) | Example | PROVEN; XX was used and not defined for the student | By hand | Proof 2; F3 |
| pm-08 | p± = tr(P±ρ), state P±ρP±/p± (L28) | Formula; normalized ρ, p± > 0 | PROVEN | 300 random mixed states, error below 1e-14 | Proof 1 |
| pm-09 | "The same parity check reads the bit-flip code syndrome" (L28) | Theorem | FALSE as written: one check is half of it | Checks ZZI and IZZ are both needed: with ZZI alone, a flip on qubit 3 is not seen | Proof 3; F4 |
| pm-10 | Watrous, Pauli observables for the repetition code (L28) | Source | SOURCE-VERIFIED | Read the section | Manifest |
| pm-11 | Lab, Guess "+1 for both" (L32 to L34, S) | Exact simulation and samples | PROVEN | See Lab | F2 |

## Proofs

1. The CNOTs send \|a, b, 0⟩ to \|a, b, a ⊕ b⟩, and P₊ keeps \|00⟩ and \|11⟩, P₋ keeps \|01⟩ and \|10⟩. By linearity \|ψ⟩\|0⟩ goes to P₊\|ψ⟩\|0⟩ + P₋\|ψ⟩\|1⟩. Measuring the helper gives chance ‖P±ψ‖² and state P±\|ψ⟩/‖P±ψ‖, and for a mixture the average, P±ρP±/p±. For \|++⟩ all four amplitudes are 1/2, so p± = 1/2. For \|+⟩\|0⟩ the parts \|00⟩ and \|10⟩ have different parity.
2. The four projectors \|ab⟩⟨ab\| refine P±, so the parity odds agree. A state that is diagonal in the bits has ⟨XX⟩ = 0, because XX sends each \|ab⟩ to a different basis state. After result 0, ⟨XX⟩ = 2Re(α₀₀*α₁₁)/p₊. With HXH = Z, H on both qubits turns XX into ZZ, so XX is +1 exactly when the two bits agree.
3. XZ = −ZX on each qubit, and the two signs cancel, so XX and ZZ commute. The pairs (ZZ, XX) = (±1, ±1) belong to the four Bell states, one each. For the bit-flip code, a flip on qubit j changes the sign of the checks that have Z on j: none (+,+), first (−,+), second (−,−), third (+,−). These four differ, and both checks are +1 on α\|000⟩ + β\|111⟩ for every α, β.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#pauli-observables-for-the-repetition-code | page of that day | `c8910cdbbb8a0766f913b54aa4a30ed37fc2eec0a6285e288daea9e7d4d4adab` | "Pauli observables for the repetition code": ZZI and IZZ |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes#bit-flip-errors | page of that day | `886060e221704ef0a1844c894b4a49af723a0f86fa2cdfa8b0dd5ff699069141` | "Bit-flip errors" |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 32 settings, step by step to the end, with 100 shots for each helper result. The odds agree with the hand values within the page's rounding, a real 0 is shown as 0%, and there was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 104 changes, 11 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the order of two arguments inside a real part, two changes in an average that is 0 for every setting, and eight changes in the Guess index, which is 0 in each case.

## Findings

- F1, P2, L22: the student level did not say that a superposition of different parities is lost, nor give the chance and the state after each result. Fixed in ab0fc134888e8810e1583a5cbc330dfa4f916aab.
- F2, P2, L22, L28: the text above the lab gave the answer to the Guess. New Guess: \|+⟩\|−⟩, even, both read in the X basis. The answer line now says "agree when read as 0 and 1". Fixed in the same commit.
- F3, P2, L22, L32, S: XX was used and not explained at the kid and student levels, and the lab words q0, q1, q2, Z basis and X basis were not explained for the kid. Fixed in the same commit.
- F4, P2, L28: the claim in pm-09. The page now names both checks and the condition "at most one flip". Fixed in the same commit.

The strongest attack that failed: random mixed states with complex terms between and inside the parities, against P±ρP±/p±.

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. Changed in 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 32 settings, 184 steps, 1280 amplitudes and chances, 168 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 104 changes, 11 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 11 changed a number, a text, the Guess or a draw.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 30 changes, 4 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (37.5% reads 38%), under the heading "ideal probability (rounded)".
- Nielsen and Chuang and the Microsoft katas, named in the curriculum row, were not opened. No claim rests on them.

## Changed claims, 2026-12-25, revision 512084a6f69da0ae0738a66d2544f7d71217c93b

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| pm-12 | For \|++⟩ each result has chance 1/2 and leaves (\|00⟩ + \|11⟩)/√2 or (\|01⟩ + \|10⟩)/√2; \|+⟩\|0⟩ ends as \|00⟩ or \|10⟩ | PROVEN | Proof 1 |
| pm-13 | Kid: an average XX of +1 or −1 after the check needs both parts together | PROVEN | \|2Re(α₀₀*α₁₁)\| = \|α₀₀\|² + \|α₁₁\|² only if both have equal size |
| pm-14 | XX parity: H on both data qubits before and after the two CNOTs | PROVEN | Proof 2 |
| pm-15 | XX and ZZ commute, and the pair of results stands for one Bell state | PROVEN | Proof 3 |
| pm-16 | The bit-flip code uses ZZI and IZZ, which locate at most one flip and say nothing about the encoded state | PROVEN | Proof 3 |
| pm-17 | Guess: \|+⟩\|−⟩ with result even, then X on both: the bits agree with chance 0% | PROVEN | The state is (\|00⟩ − \|11⟩)/√2, and H on both gives (\|01⟩ + \|10⟩)/√2 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 32 settings of the lab, and the XX average with and without the record in the helper.
