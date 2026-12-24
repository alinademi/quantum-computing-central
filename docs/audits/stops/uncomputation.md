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
