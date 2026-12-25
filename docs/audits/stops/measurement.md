# measurement: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers refer to `src/content/stops/measurement.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below, and the layout note [measurement-591](measurement-591.md).

**Verdict:** no wrong formula or number. Two P2 (a symbol used but not explained, weak lab tests) and three P3, all fixed on the issue branch.

**Scope (curriculum):** one outcome with odds |amplitude|² (Born rule), and the jump of the state to that outcome. Both are present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| me-01 | An ideal standard measurement gives 0 or 1, with chance \|amplitude\|² for a pure state; \|0⟩ always gives 0, \|1⟩ always 1 (2, 3, 16, 26, 34-40) | Postulate (Born rule), pure normalized qubit | SOURCE-VERIFIED | Complex and negative amplitudes, amplitude 0: no clash | Watrous p. 23 and 24; de Wolf 1.2.2 | none |
| me-02 | The state afterwards is the result; a repeat right away agrees with probability 1 (3, 6, 20, 30, 42-48) | Ideal projective measurement, no gate or noise between | PROVEN from the postulate; SOURCE-VERIFIED | A POVM with elements I/3 does not repeat: line 40 already excludes it | P1; de Wolf 1.2.2 | none |
| me-03 | A repeat tells nothing new about the old amplitudes (6) | As me-02 | PROVEN | Looked for information in the second result: it is a function of the first | P2; Vazirani 0.5 | none |
| me-04 | Start as 0, Hadamard, measure: half and half (18) | Ideal | PROVEN | none broke | P3 | none |
| me-05 | "You can know the odds, but not which answer you will get" (18) | Read alone, a statement about every qubit | FALSE when an amplitude is 0 | \|1⟩ always gives 1, and the Guess of this page asks exactly that | me-01 | F3 |
| me-06 | Coin odds never cancel, amplitudes can (22) | Model statement | PROVEN | Sums of nonnegative numbers cannot cancel; H applied to \|+⟩ gives amplitude 1/2 - 1/2 = 0 for 1 | P3 | none |
| me-07 | 0.6 and 0.8 give 36% and 64%; -0.8 also gives 64% (28) | Example | PROVEN | Exact fractions | P3 | none |
| me-08 | (1+2i)/3 and -2/3 give 5/9 and 4/9 (40) | Example | PROVEN; SOURCE-VERIFIED | Exact fractions | (1+4)/9 and 4/9; Watrous p. 24 | none |
| me-09 | For a mixed state Pr(j) = ⟨j\|ρ\|j⟩ (40) | Density matrix ρ | PROVEN | 20,000 random states | P4. The page never said what ρ is | F1 |
| me-10 | A POVM can have more than two outcomes, leave another state, or not repeat (40) | Existence | PROVEN | none broke | Elements I/3 with operators I/√3: three outcomes, state kept, repeats agree 1/3 of the time | none |
| me-11 | Lüders state P_j ψ/‖P_j ψ‖ is \|j⟩ up to a global phase; P_j² = P_j (42-48) | Positive probability | PROVEN | Zero probability is excluded in the text | P1 | none |
| me-12 | The measurement changes a superposition with both amplitudes nonzero and leaves a basis state unchanged (30, 48) | Same basis | PROVEN | "Eigenstate of the measured basis" (48) is loose: a basis has no eigenstates | P1 | F4 |
| me-13 | A global phase changes no odds in any measurement; \|+⟩ and \|−⟩ agree here and differ in another basis (28, 50) | Any POVM | PROVEN | 20,000 random states, phases and second bases | P4 | none |
| me-14 | Count: mean np, deviation √(np(1−p)); estimate deviation √(p(1−p)/n), falls like 1/√n (52) | n independent equal copies; for p = 0 or 1 it is 0 | PROVEN | Exact sums for n = 1, 2, 5, 9 and p = 0, 1/3, 16/25, 1 | P5 | none |
| me-15 | Two fresh copies agree with probability p² + (1−p)², 1/2 at p = 1/2 (52) | Independent copies | PROVEN | Exact fractions on a grid of 101 | P5 | none |
| me-16 | One measurement gives one classical bit and does not read out α or β (30, 48) | Two outcomes | PROVEN | A certain outcome gives a bit value but no information; the text says "one bit" of output only | me-01 | none |
| me-17 | Lab: odds, ket, counts, expected counts, matches, sentence, Try this steps (55-63) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F2, F5 |
| me-18 | Guess: \|1⟩ on fresh copies gives 1 every time (56) | Ideal | PROVEN | none broke | me-01 | none |

