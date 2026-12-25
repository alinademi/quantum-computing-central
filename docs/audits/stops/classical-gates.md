# classical-gates: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/classical-gates.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md) (part C.5), read only after the attack below.

**Verdict:** the truth tables, formulas and NAND circuits held. Five P2 findings, all fixed: the completeness proof had no reason in it (F1), the four-gate XOR was named but not shown (F2), the kid level did not name the gates of the lab (F3), and the lab named an input B for NOT (F4). The text also gave the answer of the Guess (F6).

**Scope (curriculum):** build NOT, AND, OR, XOR and NAND circuits; prove that NAND alone is functionally complete for finite Boolean functions.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cg-01 | A gate computes one output bit from one or more input bits; tables of NOT, AND, OR, XOR, NAND (2, 3, 16, 24, 32) | Definition | PROVEN, SOURCE-VERIFIED | All inputs. "Five gates with two input bits": NOT has one | P1; Watrous PDF pp. 70, 71 (printed 64, 65) has the tables of NOT, AND, OR and XOR; NAND by definition only | F5 |
| cg-02 | AND is ab, OR is a+b-ab, XOR is (a+b) mod 2, NAND is 1-ab, NOT is 1-a (32) | Theorem, bits | PROVEN | All inputs | P1 | none |
| cg-03 | NOT(a) = NAND(a,a); AND = NOT(NAND(a,b)); OR = NAND(NOT a, NOT b) (18, 26, 32) | Theorem | PROVEN, SOURCE-VERIFIED | All inputs; OR with AND in place of NAND: fails, as it must | P2; Aaronson p. 127, Fig. 16.1 shows only OR from NANDs and says that NOT and AND can be built too; their formulas are proved here | none |
| cg-04 | NAND alone builds every Boolean function of one or more input bits, a wire may feed more than one gate (18, 26, 32) | Theorem, n at least 1 | PROVEN, SOURCE-VERIFIED | All 65,812 functions of 1 to 4 bits built with NAND only; constant 0; n = 0 | P3; Aaronson p. 127; de Wolf PDF p. 26 (printed 14) | F1 |
| cg-05 | One common XOR circuit has four NAND gates (26) | Example | PROVEN | "Four are needed" is not said, so no lower bound to check | P2 | F2 |
| cg-06 | Constants come from a and not a; functions with no input need a source of constants (32) | Theorem | PROVEN | A circuit of two-input gates with no input wire has no first gate | P3 | none |
| cg-07 | AND, OR, XOR, NAND lose information if only the output is kept; NOT is reversible (6, 34) | Theorem | PROVEN | 4 inputs, 2 outputs; XOR with one input kept is reversible, so the condition is needed; it is there | P4 | none |
| cg-08 | An ideal quantum gate is unitary; (a,b,t) to (a,b,t xor f(a,b)) is its own inverse (34) | Theorem | PROVEN, SOURCE-VERIFIED | All 16 functions of two bits, all 8 inputs | P4; de Wolf PDF p. 26 (printed 14); Aaronson pp. 127, 128 | none |
| cg-09 | Lab: tables, selected inputs, NAND steps; Guess: OR and NAND agree for 2 of the 4 input pairs | Classical demo | PROVEN; tested | See Lab | Lab | F4, F5, F6 |

## Proofs

**P1.** For bits, ab is 1 only at 11; a+b-ab is 0, 1, 1, 1 on 00, 01, 10, 11; (a+b) mod 2 is 0, 1, 1, 0; 1-ab is 1, 1, 1, 0; 1-a exchanges 0 and 1.

**P2.** With N(a,b) = 1-ab and aa = a: N(a,a) = 1-a. N(N(a,b),N(a,b)) = 1-(1-ab) = ab. N(1-a,1-b) = 1-(1-a)(1-b) = a+b-ab. For XOR, t = 1-ab, so N(a,t) = 1-a+ab = 1-a(1-b), since aa = a, and N(b,t) = 1-b(1-a) in the same way. The first is 0 only at 10 and the second only at 01, so their NAND is 1 only at 10 and 01.

**P3.** Let f take n at least 1 bits to a bit. For s with f(s) = 1 let T(s) be the AND of x_j for s_j = 1 and of NOT x_j for s_j = 0. At x = s each factor is 1. At x not equal to s some factor is 0. So the OR of all T(s) is 1 exactly where f is. There are at most 2^n terms, one for each input. If there is no term, f is 0 = x_1 AND NOT x_1. By P2 each NOT, two-input AND and two-input OR is a circuit of NANDs; longer ANDs and ORs are chains. The reuse of x_j and of a gate output is the wire that feeds more than one gate. Several output bits: one circuit each. With n = 0 no first NAND gate has an input, so a constant must be given.

