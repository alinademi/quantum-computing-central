# cnot: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers refer to `src/content/stops/cnot.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** one false statement (P2): M times its adjoint was called "the reduced state" of the pair, but it is the state of the control only. Three more P2: the lab intro and then the text gave the answer to the Guess, and the student level gave results without the step that leads to them. Three P3. All fixed on the issue branch.

**Scope (curriculum):** coherently flip a target conditional on the control; suitable product states become entangled. Both are present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cx-01 | 00 and 01 stay, 10 and 11 swap; matrix diag(I, X); its own inverse (3, 16, 24, 32) | Control first, basis order 00, 01, 10, 11 | PROVEN; SOURCE-VERIFIED | 20,000 random complex product inputs: twice gives the input to 1e−12 | P1; Watrous PDF p. 67; de Wolf PDF p. 22; Aaronson p. 38 | none |
| cx-02 | The control is not measured; its own 0/1 odds do not change; its state can (3, 18, 24, 34) | Any two-qubit input | PROVEN | Same random inputs: control odds unchanged | P1, P2 | none |
| cx-03 | \|+⟩\|0⟩ gives (\|00⟩ + \|11⟩)/√2; the 0/1 results always agree and either pair can come out (18, 26, 34) | Ideal | PROVEN; SOURCE-VERIFIED | none broke | P1; Aaronson p. 56 | F3: no step shown at the student level |
| cx-04 | \|+⟩\|+⟩ stays; \|+⟩\|−⟩ becomes \|−⟩\|−⟩ (26, 34) | Ideal | PROVEN | Direct amplitudes: (1, −1, −1, 1)/2 | P2 | F3 |
| cx-05 | The reversed gate leaves \|10⟩ unchanged (32) | Second qubit controls | PROVEN | none broke | Second bit is 0 | none |
| cx-06 | Product input gives (au, av, bv, bu) (36) | Unit factors | PROVEN | 20,000 random inputs | P1 | none |
| cx-07 | "For any normalized pure two-qubit state, the reduced state is MM†" (36) | M with control rows | FALSE for the target | a = 0.6, b = 0.8, u = 0.6, v = 0.8i: MM† has diagonal 0.36, 0.64; the target has 0.5392, 0.4608. The target's state is (M†M)ᵀ. The determinants agree, so the result for C was right | own partial traces | F1 |
| cx-08 | Product exactly when det M = 0; C = 2\|det M\| runs from 0 to 1; here C = 2\|ab(u²−v²)\| (36) | Pure, unit | PROVEN; definition SOURCE-VERIFIED | C from the spin flip, from det M and from both reduced spectra agree on 20,000 random inputs | P3; Wootters 1998, PDF p. 4, eq. 7 | none |
| cx-09 | Entangles exactly if a, b ≠ 0 and u ≠ ±v (36) | Product input | PROVEN | none broke; all 24 lab inputs agree | P3 | none |
| cx-10 | No copy of an arbitrary state (5-6, 18, 38) | Unknown pure state | PROVEN | "Can create entanglement" (6) was too weak: with target 0 and a, b ≠ 0 it always does, C = 2\|ab\|. The page did not say that 0 and 1 are copied | P3; Aaronson p. 56 | F4 |
| cx-11 | Lab: amplitudes, chances, Entangled?, concurrence, two steps (42-45) | Exact simulation; software draws | PROVEN against own numbers | see Lab | Lab | F2, F5, F6 |
| cx-12 | New: the Guess, control \|+⟩ and target \|1⟩ give always opposite bits | Ideal, 0/1 measurement of both | PROVEN | none broke | P1; \|01⟩ stays, \|11⟩ becomes \|10⟩ | F7 |

## Proofs

**P1.** The gate exchanges the last two amplitudes and leaves the first two. So it is a permutation matrix, unitary, and twice is the identity. The odds of the control, the sums of the first two and of the last two squared sizes, do not change. The product input has amplitudes (au, av, bu, bv), so the output is (au, av, bv, bu).

**P2.** X\|+⟩ = \|+⟩ and X\|−⟩ = −\|−⟩. By linearity (a\|0⟩ + b\|1⟩)\|±⟩ goes to (a\|0⟩ ± b\|1⟩)\|±⟩. With a = b the sign turns \|+⟩ into \|−⟩ and changes no odds.

