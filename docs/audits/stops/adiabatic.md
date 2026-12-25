# adiabatic: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers in the table refer to `src/content/stops/adiabatic.mdx` at that commit, unless the row says "new text". Earlier audit: [batch-08](../batch-08.md), read only after the attack below.

**Verdict:** no false theorem in the engineer text, but the lab showed an exact 1 for a probability below 1, both Guess answers stood on the page, and the conditions of the theorem and of the equivalence were missing or thin. All fixed on the issue branch.

**Scope (curriculum):** follow a gapped ground state with sufficiently slow change; general efficiently specified adiabatic computation is polynomially equivalent to circuits. Both parts are at every level after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ad-01 | A smooth path, a nonzero gap and slow ideal change keep the state near the ground state (3, 23, 29) | Finite dimension, unique ground state, start in it, H twice differentiable | SOURCE-VERIFIED | A ground state that is not unique breaks it. Line 29 said "unique", lines 3 and 23 did not | Jansen, Ruskai, Seiler, Theorem 3, PDF pp. 4-5; Albash and Lidar, eq. 7, PDF p. 7 | F4 |
| ad-02 | T ≫ ‖∂H‖/Δ² is a rough scale, not a bound (23, 29) | Rule of thumb | PROVEN: neither enough nor needed | Not enough: P2, ratio 100.04 and success 0.0004. Not needed: a constant H | P2; Albash and Lidar, PDF pp. 6-7 | F5 |
| ad-03 | Gap 2√((1−s)²+s²), minimum √2 at 1/2; ‖H′‖ = √2; scale 0.71 (23, 29) | H = −(1−s)X − sZ | PROVEN | none broke | P1 | none |
| ad-04 | Gap 2√((2s−1)²+g²), minimum 2g, ‖H′‖ = 2, half the gap gives 4 times the scale (23, 29) | H = (2s−1)Z − gX, g > 0 | PROVEN | none broke | P1 | F2 |
| ad-05 | The end probability need not grow with T (17, 29) | Both labs | PROVEN by numbers | Second lab: T = 5 ends at 0.9999999693, T = 20 at 0.9998731239. First lab, gap 1: T = 192 ends at 0.99999889, T = 300 at 0.99999875 | Lab | none |
| ad-06 | Both models have equal power up to polynomial cost (17, 23, 29) | Ends k-local with unique ground states, first one a product state; cost T·max‖H‖; efficient description | SOURCE-VERIFIED | Without the cost measure it is false: a stronger H makes any run short. The page did not give the cost or the locality | Aharonov et al., PDF p. 3 (Theorem 1.1, 3-local), p. 8 (Definition 2.2, cost), p. 10 (5-local), p. 6 (2-local) | F6 |
| ad-07 | The theorem does not cover stoquastic annealing (23, 29) | Real off-diagonal entries ≤ 0 | SOURCE-VERIFIED | none broke. Both labs are stoquastic too; the page now says so | Biamonte and Love, PDF p. 1: "unlikely to be universal"; Bravyi, DiVincenzo, Oliveira, Terhal, PDF pp. 1, 4 | none |
| ad-08 | "Quantum annealing solves hard problems quickly" is a myth (5, 6) | All hard problems | SOURCE-VERIFIED | none broke. No page statement says that a speedup is impossible | Albash and Lidar, PDF p. 31; Aaronson, PDF pp. 223-225 | none |
| ad-09 | Second lab shows "Ground-state probability: 1" at T = 5, last step; first lab shows "1.000000" at T = 300, s = 0.1 (labs) | Exact 1 | FALSE | The values are 0.9999999693, and 0.99999983 (gap 0.5), 0.99999973 (gap 0.25) | Lab | F1 |
| ad-10 | Kid: "polynomial overhead", "energy separation" (17) | Kid level | FALSE as kid text: words not explained | A reader at this level cannot follow it | reading | F7 |
| ad-11 | New text: the formula of Theorem 3 (engineer) | One ground level, H twice differentiable | SOURCE-VERIFIED | The bound was compared with the real error at 5 + 15 settings: it holds at all | Jansen, Ruskai, Seiler, PDF pp. 4-5; Lab | none |
| ad-12 | New text: success at T = 1 is between 50% and 60% (second Guess) | Second lab | PROVEN by numbers | 0.5776182884 from a separate integrator | Lab | none |

