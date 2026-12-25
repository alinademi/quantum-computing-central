# postulates: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md), rows for MDX 2 to 46 and proofs P1 to P4. It was read only after the attack and the lab run below.

L = `src/content/stops/postulates.mdx`, S = `src/lib/sims/postulates.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| po-01 | Four rules: unit vectors, unitary change, Born rule, tensor product, for pure states, isolated systems and ideal measurements (L2, L3, L15 to L20, L26 to L31, L37 to L42) | Postulates | SOURCE-VERIFIED | Mixed states, open systems and POVMs break the short form; the page says so. Books group the rules differently; the page says so | de Wolf §1.2, PDF p. 15 (3) tensor product, p. 16 (4) Born rule, phase and projective rule, pp. 18 and 19 (6 and 7) unitary; Vazirani pp. 2 and 3; Ismael §3 |
| po-02 | Vectors that differ by a global phase give the same predictions (L3 "ray", L39) | Theorem from rule 3 | PROVEN; missing at kid and student level | None found | Proof 1; F1 |
| po-03 | An isolated system changes in a predictable way; results may be random (L6) | From rules 2 and 3 | PROVEN | \|0⟩ read in the 0/1 basis is not random; the page says "may" | Direct |
| po-04 | Unitary steps keep the total at 1 for every state and can be undone (L18, L29, L33, L44) | Theorem; finite dimension | PROVEN | A map can keep the total for one state and not be unitary; "for every state" is there | Proof 2 |
| po-05 | After an ideal basis measurement the state is that basis state (L19, L30) | Postulate; nondegenerate | SOURCE-VERIFIED | False for degenerate outcomes; the engineer level treats them | de Wolf PDF p. 16 and 17 (4 and 5) |
| po-06 | 0.36 + 0.64 = 1; the product 0.6\|00⟩+0.8\|10⟩; some joint states do not split (L28, L31) | Example | PROVEN | By hand | Proof 3 |
| po-07 | Projective rule: p = ⟨ψ\|P\|ψ⟩, state Pψ/√p if p > 0; a degenerate projector keeps coherence, a finer measurement need not (L41) | Postulate and example | SOURCE-VERIFIED and PROVEN | P = I keeps \|+⟩; reading 0/1 and forgetting gives \|+⟩ back only half the time | de Wolf PDF p. 16; direct |
| po-08 | POVM effects give odds, not the state after (L41) | Theorem | PROVEN | E = I: do nothing, or apply X | M and VM have the same M†M |
| po-09 | Systems join in V_A⊗V_B; any unit vector there is a joint state (L42) | Postulate | FALSE without a condition | Two electrons: \|a⟩⊗\|b⟩ is not allowed, only the antisymmetric part | F3 |
| po-10 | Product amplitudes and norms multiply; ΣP = I gives Σp = 1 (L42, L44) | Theorem | PROVEN | 1,000 random complex cases | Proof 3 |
| po-11 | A linear map of a finite space to itself that is not unitary changes some norm; the 0,1 to 0 map gives √2\|0⟩ and 0 (L44) | Theorem | PROVEN | Isometries into a larger space are excluded by "to itself" | Proof 2 |
| po-12 | A reset is a different map; it sends \|+⟩ and \|−⟩ to \|0⟩ and adds no amplitudes (L44, lab note) | Theorem | PROVEN | Kraus \|0⟩⟨0\| and \|0⟩⟨1\| | Σ K†K = I |
| po-13 | A two-qubit state factors exactly when α₀₀α₁₁ = α₀₁α₁₀; CNOT makes \|+⟩\|0⟩ entangled (L46) | Theorem | PROVEN | Zero entries and complex entries | Proof 4 |
| po-14 | ΣM†M = I; each finite family comes from a fixed extra system, a unitary and a projective measurement on the extra system (L48) | Theorem; finite dimension | PROVEN | One-outcome family (M unitary) works too | Proof 5 |
| po-15 | Observables pack a projective measurement into one Hermitian matrix (L48) | Definition | PROVEN if the numbers differ | Equal numbers merge two outcomes | de Wolf PDF p. 17: "distinct outcomes"; F3 |
| po-16 | Rule 3 does not say what counts as a measurement (L48) | Open question | SOURCE-VERIFIED | None found | Ismael §3, note after (3.4) |
| po-17 | Lab and Guess 200% (L51 to L54, S) | Exact simulation, samples | PROVEN; the Guess named a choice that is not on the page | See Lab | Lab; F2 |

## Proofs

1. ⟨e^{iθ}ψ\|P\|e^{iθ}ψ⟩ = ⟨ψ\|P\|ψ⟩ for each P, a later unitary carries the phase along, and e^{iθ}a⊗b = e^{iθ}(a⊗b). −1 and i have size 1.
2. If U†U = I, then ‖Uψ‖² = ⟨ψ\|U†U\|ψ⟩ = 1, and U† undoes U since U is square. If a linear map A keeps all norms, polarization gives ⟨Aφ\|Aψ⟩ = ⟨φ\|ψ⟩, so A†A = I, and a square A is unitary.
3. Σ_xy \|a_x b_y\|² = Σ\|a_x\|² Σ\|b_y\|². Σ_m ⟨ψ\|P_m\|ψ⟩ = ⟨ψ\|ψ⟩ = 1.
4. a product has α_xy = a_x b_y, and both sides are a₀a₁b₀b₁. If the determinant of the 2 by 2 matrix α is 0 and α ≠ 0, it has rank one, so α_xy = a_x b_y. The Bell state has 1/2 against 0.
5. ψ ↦ Σ_m M_mψ⊗\|m⟩ keeps inner products. Fix \|0⟩ in the extra system and complete this isometry to a unitary on the full space. Reading m there gives ‖M_mψ‖² and the state M_mψ/‖M_mψ‖.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git: no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | §1.2, PDF pp. 15 to 19: states, tensor product, Born rule, global phase, projective, POVM, unitary; reader link `#page=15` |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | Spring 2009, Lecture 1 | `7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8` | §0.2 and §0.3, PDF pp. 2 and 3; reader link `#page=2` |
| ismael-2025-qm | https://plato.stanford.edu/entries/qm/#QuanMech | Page as served on this date | `a81e37b72b9d4ce0994700ad175131e45c9046d4d51e7f6ca60bf477f15ff1bb` | §3, (3.1) to (3.4) and the two notes on contexts |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. No page was wrong; pages were added to po-01.

