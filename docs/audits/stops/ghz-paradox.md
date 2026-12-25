# ghz-paradox: adversarial audit (#653)

[Issue #653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited 2026-12-25 at commit 8408b96ce9343b4fce96b9fb42055488754c00fa. Line numbers refer to `src/content/stops/ghz-paradox.mdx` at that commit. Earlier audit: [batch-04](../batch-04.md), read only after the attack below.

**Verdict:** the rules, both values, the contradiction and the noise limit hold. The student level named two bases that no earlier lesson teaches and gave no reason why the qubits win. Both are fixed.

**Scope (curriculum):** uniform promised questions that do not depend on the strategy; ideal GHZ players win every time; classical local strategies win at most 75% on average. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| gp-01 | Rules and promise: 000 needs an even sum, 011, 101, 110 an odd one (3, 15, 25, 33-36) | Definition | PROVEN; SOURCE-VERIFIED | With all eight questions the same rule can be won 7 times in 8 by a plan, so the promise matters; the page says that it would be another game | Brassard et al., p. 4, n = 3 | F3 |
| gp-02 | A plan wins at most 3 in 4 on average; each plan loses 1 or 3 (2, 3, 17, 27, 39-50) | Theorem; uniform questions independent of the plan, no talking | PROVEN; SOURCE-VERIFIED | All 64 plans: 32 win three, 32 win one. A referee who always asks 000 is beaten every time, so the uniform condition is needed, and it is stated | P1; Brassard et al., Theorem 2 p. 6 with n = 3, proof p. 7 | none |
| gp-03 | Random choice of a plan does not help (27, 39) | Theorem | PROVEN | An average is at most the largest term; also with private dice | P1 | none |
| gp-04 | Everyone always answers 1: only 000 is lost (50) | Example | PROVEN | By hand | sums 3, 3, 3, 3 | none |
| gp-05 | Preparation; X for 0, Y for 1; eigenvalue (−1)^a (19, 29, 52) | Protocol | PROVEN | With the sign of Y flipped for all players the team still wins, since each question has zero or two Ys | P2 | F1, F2 |
| gp-06 | XXX gives +1, XYY, YXY, YYX give −1; the team wins with certainty (3, 19, 29, 52-63) | Theorem; ideal state and measurements | PROVEN; SOURCE-VERIFIED | Matrices built separately; all 8 amplitudes checked | P2; Brassard et al., Theorem 1 p. 4, proof p. 5-6 | F2 |
| gp-07 | The four strings of the right parity are equally likely; one answer, and each pair, is uniform; no signal (6, 29, 63) | Theorem | PROVEN | Joint odds from eigenvectors | P3 | none |
| gp-08 | Values fixed in advance contradict the four predictions; local ones are ruled out, not every deterministic theory (21, 65) | Theorem; one value per qubit and setting, not changed by the others' choices | PROVEN | Dropped the locality condition: a list that depends on the whole question wins, so the condition is needed, and it is stated | P1 | none |
| gp-09 | Unlike CHSH, only certain predictions are used (65) | Comparison | PROVEN | For the four products the values are ±1 exactly; CHSH uses averages below 1 | P2 | none |
| gp-10 | With white noise the win chance is (1 + v)/2, above 3/4 exactly for v > 1/2 (67) | Theorem; state v GHZ + (1 − v) I/8 | PROVEN | v = 0, 1/2, 1 | I/8 gives a uniform sum, so 1/2 | none |
| gp-11 | Lab and Guess 3 in 4 (70) | Sampled from ideal model | Tested | See Lab | Lab | F4 |

## Proofs

**P1.** Write the four win rules as sums mod 2. Each of the six planned answers is in exactly two rules, so the left sides add to 0; the right sides add to 1. So an odd number of rules fails: 1 or 3. The plan "always 1" fails one. The average over four equally likely questions is at most 3/4, and a random plan, shared or private, is an average of such values. With ±1 values the same count reads: the product of the three −1 rules is x₁x₂x₃(y₁y₂y₃)² = x₁x₂x₃, which must be −1 and +1.

**P2.** X swaps 0 and 1; Y0 = i1, Y1 = −i0. XXX swaps 000 and 111, so it keeps GHZ. With two Ys, 000 goes to i²111 and 111 to (−i)²000, so GHZ gets the factor −1. The state is an eigenvector, so the product of the three results is certain. In bases: GHZ = (+++ + +−− + −+− + −−+)/2 in X; a string with m minuses has amplitude (1 + (−1)^m)/4 in X, and (1 + (−i)²(−1)^m)/4 = (1 − (−1)^m)/4 with Y on two qubits. So m is even in the first case and odd in the second: ++−, +−+, −++, −−−.

**P3.** For a string with parity s and expected product E = ±1, and with every one- and two-qubit expectation 0 (X or Y on one or two qubits of GHZ maps 000 and 111 to other strings), the chance is (1 + (−1)^s E)/8: 1/4 or 0. Two of the three answers take each of the four values once among the four allowed strings.

## Lab

All 64 plans were set by clicking: score, the four won or lost rows and the list of lost questions agree with a separate count. The odds of all 32 question and answer pairs agree with (1 + (−1)^s E)/8 within 1e-12. The quantum team won 200 of 200. The grid stops at 200. The lab has no text input.

`mutall` made 138 one-place changes in `ghz-paradox.ts` and `ghz-paradox-words.ts`, run against both test files; 12 go unseen. They are: q0 against q1 in "some player got a 1", which is the same on the four promised questions; a cache; a player index in a chance that is 1/2 for each player; `*` against `/` by a factor of 1; a helper used only in tests whose sum is always 0; a cap at 3 with its arguments swapped; and the fixed words of the old Guess in `ghz-paradox.ts`, which the page no longer uses. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. None changes a number, a text, a verdict, the picture or a draw. The words of the old Guess are the one exception, and the page does not show them. Every change in the words file is caught (57).

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 29 | "X basis" and "Y basis" are in none of the lessons this one builds on, and the results had no link to the answers 0 and 1. The reason why the sum always fits was missing. | 7c3fdc0f25450518ce554809cc0d6639dee5916a |
| F2 | P2 | line 52 | The engineer level used X and Y without saying what they do, so the four signs could not be checked. | 552d26e212ee229a9d46345a94e3a64b65e10afa |
| F3 | P3 | line 33 | A sentence cut in three by semicolons. | 552d26e212ee229a9d46345a94e3a64b65e10afa |
| F4 | P2 | `GhzGame.astro` | The readout and three lines were built in the page file, where no test saw them. They are now in `src/lib/sims/ghz-paradox-words.ts`; `ghz-paradox.ts`, which secret-sharing also uses, is unchanged. | 84c7828abb35af7ddb0d35f41dd5e83fbc748e1d, 83d8dd71daeff4bf1f3707b3d627fbd0f68b3f66 |
| F5 | P2 | engineer | The paradox needs answers fixed in advance that are also independent of which question is asked; the page left this out. | b802d8500ed32ad83eac55cfedc209fd72f6cbb5 |
| F6 | P3 | kid | "Ideal" had no meaning at kid level. | b802d8500ed32ad83eac55cfedc209fd72f6cbb5 |
| F7 | P2 | sim | The starting lab showed the answer to the Guess. A new Guess is in `ghz-paradox-words.ts`; the old one stays unused in `ghz-paradox.ts`, since the secret-sharing lesson tracks that file. | 03f12eeaa77db400a4703d9eaacde80fa08a4b26 |
| F8 | P3 | sim | Before any change of the plan the line under the table said that every plan loses 1 or 3, which rules out the choice "2 of 4" of the Guess. It now appears after the first change. | 5628560da4c292b7929b467dfbddf00ec23fd753 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. No withdrawal or erratum note is on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| brassard-2004-ghz | https://arxiv.org/abs/quant-ph/0408052v1 | v1, the pinned one; v2 of 16 June 2005 has the same Theorems 1 to 4 | `fbb3acaa6707938cf23dadecb269eb6246ebe8e6525d7195c706d8ed655ed11b` (v2: `e4721d7361341ea38a5c410ea7676dba6aae118965ec13742d16f242dc50c00b`) | Sec. 2-4, PDF p. 3-7: game, Theorem 1, Theorem 2 (1/2 + 2^(−⌈n/2⌉) = 3/4 for n = 3) |
| brassard-2004-telepathy | https://arxiv.org/abs/quant-ph/0407221 | v3, 22 November 2004, the newest | `f71404b54c85b279c3cdde2e1ac41eedd6cd89f347ef3b4a24759e5a23e3c9c2` | Sec. 3, Parity Games, PDF p. 16-17: (3.1), and the case n = 3, ℓ = 1 is the Mermin-GHZ game |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. No page was wrong; the exact pages were added.

## Changed claims, 2026-12-25, revision 5628560da4c292b7929b467dfbddf00ec23fd753

New: the two bases, the results that stand for 0 and 1, the X-basis form of GHZ and the odd list for 011 (P2), and what X and Y do (P2). The rest is unchanged.

In the second pass over the ten lessons: "independent of which question is asked" (needed: a referee who picks the question from the fixed values can hide the contradiction), and the Guess: always answering 1 wins 3 of 4, since the sum 3 is odd.

## Not checked

The page makes no claim about experiments, so none was checked. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The signs of the game and a quantum win on all four questions were computed again.
