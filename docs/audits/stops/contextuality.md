# contextuality: adversarial audit (#653)

[Issue #653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited 2026-12-25 at commit 8408b96ce9343b4fce96b9fb42055488754c00fa. Line numbers refer to `src/content/stops/contextuality.mdx` at that commit. Earlier audit: [batch-04](../batch-04.md), read only after the attack below.

**Verdict:** the square, the contradiction, 117 directions, 8/9 and the perfect quantum strategy all hold. A theorem was named and never stated, and the student level never said how the players use the square. Both are fixed.

**Scope (curriculum):** no context-independent definite values that respect the product rules exist for the square; its relation to the magic-square game. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cx-01 | No 3 by 3 grid of signs has row products +1 and column products −1 (15, 25) | Theorem | PROVEN | All 512 grids: 1, 3 or 5 rules fail, never 0 | P1 | none |
| cx-02 | The nine observables: Hermitian, square to I, commute along each line, rows give +I, columns −I (17, 27, 35-45) | Theorem | PROVEN; SOURCE-VERIFIED | Matrices built separately. No two cells off a common line commute, so there is no hidden seventh context | P2; de Wolf 17.3, PDF p. 161 (149) | none |
| cx-03 | "Two Pauli products commute when they anticommute in an even number of slots" (45) | Lemma; X, Y, Z in each slot | PROVEN | All 81 ordered pairs of cells | P2 | none |
| cx-04 | In any state a row's results multiply to +1, a column's to −1 (17, 27, 45) | Theorem; ideal joint measurement | PROVEN | Mixed and entangled states; the product is a multiple of I, so no state escapes | P2 | none |
| cx-05 | Values fixed in advance, the same in both contexts, cannot reproduce this (2, 3, 6, 19, 29, 47) | Theorem | PROVEN | Dropped each condition: with values that depend on the line, or that break the product rule, a table exists. Both conditions are stated | P1 | none |
| cx-06 | State-independent Kochen-Specker proof in dimension 4 (47); the theorem in every dimension of 3 or more | Theorem | PROVEN from dimension 3; SOURCE-VERIFIED | Looked for a dimension where the 3D proof does not extend: none. Dimension 2 is out, and the page says that a qubit has dimension 2 | P3; SEP 3.1 | F1 |
| cx-07 | Kochen and Specker used 117 directions in real 3D space (47) | History | SOURCE-VERIFIED | Read the scan | Kochen and Specker, p. 69 and Theorem 1, p. 70 | none |
| cx-08 | A model with predetermined values must give up context independence; in Bohmian mechanics spin results can depend on the whole setup (19, 47) | Consequence; physics | PROVEN; SOURCE-VERIFIED | Looked for "hidden variables are impossible": the page does not say so | P1; Dürr et al., 8.3, p. 62-64: E↑ and E↓ give opposite results for the same σz | none |
| cx-09 | One system shows it, no distance needed (29, 49) | Consequence | PROVEN | cx-04 needs two qubits in one place | P2 | none |
| cx-10 | Game: a plan wins at most 8/9 on average; the given sheets reach it and differ in one cell (3, 21, 31, 49) | Theorem; uniform independent questions, no talking | PROVEN; SOURCE-VERIFIED | Best reply to each of the 512 sheets of Alice: 8. Shared or private dice only mix plans | P4; de Wolf 17.3, PDF p. 160 (148) | none |
| cx-11 | Two singlets, made from 11, win every round (21, 31, 49) | Theorem; ideal | PROVEN; SOURCE-VERIFIED | Sign (−1)² = 1; with other Bell pairs the same recipe can fail, and the page names the singlet | P5; de Wolf 17.3, PDF p. 161-162 (149-150) | F2 |
| cx-12 | Lab and Guess 8 in 9 (52) | Sampled from ideal model | Tested | See Lab | Lab | F3 |

## Proofs

**P1.** The product of all nine numbers is (+1)³ = 1 by rows and (−1)³ = −1 by columns. Values with v(I) = 1, v(−I) = −1 and v(AB) = v(A)v(B) for commuting A, B would be such a grid.

**P2.** Distinct Paulis anticommute, equal ones commute, and signs multiply over the slots. Cells of one line differ in both slots, so the sign is (−1)² = 1; cells off a common line share exactly one letter in one slot, so they anticommute. XYZ = iI and its cyclic shifts, the odd orders give −iI. Each row has one cyclic and one odd order: i(−i) = 1. Each column has two cyclic orders: i² = −1. A joint measurement projects on a common eigenvector, and the product of the eigenvalues is the eigenvalue of the product, that is ±1 times I.

**P3.** A yes-no assignment for the directions of dimension d gives exactly one "yes" in each orthonormal basis. Suppose one exists for some d > 3. Take a basis with its "yes" on e₁ and the space S of e₁, e₂, e₃. Any orthonormal triple of S, completed by e₄ to e_d (all "no"), has exactly one "yes". So S has such an assignment, against the 117 directions of Kochen and Specker, whose coordinates are real and so also lie in C³.

**P4.** A plan is one sheet per player. If one of Alice's rows breaks its rule, all three questions with that row lose; the same for a column of Bob. If no rule breaks, equal sheets would be a grid that P1 forbids, so they differ in some cell and lose there. So at least one of the nine questions loses. The sheets on the page have right products and differ only in the last cell: 8/9. A random plan is an average of plans.

**P5.** The singlet gives −1 for σ⊗σ with σ = X, Y, Z. For P⊗Q the product of the two players' results is (−1)(−1) = 1 with certainty. Commuting observables on a line may be measured in any order, so take the shared cell first. The line products follow from P2.

## Lab

20,000 random pairs of sheets: the number of winning questions and of broken rules agrees with a separate count. All 9 questions: 8 joint answers with chance 1/8 each, right products and agreement on the shared cell. In the browser: flips, one round, 90 rounds, the way back to the best plan, and 811 quantum rounds with no loss. At 900 rounds the board starts over. The lab has no text input.

`mutall` made 220 one-place changes. Before the last tests 38 went unseen; now 14 do. They are: the rounding guard near chance 0 and 1, which the exact chances here never need; arguments that may be swapped (a sum, a maximum, the number of cells that differ); `*` against `/` by ±1; a filter for wins where every branch wins; `>` against `>=` at 0, which is no sign. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. None changes a number, a text, a verdict, the picture or a draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 29, 47 | The Kochen-Specker theorem was named, and no level said what it states. | 8ca2e3c5ec630762e4b3277d7a6de84f29e7ac62 |
| F2 | P2 | line 31 | Student level told of the square and of the game, but not that the players measure the square. The link in the Scope was missing. | 8163b349c19cb3ecb20e6abf6021ff7de16b5bd2 |
| F3 | P2 | `MagicSquare.astro`, `contextuality.test.ts` | Three readouts were built in the page file, where no test saw them. The reasons for a lost round could be wrong without a failed test. | 052c90c5ce28a8b77df1a484ec9d755b01cd6be0 |
| F4 | P2 | kid | The kid level never gave the name of the lesson or a meaning of "ideal". | aa2e921760684e90ff0194e7e730cf9adbf74772 |
| F5 | P2 | student | "Dimension 3 or more" had no meaning at that level. | aa2e921760684e90ff0194e7e730cf9adbf74772 |
| F6 | P3 | student | "Cannot communicate" is now "no signal can pass", as in the Bell test lesson. | aa2e921760684e90ff0194e7e730cf9adbf74772 |
| F7 | P2 | sim | The starting lab showed the answer to the Guess. | 56ada156bac642d0945807728a646ea6e0785182 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. No withdrawal or erratum note is on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=160 | file as served on 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 17.3, PDF p. 160-162 (148-150): game, 8/9, the same square, two singlets |
| held-2022-kochenspecker | https://plato.stanford.edu/entries/kochen-specker/#intro | page as served on 2026-12-25 | `0c15f274f3291b6e4b6e0d0db790563b225d5499865fb1fbb5ed5433e5b2fd7b` | Introduction; 3.1: the statement for dimension 3 or more; 117 yes-no observables |
| kochen-1967-problem | https://www.iumj.indiana.edu/IUMJ/FTDLOAD/1968/17/17004/pdf#page=11 | scan of the journal | `d76d792cf8db8fe5603c455495ff960681c24b755c58118376b83c4a5f850d4b` | p. 69: 117 points on the sphere; p. 70: Theorem 1 |
| durr-2004-observables | https://arxiv.org/abs/quant-ph/0308038v2 | v2, the newest | `0e1cca69af996d7908175a38f56b7a1cefd2118a39997501d950aae0bed19d67` | 8.3, p. 62-64 |
| kumar-2025-contextuality | https://arxiv.org/abs/2512.02284v1 | v1, preprint | `33442dc71a8eab4599771c22a46ba6c7bd665844ee9312b670ee3864f32d0c2e` | p. 2: win rate 0.9830 against 8/9. In the curriculum row; the page makes no claim from it |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. Corrected: the win with certainty ends on PDF p. 162 (150), after the pages cited before. The two opposite magnets are on p. 64 of Dürr et al.

## Changed claims, 2026-12-25, revision 56ada156bac642d0945807728a646ea6e0785182

New: the statement of the Kochen-Specker theorem and its reach to every dimension of 3 or more (P3), and how the players measure the square (P5).

In the second pass over the ten lessons: the dimension is the number of states in a basis, 2 for one qubit and 4 for two; and the Guess: with Alice's last cell flipped her row 3 has product −1, so three asks lose and 6 of 9 win.

## Not checked

Mermin 1990 was not read (no free copy); the square was read in de Wolf. The page makes no claim about experiments or about measurements that are only nearly sharp, so that debate (Meyer, Kent, Clifton; SEP) was not audited. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The magic square was checked over all 512 × 512 pairs of answer sheets.
