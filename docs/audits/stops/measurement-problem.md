# measurement-problem: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/measurement-problem.mdx`, S is `src/lib/sims/measurement-problem.ts`, T is `src/lib/sims/measurement-problem.test.ts`, C is `src/components/tools/UndoMeasure.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md#measurement-problem); it was opened only after the attacks below. Result: FIX. The odds hold. The clash of the three claims was not stated, two lines were false for some qubits, and the lab rounded without saying so.

Numbers named "own" come from plain Python 3.12 with matrices written out by hand. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| me-01 | "the first rule, used on the measuring device, gives a superposition of readings, not one" (L:3) | Statement about every start | FALSE | Start the qubit as 0: the device reads 0 for sure | P1; now "turns a superposition of 0 and 1 into a superposition of readings" |
| me-02 | "a measuring machine is made of atoms, like the qubit" (L:20), "made of atoms too" (L:30) | Fact | FALSE | A photon qubit is not made of atoms | Now "atoms, and quantum physics describes atoms too" |
| me-03 | The machine is in a superposition of "shows 0" and "shows 1" (L:20) | Consequence of linearity | FALSE as worded | Only the pair has a state vector: the machine alone is mixed | P1; the kid text now names the pairs |
| me-04 | Entangled output, no single pointer value (L:40 to 46) | Theorem; both amplitudes nonzero, orthonormal records | PROVEN | a = 1, b = 0 gives a product; the page has the condition | P1 |
| me-05 | The state is complete, it always changes linearly, each measurement has one definite outcome: not all three can hold | Argument; both amplitudes nonzero, a repeat of the same start | SOURCE-VERIFIED | It was missing. Each view on the page was put to the test of which claim it drops | Passon Section 3.3 (p. 10, printed 10), quoting Maudlin 1995, p. 7; Myrvold Section 4.2 |
| me-06 | Reading the pointer gives the same odds with or without a collapse first (L:30, 46) | Theorem; ideal records | PROVEN | 300 uneven complex starts, own numbers: no difference | P2 |
| me-07 | Trace distance is \|ab⟨E₀\|E₁⟩\|, so no test on qubit and meter moves a chance by more (L:48) | Theorem; pure air records | PROVEN | 300 random complex cases with the best test built by hand: 5e-16 | P3 |
| me-08 | Decoherence does not pick an outcome (L:6, 22, 32, 50) | Argument | SOURCE-VERIFIED | Looked for a step that picks one result: there is none, the smooth rule acts alone | Schlosshauer 2019 Section 7.1 (pp. 57, 58, printed the same); Bacciagaluppi Section 2.1 |
| me-09 | "improper mixture" (L:50) | Definition | SOURCE-VERIFIED | The word was never explained; now it is | Schlosshauer 2019 (p. 9, printed 9) |
| me-10 | Wigner's friend (L:46) | Thought experiment | SOURCE-VERIFIED | Only a name in brackets before; now one sentence says who describes what | Myrvold Section 4.3; Aaronson Section 12.2 (p. 86, printed 86) |
| me-11 | Pilot wave, Copenhagen-style, collapse, many worlds: what each gives up (L:52) | Classification | SOURCE-VERIFIED | "Some" is needed for Copenhagen-style views: the term is not one view | Myrvold Sections 4.2, 4.2.1; Passon Section 3.3 (p. 11, printed 11) |
| me-12 | Lab numbers, texts and Guess (S, C) | Exact odds, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

## Proofs

**P1, the record.** The map |j⟩|R⟩ to |j⟩|R_j⟩ is linear, so a|0⟩ + b|1⟩ goes to a|0⟩|R₀⟩ + b|1⟩|R₁⟩. The matrix of its coefficients is diag(a, b), of rank two when a and b are both nonzero, so the pair is no product. With b = 0 it is |0⟩|R₀⟩.

**P2, reading.** The chance of reading j is the squared length of the part with R_j: |a|² or |b|². A collapse to that part first, with that chance, gives the same number.

**P3, distance.** Tracing out the air leaves the cross term σ = ab*⟨E₁|E₀⟩. The collapsed state has 0 there. The difference has the eigenvalues +|σ| and −|σ|, so the trace distance is |σ|, and no test can shift a chance by more. With |a| = |b| and overlap 0.9 for each molecule this is 0.9ⁿ/2.

**P4, undo.** After the second CNOT and the Hadamard gate, the part with qubit 0 is (E₀ + E₁)/2, of squared length (1 + 0.9ⁿ)/2. After a collapse the two parts cannot add, and the chance is 1/2.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. The cited place of every SOURCE-VERIFIED row was opened and read. Page numbers are PDF pages; the printed page is given where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| myrvold-2022-issues | https://plato.stanford.edu/entries/qt-issues/ | first 2016, revised 23 March 2022 | 30568f329b150d5e3de576d47d12f70f8b10de07f6d93a15b18c2f97736f6e2c | Sections 4.1, 4.2, 4.2.1, 4.2.2, 4.3 (web page, no pages) |
| bacciagaluppi (Stanford) | https://plato.stanford.edu/entries/qm-decoherence/ | as served | 378ecddc776880dac060cec6041c3bffc9c6101405636efbb66997afe8f9aef0 | Section 2.1 |
| schlosshauer-2019-decoherence | https://arxiv.org/pdf/1911.06282v1 | arXiv v1, the only one | 4ea4881abd7cb57e7bdf7e55169d31a589c6bfb2de7e03006c6fc75e9861a85a | pp. 9, 57, 58 |
| passon-2006-bohmian | https://arxiv.org/pdf/quant-ph/0611032v1 | arXiv v1, the only one | 1a3eb4efaedcccbc40e22739787eee760ae7fd1f2f396d07e10e864e6763b0d9 | Section 3.3 (pp. 10, 11) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 12.2 (pp. 85, 86) |

