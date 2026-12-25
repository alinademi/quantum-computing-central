# qubit: adversarial check of the lesson (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited commit fb602b5c64f8c64357ad7214307aceb597b4561d, 2026-12-25. `L` is `src/content/stops/qubit.mdx`, `S` is `src/lib/sims/qubit.ts`, both at that commit. Earlier records: [batch-03](../batch-03.md), section A3, and the notes [#591](qubit-591.md) and [#595](qubit-595.md).

**Scope:** meet the qubit as a two-level system with states |0⟩ and |1⟩, and compare it with a bit. **Needs:** none.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| qb-01 | A qubit is a system with a two-dimensional state space, possibly inside a larger device (L:2, 3, 27, 39) | Definition | SOURCE-VERIFIED | a three-level atom: covered by "two levels of a larger device" | Watrous PDF pp. 18-19; de Wolf PDF p. 19 (section 1.3); two levels of an atom: Vazirani PDF p. 4 (section 0.6) |
| qb-02 | A pure state has two amplitudes with squared sizes adding up to 1, up to a global phase; mixed states are something else (L:3, 31, 39-45) | Postulate | SOURCE-VERIFIED | a mixed state: excluded by "pure" | Watrous PDF pp. 18-19; de Wolf PDF pp. 15-16, 139 (mixed states) |
| qb-03 | A standard reading gives 0 or 1 with chances \|α\|² and \|β\|²; other measurements can have more outcomes (L:3, 19, 31, 47) | Postulate; example | SOURCE-VERIFIED, PROVEN | a three-outcome measurement of one qubit exists | Watrous PDF p. 23 (Born rule); de Wolf PDF pp. 16, 18 (three outcomes); proof 4 |
| qb-04 | Holevo: one qubit, with no shared entanglement and no side information that depends on the preparation, gives at most one bit of mutual information on average (L:6, 47) | Theorem | SOURCE-VERIFIED | side information K independent of the preparation X does not break it: I(X:YK) = I(X:Y given K), at most 1 | de Wolf PDF pp. 140-141, Theorem 3; Watrous PDF p. 111 |
| qb-05 | A shared Bell pair and one sent qubit carry two bits (L:47) | Theorem | SOURCE-VERIFIED | does it break qb-04: no, entanglement is excluded there | Watrous PDF p. 111 |
| qb-06 | X swaps ket 0 and ket 1, like a bit flip (L:29) | Theorem | PROVEN | direct | proof 1 |
| qb-07 | One half flip from 0 gives 50/50; two with no reading between give 1 every time (L:21, 33, 55) | Theorem, ideal qubit | PROVEN | all 511 step lists of 0 to 8 steps, with own code | proof 1 |
| qb-08 | R = HSH as printed, R² = X (L:51-53) | Theorem | PROVEN | multiplied by hand and by own code | proof 1; Watrous printed pp. 22-23 has the same R |
| qb-09 | The only stochastic matrix sending 0 and 1 to 50/50 is C, and C² = C (L:33, 55) | Theorem, memoryless two-state bit | PROVEN | a bit with memory can do it: excluded by "memoryless" | proof 2 |
| qb-10 | No two-state stochastic M has M² = X (L:55) | Theorem | PROVEN | 2 million random M: the largest entry gap to X never fell below 0.50001 | proof 2 |
| qb-11 | A global phase cannot be seen; the relative phase can (L:47) | Theorem | PROVEN | phases put in by hand | proof 3; Watrous PDF pp. 91-92 |
| qb-12 | Bits can be copied; an arbitrary unknown qubit state cannot (L:57) | Theorem | SOURCE-VERIFIED | copying a known state or one of two orthogonal states: excluded by "arbitrary unknown" | Watrous PDF pp. 93-94 |
| qb-13 | Kid: an atom in a low or high energy state; the coin picture breaks (L:17-21) | Example | PROVEN | a coin tossed twice stays 50/50 | qb-07, qb-09 |
| qb-14 | The half flip and the lab's "0.5+0.5i" can be followed from the page (L:19, 33, 49) | Bridge | FALSE | the kid level says "basis states" and "superpositions" with no meaning; the student level never says what i or the size of a complex number is, and gives no reason for two half flips; H, X and `diag` are used and shown nowhere. The lesson has no Needs | findings 1 and 2 |
| qb-15 | Lab: odds, amplitudes, dots and words (S:11-88) | Exact calculation, drawn readings | PROVEN | see Lab | Lab |
| qb-16 | Guess: two half flips from 0 give 1 always (S:91) | Example | PROVEN | direct | proof 1 |

## Proofs

1. HS = (1/√2)[[1, i],[1, -i]]. Times H this is (1/2)[[1+i, 1-i],[1-i, 1+i]] = R. With p = (1+i)/2 and q = (1-i)/2: p² = i/2, q² = -i/2, pq = 1/2. So R² = [[p²+q², 2pq],[2pq, p²+q²]] = [[0,1],[1,0]] = X. |p|² = |q|² = 1/4 + 1/4 = 1/2.
2. Columns of a stochastic matrix are the images of ket 0 and ket 1. If both are (1/2, 1/2), the matrix is C; each entry of C² is 1/4 + 1/4 = 1/2. For M with columns (a, 1-a) and (b, 1-b), the top left entry of M² is a² + b(1-a). Both terms are at least 0, so it is 0 only for a = 0 and then b = 0. Then the top right entry of M² is ab + b(1-b) = 0, not 1.
3. ⟨e^(iγ)ψ|E|e^(iγ)ψ⟩ = ⟨ψ|E|ψ⟩ for every measurement operator E. (1,1)/√2 and (1,-1)/√2 differ only in the relative phase, and H sends them to ket 0 and ket 1.
4. The three operators (2/3)|v_k⟩⟨v_k| with v_k real unit vectors at 0, 60 and 120 degrees add up to the identity, so they form a measurement with three outcomes.

