# bernstein-vazirani: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md), was read only after the attack on the math and the lab runs. Nothing that it accepted as math is refuted here.

L = `src/content/stops/bernstein-vazirani.mdx`, S = `src/lib/sims/bernstein-vazirani.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| bv-01 | One query finds s if f(x) = s·x (L3, L25, L31) | Theorem; coherent ideal oracle | PROVEN | All s for n ≤ 6 | Proof 1 |
| bv-02 | Classical exact recovery needs n queries (L23, L33) | Theorem | PROVEN | Best average success with k queries is exactly 2^(k−n) for n ≤ 3 | Proof 2 |
| bv-03 | Average success at most 2^(k−n), so k ≥ n for worst-case success above 1/2 (L33) | Theorem, randomized, worst-case count | PROVEN | The bound is met with equality | Proof 2 |
| bv-04 | For s = 101, x = 110 gives 1 (L23) | Worked value | PROVEN | One shared 1 | Direct |
| bv-05 | The oracle is a product of CNOTs; a query is not one gate (L6, L31) | Construction | PROVEN | For 000 there is no gate | CNOT adds x_j to the target |
| bv-06 | "a first example of Fourier sampling" (L17) | Statement | Imprecise | The problem here gives 1 against n only. The big gap belongs to the recursive problem | F2 |
| bv-07 | The 1997 paper has the problem, Cleve et al. the one-query circuit (L31) | History | SOURCE-VERIFIED; the two calls of 1997 were missing | Read steps 2 and 4 of the routine | B&V p. 47; Cleve p. 7; F2 |
| bv-08 | "single exact phase-oracle experiment" (L2) | Wording | Imprecise | It is a query, not an experiment | F5 |
| bv-09 | Lab numbers and Guess (S) | Probabilities | PROVEN | See Lab. The text gave the Guess answer away | F1 |

## Proofs

1. H^⊗n\|s⟩ = 2^(−n/2) Σ_x (−1)^(s·x)\|x⟩, which is the state after the call, and H² = I. A fixed bit b adds only the sign (−1)^b. For any f the last layer gives t the amplitude (1/N) Σ_x (−1)^(f(x) + t·x) = 1 − 2d_t/N, where d_t counts the inputs with f(x) ≠ t·x.
2. Fix the random choices. With k ≤ n queries there are at most 2^k lists of answers, each with one output, so at most 2^k of the 2^n secrets are found. The average over the choices gives 2^(k−n). The worst case is not better than the average. For k = n − 1 this is 1/2. The n unit strings give the n bits.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. PDF and printed page numbers are equal unless both are given.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| bernstein-1997-complexity | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf#page=47 | author copy | `8a0521426e01f0ab064729afeb36336fafc862f97c6243866fc462028cbed57b` | PDF p. 47: Theorem 8.4.2, two calls, parity problem; p. 48: n classical calls, recursive Fourier sampling; p. 49 Theorem 8.4.3 |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | arXiv v1, 1997 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | p. 7: f = a·x ⊕ b, one call, two calls in the version of Bernstein and Vazirani |
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6 | arXiv v6 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 31 (printed 19), Section 2.4.2: recursive version, n^Ω(log n) |

## Lab

A separate script with its own state vectors read every step title, amplitude and chance from the page in Chromium at 390 px, for all 8 settings: 84 steps, 3128 numbers, 0 differences, on the old build and on the new one. 100 shots in each setting gave no impossible result. No console error. There is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of the lab file, one at a time, in a copy: 37 changes, 2 not seen: a < and an absolute value in the Guess line. A second script changed each number in the file by +1 and by −1: 28 changes, 21 seen by the tests, 7 not seen. Every unseen change was then run over these 8 settings and 84 steps, with one-register and all-wire readings and 503 draws each (84504 draws, 0, 1/2 and 1 − 2^−53 among them): none changed a text, number, Guess or draw.

The new test for texts, rows and the Guess fails on the old lab file and passes on the new one. The older tests of the amplitudes pass on both.

## Findings

- F1, P2, L25, S: the text gave the answer of the Guess. New Guess: read before the last H gates.
- F2, P2, L17, L31: nothing on the two calls of 1997, on the gap being only 1 against n, or on the recursive problem.
- F3, P2, L31: nothing on f = s·x ⊕ b or on an f of another form.
- F4, P2, L25, L17: no worked signs for students, and lab words without an explanation.
- F5, P3, L2: "experiment" is now "query".

Fixed in 966f06b38a3f7b736d8309150d0f15cb4a0c3ff2. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for, in 6199cb12eed1bb9eb62d31075df01715d6c868c1; what did not fit stays in the engineer level.

The strongest attack that failed: the best classical play for n ≤ 3, and 400 random functions, to beat 2^(k−n) or to break the formula for other f.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| bv-10 | f = s·x ⊕ b: s is read, b stays hidden | PROVEN | Proof 1 |
| bv-11 | Any f: P(t) = (1 − 2d_t/N)²; one wrong input of four gives s with 1/4 | PROVEN | Proof 1 |
| bv-12 | The 1997 routine calls f twice | SOURCE-VERIFIED | B&V p. 47; Cleve p. 7 |
| bv-13 | Recursive Fourier sampling: polynomial quantum time, n^Ω(log n) classical queries with small error | SOURCE-VERIFIED | B&V pp. 48 and 49; de Wolf p. 31 |
| bv-14 | s = 11 gives \|−⟩\|−⟩, then \|11⟩ | PROVEN | Direct |
| bv-15 | Guess: 1 of 8 runs | PROVEN | The oracle changes signs only |

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- With an unknown b, a classical method needs one more query to learn b too. This is not on the page.

### After the ten lessons were joined

Checked again with another script: the chance (1 − 2d/N)² for every string t and the same 876 functions as in deutsch-jozsa. No difference. The lab paragraph now says what "Readout" shows. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 20 of the 28 changes inside lists, and ran each one over all settings, 84 steps and 84504 draws (0, 1/2 and 1 − 2^−53 among them). 21 changed a text, number, Guess or draw, and the tests saw all 21. The other 7 changed none. This gives the same counts as the run above.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the chance of every reading for any f, and the classical bound for adaptive and random methods.
