# mach-zehnder: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers refer to `src/content/stops/mach-zehnder.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** no wrong formula, number or history claim. One P2 (an undefined matrix formula at the student level) and P3s, all fixed on the issue branch.

**Scope (curriculum):** photons through coherent, matched, balanced beam splitters at a tuned phase, then a path mark, and the odds compared. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| mz-01 | Two matched splitters, right phase, coherent, no record: one detector dark, every photon at the other (3, 6, 18) | Lossless parts | PROVEN | With loss some photons reach no detector: "ideal" was missing in the answer | P1 | F2 |
| mz-02 | Equal arms alone are not enough (3) | Splitter phases open | PROVEN | diag(1, i)H for the first splitter with H for the second: 50/50 at φ = 0 | P3 | none |
| mz-03 | A particle in one arm, no wave, gives 50/50; a dark D1 excludes it (6, 59) | The second splitter treats it as when the other arm is closed | PROVEN under that model | A particle that reacts to the open arm escapes: that is the pilot wave, named in the text | ½·½ + ½·½ = ½ | none |
| mz-04 | Pilot-wave theory: a path, guided by a wave in both arms, also a dark D1 (6, 59) | For a particle; same Born odds | SOURCE-VERIFIED in the earlier audit, unchanged | none broke | [batch-03](../batch-03.md), row MZ2 | none |
| mz-05 | A marker nobody reads: each door gets half (20, 34, 55) | Full record | PROVEN | 20,000 random marker states | P2 | none |
| mz-06 | Amplitudes ½ + ½ = 1 and ½ − ½ = 0; 180° swaps (28-32) | Both splitters H | PROVEN; SOURCE-VERIFIED | none broke | P1; Zwiebach eq. 1.14, 1.15 | none |
| mz-07 | B = (I + iX)/√2 twice: D0 dark at 0° (28) | Exact | PROVEN | B² = iX | Direct. I and X are defined on no page this level needs | F1 |
| mz-08 | Matched splitters: some phase darkens one port; R₂ = R₁, or R₂ = 1 − R₁ for the other port (28, 57) | Lossless | PROVEN, both directions | 3,000 random pairs of unitaries: least chance agrees to 2e-14 | P3 | none |
| mz-09 | "A balanced beam splitter acts as H (Zwiebach, eq. 1.14)" (40) | One choice of phases | SOURCE-VERIFIED as a choice | Zwiebach gives a second form, eq. 1.17, and uses it for BS1 | PDF p. 3, 4 | F3 |
| mz-10 | State after HPH, cos² and sin² (42-47) | Exact | PROVEN | All 361 degrees | P1 | none |
| mz-11 | p(D₀) = ½(1 + Re(e^(iφ)⟨m₀\|m₁⟩)); visibility \|⟨m₀\|m₁⟩\| (49-55) | Unit marker states, any complex overlap | PROVEN | 20,000 random pairs | P2 | F4 (word not explained) |
| mz-12 | Any balanced lossless splitter is H between phases; the fringe shifts by a constant (57) | Both splitters balanced | PROVEN | 3,000 random unitaries | P3 | none |
| mz-13 | One arm blocked: ½ absorbed, ¼ at each detector (57) | Balanced | PROVEN; SOURCE-VERIFIED | none broke | Zwiebach eq. 1.23, PDF p. 6 | none |
| mz-14 | Lab: predictions, counts, sentences, drawing, Guess (63-66) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F5, F6 |

## Proofs

**P1.** H\|0⟩ = (\|0⟩ + \|1⟩)/√2, the phase gives (\|0⟩ + e^(iφ)\|1⟩)/√2, and H gives ½(1 + e^(iφ))\|0⟩ + ½(1 − e^(iφ))\|1⟩. ¼\|1 ± e^(iφ)\|² = ½(1 ± cos φ).

**P2.** With markers, the part at D0 is ½(m₀ + e^(iφ)m₁), squared norm ½(1 + Re(e^(iφ)c)), c = ⟨m₀\|m₁⟩. As φ turns, the highest value is ½(1 + \|c\|) and the lowest ½(1 − \|c\|); their difference over their sum is \|c\|.

**P3.** Let the splitters be unitary with reflected shares R₁, R₂. At one port the two path sizes are √((1−R₁)(1−R₂)) and √(R₁R₂); at the other √((1−R₁)R₂) and √(R₁(1−R₂)). Tuning φ can bring the sum to the difference of the sizes and no lower. It is 0 at the first port exactly when R₁ + R₂ = 1, at the second exactly when R₁ = R₂. If all entries have size 1/√2, take out phases so that the first row and column are 1/√2; orthogonal rows force −1/√2 in the corner, so the matrix is H. The phases left between the splitters add a constant to φ; those outside change no chance.

