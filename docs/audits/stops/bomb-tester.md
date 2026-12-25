# bomb-tester: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers refer to `src/content/stops/bomb-tester.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** no wrong number. Four P2 (a thought experiment told as a device, a photon count that is false for duds, the term of the lesson missing for students, lab texts that no test saw), and P3s, all fixed on the issue branch.

**Scope (curriculum):** find a working bomb without setting it off: an interaction-free measurement.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| bo-01 | The bomb tester "puts a photon-triggered bomb on one arm" (3, 17, 27) | Read as a device that exists | FALSE as told | Zwiebach: "an imaginary situation"; Kwiat 1999: "gedanken experiment". Only the last line of the lab said so | Zwiebach PDF p. 6; Kwiat p. 1 | F1 |
| bo-02 | A dark click proves the bomb is live and did not go off (3, 17, 29, 41) | Ideal, tuned, no false clicks | PROVEN | Kwiat p. 3 saw false signals in a real device: "ideal" is needed | P1 | F1 |
| bo-03 | Live: ½ boom, ¼ bright, ¼ dark; dud never dark (6, 19, 27, 29, 33-39) | One photon, balanced | PROVEN; SOURCE-VERIFIED | none broke | P1; Elitzur and Vaidman eq. 3 (dud), p. 5, eq. 5, p. 6, and section 4, p. 9 | none |
| bo-04 | Resending finds Σ4⁻ⁿ = ⅓ (41) | Until boom or dark click | PROVEN; SOURCE-VERIFIED | Exact fractions | P2; Elitzur and Vaidman section 4, p. 9, 10 | none |
| bo-05 | Split r: boom r, dark r(1−r), safe share (1−r)/(2−r) → ½ (41) | 0 < r ≤ 1, second splitter undoes the first | PROVEN; SOURCE-VERIFIED for the odds and the limit | r = 1/1000, 1/3, 1/2, 9/10, 1 in exact fractions; r = 0 is 0/0 | P2; eq. 9 to 12, p. 10, with r = b², and "about a half", p. 11 | none |
| bo-06 | "The expected number of photons is 1/[r(2−r)]" (41) | No bomb named | FALSE for duds | A dud never gives a boom or a dark click: the count has no end | P2 | F2 |
| bo-07 | Zeno: safe share cos^(2N)(π/2N) ≥ 1 − π²/(4N); 0 for live, 1 for a dud (43-47) | Ideal | PROVEN; SOURCE-VERIFIED for the formula, which the paper follows with ≈, not ≥ | N = 1 to 5,000 | P3; Kwiat p. 2 | none |
| bo-08 | Beats ½ from N = 4; ¼, 78%, 97.6% at 2, 10, 100; tends to 1, never reaches it (6, 29, 43, 49) | Ideal | PROVEN | N = 3 gives 27/64 = 0.42, N = 4 gives 0.531 | P3 | none |
| bo-09 | Interaction-free: no boom, no photon absorbed (2, 3, 41) | Name of the method | SOURCE-VERIFIED as a name | The authors call the claim "an artifact of a certain interpretation"; Kwiat: "there is necessarily a coupling" | Elitzur and Vaidman p. 5, 6; Kwiat p. 1 | F3, F4 |
| bo-10 | The 1999 experiment: loss in each cycle lowered the efficiency (49) | η = safe/(safe + absorbed) | SOURCE-VERIFIED | Recomputed both corrections with their note 13: 53.1% from 74.4%, 62.9% from 72.3% | Kwiat p. 3 (loss, results), p. 4 (note 13) | F5 (no number given) |
| bo-11 | Lab: chances, counts, sentences, both diagrams, Guess (52-55) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F6, F7 |

## Proofs

**P1.** After H the arms have amplitude 1/√2 each. A dud changes nothing and HH = I: dark amplitude ½ − ½ = 0. A live bomb is a measurement of the arm: boom with ½, else the state is \|0⟩, and H gives each port ½ of the ½ left. In the ideal device a dark click has chance 0 with a dud, so it means live; and boom and dark click exclude each other.

**P2.** Let the first splitter send \|0⟩ to √(1−r)\|0⟩ + √r\|1⟩ and the second be its inverse. A live bomb goes off with r. Otherwise \|0⟩ enters the inverse and leaves dark with r: total (1−r)r. A test ends with chance q = r + r(1−r) = r(2−r). Independent tries give the safe share r(1−r)/q = (1−r)/(2−r) and a mean of 1/q tries. For r = ½ these are ⅓ and 4/3. As r → 0 the share tends to ½, and it is below ½ for r > 0 because 2(1−r) < 2 − r. For a dud q = 0: no try ends the test.

