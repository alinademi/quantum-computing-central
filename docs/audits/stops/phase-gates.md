# phase-gates: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/phase-gates.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** the math held. Four P2 findings, all fixed: symbols used but defined nowhere on the page or in its Needs (F1), and tests that did not see a wrong lab sentence (F2). The text also ruled out two choices of the Guess (F5), and "P(1)" stood unexplained beside the gate P(φ) (F6).

**Scope (curriculum):** use Z, S, T and P(φ) to change relative phase without changing computational-basis probabilities. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| pg-01 | A phase gate multiplies the amplitude for 1 by a phase factor; this changes relative phase when both amplitudes are present, not the Z-basis odds (2, 3, 16, 18, 24, 32) | Theorem; real φ | PROVEN | Amplitude 0; φ = 0 and 360°; a complex φ breaks it, so "real" is now said | P1 | F3 |
| pg-02 | Relative phase can change the odds after a later gate such as H (6, 18) | Example | PROVEN | "Some phase changes change the new odds, but not all": counted in the lab, 36 of 72 settings change them | P2 | none |
| pg-03 | Z, S, T are P at 180°, 90°, 45°; half, quarter and eighth turn (18, 24, 32) | Definition | PROVEN, SOURCE-VERIFIED | S² = Z, T² = S; angle against half angle | P1; Watrous PDF p. 26, de Wolf PDF p. 21 | none |
| pg-04 | From plus, Z gives minus; H then gives 0 for plus and 1 for minus (26) | Example | PROVEN | none broke | P2 | none |
| pg-05 | For plus, the lab angles other than 0°, 180° and 360° give intermediate odds (26) | All nine menu angles | PROVEN | 270° gives 50%: intermediate | P2, lab | none |
| pg-06 | Z swaps plus i and minus i; H alone gives 50/50 for both; S†, then H, tells them apart (26) | Example | PROVEN | Sign of S†: with S the two answers swap, with S† plus i gives 0 | P3 | F1: S† and both states were not defined |
| pg-07 | A basis input has no relative phase to change (26) | Theorem | PROVEN | none broke | P1 | none |
| pg-08 | P(φ) = e^(iφ/2) R_Z(φ) (32) | Theorem | PROVEN | Sign and half angle | P1 | F1: R_Z was not defined |
| pg-09 | P(1) after HP(φ) is abs(a − e^(iφ)b)²/2 = (1 − 2 Re(a* e^(iφ) b))/2 (32) | Theorem; norm 1 | PROVEN | Uneven complex a, b; a vector without norm 1 breaks the second form, and the page says "normalized" | P2 | none |
| pg-10 | H alone detects only the real part, not every phase change (32) | Theorem | PROVEN | a*b e^(iφ) with the same real part and another imaginary part: plus i and minus i | P2, P3 | F3 |
| pg-11 | On plus: p(0) = cos²(φ/2), p(1) = sin²(φ/2) (32) | Theorem | PROVEN | φ against φ/2 | P2 | none |
| pg-12 | The phase between P and R_Z is global alone and can matter under a control; example with control plus, target 0 (32) | Theorem, example | PROVEN; SOURCE-VERIFIED in general | Controlled P leaves the pair as it is; controlled R_Z does not | P4; Cross et al. 2022 PDF p. 13 | none |
| pg-13 | Lab text, rows and odds (36) | Gate simulation, samples | PROVEN; tested | See Lab | Lab | F2, F4 |
| pg-14 | Guess: plus, T, H gives 1 with a chance of about 15% | Example | PROVEN | (2 − √2)/4 = 0.1464 | P2 | F4, F5 |

Random search: 20,000 random inputs with uneven complex amplitudes and angles from −720° to 720° (own Python code, no lesson code). Largest error of any formula: 2·10⁻¹⁵ (2·10⁻¹⁴ for the power series of the exponential). A search is not a proof; the proofs follow.

## Proofs

**P1.** P(φ)(a, b) = (a, e^(iφ) b). For real φ, abs(e^(iφ)) = 1, so abs(a)² and abs(b)² stay. If a and b are not 0, arg b − arg a grows by φ, up to whole turns. If one is 0, there is no relative phase. e^(iφ/2) diag(e^(−iφ/2), e^(iφ/2)) = diag(1, e^(iφ)). e^(iπ) = −1, so P(π) = Z; angles add, so S² = Z and T² = S.

**P2.** The amplitude for 1 after H is (a − e^(iφ) b)/√2. Its squared size is (abs(a)² + abs(b)² − 2 Re(a* e^(iφ) b))/2, and the first two terms add to 1. With a = b = 1/√2 this is (1 − cos φ)/2 = sin²(φ/2): 0, 1 and 0 at φ = 0°, 180° and 360°, and strictly between 0 and 1 at the other menu angles. At 45°: (1 − √2/2)/2 = (2 − √2)/4.