**P4.** Each of the four gates has four input pairs and two outputs, so two pairs share an output. Applying the map twice gives t xor f xor f = t with a and b unchanged. So it permutes the 8 basis states, and its matrix is a permutation matrix, which is unitary. A unitary matrix is square and has an inverse, so AND from two bits to one is not one.

## Lab

All 20 settings (5 gates, 4 input pairs) and all three steps were set in Chromium on the old page and on the new build, and compared with values from a separate script: no wrong number on either. For NOT the old text began "Input A: 0, Input B: 0". The start screen shows the NOT table only, so it neither answers nor narrows the Guess. The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

The change-by-change script made 127 changes in the lab file; 1 is not seen by the tests. It was run again over these 20 settings, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: it changed no text, no number, no count and not the Guess there. It is the unused second digit for NOT. The page was built and opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no axe finding.

The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end: the spoken line of this lab ended in two. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. Since e9086a030e98aee78041bae8a0643a4fb96c920e "≈" stands before each rounded matrix entry and not before the whole row, and the note under the lab says that any other number can be rounded too; the page was opened again.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `classical-gates.mdx:18, 26, 32` | The Scope says "prove". Student: "NOT and AND can build every Boolean function" with no reason. Engineer: "any truth table can be expressed as an OR of ANDs of literals", with no term given and "literal" not explained | fdaa05759fb378d16a42f5dd3dca53c7b758004c, 50ad34c9d285d16efcf9492b16b854c4cde2c26a |
| F2 | P2 | `classical-gates.mdx:26` | The Scope says "build XOR circuits"; the text gave only the number of gates | fdaa05759fb378d16a42f5dd3dca53c7b758004c |
| F3 | P2 | `classical-gates.mdx:16, 18` | The kid level never said NOT, AND, OR, XOR or NAND, and the lab and the Guess use only these names | fdaa05759fb378d16a42f5dd3dca53c7b758004c |
| F4 | P2 | `src/lib/sims/classical-gates.ts:28` | NOT has one input, and the lab text gave it an input B | c9b7846769dedd990b533e3ed0e3e4ed49c2ee53 |
| F5 | P3 | `classical-gates.mdx:2, 3, 34`, `classical-gates.ts:29, 30, 39` | "Five gates with two input bits"; the answer left out NAND; "bijection", "deterministic"; the Guess reason did not use the names of the controls | fdaa05759fb378d16a42f5dd3dca53c7b758004c, c9b7846769dedd990b533e3ed0e3e4ed49c2ee53 |
| F6 | P2 | `classical-gates.ts` | The kid and student texts say that NAND gives 0 only for 11, which was the whole answer of the Guess | 35623f79d9bc0ae607dd8ffe6f3a2d3674f01dc2 |


## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, the only version on arXiv on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 70, 71 (printed 64, 65), "Boolean circuits" |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 PDF pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF pp. 25, 26 (printed 13, 14), sections 2.1.1 and 2.1.2: "AND and NOT-gates together suffice" |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 21 September 2020, 260 pages; PDF and printed page numbers agree | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 127, section 16.2.1, Fig. 16.1 |

All are teaching texts used for standard results; every formula is also proved above. No statement of the lesson depends on a date or on "best known".

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cg-04b | For each table row with output 1, the AND of the inputs, with NOT where the row has 0, is 1 for that row only; the OR of these is the function; with no such row use AND(a, NOT a) (all levels) | PROVEN | P3 |
| cg-04c | A table for n inputs has 2^n rows, so the recipe can be long; at most 2^n terms (student, engineer) | PROVEN | P3 |
| cg-05b | XOR(a,b) is OR(AND(NOT a, b), AND(a, NOT b)), and NAND(NAND(a,t),NAND(b,t)) with t = NAND(a,b); for 1 and 0 the gates give 1, 0, 1, 1 (student, engineer) | PROVEN; tested | P2 |
| cg-07b | AND cannot be a quantum gate as it stands (engineer) | PROVEN | P4 |
| cg-09b | Lab start text for NOT names input A only; notes and Guess reason | tested | Lab |
| cg-09c | Guess: OR and NAND agree for two of the four input pairs, 01 and 10 | PROVEN; tested | OR is 0 1 1 1 and NAND is 1 1 1 0 |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found that the sources of cg-01 and cg-03 hold only a part of the claims; the rows now say which part.