**P3.** Each round moves \|0⟩ to cos ε\|0⟩ + sin ε\|1⟩, ε = π/2N. The bomb goes off with sin²ε, else the state is \|0⟩ again, so the safe share is (1 − sin²ε)^N. Bernoulli gives at least 1 − N sin²ε ≥ 1 − Nε² = 1 − π²/(4N), which tends to 1, and sin ε > 0 keeps it below 1. Let x = π/2N. The log of the share is π ln(cos x)/x. ln cos is concave with value 0 at 0, so ln(cos x)/x falls as x grows, and the share rises with N. (3/4)³ < ½ < ((2+√2)/4)⁴ then gives N = 4. With a dud the N turns add to π/2.

## Lab

The page was driven in Chromium: one pass with live bombs and duds, and the Zeno method at every N from 1 to 100 for both: all chances, counts (within 5.5 deviations), the risk per check and the texts agree with own numbers. Duds never went off and never gave a false "live". The run button stops at 1,000 bombs. No console error. In the diagram both ways to the bright detector have one reflection and one pass, so they agree in phase for equal splitters.

The sentences, pile names, button, slider text and diagram texts were written inside the component, so no unit test saw them. They moved to the sim with the same words, except F6 and the first line before the script runs, which is now the line the lab itself writes.

A script then changed each condition, comparison, + - * /, index, real or imaginary part, order of two arguments and text of the sim, one at a time, and ran the unit tests (this lab, and batch-03-regressions in the second run). 211 changes: 38 were seen by no test at first (with the new sentence tests already in), 22 at the end. The 22 left cannot change what the page shows: edges where both words agree, a turn of exactly 90° that is cleaned anyway, a dud answer with chance 10⁻³² of being different, error names the page never shows, layout, and the fixed key of the Guess. The page check in Chromium (320, 390, 768 and 1280px, light and dark, text at 100% and 200%, all three levels, axe WCAG 2.2 AA tags) found no problem on the build of the fixes.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 3, 17, 27 | bo-01, bo-02. | 37e9c667eff6db64b73640ab0a1ed578cbec208c: "is a thought experiment", "ideal, tuned"; kids and students too. |
| F2 | P2 | line 41 | bo-06. | 37e9c667eff6db64b73640ab0a1ed578cbec208c: the count is for live bombs, and what a dud does. |
| F3 | P2 | line 29 | The Scope term "interaction-free measurement" was missing for students. | 37e9c667eff6db64b73640ab0a1ed578cbec208c |
| F4 | P3 | line 41 | bo-09: the name was used with no word on its limits. | 37e9c667eff6db64b73640ab0a1ed578cbec208c, with a link to the page. |
| F5 | P3 | line 49 | bo-10: "affect the observed efficiency depending on their location and trial accounting" told no reader what was found. | 37e9c667eff6db64b73640ab0a1ed578cbec208c: the four numbers. |
| F6 | P2 | `BombTester.astro` | No test saw the texts. The dud sentence spoke of "the photon's polarization turn"; polarization is not in this lesson, the qubit here is the arm. | 14a468d3e0d33b41f763347384a050cc543f0a70 |
| F7 | P3 | line 19, `bomb-tester.ts`, its tests | Kids were not told what the last quarter gives. The Guess reason named no setting. Test gaps, see Lab. | 37e9c667eff6db64b73640ab0a1ed578cbec208c, 14a468d3e0d33b41f763347384a050cc543f0a70 |

