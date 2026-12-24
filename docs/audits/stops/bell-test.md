# bell-test: claim records for changed claims

The lesson's audit of record is [batch 03](../batch-03.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Name the reason": `src/components/tools/NameReason.astro`, `src/lib/learn/bell-test.ts`, and one tag in `src/content/stops/bell-test.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| bell-test-r01 | A plan fixed in advance wins 1 or 3 of the 4 question pairs | PROVEN | The four winning rules add to 0 = 1 mod 2 on the two sides, so at least one fails; the test counts all 16 plans |
| bell-test-r02 | With pairs of chance 1/4 and plan chances p(λ) that do not depend on the pair, the win chance is at most 3/4 | PROVEN | P(win) = Σ over pairs of 1/4 Σ_λ p(λ) w(λ, x, y) = Σ_λ p(λ) (wins of λ)/4 ≤ 3/4. Local randomness can be put into λ |
| bell-test-r03 | Bob who sees x wins all 4 pairs | PROVEN | a = 0 and b = x AND y give a ⊕ b = x AND y |
| bell-test-r04 | If only (0, 0) is asked, "both answer 0" wins every round | PROVEN | 0 ⊕ 0 = 0 AND 0 |
| bell-test-r05 | If the plan may depend on the pair, with pairs still 1/4 each, the players can win every time | PROVEN | Each pair has a plan that wins it, checked for all four. Only independence of plan and questions is dropped |

`src/lib/learn/bell-test.test.ts` counts all 16 plans and checks each counterexample. All 25 pairs of line and reason have a message.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Hodds, Alcock, Inglis, [accepted manuscript of JRME 45(1), 2014, abstract](https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf#page=2): training in self-explanation helped proof reading (d = 0.95, experiment 1; pages 1 to 3 read). It does not show that picking from a menu does this. Body read on 2026-12-24, SHA-256 `bcf31f59c94793778f142978c73c2c2a29699f0986afd7b94e03cf8d500bff61`, not committed. Wylie, Koedinger, Mitamura 2009, [CogSci 31, Results](https://repositories.cdlib.org/content/qt5cj8m667/qt5cj8m667.pdf#page=5): in grammar (n = 61), picking a reason from a menu was no better than no explaining. Body read on 2026-12-24, SHA-256 `a2adfb83080f628d386523944a051357b631083d1515d638351a160d50ede1a1`, not committed.

The evidence for this tool is weak. It is kept as a trial: that is why the counterexample follows every pick.