**P3.** A product state has M_jk = x_j y_k, so det M = 0. If det M = 0 and M ≠ 0, one row is a multiple of the other, or is zero, so M_jk = x_j y_k. By Hadamard's inequality \|det M\| ≤ ‖r₀‖‖r₁‖, and ‖r₀‖² + ‖r₁‖² = 1 gives ‖r₀‖‖r₁‖ ≤ 1/2, so C ≤ 1, with equality for the Bell state. Wootters' C = \|⟨ψ\|(Y⊗Y)\|ψ*⟩\| is \|−2(α₀₀α₁₁ − α₀₁α₁₀)\| = 2\|det M\|. For the output det M = ab(u² − v²), which is zero exactly if a = 0, b = 0 or u = ±v. With u = 1, v = 0: C = 2\|ab\|.

## Lab

All 24 inputs and all three steps were driven in Chromium. States, chances, "Entangled?" and concurrence agree with own amplitudes; impossible results show 0% and got no shots. The old intro said "compare concurrence 1 after one CNOT with 0 after two", and the Guess asked for that number (F2). Concurrence was explained only at the engineer level (F5). The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

A script changed each condition, comparison, + - * /, index, call and text of `cnot.ts`, one at a time. Before: 12 of 41 changes passed the tests. After, with the new Guess: 10 of 48. The 10 were run again over these 24 settings and three steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: none of them changed a text, a number, a count or the Guess there.

The browser test looked for the old concurrence label and failed; it follows the new one since b33c4400ca5fbb3526bd076fb752941d03272119.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility violation.

The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. Since e9086a030e98aee78041bae8a0643a4fb96c920e "≈" stands before each rounded matrix entry and not before the whole row, and the note under the lab says that any other number can be rounded too; the page was opened again.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git, because the licenses do not clearly allow a copy here; fetch them again from the URL.

| Key | URL and version | SHA-256 | Pages opened (PDF; printed) |
|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1, v1 of 15 July 2025, the only version listed | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | 67; printed 61 (matrix, control first) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, file of 8 September 2026, stamped arXiv:1907.09415v6 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | 21 and 22; printed 9 and 10 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf, file of 21 September 2020 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | 38 and 56; printed 38 and 56 |
| wootters-1998-formation (evidence only) | https://arxiv.org/pdf/quant-ph/9709029v2 | 2e26284a8da19bbb3ecca9f2e139dab01ba4f22fafa538a3c3e07bef9a90dead | 4; printed 4, eq. 7 |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 36 | cx-07. The proof also needed reduced states, which no lesson before this one teaches. | 314475d83026f42bb6e7d71a984bc9c3179c3170: a proof from the rows of M, no reduced state needed |
| F2 | P2 | line 42 | The lab intro gave the Guess answer. | 314475d83026f42bb6e7d71a984bc9c3179c3170 |
| F3 | P2 | line 26 | The results for targets 0, + and − had no reason a student could follow. | 314475d83026f42bb6e7d71a984bc9c3179c3170: the branches and the minus sign are shown |
| F4 | P3 | lines 6, 38 | cx-10. | 314475d83026f42bb6e7d71a984bc9c3179c3170 |
| F5 | P3 | lab, Guess | The Guess asked for "concurrence", a word not explained for kid and student. | 128ce02b36f29ac638a52921b639d8e5bd6f2def: the Guess asks what the pair becomes; the readout says what 0 and 1 mean |
| F6 | P3 | lab, last step | "After CNOT: CNOT is its own inverse" did not say that the start state is back. | 128ce02b36f29ac638a52921b639d8e5bd6f2def |
| F7 | P2 | `cnot.ts` | All levels say that plus and 0 become one entangled pair, which was the answer of the Guess | fa104bfd98e05024e7e33ac98462774e98476c46 |

## Not checked

- Screen readers by hand: tracked in #587.
- Shared files (`gate-lab.ts`, `quantum.ts`, `draw.ts`) only through this lab, not line by line. They were not changed; `GateLab.astro` was.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| Claim | New wording, in short | Evidence |
|---|---|---|
| cx-07, cx-08 | Rank and range of C from the rows of M; the reduced state of each qubit is named only for the Bell pair, with a link | P3; both partial traces of the Bell state are I/2 |
| cx-03, cx-04 | The branches of the target 0, + and − cases | P1, P2 |
| cx-10 | With target 0, only a control that is exactly 0 or 1 is copied; a superposition becomes entangled | P3; Aaronson p. 56 |
| cx-12 | Guess: control plus and target 1, one CNOT: always opposite bits | P1; (01 + 11)/√2 goes to (01 + 10)/√2 |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value.