## Lab

A script with its own amplitudes ran 203 by 203 slider and preset values with the four changes: all amplitudes agree within 3e-16, and the "entangled" verdict is right each time. In Chromium 6 by 4 slider values with the four changes (96 settings) gave the right table and no console error; measuring stays off for the change that is not unitary. The three Guess choices gave the right verdicts. There is no text field.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, conjugate call, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file. At first 57 of 227 changes passed; now 35 of 272. Left: ties and float dust, the order of two factors or terms whose size only is used, one name and one error message that the page never shows, and a second check that a unitary step always passes. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. The first such run found that the names in the list of changes, which the page uses, and two limits of rounding were held by no test. Tests now hold them (0d8412ea62a07c5322401a5936db240740a88367). Of the rest: none changes a number, a text, a verdict, the picture or a draw.

## Findings

- F1, P2, L17 and L28: "up to phase" is in the Scope and was missing at kid and student level. Fixed in 3c3804846e8975f7242fcb39faecb975514e88a7.
- F2, P2, S226: the Guess said "choose Merge", but no control has that name. It now uses the label of the control. Fixed in 97b24bf24128731b6776ef1813a95b24001f29bb.
- F3, P3, L42 and L48: the joining rule needs systems that can be told apart; an observable needs a different number for each outcome. Fixed in 3c3804846e8975f7242fcb39faecb975514e88a7.
- F4, P3, S: an expected count such as 0.01 was shown as 0, and 0.75 as 0.7. Fixed in 97b24bf24128731b6776ef1813a95b24001f29bb.
- F5, P2, L kid: rule 3 used "basis" and "basis state" with no meaning at that level; "pure state" and "global phase" were not named. Fixed in eb22f756377c3b4495422483cc6bb39e80ef7bd4.
- F6, P3, L student, T, S: "closed" and "isolated" system stood for one idea. The lesson and the tool page were changed in c80694284e57685c51e4403fa4eb6128d9ffa09d, but the readout for the not-unitary change still said "closed system", and the tests held it there. The readout says "isolated system" since cfe0643391428e574d7b30f4b5dcb6579bb772ce, and the engineer level ties the two words together once.
- F7, P3, S: the Guess reason did not say which controls to press. Fixed in 71fdbc50b32b1d1893ed40b8153257264ccc6bbc.
- F8, P3, S and T: "=" stood before rounded amplitudes, for example "A = 0.707\|0⟩ + 0.707\|1⟩", and an amplitude of 0.99995 read 1.000. Now "≈" and 0.9999. Fixed in cfe0643391428e574d7b30f4b5dcb6579bb772ce.

The strongest attack that failed: a linear map that keeps the norm of all basis states but is not unitary. The one in the lab does this, and \|+⟩ shows it.

## Not checked

- Screen reader (#587). Other browsers than Chromium.

## Changed claims, 2026-12-25, revision cfe0643391428e574d7b30f4b5dcb6579bb772ce

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| po-18 | Kid: flip the sign of every amplitude at once and it is still the same state; no measurement can tell | PROVEN | Proof 1 with −1; de Wolf PDF p. 16 |
| po-19 | Student: multiply every amplitude by the same number of size 1, such as −1 or i (a global phase), and no measurement can tell | PROVEN | Proof 1 |
| po-20 | Systems that can be told apart join in V_A⊗V_B | SOURCE-VERIFIED (postulate) | Ismael (3.3); the condition follows from the counterexample in po-09 |
| po-21 | An observable has a different real number for each outcome | SOURCE-VERIFIED | de Wolf PDF p. 17 |
| po-22 | Guess: with the change "Not unitary: A's 0 and 1 both go to 0", \|+⟩ and \|0⟩ give a total of 200% | PROVEN | (1/√2 + 1/√2)² = 2 |
| po-23 | Lab: a real count below 0.05 reads "<0.1", and ties round up | PROVEN | Tests failed before the fix |
| po-24 | Kid: after a clean measurement the qubit is in the state for the result it gave | SOURCE-VERIFIED (postulate) | po-05; de Wolf PDF p. 16 (4) |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at 164,836 settings. Small errors were planted in the lab code, one at a time, to see if its tests fail.
