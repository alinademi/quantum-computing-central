# gates: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/gates.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md) (part D), read only after the attack below.

**Verdict:** the matrix facts and every lab number held. Four P2 findings, all fixed: the Scope word "closed system" was missing at every level (F1), half of the lab gates and its signs were explained nowhere (F2), and the lab showed rounding noise as the unitary error (F3). The note of the shared lab was not true for every rounded value (F5).

**Scope (curriculum):** describe ideal closed-system quantum gates as reversible unitary matrices.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ga-01 | An ideal gate is a unitary map of amplitudes, keeps total probability and can be reversed (3, 16, 18, 24, 32) | Definition; closed system | PROVEN, SOURCE-VERIFIED | Reset and measurement are operations and are not unitary: the page needs "closed system" | P1, P3; Watrous PDF pp. 24, 25 (printed 18, 19); Aaronson p. 27 | F1 |
| ga-02 | X exchanges the amplitudes, H gives sum and difference over sqrt 2, Z changes the sign of the amplitude for 1 (24, 32) | Definition | PROVEN, SOURCE-VERIFIED | 100,000 random complex states | P2; de Wolf PDF p. 21 (printed 9); Watrous PDF pp. 25, 26 (printed 19, 20) | F2: Y, S, T |
| ga-03 | The inverse returns the entire state, not only its odds, with no measurement in between (18, 26, 32) | Theorem | PROVEN | Measurement in between breaks it, as the text says. Six gates, 100,000 random states | P1 | none |
| ga-04 | Plus and minus have equal 0/1 odds; H and then a measurement give opposite results (26, 32) | Example | PROVEN, SOURCE-VERIFIED | Signs of H swapped | P2; Watrous PDF p. 27 (printed 21) | none |
| ga-05 | (U psi)^dagger U phi = psi^dagger phi; a left inverse of a square matrix is an inverse (32) | Theorem | PROVEN | Not square: a 3 by 2 isometry has a left inverse only. The page says square | P1; Watrous PDF p. 25 (printed 19) | none |
| ga-06 | U then V is the matrix VU (32) | Theorem | PROVEN | H then T: TH is not HT | P1 | none |
| ga-07 | A physical operation can be a channel and not a unitary (26, 32) | Example | PROVEN | - | P3 | F4: no example was given |
| ga-08 | Gates act on complex amplitudes, paths can interfere, chances come after (5, 6, 16, 18) | Definition, Born rule | PROVEN | Wave height against total probability: the text keeps them apart | P2 | none |
| ga-09 | Lab numbers: states, matrices, inverse, total probability, fidelity, unitary check (36 to 39) | Gate simulation, samples | PROVEN; tested | See Lab | Lab | F3 |
| ga-10 | Guess: plus, H, inverse of H, measure: 50% each | Example | PROVEN | The lab opened on plus with 50% and 50% on the screen | P1 | F4 |

## Proofs

**P1.** (U psi)^dagger (U phi) = psi^dagger U^dagger U phi = psi^dagger phi, and with phi = psi the norm stays. For square U, U^dagger U = I makes U one-to-one, so onto in finite dimension, so it has an inverse, and U^-1 = U^dagger U U^-1 = U^dagger. Hence U^dagger U psi = psi, the whole vector. V(U psi) = (VU) psi.

**P2.** For (a, b): X gives (b, a), Y (-ib, ia), Z (a, -b), S (a, ib), T (a, (1+i)b/sqrt 2), H ((a+b)/sqrt 2, (a-b)/sqrt 2). The factors 1, -1, i, -i, (1+i)/sqrt 2 have size 1, and abs(a+b)^2 + abs(a-b)^2 = 2 abs(a)^2 + 2 abs(b)^2, so all keep the sum of squares. For 0.6 and 0.8: H gives 1.4/sqrt 2 and -0.2/sqrt 2, squares 1.96/2 = 0.98 and 0.04/2 = 0.02. For (1, 1)/sqrt 2, H gives (1, 0); for (1, -1)/sqrt 2 it gives (0, 1).

**P3.** Reset sends 0 and 1 to 0. A 0/1 measurement of plus or of minus gives 0 with chance 1/2 and then leaves 0 in both cases. A one-to-one map cannot send the single state 0 back to two different states, so no gate undoes either. Reset is the channel with Kraus operators |0><0| and |0><1|.

## Lab

All 36 settings and three steps were set in Chromium on the old page and on the new build: matrices, amplitudes and odds agree with a separate script, and 10,000 shots at the last step stay within 3% of the ideal chance (exact for chance 0 and 1). The old row "Unitary check error" showed 2.220e-16 for H and T and 0.000e+0 for the others.

[Batch-05](../batch-05.md), D08, had asked that a nonzero computed remainder is not printed as a plain 0. New evidence: the exact value is 0 for all six gates (P2), so 2.220e-16 is a property of the binary numbers and not of the gate. The row now says "0, apart from computer rounding below 10⁻¹⁵", which keeps D08 and is readable.

The lab now opens on 0 and not on plus, so the start screen no longer shows the answer of the Guess. The page text gives the rule (the entire state returns) but not the 50% that the Guess asks for.

The change-by-change script made 56 changes; 13 are not seen. The 13 were run again over these 36 settings and three steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: none of them changed a text, a number, a count or the Guess there. The page was built and opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no axe finding.