## Proofs

**P1.** P_j = \|j⟩⟨j\| and ⟨j\|j⟩ = 1 give P_j² = P_j. For ψ = α\|0⟩ + β\|1⟩, P_0 ψ = α\|0⟩ has norm \|α\|, so the new state is (α/\|α\|)\|0⟩, a phase times \|0⟩. The same for 1. Measured again, that state has \|⟨j\|·⟩\|² = 1 for the same j. If α and β are both nonzero, ψ is not a multiple of \|0⟩ or \|1⟩, so it changed. If one is 0, only the other outcome can happen and ψ is kept up to a phase.

**P2.** Let R1 be the first result and R2 the repeat. By P1, R2 = R1 with probability 1 for all α, β. So the odds of (R1, R2) depend on the amplitudes only through the odds of R1.

**P3.** H\|0⟩ = (\|0⟩ + \|1⟩)/√2 and \|1/√2\|² = 1/2. H\|+⟩ has amplitude 1/2 − 1/2 = 0 for 1. 0.6² = 0.36, (±0.8)² = 0.64, sum 1.

**P4.** Let ρ = Σ w_i \|ψ_i⟩⟨ψ_i\|, with ψ_i prepared with chance w_i. Then Pr(j) = Σ w_i \|⟨j\|ψ_i⟩\|² = ⟨j\|ρ\|j⟩, a diagonal entry. For a phase, (e^(iθ)ψ)(e^(iθ)ψ)† = ψψ†, and any POVM probability is ⟨ψ\|E\|ψ⟩, so nothing changes. \|±⟩ have squared amplitudes 1/2 and 1/2, and H sends them to \|0⟩ and \|1⟩.

**P5.** The count is a sum of n independent 0/1 variables of mean p and variance p − p² = p(1−p). Means and variances add; divide by n for the estimate. Two copies agree on 1 with p² and on 0 with (1−p)². p² + (1−p)² = 1/2 + 2(p − 1/2)², so the least value is 1/2.

## Lab

The page was driven in Chromium. All 201 slider values: ket, both squares, both percents and the spoken text agree with integer arithmetic on b = i/100 (no difference). Full runs of 100 in both modes at b = 0, 1, 0.8 and 0.02: certain states never gave the other result, the same qubit matched 200 of 200, fresh copies at 0.8 gave 109 of 200 on the first run and 105 on the rebuilt page (expected 107.8, deviation 7.3). The Guess accepts the right choice. No console error. After the change the same drive was run on the new build: no difference.

Wrong labs were planted in the sim. Before the fix two passed all tests: the counts of 0 and 1 swapped, and a repeat compared with the result before it, not with the first. The sentence and the expected counts had no unit test, because they were written inside the component.

