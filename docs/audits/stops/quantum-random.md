# quantum-random: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers refer to `src/content/stops/quantum-random.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below, and the notes [quantum-random-591](quantum-random-591.md) and [quantum-random-595](quantum-random-595.md).

**Verdict:** one false statement (P2): it named two ways to certify quantum randomness as the only ones. One P2 in the tests and seven P3. All fixed on the issue branch.

**Scope (curriculum):** ideal Born-rule random bits from |+⟩, compared with pseudo-random numbers. Both are present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| qr-01 | Measuring \|+⟩ gives each bit with probability 1/2; a repeat on the same qubit gives the same bit (3, 19, 29, 41-47) | Ideal qubit, Born rule | PROVEN | none broke | P1; Watrous p. 23 | none |
| qr-02 | n independently prepared, isolated qubits: each n-bit string has probability 2^−n (29, 47) | Product state | PROVEN | Correlated copies such as a Bell pair break it; the text requires independence | P1 | none |
| qr-03 | Standard quantum theory gives only the odds for one result (3, 19, 21, 29) | Standard theory | SOURCE-VERIFIED | none broke | de Wolf 1.2.2 (measurement ledger); Jennewein sec. I | none |
| qr-04 | "Some views add hidden detail, but the odds stay the same"; "deterministic interpretations give the same odds" (21, 55) | Needs the usual random start (quantum equilibrium) | FALSE without the condition | A Bohmian start not spread as \|ψ\|² gives other odds | Goldstein, SEP sec. 9: the results agree "provided that" the configurations have that distribution | F4 |
| qr-05 | A tossed coin is predictable from the exact throw (21) | Classical mechanics | SOURCE-VERIFIED | none broke | Jennewein sec. I: classical systems are deterministic in principle | none |
| qr-06 | Same seed, same list; the seed alone lets you predict every bit (3, 6, 17, 31) | Deterministic, no reseeding | PROVEN with the rule known | Line 17 dropped the rule: a seed without the rule predicts nothing. Line 6 has both | P2 | F5 |
| qr-07 | Bits alone cannot prove their source (3, 6, 33, 55) | Any finite string | PROVEN; SOURCE-VERIFIED | A test that accepts some string also accepts a program that prints it | P3; Ma and others, p. 2 | none |
| qr-08 | A weak program with few seeds can be caught by trying each seed (33, 55) | Known rule and seed set; "caught" is statistical | PROVEN | A fair source can match by chance, at most 100/2³² for 100 seeds and 32 bits | P3 | none |
| qr-09 | The generator, its constants, output bit and full period 2³¹ (49-55) | X in 0..2³¹−1 | PROVEN | Exact integers: 2³⁰ steps add 2³⁰, 2³¹ steps are the identity | P2 | none |
| qr-10 | The C standard's sample rand() uses the same multiplier and increment, with another modulus and output (55) | C11 draft | SOURCE-VERIFIED | none broke; no link was given | N1570 7.22.2.2, PDF p. 365 | F6 |
| qr-11 | Finite memory and a fixed rule: the generator eventually cycles (55) | Deterministic, no input | PROVEN | A tail before the cycle is possible; "eventually" covers it | Pigeonhole: some state returns, then all later states repeat | none |
| qr-12 | "Certifying quantum randomness needs either a trusted physical entropy model plus extraction, or a Bell-based device test" (55) | Stated as a complete list | FALSE | Brakerski and others certify a single untrusted device with no Bell test, if it cannot break learning with errors. Another route assumes a bounded dimension. This site's own certified-randomness lesson teaches a third route | Brakerski p. 1, 3; Herrero-Collantes p. 33; Ma p. 1 (three categories) | F1 |
| qr-13 | One photon, balanced beam splitter, two detectors (57) | Ideal picture | SOURCE-VERIFIED | Jennewein used weak LED light and a toggle between detectors; the page describes the basic scheme and names no paper | Herrero-Collantes p. 15, 16; Jennewein sec. II, III | none |
| qr-14 | "Unequal efficiencies, dead time and dark counts add bias and correlations, so raw bits go through an extractor" (57) | Real devices | FALSE as an always statement | Equal dark counts pull the bias toward zero: their fault is that no photon made them. Jennewein tuned the detectors | Herrero-Collantes p. 16 | F7 |
| qr-15 | Bell tests can certify new randomness from untrusted devices under the listed assumptions; a sufficient model with independent rounds (57) | Existence, classical side information | PROVEN in the earlier audit, not reopened | Checked against Bierhorst p. 2, 3: settings independent, separated stations, classical side information. No clash | [batch-03](../batch-03.md), section on finite-block certification | none |
| qr-16 | The Web Cryptography standard recommends a cryptographic generator seeded from good entropy (59) | A "should" note | SOURCE-VERIFIED | The link opened one part below the sentence | Section 10.1 | F8 |
| qr-17 | Lab: ones, matches, usual range, seed, sentences (35, 59, 63-70) | Classical demo; browser draws at odds 1/2 | PROVEN against own numbers | See Lab | Lab | F2 |
| qr-18 | Guess: all 32 bits match for the same seed; about half for the browser row (64) | Mean, not a promise | PROVEN | 32 × 1/2 = 16 | P2 | none |

