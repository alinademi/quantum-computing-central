# stabilizer-states: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/stabilizer-states.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below; nothing in it was refuted.

**Verdict:** the math held, signs included. Four P2, all fixed: the quadratic size was missing at two levels (F1), the text answered the Guess (F2), a lab note said that each single rule fixes the state (F3), tests did not check the texts (F4). P3 fixed.

**Scope (curriculum):** describe pure n-qubit stabilizer states by n independent commuting signed Pauli generators with no −I, with storage of quadratic size. Present at all three levels after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ss-01 | n independent commuting Hermitian signed Pauli generators whose group excludes −I have one common +1 state, up to phase (3, 22, 28) | Theorem; pure states | PROVEN; SOURCE-VERIFIED | 400 random sets: the trace of the projector is 1. Without the last condition it fails: −I alone, or XX, ZZ, YY | P1; de Wolf PDF p. 185; Aaronson and Gottesman, Theorem 1, PDF p. 3 | none |
| ss-02 | Projector = 2⁻ⁿ Σ g; trace one, rank one (28) | Theorem | PROVEN | Same sets | P1 | none |
| ss-03 | Rules Z, −Z, +X; Bell pair: XX, ZZ (22, 28) | Example | PROVEN | YY has −1 on this Bell pair, so a missing sign would show | Direct product | none |
| ss-04 | A Clifford U updates g to UgU† (22, 28) | Theorem | PROVEN | Rules against own state vectors at each step | (UgU†)Uψ = Uψ | none |
| ss-05 | Storage O(n²) bits against 2ⁿ amplitudes (28) | Count | PROVEN; SOURCE-VERIFIED | 50 qubits: 5050 bits | P2; Aaronson and Gottesman PDF p. 3: n(2n + 1) | F1: kid and student level did not have it |
| ss-06 | Bell and GHZ states are entangled and have such rules (6, 16) | Example | PROVEN | GHZ rules checked for n up to 6 as vectors | Lab | none |
| ss-07 | "Not every quantum state has this representation" (22) | Existence | PROVEN | T|+⟩ has expectations 0.7071, 0.7071, 0; the W state has 2 of the 8 strings it would need | P3 | F5: no example |
| ss-08 | Independence: no nonempty subset has product identity (28) | Definition | PROVEN | With −I excluded, a product ±I must be I | P1 | none |
| ss-09 | Lab note: "each signed rule fixes the pure state" (sim line 43) | Lab text | FALSE | One rule leaves half of the space: ZI keeps 00 and 01 | P1 | F3 |
| ss-10 | Lab: rules, counts, amplitudes (32) | Exact rules, simulation | PROVEN; tested | See Lab | Lab | F4 |
| ss-11 | Guess: 50 generators for the 50-qubit GHZ state (sim line 46) | Example | PROVEN | "50 need 50" stood in the student text | P1 | F2 |

## Proofs

**P1.** For Hermitian signed strings g² = I, so (I + g)/2 projects on the +1 space of g. The generators commute, so the product Π of these n projectors projects on the common +1 space, and Π = 2⁻ⁿ Σ over all products. Independence makes the 2ⁿ products distinct: if two were equal, a nonempty subset would have product I. The group has no −I, so no product other than I is a multiple of I, and every such string has trace 0. So tr Π = 2⁻ⁿ·2ⁿ = 1: exactly one state up to phase. With r generators the same count gives 2ⁿ⁻ʳ.

**P2.** Each letter I, X, Y, Z takes two bits and the sign one: 2n + 1 bits for a rule, n(2n + 1) for n rules. For n = 50: 50 × 101 = 5050.

**P3.** For n = 1 a rule is a signed letter. +I holds for all states and −I for none, so ±X, ±Y, ±Z are left, each with one state: six. A search by own code gives 6, 60 and 1080 states for n = 1, 2, 3, equal to 2ⁿ Π (2ᵏ + 1), Proposition 2 of Aaronson and Gottesman.

## Lab

All 24 settings, 276 screens (every step), were read from the page in Chromium before and after the fixes. A script compared them with own numbers (own Python matrices and Pauli rules, no code shared with the site). Each rule was applied to an own state vector up to 6 qubits and compared with rules written by hand above that. No wrong value, before or after; one wrong note, before (F3). All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script, after the fixes: 225; 20 not seen by the tests. They change comparisons at a tolerance, the sides of a gap, a cache that then only works more, a check that a later check repeats, an error that cannot occur, or a wrong choice of the Guess. The unseen changes were run again over all 24 settings, with shots at the draws 0, 1/2 and 1 − 2^-53: over these settings and draws none changed a text, a number, a draw, a menu or the Guess. The old lab and old tests, in a scratch copy: 224 changes, 62 not seen. 2 more ran into the time limit. The new tests on the old lab file: 8 run, 1 fails, 7 pass. The one that fails is the one that reads every text, menu and Guess word; the others test numbers that were already right.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `stabilizer-states.mdx:16, 22` | "Quadratic-size storage" of the Scope was only on the engineer level | c803f524e41ad00db0e922e29658b9d105edd8ce |
| F2 | P2 | `stabilizer-states.ts:46`, `stabilizer-states.mdx:22` | The student text gave the answer. New Guess: what +ZII becomes in the GHZ circuit | c803f524e41ad00db0e922e29658b9d105edd8ce |
| F3 | P2 | `stabilizer-states.ts:43` | "Each signed rule fixes the pure state" is wrong for one rule. Now "the signed rules together" | c803f524e41ad00db0e922e29658b9d105edd8ce |
| F4 | P2 | `stabilizer-states.test.ts` | No test read the notes; wrong input was tested only in part | c803f524e41ad00db0e922e29658b9d105edd8ce |
| F5 | P3 | `stabilizer-states.mdx:22, 28, 32` | No example of a state without rules; exact bit count and the meaning of "signed state" missing | c803f524e41ad00db0e922e29658b9d105edd8ce |
| F6 | P3 | `docs/references.md` | "Full paper" in place of the page | c77c022705125fd88acc1c17a7466e82ac57fad8 |
| F7 | P3 | student level | "Generators" and "conjugate" used before they were explained; one paragraph of over 1000 signs | 52f34b2c3319247e0b1807a0a93964f2bd243abe |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | v5, 15 pages | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | PDF p. 3: Theorem 1, Proposition 2, n(2n + 1) bits |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 185, printed p. 173, section 20.1: each independent string halves the dimension |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 249, printed the same, Lecture 28: stabilizer gates and states |

## Not checked

- The general shape of the amplitudes (equal size, phases ±1 and ±i): the lesson does not claim it.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision f00ca10921d7a795867f92e4d267625767c6db29

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ss-05b | Kid: 50 lines of 50 marks. Student: 50 × 101 = 5050 bits, growth like n². Engineer: n(2n + 1) | PROVEN | P2 |
| ss-07b | Student: for one qubit just six states have a rule, up to global phase | PROVEN | P3 |
| ss-09b | Lab note: the signed rules together fix the pure state | PROVEN; tested | P1 |
| ss-11b | Guess: +ZII becomes +XXX | PROVEN; tested | H: Z → X; each CNOT copies X from control to target |
| ss-01b | Student: a gate U turns the rule g into UgU†, again a signed Pauli string (U is a Clifford gate); generators give all other rules as products | PROVEN | If gψ = ψ then (UgU†)Uψ = Uψ; P1 |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all settings of the lab, and the bit counts.