## Proofs

**P1.** X and Z anticommute and X² = Z² = I, so (xX + zZ)² = (x² + z²)I. The trace is 0, so the energies are ±√(x²+z²). For the second lab x² + z² = (1−s)² + s² = 2(s−1/2)² + 1/2 ≥ 1/2. For the first it is (2s−1)² + g² ≥ g². ‖X−Z‖ = √2 by the same square, and ‖2Z‖ = 2. The rough scales are √2/2 and 2/(2g)².

**P2.** H(s) = aZ + b(cos ks X + sin ks Y), k = πa/b, T = π/(2b), s = t/T. The field turns by k in time T, so at the rate 2a. In the frame that turns with it, the field along z is a − a = 0 and bX is left. After time π/(2b) this is a full flip. At the start and at the end the ground state is tilted from the z axis by the same angle, and k only turns it about z. The flip sends a state with z-component cos θ to −cos θ, and the final overlap with the ground state is b²/(a²+b²). The gap is Δ = 2√(a²+b²) and ‖H′‖ = bk = πa. So TΔ²/‖H′‖ = 2(a²+b²)/(ab). With b = a/50 this is 100.04 and the overlap is 0.00039984. A separate integration gave the same for four pairs (a, b).

## Lab

Own code (Runge-Kutta, 200000 steps, no code of the page) was compared with the lab at all 5 settings of the second lab and all 18 of the first. End probabilities of the second lab for T = 1, 5, 20, 50, 100: 0.5776182884, 0.9999999693, 0.9998731239, 0.9999922840, 0.9999935922. The lab agrees within the numbers it shows.

A script changed each condition, comparison, + - * /, index, call and text of `adiabatic.ts`, one at a time: 206 changes, 33 not seen by a test. These 33 were run again over all 5 + 18 settings, both Guesses and 42 bad inputs: none changed a text, a number or a refusal. They are equal by symmetry (order of the two arguments of a length or of an overlap), sit exactly on a limit that no setting reaches, or change a wrong choice inside the search for the right index. Random draws belong to the shared gate lab, not to this file.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no automated accessibility violation. Every setting was driven.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git; fetch them again from the URL. PDF pages first; "printed" only where the paper prints another number.