## Proofs

**P1.** H\|0⟩ = (\|0⟩ + \|1⟩)/√2 and \|1/√2\|² = 1/2. The product of n such states has 2ⁿ amplitudes 2^(−n/2), so each string has probability 2^−n. The state after result b is \|b⟩, which gives b again.

**P2.** f(x) = ax + c mod m has no other input, so the seed and f fix all bits. By repeated squaring with exact integers, f applied 2³⁰ times is x + 2³⁰ and f applied 2³¹ times is x (mod 2³¹). So every cycle length divides 2³¹ and does not divide 2³⁰: it is 2³¹. The shift by 2³⁰ flips the top bit, so the output bits have the same period.

**P3.** Fix any rule that accepts a string s as quantum. The program "print s" gives s, so acceptance does not certify the source. A fair source matches one given 32-bit list with probability 2^−32, so any of 100 lists with at most 100/2³².

## Lab

All 100 seeds at 32, 64, 96 and 128 bits were driven in Chromium: the count of ones in the text agrees with exact integer arithmetic for all 400. The usual ranges 11 to 21, 24 to 40, 39 to 57 and 53 to 75 hold with probability 0.950, 0.967, 0.948 and 0.958 (exact binomial sums). Generate again gave all bits the same for the seeded row each time. The browser draw is k/2³² and the bit is 1 for k below 2³¹, so the odds are 1/2 with no rounding error. At 128 bits the button stops and says so. No console error. The new build gave the same.

Nine wrong sims were planted; the old tests caught all nine. The sentences under the lab had no unit test.

A script then changed each condition, comparison, + - * / and text of the sim, one at a time, and ran the unit tests. After the first repair 11 of 36 changes passed. Among them: a seeded row that changed was still called "all the same", and the upper end of the usual range was not checked. New tests are in b5410d534fd1e0d81350aa9aeed04f2495f06819, with values worked out by hand. The Guess texts have tests since 3a9cec6c2054f8bc51f93b9326360b1315e9911c. In the final run of the wider script (also index, function call, order of two arguments) 7 of 51 changes pass: six swaps where the order cannot matter (a product, a minimum, a maximum, a count of equal bits) and the unused branch of the Guess key.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 55 | qr-12. The earlier audit's row for this line does not discuss other routes. | 50cb2bb8ba0d856611f7ef133633abd018493d02: "there are several routes", with two more, each linked at the page. |
| F2 | P2 | `QuantumCoins.astro` | Rows swapped or matches counted as misses in the sentence would pass all unit tests. | 366841825c72581fac266c1c71540467516b4f8f: the sentences moved to the sim, word for word; tests with an exact list for seed 42. Seven planted wrong versions fail. b5410d534fd1e0d81350aa9aeed04f2495f06819: the gaps a script found, see Lab. |
| F3 | P3 | line 23 | "Classical generators", "hidden state" and "exposed seed" are not explained at the kid level. | 8e894b0714e69fda48fe52a2678ad918bc0b68df: plain words. |
| F4 | P3 | lines 21, 55 | qr-04. | f805e53ba684c4ebff2dbcc8da94234f87cc1941: the condition and a link. |
| F5 | P3 | lines 17, 31 | qr-06; also "Its bits look fair" for every generator. | 8e894b0714e69fda48fe52a2678ad918bc0b68df |
| F6 | P3 | line 55 | qr-10: no link. | 8e894b0714e69fda48fe52a2678ad918bc0b68df |
| F7 | P3 | line 57 | qr-14. | 8e894b0714e69fda48fe52a2678ad918bc0b68df |
| F8 | P3 | line 59 | qr-16. | 8e894b0714e69fda48fe52a2678ad918bc0b68df |