## Lab

A separate JavaScript program checked all 511 lists of half flips and flips with 0 to 8 steps: state, odds of both lanes and the amplitude text agree. Browser (Chromium, page from main and again from the fixed build): one to nine half flips (the ninth adds nothing), "Flip", mixed lists, "Read 100 new copies", "Start over" and all three Guess choices. The dots, counts, odds and words agree. No console errors.

Tests: 23 wrong versions of `S` written by hand; four passed the old tests, all in the words; all 23 fail now. A script that changes each condition, comparison, arithmetic sign, index, real or imaginary part, function call, order of two arguments and text, one at a time, made 113 more on the fixed file; 13 pass the final tests and cannot change what the page shows:

- the exact edge of the 1e-9 limit for "certain" (2): the odds here are 0, 1/2 or 1;
- branches for a zero amplitude in the number text that give the same text (5): the number is already rounded to two decimals;
- the width of a square matrix read from its other row (1), and a bit chance of exactly 1/2 or 0 or 1 shown without rounding (1);
- parts of the Guess condition (4): the answer stays "Always 1", and the script's changed names do the same step in that sum.

Two wrong versions of the page tool (swapped amplitudes, swapped lanes in the words) fail the new browser test.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 | file served on 2026-12-25 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF pp. 15-16 (states, measuring, global phase), 18 (a measurement with three outcomes), 19 (gates, qubits), 139 (mixed states), 140-141 (Theorem 3, printed pp. 128-129) |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1 | 200 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | PDF pp. 18-20, 23 (Born rule), 91-94, 111; printed pp. 22-23 (square root of NOT) |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | file served on 2026-12-25 | 200 | 7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8 | PDF p. 4, section 0.6 |

Retrieved 2026-12-25 without login. Working copies are outside Git; the URLs re-fetch them.

## Findings

1. **P2, fixed in 9e816e331c0d51048411255eff07099cc43244f7.** Unexplained words at the kid level; complex numbers and the reason for two half flips missing at the student level (qb-14).
2. **P2, fixed in f6396a34c7b912f23f2b02cd35b8c0e8b6ddc845.** The matrices of X, H and S were not shown (qb-14).
3. **P2, fixed in e007c87edc30f602e7aa76c3dea73681176cacf3, 7e829fa7de005eca453443ccac2440a4d87e0f13 and 2569992c497e9aae3e4d248082f3bf60a82abab2.** The tests did not read the words of the lab, and no browser test compared the amplitudes and the lanes after a mixed list.
4. P3, fixed in f6396a34c7b912f23f2b02cd35b8c0e8b6ddc845: the grammar of the Holevo sentence (L:6). Both conditions stay.

There is no P1.

## Changed claims, 2026-12-25, revision 2569992c497e9aae3e4d248082f3bf60a82abab2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qb-13b | A qubit can also be in other states, called superpositions, that are neither plain 0 nor plain 1 (kid) | PROVEN | (1,1)/√2 is not a multiple of (1,0) or (0,1) |
| qb-14b | For x + yi with ordinary x, y and i² = -1 the squared size is x² + y² (student) | Definition | direct |
| qb-14c | The half flip turns 0 into 1/2 + i/2 for 0 and 1/2 - i/2 for 1, and 1 into the same two, swapped; each chance is 1/4 + 1/4; after two, the parts for 0 are i/2 and -i/2 (student) | PROVEN | proof 1 |
| qb-14d | The matrices of X, H and S (engineer) | Definition | proof 1 uses them |
| qb-04b | "no other side information that depends on how it was set" (myth) | PROVEN from qb-04 | for each value k of independent side information the theorem gives at most 1 bit, so the mean over k is at most 1; the source itself names only entanglement |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 98b20c4c68e587fa2b859ed7a43a001549754337 and 16fb857f2c9c1fa6c39cfaadc0fb8e856e39ce21.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | "Two-dimensional state space" was not explained at the student level, and "superposition" was missing there. "Superposition" at the kid level did not say "of 0 and 1", though the word depends on the basis. |
| P2 | Engineer level: global phase was used before it was explained; "relative phase", "stochastic", "unitary", "Bell pair" and "preparation label" had no meaning. The conditions of the Holevo bound came after the claim; now they come first. |
| P3 | "Mutual information" stood alone in the myth. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qb-13c | Other states, called superpositions of 0 and 1 (kid); when neither amplitude is 0 the qubit is in a superposition of 0 and 1 (student) | SOURCE-VERIFIED | Watrous PDF pp. 18-20; the same words as the superposition lesson |
| qb-01b | A pure state is set by two amplitudes, and that is why the state space is called two-dimensional (student) | PROVEN | ket 0 and ket 1 are a basis with two members |
| qb-07b | An ideal qubit, one with no errors, can take a half flip (kid); the two parts of the amplitude for 0 go by way of 0 and by way of 1 (student) | PROVEN | proof 1: p·p and q·q |
| qb-11b | Global phase: one factor of size 1 on both amplitudes, which no measurement sees; relative phase: the angle from α to β when neither is 0, which changes the odds after some gates (engineer) | PROVEN | proof 3 |

The cited page of every source row above was opened again on 2026-12-25. Corrected: qb-01, qb-02, qb-03, qb-04 and qb-04b. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The formulas were derived again by hand. Errors were planted in the lab code to see if its tests fail.