The arXiv listing pages were read on 2026-12-25: no withdrawal or erratum note. Crossref records of the versions in journals show no correction or retraction. Maudlin's 1995 paper itself was not found free at its publisher, so the page says that it is quoted from a review.

## Lab comparison

The whole range of the lab was rebuilt from exact fractions, 0.9ⁿ = 9ⁿ/10ⁿ: 61 numbers of molecules and three tests. Before the fix, an exact 90.5% was shown as 91%, and rounded values such as 0.122, 86% and 0.0899% had no sign that they are rounded. The Guess named "Undo the record" and "the unitary story", and neither is on the page. After the fix: 0 differences. In the browser every control and hostile slider values (−4, "x") ran at 320 and 1280px without an error.

The last run changed S in 255 places, one at a time; `measurement-problem.test.ts` and `notation-guesses.test.ts` ran (only these two). The tests see 236 (185 of 245 before). Each of the other 19 was then run over 0 to 60 molecules, three tests, 200 fixed random runs each, and canvases from 180 to 1100px in half pixels. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 19 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a sum, product or limit, `<` against `<=` at a limit that this run did not reach, a branch for 0 molecules that gives the same 1, and story names that the type check would catch.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P1 | L:20, 30 | me-02 | [ebf3b88f](https://github.com/alinademi/quantum-computing-central/commit/ebf3b88f5e00d4ee04d90959e6af34fbd1302e88) |
| P2 | L:3, 20 | me-01, me-03 | [ebf3b88f](https://github.com/alinademi/quantum-computing-central/commit/ebf3b88f5e00d4ee04d90959e6af34fbd1302e88) |
| P2 | L:46, 50, 52 | me-05, me-09, me-10: the clash of the three claims, the friend and "improper" were not explained | [ebf3b88f](https://github.com/alinademi/quantum-computing-central/commit/ebf3b88f5e00d4ee04d90959e6af34fbd1302e88) |
| P2 | S:156 to 191 | Exact 90.5% as 91%; rounded values shown as exact | [7b98e92c](https://github.com/alinademi/quantum-computing-central/commit/7b98e92cba387869176f4316ccbc9c464ce5926b) |
| P2 | S:283 | The Guess named controls that are not on the page | [7b98e92c](https://github.com/alinademi/quantum-computing-central/commit/7b98e92cba387869176f4316ccbc9c464ce5926b) |
| P2 | T | 60 changes of the lab were seen by no test, most of them in texts | [7b98e92c](https://github.com/alinademi/quantum-computing-central/commit/7b98e92cba387869176f4316ccbc9c464ce5926b), [ef27f3d4](https://github.com/alinademi/quantum-computing-central/commit/ef27f3d429d6a9ea9a54cec29fba9b6043ac132d) |
| P3 | C:23, 57; L:56 | "Overlap", "Born odds" and "coherent undo" were not explained | [7b98e92c](https://github.com/alinademi/quantum-computing-central/commit/7b98e92cba387869176f4316ccbc9c464ce5926b), [ebf3b88f](https://github.com/alinademi/quantum-computing-central/commit/ebf3b88f5e00d4ee04d90959e6af34fbd1302e88), [3f134647](https://github.com/alinademi/quantum-computing-central/commit/3f134647cfa90b514a832c4226ad0f14d7f859fb) |
| P2 | L:20, 30 | Kid and student level did not say that the pointer of the lab stands in for the machine, and the kid level not what the CNOT does | [35fc3d5f](https://github.com/alinademi/quantum-computing-central/commit/35fc3d5ffafe8a691d691d45be4031e01e0ff4f8) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The answer says that the superposition comes from the start of the qubit. All levels say that quantum mechanics describes atoms, not that a qubit is made of them. The engineer level states three claims that cannot all hold and which one each view gives up, says what Wigner's friend shows and what "improper mixture" means. The lab shows exact percents as they are and "about" beside rounded ones. Kid and student level say what the pointer of the lab stands for.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay. Maudlin 1995 and Wigner 1961 in the original. Which view is right: the page says that this is open.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The audit above rebuilt the lab from exact fractions for 0 to 60 molecules and all three tests, 0 differences.

Open, small (P3): at 3 molecules the readout says "about 86%" and, for the gap to 50%, "about 36.5%". The two are rounded to different places (86.45% and 36.45%).