**P3.** With a = 1/√2 and b = ±i/√2, Re(a*b) = 0, so H gives 50/50 for both. Z turns ±i into ∓i. S† = diag(1, −i), and −i·(±i) = ±1, which gives plus or minus. H then gives 0 or 1.

**P4.** With control plus and target 0, the control-1 branch is acted on by P(φ): 0 stays 0, factor 1. With R_Z(φ): factor e^(−iφ/2), only on that branch, so it is a relative phase of the control.

## Lab

All 72 settings and 3 steps (216 screens) were read from the page in Chromium, before and after the fixes, and every title, amplitude, odds, matrix row, note and end row was compared with the own numbers: no wrong value. All four Guess choices were clicked, again after F5; the settings named in the reason show 15%.

Planted changes by script: 73. Before: 22 not seen, one of them the sentence that explains why H cannot tell two states apart. After: 6 not seen. The 6 were run again over the 216 menu settings and three steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: none of them changed a text, a number, a count or the Guess there.

From 1 with P(120°) the page showed "≈100%" where the value is exactly 100% (P3, shared lab code). The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end, no word on other wires for one qubit. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. Since e9086a030e98aee78041bae8a0643a4fb96c920e "≈" stands before each rounded matrix entry and not before the whole row, and the note under the lab says that any other number can be rounded too; the page was opened again.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `phase-gates.mdx:26, 32` | S†, plus i, minus i (student) and R_Z (engineer) were used and defined neither here nor in the Needs at that level | 76b7dd9a3f7a41d02c513b44f98a9fda031e0d2e |
| F2 | P2 | `src/lib/sims/phase-gates.test.ts` | Tests did not see changed notes, labels or Guess text | 76b7dd9a3f7a41d02c513b44f98a9fda031e0d2e |
| F3 | P3 | `phase-gates.mdx:2, 32` | "real φ in radians" missing; "relative coherence" not explained; "its 0/1 odds" gave the odds to an amplitude | 76b7dd9a3f7a41d02c513b44f98a9fda031e0d2e, e366a4e6e7192c5fef56a7fbeb8eec51c6c722b6 |
| F4 | P3 | `src/lib/sims/phase-gates.ts:17-19, 32`, kid level | Notes used "basis input" and "standard-basis odds"; the Guess reason named no control; the kid level did not explain the lab's start states | 76b7dd9a3f7a41d02c513b44f98a9fda031e0d2e |
| F5 | P2 | `phase-gates.ts` | The student text says that every lab angle other than 0°, 180° and 360° gives intermediate odds, which ruled out the Guess choices 0% and 100% | 01538760f131e5d4feb84912af810f9ff8d3a43a |
| F6 | P2 | `phase-gates.ts`, `phase-gates.mdx:32` | "P(1)" was explained nowhere and looks like the gate P(φ) | e01cc62cbacf3833e6b3fbd472b9fe9b1c350b35: "chance of 1" in the lab and the Guess, "with probability" in the text |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the PDF or page text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF p. 26, printed p. 20, "Phase operations": the matrix diag(1, e^(iθ)), S = P(π/2), T = P(π/4), Z = P(π) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 21, printed p. 9, section 1.4: phase gate, Z as the case π, T as the case π/4, and H |
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722v2 | v2, 16 March 2022, 60 pages | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | PDF p. 12, printed p. 12, section 4.1, eqs. 1 and 2: U, R_z(α) = exp(−iαZ/2), R_y(β) = exp(−iβY/2). PDF p. 13: a global phase becomes relative under a control |

## Not checked

- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pg-06b | Plus i is (0 + i 1)/√2 and minus i is (0 − i 1)/√2. S† undoes S and multiplies the 1 amplitude by −i, a turn of −90°. S†, then H, then a measurement: plus i gives 0, minus i gives 1 (student, lab note) | PROVEN; tested | P3 |
| pg-08b | R_Z(φ) = diag(e^(−iφ/2), e^(iφ/2)) (engineer) | PROVEN | R_Z(φ) = e^(−iφZ/2) and Z = diag(1, −1) |
| pg-10b | H alone detects only the real part of a* e^(iφ) b (engineer) | PROVEN | P2 |
| pg-13b | Kid: the starts plus, minus, plus i, minus i have two amplitudes of the same size that line up in four ways; 0 and 1 have one amplitude. Lab notes say the same in "0/1 odds" | PROVEN; tested | Relative phases 0°, 180°, 90°, −90°; P1 |
| pg-14b | The Guess choices are 15%, 25%, 50% and 85% | PROVEN; tested | (2 − √2)/4 = 0.1464; 85% is the chance of 0 |
| pg-11b | Lab rows "Chance of 1 after H alone" and "Chance of 1 after the phase gate, then H"; engineer: 0 with probability cos²(φ/2), 1 with probability sin²(φ/2) | PROVEN; tested | P2 |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found one name, "P(1)", used beside the gate P(φ) for another thing (F6), now repaired.