A script then changed each condition, comparison, + - * / and text of the sim, one at a time, and ran the unit tests. After the first repair 43 of 150 changes passed. Among them were false answers: |0⟩ on fresh copies told that each copy is a new random draw, "|0.710|² = 50%" with an equals sign, and "under 1%" shown for 1%. New tests are in b5410d534fd1e0d81350aa9aeed04f2495f06819, with values worked out by hand. The wider script (also index, real or imaginary part, function call, order of two arguments) found two more false texts that no test would have caught: "|0.995|² = 99%" and "|0.760|² = 58%" with an equals sign. The page never showed them; it writes "≈" there. Tests for them are in 3a9cec6c2054f8bc51f93b9326360b1315e9911c and f5bc3bff07e6314181277ddbf76f6f2ae3c90604. In the final run 17 of 172 changes pass, and none changes a number, a verdict or an answer: three error texts that the page cannot cause; three swaps in a minimum or maximum; a limit edge and two divisions by a total that is 1 within 1e-12; four parts of the Guess key that are not used; and four comparisons that differ only at a value that is excluded or rounds the same.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 40 | ρ was used and not explained; no lesson in Needs defines it. | 11db674f01fe19dc0bfd9b3f42a810f7354ef733: "a mixed state with density matrix ρ", linked, and "a diagonal entry of ρ". |
| F2 | P2 | `src/lib/sims/measurement.test.ts:174` (tally test), `MeasureAgain.astro` | Two wrong labs passed: the only tally test had as many zeros as ones, and both match rules gave 5. The sentence, expected counts and match note had no unit test. | 48729c4222b9efbecce3d2f5a3815c815526cfea: the texts moved to the sim without a change of meaning; new tests with hand values. Ten planted wrong versions now fail. b5410d534fd1e0d81350aa9aeed04f2495f06819: the gaps a script found, see Lab. |
| F3 | P3 | line 18 | me-05. | 11db674f01fe19dc0bfd9b3f42a810f7354ef733: "When both answers have a chance, ...". |
| F4 | P3 | line 48 | me-12. | Same commit: "a state of the measured basis". |
| F5 | P3 | `MeasureAgain.astro` | Near-certain states showed "expected about over 99%", and certain ones "about 100%". | 48729c4222b9efbecce3d2f5a3815c815526cfea: "expected over 99%", "expected 100%". |

## Changed claims, 2026-12-25, revision f805e53ba684c4ebff2dbcc8da94234f87cc1941

| ID | New claim | Status | Evidence |
|---|---|---|---|
| me-05b | When both answers have a chance, you can know the odds but not which answer you will get (18) | SOURCE-VERIFIED | de Wolf 1.2.2: "This is not determined in advance" |
| me-09b | A mixed state with density matrix ρ; ⟨j\|ρ\|j⟩ is a diagonal entry of ρ (40) | PROVEN | P4 |
| me-12b | A state of the measured basis is unchanged (48) | PROVEN, up to a global phase | P1 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 23, 24: Born rule, plus and minus states, the 5/9 example |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 16, 17, section 1.2.2: Born rule, collapse, projective measurement, global phase |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | `7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8` | PDF p. 4, section 0.5: "you cannot collect any additional information about the amplitudes by repeating the measurement" |

The three Learn more links open at these places. No separate errata search: the facts are textbook facts and agree in three sources.

## Not checked

- Native screen readers (#587).
- The quality of `Math.random` in each browser. The page says the draws come from it.
- Nielsen and Chuang 2.2.3, named in the curriculum: no lawful free copy opened.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 2441802bd30ba3fea4f5abb9f3132f26a600dcf1.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Scope names the Born rule. The kid level said only that the amplitudes "set the odds". |
| P2 | The kid and student levels spoke of every qubit; amplitudes belong to a pure state. ⟨j\|ψ⟩, "projective" and P_j had no meaning on the page. |
| P3 | Kid: "ideal" stood after the claim it limits, and the state jump was only "keeps its answer". |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| me-01b | In a pure state the chance of an answer is the size of its amplitude times itself, called the Born rule (kid) | SOURCE-VERIFIED | Watrous p. 23; de Wolf 1.2.2 |
| me-02b | In an ideal measurement, one with no errors, the state jumps to the answer it gave (kid) | PROVEN from the postulate | P1 |
| me-11b | P_j keeps only the ket j part, and dividing by the length gives a unit vector again (engineer) | PROVEN | P1 |

Read once more. Fixed in 1883dd1f70dfab6c6b66c74267ce0409e9396928.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P3 | "the error falls like 1/√n" with no limit on p | FALSE at p = 0 and p = 1 | There the deviation √(p(1−p)/n) is 0 for every n (me-14). |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| me-14b | For 0 < p < 1 the error of k/n falls like 1/√n (engineer) | PROVEN | P5: √(p(1−p)) is a positive number that does not depend on n |

The cited page of every source row above was opened again on 2026-12-25. No row needed a correction.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The lab output at all 201 slider values was computed again with separate formulas, with no mismatch. Errors were planted in the lab code to see if its tests fail.