| Key | URL and version | SHA-256 | PDF pages opened |
|---|---|---|---|
| jansen-2007-adiabatic | https://arxiv.org/pdf/quant-ph/0603175v3 | b96b67d4c7dae9d3e996d8f39bd8e5a93f4279246956a67a708f80077dc86d7c | 4, 5 |
| aharonov-2007-adiabatic | https://arxiv.org/pdf/quant-ph/0405098v2 | 9591c674b14bdcbcf7722f4cdf0269b05777c041da56289a7d6ae91787e407dd | 3, 5, 6, 8, 10 |
| biamonte-2008-adiabatic | https://arxiv.org/pdf/0704.1287v2 | 442ae6d6b018cd1af15181cc2b2a53169f561aafbc892efe080d1601119ea70a | 1 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf, file of 21 September 2020 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | 223, 224, 225 |
| Albash and Lidar 2018 (not linked) | https://arxiv.org/pdf/1611.04471v2 | 752647d64e19e74e12509f4ca65c67a101844244eee41a6181274cbcb3e5b316 | 6, 7, 31 |
| Farhi et al. 2000 (not linked) | https://arxiv.org/pdf/quant-ph/0001106v1 | 1009e50c14192e7ccce6be613e8857fd762ba4e063fb59b62a8dec16237116ff | 3 |
| Bravyi, DiVincenzo, Oliveira, Terhal (not linked) | https://arxiv.org/pdf/quant-ph/0606140v4 | 1d1f41f33b34e7ccf7ca26fe629b767e42a8d49dc7d0a5cce6c56cc16154d471 | 1, 4, 16 |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `adiabatic.ts:19`, `AdiabaticPath.astro` | A probability below 1 shown as an exact 1; rounded values without "≈"; "2.15e-8" for a small change | a9db573e64865e3b5a2773370e721f19fb25f304 |
| F2 | P2 | lines 17, 23, 29 | The text gave both Guess answers: "fourfold" and "time 5 nearly reaches 1 despite an earlier dip" | a9db573e64865e3b5a2773370e721f19fb25f304, dbf4ac061451685231e7fcc0eeeff6732d8de14a: the first answer left the text, the second Guess is new |
| F3 | P3 | `adiabatic.ts:44,47` | The Guess reasons did not name the controls as on the page | a9db573e64865e3b5a2773370e721f19fb25f304 |
| F4 | P2 | lines 3, 23 | "Unique ground state" missing; the student level showed no Hamiltonian | dbf4ac061451685231e7fcc0eeeff6732d8de14a |
| F5 | P2 | line 29 | The rule of thumb had no counterexample, and the proved bound was only named | dbf4ac061451685231e7fcc0eeeff6732d8de14a |
| F6 | P2 | line 29 | Cost measure and locality of the equivalence missing | dbf4ac061451685231e7fcc0eeeff6732d8de14a |
| F7 | P2 | line 17 | Unexplained words at the kid level | dbf4ac061451685231e7fcc0eeeff6732d8de14a |
| F8 | P2 | `adiabatic.ts`, first Guess | The answer "4 times" follows at once from the formula 2/(minimum gap)² on the page and under the lab. New Guess: T = 12.5, gap 0.5, how likely is the ground state at the end | 29ea8c8ad7f99dfbe71e3ddac6e15e5099e28868 |
| F9 | P3 | `adiabatic.test.ts` | A step check with 3 times in place of 2 times the steps was seen by no test | 0b94493775ff001455346c27cb3da982750234b7 |

## Changed claims, 2026-12-25, revision 0b94493775ff001455346c27cb3da982750234b7

- ad-01, ad-02, ad-06: conditions added at all levels; the bound and the counterexample are new.
- ad-09: the lab writes "≈" with enough digits, never an exact 1 for a smaller value.
- The second Guess is new (ad-12).
- ad-13, new first Guess: at T = 12.5 the run ends at 0.99148954 for gap 1 and at 0.69223814 for gap 0.5. PROVEN by numbers: own Runge-Kutta, 60000 steps; the lab agrees within 10⁻⁶ and a test holds both values. No page text, start readout or compared run gives the second value.
- Paragraphs split at sentence ends, no word changed.
- The bound was read again on the page image: PDF p. 5 (printed 5), second line of A(s). With m = 1 it is the formula of the page, term by term.
- The step check at T = 12.5 and gap 1 is tested to its last word: own integrator, 2000 and 4000 steps, difference 4.272·10⁻⁹. With 6000 steps it would be 5.064·10⁻⁹, and the test then fails (tried).

## Against the earlier audit

It agrees on the gaps, the equivalence and the bounds. It accepted the lab text that showed 1 for 0.9999999693 (ad-09), and the counterexample to the rule of thumb only for "not needed", not for "not enough" (ad-02).

## Not checked

- Screen readers by hand: not run, tracked in #587.
- The journal texts behind a paywall. The arXiv versions in the manifest were read.
- The full proof of the equivalence (gap of the history state) was read, not rebuilt.

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with a separate integrator: every number of both labs, and the resonance counterexample. The theorem was compared with the source term by term.
