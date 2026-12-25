# circuits: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers refer to `src/content/stops/circuits.mdx` at that commit. Earlier audit: [batch-06](../batch-06.md), read only after the attack below.

**Verdict:** no false formula. Four P2: the matrix of the example was shown at no level, the lab used RZ without a word about it, and the first reading link shows another matrix for the same circuit with no warning, and the text gave the answer of the Guess. Six P3. All fixed on the issue branch.

**Scope (curriculum):** read wires, gates and meters left to right, and match a small circuit to its matrix. The first half was present at all levels. The match to a matrix was only a formula or an instruction, never the numbers (F1).

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ci-01 | Time runs left to right; boxes, control dot, plus, meter (3, 16, 24, 32) | Drawing convention | SOURCE-VERIFIED | none broke | de Wolf PDF p. 27; Aaronson pp. 29, 30; Watrous, web page, section Quantum circuits | none |
| ci-02 | "Each wire is a qubit" (24) | All wires | FALSE for double lines | A classical bit is drawn as a wire too, with a double line | Watrous PDF pp. 76, 77 | F4 |
| ci-03 | No object moves along the wire (18) | Drawing | PROVEN by the meaning of the drawing | A flying photon does move, but the wire stands for its place in the joint state | de Wolf PDF p. 27: time from left to right | none |
| ci-04 | Later gates multiply on the left: U_m ... U_1 (32); H then CNOT is CNOT·(H⊗I) (26, 34) | Column vectors | PROVEN | The other product sends 00 to (\|00⟩ + \|10⟩)/√2, not to the Bell pair | P1 | F1 |
| ci-05 | Gates that share no wire commute; others need not (6, 26, 32) | Unitary gates | PROVEN | none broke. The myth gave no example | P2 | F5 |
| ci-06 | 00: H then CNOT gives a Bell pair; CNOT then H gives \|+⟩\|0⟩, q1 stays 0 (18, 26) | Ideal | PROVEN | none broke | P1 | none |
| ci-07 | Kid: multiply the tables with the first instruction on the right (18) | Matrix product | PROVEN | True, but "multiply tables" is not explained, so a reader cannot do it | P1 | F6 |
| ci-08 | A one-wire gate is padded with the identity (26) | q0 leftmost | PROVEN | none broke; the sign ⊗ was not explained at this level | P1 | F1 |
| ci-09 | Measurement and classical control need more than one unitary matrix (32) | On the same wires | PROVEN | Measuring \|+⟩ and forgetting the result gives an even mixture; a unitary keeps a pure state pure | that example | none |
| ci-10 | New: the matrix, and 01 and 10 trade places in Qiskit's order (34) | Same drawing, H on the top qubit | PROVEN; SOURCE-VERIFIED | Reordering rows and columns of this matrix gives the matrix of the web page, entry by entry | P3; Watrous PDF p. 74 and the web page | F3 |
| ci-11 | New: RZ(90°) leaves the four chances as they were (26) | These circuits, all four starts | PROVEN | none broke. With H after RZ it would be false, so the text says "here" | P4 | F2 |
| ci-12 | Lab: states, chances, gate matrix, whole matrix (38-41) | Exact simulation; software draws | PROVEN against own numbers | see Lab | Lab | F2, F7 |
| ci-13 | New: the Guess, from 10 CNOT then H gives 01 or 11 | H on q0 | PROVEN | "00 or 11" is the result of the other order from 00 | P1 | F8 |

## Proofs

**P1.** The state after gate 1 is U₁ψ, after gate 2 is U₂U₁ψ, and so on. H⊗I has rows (1,0,1,0), (0,1,0,1), (1,0,−1,0), (0,1,0,−1) over √2. CNOT swaps the last two rows: (1,0,1,0), (0,1,0,1), (0,1,0,−1), (1,0,−1,0) over √2. Column 00 is (1,0,0,1)/√2. Column j of any matrix is the image of start j. CNOT fixes 00, so CNOT then H gives (\|00⟩ + \|10⟩)/√2.

**P2.** (A⊗I)(I⊗B) = A⊗B = (I⊗B)(A⊗I). For a shared wire, P1 gives two different states, with different chances for 10 and 11.

**P3.** In the order with q0 rightmost, the string q0q1 is written q1q0, so 01 and 10 trade places in rows and columns. The rows become (1,1,0,0), (0,0,1,−1), (0,0,1,1), (1,−1,0,0) over √2: the matrix U of the web page.