## Changed claims, 2026-12-25, revision a963df5e35f35ef9d5bcf89b545f70bf003fdfe1

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bo-01b | It is a thought experiment; labs test the idea with light and something that soaks it up (3, 19, 27) | SOURCE-VERIFIED | Zwiebach PDF p. 6, 7: "experiments (without using bombs!)"; Kwiat p. 1 ("gedanken experiment", tests with light), p. 2, 3 |
| bo-03b | The last 1 in 4 gives no answer (19) | PROVEN | P1: bright click |
| bo-06b | A live bomb takes 1/[r(2−r)] photons on average; a dud never gives a conclusive click, so many bright clicks only make a dud likely (41) | PROVEN | P2; a live bomb gives n bright clicks in a row with (1−r)^(2n) > 0 for r < 1 |
| bo-09b | The bomb must be able to absorb the photon; Elitzur and Vaidman tie "without interacting" to one reading of quantum mechanics (41) | SOURCE-VERIFIED | Kwiat p. 1: it is crucial that the possibility of an interaction exists. Elitzur and Vaidman, section 2, p. 6: "an artifact of a certain interpretation of quantum mechanics" |
| bo-08b | Tilt a little, let the bomb check, repeat many times: close to 100%, not all the way (29) | PROVEN | P3 |
| bo-10b | 1999, weak laser pulses, no bombs: 74.4 ± 1.2% observed, 53.1 ± 1.6% after detector and filter losses; filter out 72.3 ± 1.1%, 62.9 ± 1.3% corrected; loss in each round lowered the share (49) | SOURCE-VERIFIED | Kwiat p. 2 (0.1 to 0.3 photons per pulse), p. 3. Note 13, p. 4: 0.744·0.39/(1 − 0.744·0.61) = 0.531 and 0.723·0.65/(1 − 0.723·0.35) = 0.629 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Title and authors were read in each body. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| elitzur-1993-bomb | https://arxiv.org/pdf/hep-th/9305002 (v2, 5 May 1993) | `5773025c7442767d7d5fe1b0677b67c10ed05b14ea2d27b6c5bdbe900d7efd2a` | p. 4 to 7, 8 to 11: eq. 1 to 5, 9 to 12, section 4 |
| kwiat-1999-interrogation | https://arxiv.org/pdf/quant-ph/9909083 (v1, 27 September 1999) | `bcc40b9b891bca358bac0f36213e2a49ae592863cbef6110dadb008e96bdf734` | p. 1 to 4, Fig. 1 to 3, notes 12, 13 |
| zwiebach-2016-804 | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/afaef4b8271759d352ac75c4e85eaee6_MIT8_04S16_LecNotes2.pdf | `2921abfb6621e4eb9daea07be7873a2cde0cd283f3d2cb8e23471121ce6a8b52` | PDF p. 6, 7: eq. 2.24, 2.25 |

Searched on 2026-12-25 for an erratum or correction of both papers: none found. The publisher page was not opened.

## Not checked

Native screen readers (#587). The 1995 experiment (kwiat-1995-ifm) was not read, no lawful free copy is registered; the lesson does not cite it.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: kids never met the term "interaction-free measurement" from the Scope (P2); the student text did not say "ideal, tuned" (P3); the lab showed a rounded turn with no "about", so 12.9° and 25.7° did not look like a double (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bo-01c | In a perfect maze (kid), or an ideal, tuned interferometer (student), the dark detector never beeps without a live bomb | PROVEN | P1 |
| bo-09c | A dark click with a live bomb is called an interaction-free measurement (kid) | SOURCE-VERIFIED as a name | Elitzur and Vaidman p. 5 |
| bo-11b | Lab: 90/N and 180/N degrees, with "about" when rounded | PROVEN | All 100 values of N checked in Chromium against own numbers |

Lab commits `ab2715efb5360a244f9d4914620f0a04f155d2b8` and `8e16b140f3624347957f93c864295e8ed7c39890`. Script, with `batch-03-regressions.test.ts`: 221 changes, 23 not seen; the new one is `<` for `<=` at a rounding error of exactly 10⁻⁹. A second script put a mark at the end of every text piece of the sim, one at a time. 98 pieces, 4 not seen: two error texts the page never shows, one inner key where both ways give the same answer, and the fixed key of the Guess.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commits: `c98e8227a14ebf1a2e0037c11b768736c3bac69d` and `e4ba9eb3359f564047f492d4d2f90d2e663e1855`. The Guess question said "per incident photon"; it says "per photon sent in" now.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| bo-20 | Many small turns: the photon starts as 0 and each round turns it by the same step toward 1. A live bomb checks after each turn and goes off if it reads 1. A 0 at the end means a live bomb that did not go off; with a dud the turns add up to 1 (kid) | PROVEN | P3, ideal device |
| bo-21 | On the Bloch sphere each turn looks twice as big (kid) | PROVEN | bo-11b: 180/N against 90/N |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 221 changes, 21 not seen. A new script then ran each unseen change for both methods, both bombs and N = 1 to 100, for boxes 40 to 400 px wide, and compared all chances, texts, draws and dot places with those of the real lab. One differed, only in the number of random draws: it skips a last draw whose result is always 0. An exactly filled pile and a splitter of reflectivity 0 have tests now (`cedbfb387f152d04418fc69645631216d338e105`). So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: bo-05 and bo-07 (the papers hold the odds, "about a half" and ≈; the closed form and the bound ≥ are ours), bo-09b (Elitzur and Vaidman hold the second half, Kwiat the first), and the pages of bo-03, bo-04, bo-09, bo-10, bo-01b, bo-10b and bo-09c. In all three sources the printed page is the PDF page.

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The cited pages whose rows had been corrected were opened again. Small errors were planted in the lab code, one at a time, to see if its tests fail.
