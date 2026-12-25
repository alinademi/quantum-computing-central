# gottesman-knill: claim records for changed claims

The first audit is [batch 07](../batch-07.md). The claims added on 2026-12-24 come first; the whole-lesson audit of 2026-12-25 (#661) follows below.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Sort the cases": `src/components/tools/SortCases.astro`, `src/lib/learn/gottesman-knill.ts`, and one tag in `src/content/stops/gottesman-knill.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| gottesman-knill-r01 | "The theorem says when a fast classical simulation is sure. It says nothing about the other circuits." | PROVEN | The theorem is a sufficient condition: stabilizer start, Clifford gates, Pauli measurements and polynomial-time feed-forward, as the lesson states it (audited in batch 07) |
| gottesman-knill-r02 | H, S, X, CNOT and CZ are Clifford gates; T and Toffoli are not | PROVEN | Each gate is checked on every Pauli string: U P U† must be a Pauli string with a sign |
| gottesman-knill-r03 | Cases 1 and 3 are covered | PROVEN | They meet all the conditions above |
| gottesman-knill-r04 | Case 2: not covered, and still easy | PROVEN | T is not Clifford. One qubit has 2 amplitudes |
| gottesman-knill-r05 | Case 4: not covered | PROVEN | T\|+⟩ = (\|0⟩ + e^(iπ/4)\|1⟩)/√2 is left unchanged by no ±X, ±Y or ±Z |
| gottesman-knill-r06 | Case 5: not covered, and still easy | PROVEN | (X + Z)/√2 is not a Pauli string. Its square is I and its expectation is (⟨X⟩ + ⟨Z⟩)/√2, so the odds are (1 ± E)/2, and the theorem gives ⟨X⟩ and ⟨Z⟩ |
| gottesman-knill-r07 | Case 6: not covered, and still easy | PROVEN | X, CNOT and Toffoli map each basis string to a basis string, so from \|0⟩ the bits are tracked one gate at a time |

`src/lib/learn/gottesman-knill.test.ts` checks which gates are Clifford and the six picks. The data file computes the start, gate and measurement conditions from matrices.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Alfieri, Nokes, Schunn 2011, [SREE abstract, Findings](https://files.eric.ed.gov/fulltext/ED528947.pdf): in 57 experiments, comparing cases helped (d = .60). It does not show anything about sorting cases into bins. Body read on 2026-12-24, SHA-256 `abb72af15fc9eed59cba92ed3e69d4c46a0b6153e780fe64ab6979f896a2a01a`, not committed.

## Whole-lesson audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/gottesman-knill.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md) and the part above, read only after the attack below; nothing in it was refuted.

**Verdict:** the theorem and all its conditions held. Four P2, all fixed: costs were only called polynomial (F1), the student level had no change of the rules after a random result (F2), the Guess could not be worked out from the page (F3), tests did not check the texts (F4). P3 fixed.

**Scope (curriculum):** show that stabilizer preparations, Clifford gates and Pauli measurements with efficient classical feed-forward can be sampled in polynomial time. Present at all three levels after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| gk-01 | Efficient classical simulation for stabilizer preparations, Clifford gates, Pauli measurements and polynomial-time feed-forward (3, 26) | Theorem; sampling the results | PROVEN; SOURCE-VERIFIED | Dropped each condition in turn: T states as input give T gates; T gates; a non-Pauli observable; slow feed-forward. All four are stated | P1, P2; de Wolf Theorem 6, PDF p. 187 | F5: the answer line did not say "sample" |
| gk-02 | Clifford circuits can make extensive entanglement and stay easy (5, 6) | Existence | PROVEN | GHZ on n qubits | Lab | none |
| gk-03 | Kid: "Some quantum experiments work like that" (20) | Picture | PROVEN, too vague | No condition on the start | gk-01 | F5 |
| gk-04 | Expectation of a Pauli Q: +1 if Q is in the group, −1 if −Q is, else 0 (26, 34) | Theorem | PROVEN | 1300 random signed sets against state vectors, 8 questions each | P1 | none |
| gk-05 | (X + Z)/√2 on 0 has expectation 1/√2 (26) | Example | PROVEN | 0.70710678 | Direct product | none |
| gk-06 | Odds (1 ± E)/2 (34) | Identity | PROVEN | E = 1, 0, −1 give 100%, 50%, 0% for +1; all lab rows agree | E = p − (1 − p) | none |
| gk-07 | Update after a random result (34) | Theorem | PROVEN; SOURCE-VERIFIED | 347 random measurements against projected vectors | P2; de Wolf PDF p. 188 | F2 |
| gk-08 | "Polynomial time" (34) | Cost | PROVEN; SOURCE-VERIFIED | Elimination is O(n³); O(n²) needs the destabilizers | P3; Aaronson and Gottesman PDF p. 3 and 4 | F1 |
| gk-09 | 64 qubits: 64 rules of 128 bits plus signs, not 2⁶⁴ amplitudes (28) | Count | PROVEN | 8192 + 64 bits | Count | none |
| gk-10 | Adding T gives an approximately universal set; the theorem no longer covers it; some such circuits stay easy (28, 36) | Statement on the theorem | PROVEN | "No longer guarantees" is not "is hard" | One-qubit circuits with T are easy | none |
| gk-11 | Lab: generators, counts, expectation, odds (40) | Exact rules | PROVEN; tested | See Lab | Lab | F4 |
| gk-12 | Guess: signed example, Z on the first qubit (sim line 26) | Example | PROVEN | "The signed example" is explained nowhere above the lab | Lab | F3 |

## Proofs of the whole-lesson audit

**P1.** Let Π = 2⁻ⁿ Σ g be the state. E = tr(QΠ) = 2⁻ⁿ Σ tr(Qg). A product of strings has trace 0 unless it is ±I, so E = 1 if Q is in the group, −1 if −Q is, else 0. If Q commutes with all n generators, then QΨ is again a common +1 state, so QΨ = ±Ψ and the result is certain.

**P2.** If Q is not ± an element, some generator g anticommutes with it. Multiply the other anticommuting generators by g: they now commute with Q and are still rules of the state. After the result s = ±1 the state is (I + sQ)Ψ/√2. It is a +1 state of sQ and of the n − 1 commuting generators, and these n strings are independent. The chance is ½ each, because E = 0. Example on the page: XX and ZZ, Q = ZI, result −1: −ZI replaces XX, and (−ZI)(ZZ) = −IZ.

**P3.** A gate on one or two wires changes at most two letters and a sign of n strings: O(n). A random result multiplies at most n − 1 strings of length n: O(n²). A certain result needs the product that equals ±Q: elimination on n strings of 2n bits takes O(n³). With n destabilizers the product is read off in O(n²).

**P4, exact chances.** In a run with all results given, each measurement has chance 1, 0 or ½, so the chance of the full list is a product. For one late bit the results before it are summed. Measuring |+⟩ gives random bits r. Feed-forward computes f(r) and applies X or not, so the last qubit is 1 with chance |{r : f(r) = 1}|/2ⁿ. For a formula f this counts its solutions, the standard #P-complete problem; a count above 0 decides whether a solution exists, so it is at least as hard as every NP problem. All steps meet the conditions of the theorem.

## Lab

All 48 settings, 96 screens (every step), were read from the page in Chromium before and after the fixes. A script compared them with own numbers (own Python matrices and Pauli rules, no code shared with the site). Rules, bit counts, expectations and odds were all checked. No wrong value, before or after. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script, after the fixes: 212; 19 not seen by the tests. They swap the sides of an XOR or of a minimum, run a loop one step further over nothing, weaken a check that cannot fail for valid input, or change a wrong choice of the Guess. The unseen changes were run again over all 48 settings, with shots at the draws 0, 1/2 and 1 − 2^-53: over these settings and draws none changed a text, a number, a draw, a menu or the Guess. The old lab and old tests, in a scratch copy: 212 changes, 97 not seen. 1 more ran into the time limit. The new tests on the old lab file: 7 run, 1 fails, 6 pass. The one that fails is the one that reads every text, menu and Guess word; the others test numbers that were already right.

The six cases of "Sort the cases" were read again: they agree with the new text.

## Findings of the whole-lesson audit

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `gottesman-knill.mdx:34` | The Scope says "show": the text only said "polynomial". Now O(n) for a gate, O(n²) or O(n³) for a measurement, with the reason | cf3eb3d36f627e450542eb70fc3d17dbd923adcb |
| F2 | P2 | `gottesman-knill.mdx:26` | Student level: no word on how the rules change after a random result. Now a Bell pair example | cf3eb3d36f627e450542eb70fc3d17dbd923adcb |
| F3 | P2 | `gottesman-knill.ts:26` | The question named a lab state that the page does not describe. New Guess: X on the first qubit of a GHZ state, with its rules | cf3eb3d36f627e450542eb70fc3d17dbd923adcb |
| F4 | P2 | `gottesman-knill.test.ts` | Most labels, notes and values were not tested, nor the refusal of wrong rule sets | cf3eb3d36f627e450542eb70fc3d17dbd923adcb |
| F5 | P3 | `gottesman-knill.mdx:3, 20` | "Sample" missing in the answer; the kid text had no condition; nothing on exact chances | cf3eb3d36f627e450542eb70fc3d17dbd923adcb |
| F6 | P3 | `docs/references.md` | "Full paper" in place of the page; a row for the new source | c77c022705125fd88acc1c17a7466e82ac57fad8 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | v5, 15 pages | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | PDF p. 3, section III: O(n) for a gate. PDF p. 4: measurement costs, destabilizers, O(n²) |
| jozsa-2013-clifford | https://arxiv.org/pdf/1305.6190v1 | v1, 17 pages | `35502d5aef495fc973a0362788aa3ab3f2a72d86960a9586a044560a34b8ab22` | PDF p. 10 (printed the same), Theorem 2: adaptive Clifford circuits, basis state input, one output bit: exact chances are #P-hard. The proof ends on p. 11 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 187, printed p. 175, Theorem 6; PDF p. 188, printed p. 176, the update after a measurement |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 253, printed the same, section 28.1 |

## Not checked

- Running time on a real computer: the lab says that it does not measure it.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision f00ca10921d7a795867f92e4d267625767c6db29

| ID | New claim | Status | Evidence |
|---|---|---|---|
| gk-01b | Answer line: a classical computer can sample the results | PROVEN; SOURCE-VERIFIED | P1, P2; de Wolf Theorem 6 |
| gk-03b | Kid: the start, every change and every question must be of the special kind | PROVEN | gk-01 |
| gk-07b | Student: measuring ZI on the Bell pair with result −1 | PROVEN | P2 |
| gk-08b | Engineer: O(n), O(n²), O(n³), and O(n²) with n destabilizers | PROVEN; SOURCE-VERIFIED | P3; Aaronson and Gottesman PDF p. 3 and 4 |
| gk-13 | Engineer: the chance of a full list is a product of 1, 0 and ½; the exact chance of one late result is #P-hard | PROVEN; SOURCE-VERIFIED | P4; Jozsa and Van den Nest, Theorem 2 |
| gk-12b | Guess: X on the first qubit of GHZ gives −1 with chance 50% | PROVEN; tested | P1: it anticommutes with ZZ |
| wording | Paragraphs split at sentence ends, no word changed | none new | text compared with all spaces treated as one |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all settings of the lab, the bit counts, and the update after a random result with its sign. The #P-hard claim was read at the source page.