## Changed claims, 2026-12-25, revision f805e53ba684c4ebff2dbcc8da94234f87cc1941

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qr-12b | Certifying always rests on assumptions; routes: trusted entropy model with extraction, Bell test, bounded dimension, limited computing power (line 55) | SOURCE-VERIFIED | Herrero-Collantes p. 33: "we still do not trust the device but suppose we work with a quantum system with a bounded dimension". Brakerski p. 1: "a single polynomial time bounded quantum device" and "certifiable randomness", from the hardness of learning with errors; p. 3 names prior work as Bell-based. The list says "several" and "others", not "all" |
| qr-14b | Unequal efficiencies and dead time can add bias and correlations; a dark count is a click with no photon; raw bits usually go through an extractor (line 57) | SOURCE-VERIFIED | Herrero-Collantes p. 16: dead time "can generate anticorrelation of neighbouring bits", efficiencies "can introduce some bias", dark counts are "occasional clicks when there are no photons", unbiasing is "another popular method" |
| qr-04b | Bohmian mechanics gives the same odds if its hidden positions start out spread as \|amplitude\|² (lines 21, 55) | SOURCE-VERIFIED | Goldstein, sec. 9, quoted in qr-04 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| jennewein-2000-random | https://arxiv.org/pdf/quant-ph/9912118 (v1) | `f52ea94663b473a91f9aa56aafbd51a12cf8fbe6ed580e42e78aa8a5d3e90997` | sections I to IV |
| bierhorst-2018-random | https://arxiv.org/pdf/1803.06219 (v1) | `b6511a41a6b35b53eba6581a9bb0ce5a64b170681d056081e2666e03b232033e` | p. 1 to 3: assumptions and result |
| herrero-2017-qrng | https://arxiv.org/pdf/1604.03304v2 | `003837ec1ea7c5f4981df75d0ee5736213aa05259bd4932a151fef1abdb9778a` | p. 8, 9 (extraction, entropy), 15, 16 (path branching), 33 (bounded dimension) |
| brakerski-2021-quantumness | https://arxiv.org/pdf/1804.00640v4 | `435aaf145f97bb2ad588c4219ddff39124c4d77857de74817c29088625db0124` | p. 1, 3 |
| ma-2016-qrng | https://arxiv.org/pdf/1510.08957 (v2) | `9a30e9621d463512b139302928cdd163ae6759ebac181046eb571b2a4dee6963` | p. 1, 2: three categories; no test of outputs is enough |
| wg14-2011-n1570 | https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf | `208969fec021e4f4ce87a1873765298c73e7bbb5209b1c5868967c7adfc8492e` | PDF p. 365, section 7.22.2.2, paragraph 5 |
| w3c-2017-webcrypto | https://www.w3.org/TR/2017/REC-WebCryptoAPI-20170126/ | `55f2fc292f774c7dd0cb84e80daafd110f9109a793b555dda8a3882281bc4d86` | section 10.1, note; anchor Crypto-description |
| goldstein-2025-bohm | https://plato.stanford.edu/entries/qm-bohm/ | `f1465138a4fc510d93667132d5e58db8a06491ccd3b2fbcb9435a8ff43adb0a4` | section 9, anchor QuanRand; revision of 20 September 2025 |

Errata: a web search on 2026-12-25 for a correction to Brakerski and others and to Herrero-Collantes and Garcia-Escartin found none; the publisher pages were not opened. The arXiv comment of the second says that version 2 corrects errors; version 2 was read.

## Not checked

- Native screen readers (#587).
- The proof of Brakerski and others: only what the paper states is reported.
- How each browser fills getRandomValues. The page says its state is hidden.
- The 2017 supplement of Bierhorst and others: the claim that uses it is unchanged and audited in batch-03.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 9ab0f72ca12bda7f2e28768a8607c38fa7465529.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Scope items missing by name: \|+⟩, ideal, Born rule and pseudo-random at the kid level; \|+⟩ and Born rule at the student level. |
| P2 | Engineer level: the tensor power, LCG, entropy, extraction, Bell test and conditional no-signaling had no meaning on the page. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qr-01b | The state after the gate is \|+⟩; by the Born rule 0 and 1 have equal chances on an ideal qubit (kid, student) | PROVEN | \|1/√2\|² = 1/2 |
| qr-12c | Entropy: how unpredictable the raw bits are. Extraction: a step that turns them into fewer, nearly uniform bits (engineer) | SOURCE-VERIFIED | Herrero-Collantes p. 8 and Fig. 1 (extraction gives a shorter, uniform sequence), p. 9 (entropy measures how unexpected a value is) |
| qr-15b | Conditional no-signaling: given the side information, the setting of one device does not change the odds of the answer of the other (engineer) | Definition | the lesson di-randomness |

Read once more. Fixed in bcef12eaebe92fa5a1f2e2146534b7c772a58ecb.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P3 | Guess: "the readout says all 32 bits of the weak LCG match last time" | FALSE after more bits are added | The readout names the number of bits in the row, which can be more than 32. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qr-18b | Guess: the readout says all the bits of the weak LCG match last time | PROVEN; tested | the same seed gives the same list, whatever its length |

The cited page of every source row above was opened again on 2026-12-25. Corrected: qr-12c. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The page was compared with its source pages, and the formulas were derived again by hand. Errors were planted in the lab code to see if its tests fail.