## Lab

The page was driven in Chromium at all 361 phases, with and without the mark: every prediction agrees with own numbers. Full runs every 30° were within 5.5 deviations, and exact at 0°, 180° and 360°. The drawing was traced by hand: only the lower arm, reflecting at BS2 into D1, gets the minus sign, as in Zwiebach's form. No console error.

A script then changed each condition, comparison, + - * /, index, real or imaginary part, order of two arguments and text of the sim, one at a time, and ran the unit tests (this lab, and batch-03-regressions in the second run). 202 changes: 37 were seen by no test at first, 29 at the end. One was a wrong total on the page: the number of photons, when both detectors had some. One change made an endless loop, so the tests do see it. The 29 left cannot change a number, a verdict or an answer: products and sums in the other order, special cases that repeat what the general line already gives, negative angles the slider cannot send, a second formula that only tests use, sizes of the drawing, an error name the page never shows, and the fixed key of the Guess. The page check in Chromium (320, 390, 768 and 1280px, light and dark, text at 100% and 200%, all three levels, axe WCAG 2.2 AA tags) found no problem on the build of the fixes.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 28 | mz-07: a formula no student here can read, in the middle of the main argument. | 8d980ba43cb6482c8f82c995625b1b4ac8121085: the same point in words. |
| F2 | P3 | line 3 | mz-01. | 8d980ba43cb6482c8f82c995625b1b4ac8121085: "in an ideal device, with no light lost". |
| F3 | P3 | line 40 | mz-09: a choice told as a fact. | 8d980ba43cb6482c8f82c995625b1b4ac8121085: "Take each ... as ..., one of the two forms". |
| F4 | P3 | lines 55, 57 | "Visibility", "fringes" and "reflectance" not explained. | 8d980ba43cb6482c8f82c995625b1b4ac8121085 |
| F5 | P3 | `MachZehnder.astro` caption | "odds \|amplitude\|²" is true only with no mark; with the mark, two squares add. | 8d980ba43cb6482c8f82c995625b1b4ac8121085: "the Born rule odds". |
| F6 | P3 | `mach-zehnder.ts`, its tests | The Guess reason named no setting. Test gaps, see Lab. | a963df5e35f35ef9d5bcf89b545f70bf003fdfe1 |

## Changed claims, 2026-12-25, revision a963df5e35f35ef9d5bcf89b545f70bf003fdfe1

| ID | New claim | Status | Evidence |
|---|---|---|---|
| mz-01b | In an ideal device, with no light lost, every photon leaves by the other detector (3) | PROVEN | P1 |
| mz-07b | Other 50/50 splitters can shift the phases, and then D0 can be the dark one at 0°. With two matched splitters, some phase setting always leaves one detector dark (28) | PROVEN | B² = iX; P3 with R₁ = R₂ |
| mz-09b | H is one of the two forms in Zwiebach's notes, eq. 1.14 (40) | SOURCE-VERIFIED | PDF p. 3, 4: eq. 1.14 and 1.17 |
| mz-11b | Visibility is (highest − lowest)/(highest + lowest) (55) | Definition; value PROVEN | P2 |
| mz-14b | Guess reason: +1/2 and −1/2 cancel at 0° with the mark off | PROVEN | P1 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Title and authors were read in each body. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| zwiebach-2016-804 | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/afaef4b8271759d352ac75c4e85eaee6_MIT8_04S16_LecNotes2.pdf | `2921abfb6621e4eb9daea07be7873a2cde0cd283f3d2cb8e23471121ce6a8b52` | PDF p. 2 to 6: phase shifter, eq. 1.14 to 1.23, Fig. 6 |

## Not checked

Native screen readers (#587). The pilot-wave source was not opened again: the sentence did not change. No errata search: textbook facts.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the student text did not say that the arms are coherent, a condition in the Scope (P2); the kid text and the myth did not say "no light lost" or "ideal" (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| mz-01c | Matched splitters, right phase, paths that stay in step (coherent), nothing records which path, ideal device: every photon leaves by the other detector (answer, myth, kid) | PROVEN | P1; interference P2 and P3 for the two conditions |
| mz-06b | The arms are matched and coherent, and no light is lost (student) | Assumption, now stated | P1 |

Lab unchanged. Script, with `batch-03-regressions.test.ts`: 202 changes, 29 not seen, the same as above. A second script put a mark at the end of every text piece of the sim, one at a time. 33 pieces, 1 not seen: an error text that the page never shows.
