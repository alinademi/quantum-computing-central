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

## Whole-lesson adversarial audit, ticket #651

Ticket [#651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited commit `3b790ae0b47b85df68274a613571dbe073d9abd7`. Date: 2026-12-25. Line numbers are at that commit; later fixes move lines. [Batch 03](../batch-03.md) was read only after the attack below.

L = `src/content/stops/bell-test.mdx`, S = `src/lib/sims/bell-test.ts`, C = `src/components/tools/ChshGame.astro`, N = `src/lib/learn/bell-test.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| bt-01 | A local plan wins at most 75% on average, when the four question pairs have chance 1/4 each and do not depend on the plan (L2, L3, L6, L18, L20, L30, L32, L42, L50, L62; N) | Theorem | PROVEN | All 16 plans win 1 or 3 of the 4 pairs. Dropping a condition breaks it: only (0,0) asked wins 100%; a plan that depends on the pair wins 100%; Bob who sees x wins 100% | Proof 1; de Wolf §17.2 |
| bt-02 | P_win = 1/2 + S/8, and 1/4 ≤ P_win ≤ 3/4 is \|S\| ≤ 2 (L45 to L50) | Theorem; same conditions | PROVEN | 300 random dial settings in the tests; both ends reached by plans | Proof 1 |
| bt-03 | The pair wins cos² 22.5° = (2+√2)/4 at 0°, 45°, 22.5°, −22.5°, on every question pair; E = cos 2(α−β) (L2, L3, L6, L22, L34, L52 to L58) | Theorem; ideal | PROVEN | Own state vector: 0.85355339 on all four | Proof 2 |
| bt-04 | No quantum strategy beats this, whatever the state (L58) | Theorem; any finite dimension, mixed states, any two-outcome measurements | PROVEN | 20,000 random complex states and observables reach 2.655; all dials in steps of 2.5° reach 2.8284, none more | Proof 3; de Wolf §17.2 reports it |
| bt-05 | Each side alone is a fair coin whatever the other dial, so no message passes (L22, L34, L58) | Theorem | PROVEN | The kid and student levels left out "whatever the other dial", which is what makes the "so" true | Proof 2; P3, F5 |
| bt-06 | Hidden arrow: P(a = b) = 1 − Δ/90° (L60) | Theorem; arrow uniform | PROVEN | Counted with fractions over 7,200 arrows | Two arcs of 90° overlap in 90° − Δ |
| bt-07 | "Then P(a = b) = 1 − Δ/90° ...: exactly ¾ at the dials above" (L60) | Worked value | FALSE | The four values are 3/4, 3/4, 3/4 and 1/4: for (1,1), Δ = 67.5°. It is the win chance that is 3/4 each time | Finding F3 |
| bt-08 | "Real tests check that ... the questions are picked at random, with nothing linking them to the pair" (L24); "pick questions that nothing links to the pair" (L36) | Experiment | FALSE | No test can check that, and the engineer level says so (L62). Shalm et al., p. 2: "this loophole can never in principle be closed". Hensen et al.: "it is fundamentally impossible to prove when and where free random input bits and output values came into existence". And most earlier tests left a loophole open | Finding F1 |
| bt-09 | Every level says that about 85.4% is the quantum maximum (curriculum Scope: Tsirelson bound) | Scope | FALSE | Only the engineer level did. The student level also hid the best dials, so cos² 22.5° could not be followed, least of all for (1,1) | Finding F2 |
| bt-10 | The local bound needs binary answers, local factorization and measurement independence (L62) | Assumptions | PROVEN | Each is used in Proof 1. "Realism" adds nothing: chance at each side can be put into λ | Proof 1; Myrvold et al. §2 |
| bt-11 | Keeping only detected pairs lets a local model fake a violation (L62) | Theorem | PROVEN | The counterexample in Proof 4 gives S = 4 | Proof 4 |
| bt-12 | Hensen et al. closed the detection and locality loopholes at once in 2015; Giustina et al. and Shalm et al. did later that year (L62) | History | SOURCE-VERIFIED | "the first Bell test that simultaneously addresses both the detection loophole and the locality loophole". The two photon papers use a CH type inequality, not CHSH; the page does not say otherwise | Hensen et al. PDF p. 6; Giustina et al. p. 1, 2, 4; Shalm et al. p. 1, 2; Myrvold et al. §5.3 |
| bt-13 | A finite S can pass 2√2; a finite score is only evidence (L62) | Statistics | PROVEN | If every observed round is won, S = 4, and this has a chance above 0 | Direct |
| bt-14 | No Bell test can rule out superdeterminism; Bohmian mechanics is nonlocal and predicts the same results in quantum equilibrium (L62) | Theorem and source | PROVEN, SOURCE-VERIFIED | If λ may depend on x and y it can hold the answers | N, bell-test-r05; Myrvold et al. §5.3 and §8.1.2; Goldstein §13 |
| bt-15 | Lab prediction and its verdict | Lab text | FALSE | At dials 0°, 62.5°, 32.5°, 12.5° it said "75% (S = 2), above the classical limit". 144 slider settings with Alice's first dial at 0° do this | Finding F4 |
| bt-16 | "The model predicts a fair local marginal for every remote setting"; "pooled zero shares" (C) | Terms | FALSE | "Marginal" and "pooled" are explained nowhere on the page | Finding F4 |
| bt-17 | Name the reason: 5 lines, 5 reasons, 25 messages (N) | Theorem | PROVEN | Each counterexample checked again by hand | bell-test-r01 to r05 above |

### Proofs

1. A plan fixes bits a0, a1, b0, b1. It wins pair (x, y) when a_x ⊕ b_y = x AND y. The four left sides add to 0 mod 2, the right sides to 1, so an odd number fail: 1 or 3. With pairs of chance 1/4 each, a plan wins 3/4 or 1/4. A side that uses chance can draw all its answers before the question comes, so its chance is part of λ. The odds of λ do not depend on (x, y), so the win chance is an average of values between 1/4 and 3/4. E_xy = 2P(a = b) − 1, and the win chance for (1,1) is (1 − E11)/2, for the others (1 + E)/2; the mean is 1/2 + S/8.
2. A(θ) = cos 2θ Z + sin 2θ X takes (cos θ, sin θ) to itself. On Φ+: ⟨ZZ⟩ = ⟨XX⟩ = 1 and ⟨ZX⟩ = ⟨XZ⟩ = 0, so E = cos 2α cos 2β + sin 2α sin 2β = cos 2(α − β), and P(a = b) = (1 + E)/2 = cos²(α − β). At the dials the distances are 22.5°, 22.5°, 22.5°, 67.5°, and sin² 67.5° = cos² 22.5°. ⟨A ⊗ I⟩ = 0 on Φ+, so each side alone has 1/2, whatever the other dial.
3. A two-outcome measurement is a sharp one on a larger space, so take observables with square I. With C = A0B0 + A0B1 + A1B0 − A1B1, the cross terms give C² = 4I − [A0, A1] ⊗ [B0, B1]. Each commutator has norm at most 2, so C² ≤ 8I and |S| ≤ 2√2. This holds for every vector, so for every mix.
4. Let the pair carry a guess (x', y') of the questions, uniform, and a plan that wins that pair. Alice reports a result only if x = x', Bob only if y = y'. Each side uses only its own question and the plan. The rounds kept, 1 in 4, are all won: S = 4 among them.

### Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp, 27 Aug 2026 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | Reader link `#page=159`: §17.2, printed pp. 147 and 148 |
| hensen-2015-loophole | https://arxiv.org/pdf/1508.05949 | v1, 24 Aug 2015 | 2026-12-25 | `c4acd5fca880cdc64fd3273f6d80e0c7d3055954b4522f1aa89111891f212d06` | 200 | Abstract, results, Fig. 4, Methods. The journal text was not read |
| shalm-2015-bell | https://arxiv.org/pdf/1511.03189 | v2, 6 Sep 2016 | 2026-12-25 | `e4f16a8d1ea736cab1befbd67f95f4eee051df7ee4bf8c519afd1992496baaeb` | 200 | Pp. 1 to 5: spacelike separation, freedom of choice, p-values |
| giustina-2015-bell | https://arxiv.org/pdf/1511.03190 | v2, 20 Dec 2015 | 2026-12-25 | `f2eea302004982f418fc6ae68ad2ab4ec72d4f67e23d39cbcc61add2c6e13684` | 200 | Loopholes, design, p-value |
| myrvold-2024-bell | https://plato.stanford.edu/entries/bell-theorem/ | page as served | 2026-12-25 | `48cb0b0c3d0031ccfc450a0e51be7bcef3960760bb9a1e4de5a5c187639a376f` | 200 | §2, §5.1 to §5.3 |
| Goldstein, Bohmian Mechanics, Stanford Encyclopedia of Philosophy | https://plato.stanford.edu/entries/qm-bohm/ | page as served | 2026-12-25 | `f1465138a4fc510d93667132d5e58db8a06491ccd3b2fbcb9435a8ff43adb0a4` | 200 | §9 and §13: "the observable consequences of Bohmian mechanics are the same as those of orthodox quantum theory" |

Copies are not committed. Fetch them again from the URLs. One web search for a correction to Hensen et al. found none. A review of 2018 (arXiv:1805.09289) prints S = 2.24 ± 0.20 for that test. The paper itself and Myrvold et al. have 2.42, and 196 wins in 245 trials give 8(196/245 − 1/2) = 2.40, so 2.24 looks like swapped digits.

### Lab

Chromium, before and after the fixes: 47 dial settings, ends of the sliders included, for both models, against separate formulas; then the full 1,000 rounds. All chances and S matched, apart from the wording in F4. The prediction text was checked at every slider setting with S between 2 and 2.02 (Alice's first dial at 0°, the rest follow by turning all dials). No console errors.

The readout was built in C, where no test could see it. It is now built in S and compared with whole texts written by hand, on uneven dials and uneven counts.

`mutall.mjs` changed one condition, sign, index, call, argument order or text of the lab file at a time, in a copy. Before: 43 of 173 changes went unseen. After: 40 of 245, and 36 with `batch-03-regressions.test.ts`, which holds the exact 0° and 90° cases. What is left was read, not tried: order in a symmetric function, two formulas for one number, `<` against `<=`, the dot layout of the picture, and words inside the Guess text. This was not good enough: one of these changes gives "S = −0" at S = 0, a setting that a visitor can reach. See the last section.

### Findings

- **F1, P2, L24, L36, fixed in `ae5bf535a6e93f770ce07b14451f37e476a6ccbf`.** An assumption was told as something that tests check, and as true of every real test.
- **F2, P2, L22, L34, fixed in `27270093028e6d642c02e76de73040179780de62`.** The quantum maximum was missing at two levels, and the best dials at student level.
- **F3, P1, L60, fixed in `3307de25b26d56f0fa3452f33722f8833edb2050`.** A match chance was given where the win chance was meant.
- **F4, P2, C, fixed in `75eb0403df33753b13a640b942bfbb0afdcfcd64`.** The readout contradicted itself just over the limit, and used words with no meaning there.
- **F5, P3, L6, L20, L22, L34, L62, fixed in `27270093028e6d642c02e76de73040179780de62`, `2d93a7acc98b8a03b93735e1e31ce6e85de18dbe` and `dbeae183b0115fe3de5ef9bbc04eaab4cd371f53`.** "On average" was missing in the myth; "no plan wins every round" is false for a short run in which (1,1) is never asked; the 2015 result is now given.

## Changed claims, 2026-12-25, revision dbeae183b0115fe3de5ef9bbc04eaab4cd371f53

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bt-18 | Every fixed plan loses on at least one of the four question pairs (kid) | PROVEN | Proof 1 |
| bt-19 | About 85 in 100 is the most that quantum theory allows (kid, student) | PROVEN | Proof 3 |
| bt-20 | At 0°, 45°, 22.5°, −22.5° the dials are 22.5° apart for three question pairs and 67.5° for (1,1); each is won with cos² 22.5° (student) | PROVEN | Proof 2 |
| bt-21 | The most careful tests keep the sides too far apart for light, count every round that starts, and pick questions at random; that nothing links the questions to the pair is assumed (kid, student) | SOURCE-VERIFIED | Hensen et al. PDF p. 1, 3, 4; Giustina et al. p. 1, 2; Shalm et al. p. 1, 2, which also has the part that is assumed |
| bt-22 | The hidden arrow wins every question pair with chance 3/4 at those dials (engineer) | PROVEN | bt-06: 1 − 22.5/90 = 3/4, and 67.5/90 = 3/4 for (1,1) |
| bt-23 | Hensen et al. found S = 2.42 ± 0.20 in 245 trials, p about 0.039 against local models (engineer) | SOURCE-VERIFIED | Abstract, PDF p. 1, and Fig. 4, PDF p. 6; the exact chance of 196 or more wins in 245 at 3/4 is 0.0391 |
| bt-24 | Lab: a prediction above 75% that rounds to 75% reads "just over 75%", and S "just over 2" | PROVEN | Tested at every slider setting of that kind |

### Not checked

No screen reader run (#587). The journal texts of the three 2015 papers and the papers of 1964 and 1969 were not read. The detection efficiencies of the 2015 tests are not on the page and were not checked.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: "no signal can pass" was told in other words in each lesson (P3). Lab: "S = 2.83" for 2√2 (P3), and the Guess reason named no button (P2). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bt-21b | The most careful tests keep the sides so far apart that no signal, even at light speed, can pass between them in time (kid, student) | SOURCE-VERIFIED | As bt-21 |
| bt-24b | Lab: "S ≈" when the shown number is rounded, "S =" when it is exact | PROVEN | 9 dial settings checked in Chromium against own numbers: 2√2 ≈ 2.83, 2, 1/2, 0 |
| bt-25 | Guess reason: with "an entangled pair" and "Best angles" the readout predicts 85.4%; no fixed local plan can win more than 75% on average | PROVEN | Proofs 1 and 2 |

Lab commit `e3723796d81e1c94d22b97827bd0fbb5c768e11e`. `mutall.mjs`: 252 changes, 39 not seen, and 35 with `batch-03-regressions.test.ts`; the "S = −0" change was still among them. A second script put a mark at the end of every text piece of the sim, one at a time. 49 pieces, 3 not seen at first: the Guess is now tested whole; the one left is an inner key where both ways give the same chance.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`. Lab: rounded chances were told as exact, and one missing test could have let "S = −0" through (P2), fixed in `3162a04179286ee9ae6d0a15472273f76ceef809`; 7/16 showed as 43.7% at some dials and 43.8% at others (P3), fixed in `a65c1bd553a1125b55e3a67aab1842eef8fde0e7`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bt-26 | Lab names: the CHSH game; a plan is local when each answer comes only from the own question and what was shared before; the hidden plan is one, with a random arrow for each round; the win chance is 1/2 + S/8, so S = 2 means 75% (kid) | PROVEN | Proof 1 |
| bt-27 | Lab: "exact chance: 58.3%", "predicted 33.3%" | FALSE | 7/12 = 0.58333..., 1/3 = 0.33333... |
| bt-27b | Lab: "about" before each rounded percent, none before an exact one; the picture says "85.4% (S ≈ 2.83)" with "≈" too | PROVEN | Tested whole: 7/12, 1/3, 50%, 75% |
| bt-28 | Lab: "75% (S ≈ 2), not above the classical limit" for 74.997% | FALSE | It is below the limit |
| bt-28b | Lab: "just under 75% (S just under 2)" there | PROVEN | Tested; 75% and S = 2 stay for the exact limit |
| bt-29 | Lab: at S = 0 both models say "50% (S = 0)" | PROVEN | Tested for 0 and for small S on both sides of 0 |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 269 changes, 33 not seen. A new script then ran each unseen change for both models with Alice's first dial at 0° and the other three in all steps of 5°, for each question pair at all steps of 2.5°, and after 250 and 1,000 rounds, and compared all chances, texts, draws and dot places with those of the real lab. None differed. Before the last repair one did: it was the 43.7% case. So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: bt-12, bt-21 and bt-23 named no page; bt-14 now names the section on superdeterminism (Myrvold et al. §8.1.2), and Goldstein §13 alone holds the equal results. In the papers of Giustina et al. and Shalm et al. the printed page is the PDF page. The PDF of Hensen et al. was cited by PDF page.

## Changed claims, 2026-12-25, revision 9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf

Found: the practice block below the lab used ⊕, "mod 2", AND, "Parity", a(x, λ) and p(λ), and no text for kids or students gave their meaning (P2). Fixed in `b765544c6f716622c853046cbcf5803623d49f80`. The lab called a rounded chance "exact" (P3). Fixed in `e565799ba797c85d6069bef2166490752a9f8738`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bt-30 | Practice: a ⊕ b is 0 when the answers are equal and 1 when they differ; x AND y is 1 only when both questions are 1; so the players win when a ⊕ b = x AND y | PROVEN | All 16 cases of a, b, x, y against the rule of the game: equal answers, except for (1,1) |
| bt-31 | Practice: a(x, λ) is the answer of Alice, set by her question and the plan; b(y, λ) is that of Bob; p(λ) is the chance of the plan; parity means even or odd, and mod 2 keeps only that | Definition | As in Proof 1. The text stands in the block, so every reading level shows it |
| bt-32 | Practice: no plan made in advance wins with a chance above 3/4 | PROVEN | Proof 1. Before: "wins more than 3/4 of the time", which a short run can do |
| bt-33 | Lab: "This model's exact chance: about 58.3%" | FALSE | 7/12 is exact, 58.3% is rounded. It says "chance" now |

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The lab output was computed again at all 28,398,241 dial settings for both plans, with no mismatch. Small errors were planted in the lab code, one at a time, to see if its tests fail.

## Changed claims, 2026-12-25, revision ad4b3a5390d68ded905c3e2f8d1bc5af8b7d7581

P3 of the review of #651, fixed in this commit (#655): "bound" is a hard word for a beginner. A test fails if it comes back.

| ID | New text | Status | Evidence |
|---|---|---|---|
| bt-34 | Practice, reason 2: an average is never above the largest value; this carries a limit for each plan over to any mix of plans | PROVEN | If w(λ) ≤ 3/4 for each λ, then Σ p(λ) w(λ) ≤ 3/4 Σ p(λ) = 3/4. Same meaning as before |
