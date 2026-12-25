# superposition: adversarial check of the lesson (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited commit fb602b5c64f8c64357ad7214307aceb597b4561d, 2026-12-25. `L` is `src/content/stops/superposition.mdx`, `S` is `src/lib/sims/superposition.ts`, both at that commit. Earlier records: [batch-03](../batch-03.md), section A4, and the notes [#591](superposition-591.md) and [#595](superposition-595.md).

**Scope:** write a state as a|0⟩ + b|1⟩ with amplitudes that can be negative or complex, which is not a mix. **Needs:** qubit.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| sp-01 | A pure state is a\|0⟩ + b\|1⟩; squared sizes are the chances and add up to 1 (L:2, 3, 28, 38-44) | Postulate | SOURCE-VERIFIED | mixed state: excluded by "pure" | Watrous PDF pp. 18-19, 23 (Born rule); de Wolf PDF pp. 15-16 |
| sp-02 | A measurement gives one answer (L:3, 6, 20, 30, 44) | Postulate | SOURCE-VERIFIED | - | Watrous PDF p. 23; de Wolf PDF p. 16 |
| sp-03 | Myth: not two bits at once, and not a plain mix (L:5, 6) | Counterexample | PROVEN | one measurement cannot tell plus from a fair mix; H and then a measurement can | proof 1 |
| sp-04 | H on 0 gives 1/√2 and 1/√2, so 50/50; 0.71² ≈ 0.5 (L:20, 30, 46) | Theorem, ideal gate | PROVEN | 0.71² = 0.5041: "≈" is right | proof 1 |
| sp-05 | A second H gives 0 every time; the parts for 1 are +1/2 and -1/2 (L:22, 32, 46) | Theorem | PROVEN | own code | proof 1 |
| sp-06 | The reader can follow +1/2 and -1/2 at the student level (L:32) | Bridge | FALSE | what H does to 1 is not said at that level, and the lesson Needs only the qubit lesson | finding 1 |
| sp-07 | An equal mix stays 50/50 after H (L:22, 32, 48) | Theorem | PROVEN | an unequal mix: also 50/50, since each case gives 50/50 | proof 1 |
| sp-08 | (1+2i)/3 and -2/3 give 0 with chance 5/9 (L:44) | Example | PROVEN | 5/9 + 4/9 = 1 | direct; Watrous PDF p. 19 has a like example |
| sp-09 | H² = I; plus goes to 0, minus to 1 (L:46) | Theorem | PROVEN | multiplied | proof 1 |
| sp-10 | A 50/50 mix is not a pure state, so no α, β describe it (L:48) | Theorem | PROVEN | - | proof 2 |
| sp-11 | Global phase cannot be seen; relative phase can (L:50) | Theorem | PROVEN | phases put in by hand | proof 3; Watrous PDF pp. 91-92 |
| sp-12 | "Quantum algorithms are built on this interference" (L:50) | General statement | FALSE as a statement about all | a quantum random number program uses one H and one measurement, with no cancelling | finding 4 |
| sp-13 | The lesson says what a superposition is (L:2-50) | Scope item | FALSE | the word is never defined, nor that it depends on the basis; the kid level never says "complex" | finding 2 |
| sp-14 | The first lab shows all that the lesson claims about amplitudes (L:54) | Lab scope | FALSE | its slider reaches only amplitudes from 0 to 1: no negative, no complex, no cancelling, and no "Not shown" line | finding 3 |
| sp-15 | Lab rows: words, ket, vector, circuit, dots (S:13-67) | Exact calculation, drawn readings | PROVEN | see Lab | Lab; proof 4 |
| sp-16 | Second lab: 500 is the best guess, and most runs are a little off (S:63-84) | Theorem | PROVEN | the chance of exactly 500 is 2.52% | binomial, 1000 choose 500 over 2^1000 |
| sp-17 | Guess: 90 degrees gives a 50% chance of 0 (S:87) | Example | PROVEN | cos²(45°) = 1/2 | proof 4 |

## Proofs

1. H = (1/√2)[[1,1],[1,-1]]. H(1,0) = (1,1)/√2 and H(0,1) = (1,-1)/√2. H² = (1/2)[[2,0],[0,2]] = I. In H(1,1)/√2 the entry for 1 is (1/√2)(1/√2) + (1/√2)(-1/√2) = 1/2 - 1/2 = 0. In a mix, H gives each case chances 1/2 and 1/2, and any weighted mean of 1/2 and 1/2 is 1/2.
2. The matrix of the equal mix is I/2. A pure state has a matrix P with P² = P, but (I/2)² = I/4.
3. As in the qubit lesson: a common factor of size 1 drops out of every chance. Plus and minus differ only in the sign of β, and H sends them to ket 0 and ket 1.
4. The slider at angle t gives (cos(t/2), sin(t/2)). For t from 0 to 180 degrees both numbers are from 0 to 1. The chance of 0 is cos²(t/2).
5. |0⟩ = ((|0⟩+|1⟩) + (|0⟩-|1⟩))/2 = (plus + minus)/√2.