**P4.** RZ is diagonal with entries of size 1, and CNOT only permutes amplitudes. So the sizes after H, RZ, CNOT are those after H, CNOT.

## Lab

All 12 settings and all steps were driven in Chromium. States, chances, gate matrices and whole-circuit matrices agree with matrices from own code. Impossible results got no shots. The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

A script changed each condition, comparison, + - * /, index, call and text of `circuits.ts`, one at a time. Before: 10 of 33 changes passed the tests. After, with the new Guess: 1 of 36, "more than" against "at least" beside the limit 10⁻¹⁰ in the Guess. It was run again over these 12 settings and all steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: it changed no text, no number, no count and not the Guess there.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility violation.

The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. Since e9086a030e98aee78041bae8a0643a4fb96c920e "≈" stands before each rounded matrix entry and not before the whole row, and the note under the lab says that any other number can be rounded too; the page was opened again.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git, because the licenses do not clearly allow a copy here; fetch them again from the URL.

| Key | URL and version | SHA-256 | Pages opened (PDF; printed) |
|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1, v1 of 15 July 2025, the only version listed | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | 74, 75, 76, 77; printed 68, 69, 70, 71 |
| watrous-2025-understanding, web edition | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits | b02d6bd5365b40ef2de2a05cdf6b56ebfb5f4a1356dfc04b842f1e1c5a5d4a6b (the page is built anew, so the bytes can differ) | sections Quantum circuits and Qiskit's qubit ordering convention for circuits |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, file of 8 September 2026, stamped arXiv:1907.09415v6 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | 26 and 27; printed 14 and 15 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf, file of 21 September 2020 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | 29 and 30; printed 29 and 30 |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 26, 34 | The Scope says to match a circuit to its matrix; no level showed one number of it. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3: one column at the student level, the full matrix at the engineer level |
| F2 | P2 | lab | The third circuit uses RZ, which is not in the Needs and was not explained. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3 |
| F3 | P2 | line 34, Learn more | The first reading link draws the same circuit and prints another matrix. A reader would think one of them is wrong. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3: the reason and a link |
| F4 | P3 | line 24 | ci-02. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3 |
| F5 | P3 | line 6 | The myth had no counterexample. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3 |
| F6 | P3 | line 18 | ci-07. | 240b1a6b4dd9be5ab1beb2e13fd7f3c48e06d0f3: fill each column by following one start |
| F7 | P3 | lab, Guess | Rows and columns of the whole matrix had no names; the Guess reason did not name the control. | 8cc1c558b08e033bb999676848bdebe28faaaca0 |
| F8 | P2 | `circuits.ts` | The student text gives the Bell pair and its column for 00, which was the answer of the Guess | a689fc12ab15d77423b18f2ec9eb6134da976eae |
| F9 | P3 | `circuits.mdx:18` | Kid level did not say what RZ does, nor name H and CNOT of the lab menu | 8354d6c6170d8587fdf8b32ca43e88c3993ff819, fcb36d650efc50245ed3ffa7ac65d026cbb365b2 |
| F10 | P3 | `circuits.mdx:44` | The link text "Qiskit" opened a course by Watrous | 8354d6c6170d8587fdf8b32ca43e88c3993ff819 |

## Not checked

- Screen readers by hand: tracked in #587.
- Shared files (`gate-lab.ts`, `quantum.ts`, `draw.ts`) only through this lab, not line by line. They were not changed; `GateLab.astro` was.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| Claim | New wording, in short | Evidence |
|---|---|---|
| ci-02 | A single horizontal line is a qubit, a double line a classical bit | Watrous PDF pp. 76, 77 |
| ci-04, ci-08 | ⊗ I in words, the column for 00, the full matrix | P1 |
| ci-10 | Other bit order, other matrix | P3 |
| ci-11 | RZ(90°) changes phases only; here the chances stay | P4 |
| ci-07 | A table with one column for each start | P1 |
| ci-13 | Guess: from 10, CNOT then H on q0 gives 01 or 11 | P1; 10 goes to 11, then to (01 − 11)/√2 |
| ci-11b | Kid: RZ changes only how the parts of the wave line up; here the chances of 00, 01, 10 and 11 stay the same | P4 |
| ci-10b | The order of Qiskit is cited as Watrous, printed page 68 | Watrous PDF p. 74, printed 68, opened again |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It checked the kid sentence on RZ for all four starts and opened the cited page of the Watrous course.