The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end, no word on other wires for one qubit. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. The old note said that "≈" marks a rounded detail, which was false on some of the 79 lessons with this lab: a short rounded value such as 0.3894 for 0.3894003915 (gibbs-sampling) has no mark (F5). e9086a030e98aee78041bae8a0643a4fb96c920e repairs the note and puts "≈" before each rounded matrix entry.

What checked the new display on the 79 lessons: (1) a run in node over 2,849 settings (all settings of a lab with at most 300, otherwise the first and last choice of every menu together and each choice in turn) and 57,136 detail rows: each value marked "≈" was really rounded, and 7,117 rows changed only the place of "≈"; (2) all 79 pages in Chromium at 320 and 1280 px, first and last choice of every menu, 1,560 steps and 1,496 shot runs: no hyphen for a minus, no 1i, no e-notation, no double period, no overflow, counts add to 100. Not covered: the values of the other lessons against own numbers, and short rounded values without a mark there, which the note now names.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `gates.mdx:18, 24, 32` | "Closed-system" of the Scope was at no level | 5fd516a17b00e90f409ad0f708b33bd8e65b8cd6 |
| F2 | P2 | `gates.mdx:18, 24` | The lab has Y, S, T and the sign †, and no level said what they do | 5fd516a17b00e90f409ad0f708b33bd8e65b8cd6 |
| F3 | P2 | `src/lib/sims/gates.ts:11` | Rounding noise shown as the error of a gate, "2.220e-16" and "0.000e+0" on a beginner page; "adjoint" | bd094f172cad03186968a358d9cdc107160bbb47, 9403ada76c49e7f6485f457f0f8cdc979e3f162e |
| F4 | P3 | `gates.mdx:26, 32`, `gates.ts:10, 14 to 20` | No example of an operation that is not a gate; the start screen showed the Guess state with its odds; "Z odds" before the word is taught; the reason did not name the controls; no worked numbers at the student level | 5fd516a17b00e90f409ad0f708b33bd8e65b8cd6, bd094f172cad03186968a358d9cdc107160bbb47, 50ad34c9d285d16efcf9492b16b854c4cde2c26a |
| F5 | P2 | `gate-lab-text.ts` | The note under the shared gate lab said that "≈" marks a rounded detail; short rounded values have no mark on other lessons, and amplitudes never have one | e9086a030e98aee78041bae8a0643a4fb96c920e |
| F6 | P3 | `gates.test.ts`, `gate-lab-text.ts` | No test fixed the text of a real unitary error such as 0.000001; "≈" stood before a whole matrix row, exact entries included | 2f8bf1d151d84aa4bae108e4193ff5d83f27e9ad, e9086a030e98aee78041bae8a0643a4fb96c920e |
| F7 | P3 | `gates.ts:10` | An error from 10⁻¹⁵ up to 10⁻¹² would show as a plain 0; no setting reaches it | open |
| F8 | P3 | `gate-lab-text.ts:16` | The limit 1 − 10⁻¹⁵ in `chanceText` has no test | open |
| F9 | P3 | `gate-lab-text.ts:14` | The split at two spaces also hits indented code lines; no page shows one | open |
| F10 | P3 | `gate-lab-text.ts:34` | "A part smaller than 10⁻¹²" in the note should be "A number closer to 0 than 10⁻¹²" | open |
| F11 | P3 | this ledger, ga-11 | The row did not say which share of the settings the run took | the row names it now |


## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, the only version on arXiv on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 24 to 27 (printed 18 to 21), "Unitary operations", "Examples of unitary operations on qubits" |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 PDF pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 21 (printed 9), section 1.4 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 21 September 2020, 260 pages; PDF and printed page numbers agree | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 25, section 4.1; p. 27, section 4.1.2 |

All are teaching texts used for standard results; every formula is also proved above. No statement of the lesson depends on a date or on "best known".

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ga-01b | Ideal means that nothing outside disturbs the qubit, a closed system (all levels) | Definition | P1 |
| ga-02b | Z, S and T multiply the amplitude for 1 by -1, i and (1+i)/sqrt 2; Y exchanges, then multiplies by -i and i (student) | PROVEN; tested | P2 |
| ga-02c | 0.6 and 0.8: X gives 0.8 and 0.6; H gives squares 0.98 and 0.02 (student) | PROVEN | P2 |
| ga-07b | Reset, measurement and most noise are not unitary gates; reset sends every state to 0, and measuring plus or minus can leave 0, so no gate undoes them (student, engineer) | PROVEN | P3 |
| ga-09b | Unitary check text; fidelity 1 means the same state | PROVEN; tested | Lab; fidelity 1 of unit vectors means equal up to a global phase (Cauchy-Schwarz) |
| ga-10b | Guess with the word "measure" in place of "Z odds" | PROVEN; tested | P1 |
| ga-11 | Lab note: a detail with "≈" was rounded, and any other number can be rounded too, even a 0 or a 1 | PROVEN; tested | Run over 57,136 detail rows of the 79 lessons with this lab: all settings of 71 labs, and 209 of the 34,904 settings of the eight large ones |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found a wrong count of the unseen lab changes in this ledger, now repaired. It also ran the new display over all 37,544 settings of the 79 pages with the shared gate lab: no exact entry has "≈", and no rounded entry of a row with several entries lacks it.