## Lab

A separate JavaScript program checked all 181 angles: chance, words, ket text and the two bars agree. Browser (Chromium, page from main and again from the fixed build): angles 0, 1, 45, 90, 120, 179 and 180, all four picks in "Guess, then run", and all three Guess choices. No console errors.

Tests: 23 wrong versions of `S` written by hand; three passed the old tests, all in the words; all 23 fail now. A script that changes each condition, comparison, arithmetic sign, index, real or imaginary part, function call, order of two arguments and text, one at a time, made 84 more on the fixed file; 10 pass the final tests and cannot change what the page shows:

- the clean-up of rounding dust near 1e-12, and the exact edges of that limit (5): no amplitude here is negative, the page shows two decimals and whole percents, and no slider angle lands on the edge;
- the sign text for an amplitude of exactly 0 (1): the other half of the same condition already keeps "0.00";
- the rule for the nearest choice, for a tie or without the absolute value (2): the only expected count here is 500, and the choices go up in order;
- the chance of 1 read in place of the chance of 0 after one Hadamard gate (1): both are 1/2;
- the Guess condition set to "true", which gives the same answer (1).

Two wrong versions of the page tools (chance shown as amplitude, zeros and ones swapped after a run) fail the new browser test.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15 | file served on 2026-12-25 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 15 (section 1.2.1), p. 16 (section 1.2.2), p. 19 (section 1.3) |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1 | 200 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | PDF pp. 18-20 (state vectors, superposition as a linear combination, plus and minus), 23 (measuring, Born rule), 91-92 (global phase), 187 (interference in algorithms) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file served on 2026-12-25 | 200 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | PDF pp. 19-20 (section 3.1), 123 (interference in quantum computing) |

Retrieved 2026-12-25 without login. Working copies are outside Git; the URLs re-fetch them.

## Findings

1. **P2, fixed in 93c44d903b5c95d8f86b3a603b47c2272df793a0.** The student level did not say what H does to 1 (sp-06).
2. **P2, fixed in f03ad60788a1afd259c1217ec39731f54df0d9cc.** The word "superposition" was not defined, nor its basis; "complex" was missing at the kid level (sp-13).
3. **P2, fixed in a74bcf78393ffedf53d041a625d9eeeb55364936.** The first lab did not say what it cannot show (sp-14).
4. P3, fixed in f03ad60788a1afd259c1217ec39731f54df0d9cc: "Many quantum algorithms" (sp-12); "ideal" was missing where two gates give 0 "every time"; "pure" and "Hadamard gate" had no short gloss at the kid level.
5. **P2, fixed in ca245838b80ed088b0945a78282753f4802c4077, 7e829fa7de005eca453443ccac2440a4d87e0f13 and 2569992c497e9aae3e4d248082f3bf60a82abab2.** The tests did not read the words of the labs, and no browser test left the middle of the slider with all four views.

There is no P1.

## Changed claims, 2026-12-25, revision 2569992c497e9aae3e4d248082f3bf60a82abab2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sp-06b | H turns 1 into 1/√2 for 0 and -1/√2 for 1; the two parts for 1 are 1/2 and -1/2 (student) | PROVEN | proof 1 |
| sp-13b | When neither amplitude is 0, the qubit is in a superposition of 0 and 1 (kid, student, engineer) | SOURCE-VERIFIED | Watrous PDF pp. 18-20: a linear combination of the two basis states |
| sp-13c | The word depends on the basis: ket 0 is itself a superposition of plus and minus (engineer) | PROVEN | proof 5 |
| sp-13d | A complex number is made of two ordinary numbers (kid) | Definition | x + yi |
| sp-14b | Not shown: negative or complex amplitudes and the cancelling after a second Hadamard gate; the slider has only amplitudes from 0 to 1 (lab) | PROVEN | proof 4 |
| sp-12b | Many quantum algorithms are built on this interference (engineer) | SOURCE-VERIFIED | Watrous PDF p. 187; Aaronson PDF p. 123 |

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in cb9d6572925453bcf5e543719d01b4d60a0db46a.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | The kid level said "in a superposition" with no basis, against the engineer level, where ket 0 is itself a superposition of plus and minus. The answer did not say that both amplitudes are nonzero. |
| P2 | The engineer level used plus and minus one paragraph before it defined them. "Mixture", global phase and relative phase had no meaning at the place of use. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sp-13e | A pure superposition of 0 and 1 has two amplitudes, neither of them zero (answer); "in a superposition of 0 and 1" at every level | SOURCE-VERIFIED | Watrous PDF pp. 18-20 |
| sp-07b | An equal mix is 0 half the time and 1 half the time; after the gate it still gives half and half (kid, student) | PROVEN | proof 1 |
| sp-11b | Global phase: both amplitudes turned by the same angle. Relative phase: the angle between the two (engineer) | PROVEN | proof 3 |

The cited page of every source row above was opened again on 2026-12-25. Corrected: sp-01 and sp-02. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The formulas were derived again by hand. Errors were planted in the lab code to see if its tests fail.
