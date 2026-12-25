# deutsch-jozsa: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md), was read only after the attack on the math and the lab runs. Nothing that it accepted as math is refuted here.

L = `src/content/stops/deutsch-jozsa.mdx`, S = `src/lib/sims/deutsch-jozsa.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dj-01 | One quantum query decides under the promise, n ≥ 1 (L3, L25, L31) | Theorem; coherent ideal oracle | PROVEN | All 276 functions with n ≤ 3, exact fractions | Proof 1 |
| dj-02 | 2^(n−1) + 1 classical queries for an exact deterministic answer (L3, L17, L25, L33) | Theorem, worst case | PROVEN | Exact game values for N = 2, 4, ..., 64: 2, 3, 5, 9, 17, 33 | Proof 2 |
| dj-03 | k random queries have error at most 2^(1−k) (L33); three give at most 1/4 (L25) | Theorem; answer "balanced" when both values appear | PROVEN | N = 8, k = 2, 3, 4: 1/2, 1/4, 1/8 with repeats; 3/7, 1/7, 1/35 without | Proof 3 |
| dj-04 | No exponential gap over randomized methods (L5, L6) | Statement | PROVEN | Error 2^(1−k) does not depend on n | Proof 3 |
| dj-05 | At z = 0 the amplitude is 1 − 2w/N (L31) | Theorem, any f | PROVEN | 1 only for constant, 0 only for balanced f | Proof 1 |
| dj-06 | With a broken promise the result "no longer settles the question" (L17, L31) | Statement | PROVEN, but not what a reading does prove | One reading always excludes one of the two properties | Proof 1; F3 |
| dj-07 | O(n) more gates (L33) | Count | PROVEN | 2n + 1 H gates and one X | Count in the circuit |
| dj-08 | Cleve et al. 1998 gave the one-query version (L33) | History | SOURCE-VERIFIED | The count of the 1992 algorithm (two) and its authors were missing | Cleve pp. 6 and 7; de Wolf p. 31; F1 |
| dj-09 | Lab numbers and Guess (S) | Probabilities | PROVEN | See Lab | F5 |

## Proofs

1. H on each input qubit after the signs gives \|z⟩ the amplitude (1/N) Σ_x (−1)^(f(x) + x·z). For z = 0^n this is ((N − w) − w)/N = 1 − 2w/N. Its square is 1 only for w = 0 or N, and 0 only for w = N/2. So the reading 0^n proves "not balanced", and any other reading proves "not constant", also without the promise.
2. After the same value at N/2 or fewer inputs, the constant function fits, and so does the balanced one that has the other value on N/2 of the inputs not seen. A method that is never wrong cannot stop there, whatever its random choices. After N/2 + 1 different inputs, equal values prove "constant", and two values prove "balanced".
3. For a constant f only one value appears. For a balanced f, k independent uniform inputs all give the same value with chance 2·2^(−k). Without repeats the chance is 2·C(N/2, k)/C(N, k), a product of factors (N/2 − j)/(N − j) ≤ 1/2, smaller for k ≥ 2. For k = 11 the error is at most 1/1024.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. PDF and printed page numbers are equal unless both are given.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | arXiv v1, 1997 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | p. 6 Section 3: 2^(n−1) + 1, one evaluation; p. 7: Deutsch and Jozsa used two |
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6 | arXiv v6 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 30 (printed 18) the problem; p. 31 (19): two queries in the original, two random queries |
| IBM Quantum Learning, Deutsch-Jozsa | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm | page of that day | `4b50c9b4ba6ceae7306a84e9fb02b37e8d0a0b1ff085d13d3e3549671326e1b2` | same circuit and classical counts |

## Lab

A separate script with its own state vectors read every step title, amplitude and chance from the page in Chromium at 390 px, for all 15 settings: 150 steps, 7085 numbers, 0 differences, on the old build and on the new one. 100 shots in each setting gave no impossible result. No console error. There is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of the lab file, one at a time, in a copy: 66 changes, 3 not seen: a < and a / in the Guess line, and the function name in the line that finds the Guess answer (any unknown name means "only zero marked" in this lab). A second script changed each number in the file by +1 and by −1: 54 changes, 45 seen by the tests, 9 not seen. Every unseen change was then run over these 15 settings and 150 steps, with one-register and all-wire readings and 503 draws each (150900 draws, 0, 1/2 and 1 − 2^−53 among them): none changed a text, number, Guess or draw.

The new test for texts, rows and the Guess fails on the old lab file and passes on the new one. The older tests of the amplitudes pass on both.

## Findings

- F1, P2, L33: the page did not say that the 1992 algorithm called the oracle twice, and did not name its authors.
- F2, P2, L25: N/2 + 1 and the error formula had no reason, and the decision rule for random queries was missing for students.
- F3, P2, L31: nothing said what one reading proves without the promise. The chance (1 − 2w/N)² was not written.
- F4, P2, L17: the function names and rows of the lab were not explained.
- F5, P3, S: the Guess reason did not name the controls. A fourth choice, 1/8, was added.

Fixed in 995f0a161d055a31bdedadd910b9758e1b893b80. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for, in 3617b17a72309cb2e899e0ac572c3dfb16ef211e; what did not fit stays in the engineer level.

The strongest attack that failed: all functions up to 3 bits, and the best deterministic play up to 64 inputs, to beat N/2 + 1.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| dj-10 | Every method that is never wrong, also a random one, needs N/2 + 1 queries for a constant f | PROVEN | Proof 2 |
| dj-11 | Without repeats the error is 2·C(N/2, k)/C(N, k), smaller for k ≥ 2 | PROVEN | Proof 3 |
| dj-12 | Without the promise 0^n proves "not balanced", another reading "not constant" | PROVEN | Proof 1 |
| dj-13 | 11 random queries err less than once in 1000 times | PROVEN | 2^(−10) = 1/1024 |
| dj-14 | The 1992 algorithm called the oracle twice | SOURCE-VERIFIED | Cleve p. 7; de Wolf p. 31 |
| dj-15 | A single 1 among four inputs: 00 has chance 1/4 | PROVEN | (1 − 2/4)² |

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The body of Deutsch and Jozsa 1992: the only copies found are on course sites, so this audit did not use them. The earlier audit read one and also reports two calls.

### After the ten lessons were joined

Checked again with another script, exact fractions: (1 − 2w/N)² and the general sum for 876 functions with 1 to 5 bits (all of them up to 3 bits), and 2·C(N/2, k)/C(N, k) by listing every choice of k inputs up to N = 16. No difference. The lab paragraph now says what "Readout" shows. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 28 of the 54 changes inside lists, and ran each one over all settings, 150 steps and 150900 draws (0, 1/2 and 1 − 2^−53 among them). 45 changed a text, number, Guess or draw, and the tests saw all 45. The other 9 changed none. This gives the same counts as the run above.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the bound N/2 + 1 for random methods with zero error, and the error with and without repeated inputs.
