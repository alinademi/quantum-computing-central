# uncomputation: claim records for changed claims

The lesson's audit of record is [batch 06](../batch-06.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Put the steps in order": `src/components/tools/OrderSteps.astro`, `src/lib/learn/uncomputation.ts`, and one tag in `src/content/stops/uncomputation.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

Gates: A is Toffoli(a, b to s), B is Toffoli(s, c to t), C is CNOT(t to o). The cards are two A, two B and one C.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| uncomputation-r01 | "A Toffoli flips its target when both of its controls are 1. A CNOT flips its target when its control is 1." | PROVEN | These are the definitions of the two gates |
| uncomputation-r02 | The order A, B, C, B, A ends with s = 0, t = 0 and o = a AND b AND c | PROVEN | For bits a, b, c with s, t, o at 0: A gives s = ab. B gives t = sc = abc. C gives o = abc. B again adds sc = abc to t, so t = 0, because s and c did not change. A again adds ab to s, so s = 0 |
| uncomputation-r03 | "No other order of these cards works." | PROVEN | There are 5!/(2!2!) = 30 different orders and 8 inputs. All are run. Only A, B, C, B, A ends right on every input. `src/lib/learn/uncomputation.test.ts` repeats this with state vectors on six qubits |
| uncomputation-r04 | Each message for a wrong order: the first failing input, the wire, its value and the value it must have | PROVEN | Computed from the gate definitions for each order, and compared with the state vector run in the same test |
| uncomputation-r05 | "The second Toffoli of each pair undoes the first, because its controls still hold the same values." | PROVEN | A Toffoli adds (XOR) the AND of its controls to its target, so two with the same control values add it twice, which is nothing. Between the two B gates only C acts, and it changes only o. Between the two A gates, B and C change only t and o |

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Poulsen, Gertner, Cosman, West, Herman 2022, [arXiv 2211.09609v2, sections 3.3 to 4, tables 4 and 5](https://arxiv.org/pdf/2211.09609#page=5): 332 students and induction proofs. Putting given proof steps in order taught as much as writing the proof, in about a quarter of the time (11.1 against 43.4 minutes). It does not show that ordering teaches more, and it has no group with no activity. It is not about circuits. Body read on 2026-12-24, SHA-256 `59cb64977a81613b2394ac1ee8bb6c9938abf97b043d29da03f7e36fdad29d14`, not committed.

# uncomputation: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, batch 06, was read only after the attack on the math and the first run of the lab.

L = `src/content/stops/uncomputation.mdx`, S = `src/lib/sims/uncomputation.ts`, T = `src/components/tools/JunkInterference.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| un-01 | Reversing a computation returns the workspace and keeps the result (L3, L31) | Theorem; W maps each basis x to one basis label | PROVEN; the condition was not said | W with a wrong part of weight 1 − p: the wanted state has probability p² only | Proof 1, 4; F3 |
| un-02 | "You keep the original switches and the answer ... Now the contributions can combine correctly" (L19) | Statement on interference | FALSE | Answer wire at 0, helper undone, same circuit: P(00) = 5/8, not 1 | Proof 2; F1 |
| un-03 | Reset alone leaves the data mixed, P(00) = 5/8 (L5, L6, L31) | Theorem | PROVEN | Tried a measurement in the +/− basis with a CZ after it: this repairs the data, so "alone" is needed. The page has it | Proof 3 |
| un-04 | With the helper undone 00 is certain; without it 5/8 (L25, L31, S, T) | Worked value | PROVEN | Exact fractions: 1 and 5/8, 1/8, 1/8, 1/8 | Proof 2 |
| un-05 | Input 11: compute, copy, undo gives helper 0 and copy 1 (L25) | Worked value | PROVEN | All four inputs | Proof 1 |
| un-06 | XOR copies orthogonal labels, not unknown states (L31) | Theorem | PROVEN | \|+⟩ through CNOT gives a Bell pair, not two \|+⟩ | Linear map on labels |
| un-07 | Why 5/8 (L31) | Derivation | Not on the page: only "from the two orthogonal scratch records" | A learner cannot get 3/4 from the text | F2 |
| un-08 | Bennett's construction, 1973, with the two page links (L31) | History | SOURCE-VERIFIED | Opened both pages | Preskill p. 17; Li and Vitányi p. 5 |
| un-09 | Lab numbers, both Guesses (S, T) | Probabilities | PROVEN | See Lab. Both Guess answers were in the text and one was printed by the lab at the start | F4 |
| un-10 | "Put the steps in order": one right order of 30 | Finite check | PROVEN | Own run of all 30 orders on 8 inputs: only A, B, C, B, A | uncomputation-r03 above |

## Proofs

1. On basis labels: (x, 0, y) goes to (x, g, f, y), then to (x, g, f, y ⊕ f), then W† turns (x, g, f) into (x, 0). Linearity gives all superpositions of x and y. A step in place of the copy that acts as Σ over the labels ℓ of W's wires of \|ℓ⟩⟨ℓ\| ⊗ A_ℓ keeps the labels, so W† still clears them. Gates: W, W† and one CNOT for each of the m result bits.
2. The state 2^(−n/2) Σ_x \|x⟩\|r(x)⟩ under H on each data qubit has the part 2^(−n) Σ_x \|r(x)⟩ at data 0^n. The labels are orthonormal, so its squared length is Σ_r (n_r/2^n)². The shares n_r/2^n add to 1, so the sum is 1 only with one label. For ab: (3/4)² + (1/4)² = 5/8. A sign that depends on r alone changes no square. 500 random records with 1 to 5 qubits agree to 5e-16.
3. A trace-preserving operation on the other qubits commutes with the partial trace over them, so ρ is unchanged. Measuring q2 in the \|±⟩ basis after the kick gives the data ½ Σ (−1)^(ab)(−1)^(m·ab)\|ab⟩. A CZ if m = 1 leaves the state of the undone circuit. Then 00 has chance 1 for both m.
4. Write W\|x,0⟩ = Σ_z \|ψ_z⟩\|z⟩ with result label z and p_x the squared length of ψ_f(x). After the copy and W†, the overlap with \|x,0⟩\|y ⊕ f(x)⟩ is ⟨ψ_f(x)\|ψ_f(x)⟩ = p_x. Its square is the chance of right result and blank workspace. 200 random W agree to 3e-16.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| preskill-1998-ph229-ch6 | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf#page=17 | file of that day | `6bade292d99701c8254a7af54f6f713e927c6fb3efb086f8c5beb9d84795df53` | PDF p. 17 = printed 17, Section 6.1.5: save garbage, copy the output, run in reverse, about twice as long. No name of Bennett on this page |
| li-1996-reversibility | https://arxiv.org/pdf/quant-ph/9703022v1#page=5 | arXiv v1 | `0c9499a7189f0f11a0b137e249cf1341dd56a86390333faf6ce0ee2bce76f29e` | PDF p. 5 = printed 5: reversible simulation in Bennett 1973 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=135 | file of that day | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 135 = printed 135, Section 17.2; p. 136: garbage stops interference, and the example (\|00⟩ + \|11⟩)/√2 |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage | page of that day | `16cea4e73a4630ea553b9ddecf9c676f7c1d092da70148b3d35ad57c3fd53459` | "Cleaning up the garbage": copy with CNOTs, run R in reverse, works for every y |

## Lab

A separate script with its own state vectors read each gate from the step titles of the page in Chromium: all 4 settings, 30 steps, 416 amplitudes and chances, no difference above 2e-6 (the page shows six digits), and a real 0 is the only thing shown as 0%. The first lab gave 400 of 400 and about 250 of 400. No console error. There is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of the lab file, one at a time, in a copy: 65 changes, 4 not seen. All four are in the two lines that find the Guess answer (the choices 3/4 and 1/4, a < and an absolute value). These lines are used only for the Guesses, and the test compares each choice, question, reason and answer with typed values.

## Findings

- F1, P2, L19, L25: un-02. The page said that a kept answer lets the waves combine. A copy of the answer is a record like the helper. Now said at all levels, and the second lab has a control for it.
- F2, P2, L25, L31: the rule behind 5/8 was missing, phase kickback was used without an explanation, and the kid level did not name anything that the lab shows. Added: the rule with its derivation and an example, kickback in two lines, the lab words.
- F3, P2, L31: nothing said when the method is exact, which steps may stand between W and W†, or what an inexact W does.
- F4, P2, S, T, L25, L31: the text gave both Guess answers, and the first lab printed one before the first run. New Guesses; the first lab is empty until the button is pressed.
- F5, P3, L5 to L31, S, T: "scratch" is now "helper", and "clean" means starts at 0 and returns to 0, as in the lessons next to it.

All fixed in a40ce52303e85f16535e916e8da9c7013576586f.

The strongest attack that failed: random records on up to 5 qubits and random inexact circuits W, to break the two formulas.

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. "Helpers" in place of "workspace"; garbage is a record of the work. In the ordering tool the two helpers are h and k in place of s and t, because t is the target in the lessons next to it. Read h for s and k for t in the claims uncomputation-r01 to r05 above: the gates are the same, and the test runs all 30 orders on 8 inputs again. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 4 settings, 30 steps, 416 amplitudes and chances, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such.

One more finding, P3: no test saw a change of the measured wires from q0, q1 to q0, q2 in the lab, although it changed the readout of the steps before the last. The test now checks these wires on every step, and the readout after the last H (0.625 and three times 0.125 if a record is kept). Fixed in f188673ae59ea4e496a2cc2dc276a9152fb842e9.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 35 changes, 6 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Bennett 1973 itself: no lawful free copy was opened. The construction is proved above, the credit rests on Li and Vitányi.
- The shared lab shows ideal chances as whole percents (62.5% reads 63%), under the heading "ideal probability (rounded)". The row "Probability of 00" shows 0.625.

## Changed claims, 2026-12-25, revision bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| un-11 | A kept answer is a record too; an answer wire at \|−⟩ holds none | PROVEN | Proof 2; CNOT gives \|−⟩ the sign (−1)^h |
| un-12 | P(0^n) = Σ_r (n_r/2^n)², 1 only for a constant record; 1/2 for a copied qubit | PROVEN | Proof 2 |
| un-13 | Compute, copy, undo is exactly the bit oracle, for all superpositions of x and y; cost W, W† and m CNOTs | PROVEN | Proof 1 |
| un-14 | Any step that keeps the basis labels on W's wires may replace the copy | PROVEN | Proof 1 |
| un-15 | No operation on the other qubits alone changes the data state; a measured ± result and a CZ repair it | PROVEN | Proof 3 |
| un-16 | For an inexact W: amplitude p_x, probability p_x² | PROVEN | Proof 4 |
| un-17 | Myth: 5 of 8 on average after a reset, every run after uncomputing | PROVEN | Proofs 2, 3 |
| un-18 | Both Guesses: 62.5% | PROVEN | Proof 2 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: the chance 5/8 when the helper is reset, discarded, or measured with the result ignored, and the repair by the result of an X-basis measurement. All 30 orders of the ordering tool were tried too.
