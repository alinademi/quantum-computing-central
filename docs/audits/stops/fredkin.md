# fredkin: adversarial audit (#658)

[Issue #658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/fredkin.mdx` at that commit. Earlier audit: [batch-06](../batch-06.md), group 2, read only after the attack below.

**Verdict:** every formula and lab number held. Five P2, all fixed: a claim about hidden values that does not follow (F1), a lab note that says superpositions of the control are preserved, which is false (F2), a "checking proves it" without the check (F3), the Guess answered by the text (F4), and a source cited for a swap on 0 that its equation does not show (F7).

**Scope (curriculum):** swap two qubits only when a control is 1, a reversible gate that keeps the number of 1s.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| fr-01 | Swaps the targets only when the control is 1; matrix; square is I (3, 16, 24, 32) | Definition | PROVEN, SOURCE-VERIFIED | All 8 inputs | P1; Watrous PDF pp. 67, 68 (printed 61, 62); Aaronson p. 128 | none |
| fr-02 | Keeps the number of 1s of each string, and the odds of that number (2, 16, 24, 32) | - | PROVEN, SOURCE-VERIFIED | 5,000 random complex states | P1; Aaronson p. 128 | none |
| fr-03 | "the boxes and lever do not have definite hidden values for every measurement" (18) | None given | FALSE as a proven statement | Models with hidden values that depend on the full setup (de Broglie-Bohm) give the same predictions; only models with extra conditions are ruled out | [bell-test](bell-test.md), row bt-14; [contextuality](contextuality.md), row cx-08 | F1 |
| fr-04 | CNOT a to b, Toffoli (c, b) to a, CNOT a to b (26, 32) | - | PROVEN | Toffoli target b in place of a: fails on 101 | P2 | F3 |
| fr-05 | \|+⟩\|01⟩ gives (\|001⟩ + \|110⟩)/√2, entangled (6, 26) | - | PROVEN | - | P3 | none |
| fr-06 | A superposed control and distinct targets can become entangled (6) | - | PROVEN | 5,000 random inputs with equal targets, control 0 and control + | P3 | none |
| fr-07 | "the operation preserves superpositions of the control" (`fredkin.ts:7`) | Any targets | FALSE | Targets 01: the control alone goes from \|+⟩ to I/2 | P3 | F2 |
| fr-08 | Preskill swaps on control 0; X before and after converts (32) | - | FALSE for the equation | Own bit table, all 8 inputs: Eq. (6.44), (x, y, z) → (x, xz + x̄y, xy + x̄z), leaves y and z for x = 0 and swaps them for x = 1. Only the sentence under it says "if x = 0" | Preskill p. 16, Eq. (6.44) | F7 |
| fr-09 | Lab: 24 settings (36 to 39) | Exact simulation, samples | PROVEN against own numbers | See Lab | Lab | F2 |
| fr-10 | Guess: + and 01 give 001 and 110 (`fredkin.ts:12`) | Example | PROVEN | The student text gave this case with its answer | P3 | F4 |

## Proofs

**P1.** SWAP² = I gives F² = I. Exchanging two bits keeps their sum, so F permutes the strings inside each weight, and the sum of \|amplitude\|² over a weight stays.

**P2.** (c, a, b) to (c, a, a⊕b) to (c, a⊕c(a⊕b), a⊕b) to (c, a⊕c(a⊕b), b⊕c(a⊕b)), since (a⊕b)⊕a = b. For c = 0: (0, a, b). For c = 1: a⊕a⊕b = b and b⊕a⊕b = a. Both maps are linear and agree on a basis.

**P3.** For control x\|0⟩ + y\|1⟩ and targets α, β, the output is x\|0⟩αβ + y\|1⟩βα. The control is a factor exactly when the vectors xαβ and yβα are parallel, that is xy = 0 or \|⟨αβ\|βα⟩\| = \|⟨α\|β⟩\|² = 1. The Gram determinant is \|xy\|²(1 − \|⟨α\|β⟩\|⁴); the random search agrees to 10⁻¹². For targets 01 the vectors are orthogonal, so the control alone is I/2.

## Lab

All 24 settings were set in Chromium on the new build: every amplitude agrees with numbers written in the test script. The built page was opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no axe finding, no math error.

The change-by-change script made 38 changes; one was not seen (the method name in the setting used by the Guess, which selects the same operator). Over the 24 settings and 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step it changed no text, number or draw.

On the joined build every step of all 24 settings (72 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `fredkin.mdx:18` | States one reading of quantum theory as a fact | d01cec4ea411ee5e249e2204c8bfad935a4a2db0 |
| F2 | P2 | `fredkin.ts:7` | The control of an entangled output is no longer in a superposition of its own | d01cec4ea411ee5e249e2204c8bfad935a4a2db0 |
| F3 | P2 | `fredkin.mdx:26, 32` | Neither level follows a single input through the three gates | d01cec4ea411ee5e249e2204c8bfad935a4a2db0 |
| F4 | P2 | `fredkin.mdx:26`, `fredkin.ts:12` | The text above the lab gave the Guess and its answer | d01cec4ea411ee5e249e2204c8bfad935a4a2db0 |
| F5 | P3 | `fredkin.mdx:3, 6, 16, 36` | The answer left out the number of 1s; myth without the state; red and blue balls do not show a count; lab words not named at the kid level | d01cec4ea411ee5e249e2204c8bfad935a4a2db0 |
| F6 | P3 | `fredkin.mdx`, kid level | The gate names of the three steps and the matrix rows were not explained | a6f75537c40f567572e7eadfc736bfd84556cbb9 |
| F7 | P2 | `fredkin.mdx`, engineer level, last paragraph; `docs/references.md` | The page cited Eq. (6.44) for a gate that swaps on 0. The equation swaps on 1. The paragraph is gone, and the reading link and the source note are corrected | 59f0c77a7349dce5bf416f35a80ed7cb459b1b0b |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed. No erratum or withdrawal is noted on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 67 and 68 (printed 61 and 62) |
| preskill-1998-ph229-ch6 | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf | author file | `6bade292d99701c8254a7af54f6f713e927c6fb3efb086f8c5beb9d84795df53` | p. 16 (PDF = printed), Eq. (6.44) and the sentence under it, which do not agree |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 260 PDF pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 128 (PDF = printed), section 16.2.1 |

## Not checked

- Native screen readers (#587).
- Fredkin and Toffoli 1982: no lawful free copy (docs/references.md); no claim of the page rests on it.
- Universality of Fredkin with constants: not claimed on the page and outside the Scope.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New claim | Status | Evidence |
|---|---|---|---|
| fr-01b | Only 101 and 110 change (student); answer with "undoes itself" and the number of 1s | PROVEN; tested | P1 |
| fr-03b | With the control in +, lever and boxes share one wave and none has a state of its own; equal boxes stay unlinked (kid) | PROVEN | P3, for basis targets |
| fr-04b | 110 goes to 111, 101, 101; the count is 3 in between (student); general steps (engineer) | PROVEN; tested | P2 |
| fr-06b | The control stays unentangled exactly when xy = 0 or the two target states are the same (engineer) | PROVEN | P3 |
| fr-07b | Lab note: each outcome has as many 1s as the start string it came from | PROVEN; tested | P1 |
| fr-10b | Guess: + and 10 give 010 and 101 | PROVEN; tested | P3 |
| fr-11 | The three smaller steps are a CNOT, a Toffoli and a CNOT (kid) | PROVEN; tested | P2 |
| fr-08b | Eq. (6.44) of Preskill is the gate of this lesson, with the swap on 1 (reading link) | SOURCE-VERIFIED, PROVEN | Bit table of the 8 inputs |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 24 settings of the lab again with separate code and found no wrong value. It found that the page cited an equation for a swap on 0 that swaps on 1. This was repaired before this revision.
