# deutsch: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md), was read only after the attack on the math and the lab runs. Nothing that it accepted as math is refuted here.

L = `src/content/stops/deutsch.mdx`, S = `src/lib/sims/deutsch.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| de-01 | One query tells the two constant from the two balanced functions, without error (L3, L31) | Theorem; coherent ideal U_f, target \|−⟩ | PROVEN | All 4 functions with exact fractions | Proof 1 |
| de-02 | A classical answer that is always right needs two queries (L3, L17, L25, L31) | Theorem | PROVEN | All one-query classical plans: each is right on exactly 2 of 4 functions | Proof 2 |
| de-03 | "a random one-query guess is not an exact solution" (L31) | Statement | PROVEN, but weak | It hides that one query gives nothing better than a coin | Proof 2; F2 |
| de-04 | The reading is f(0) ⊕ f(1), not both values (L5, L6, L31) | Theorem | PROVEN | 00 and 11 differ only by a global sign | Proof 1 |
| de-05 | "Because the helper is in \|−⟩, the flip gives the input component a minus sign" (L25) | Derivation | PROVEN; the step was not on the page | Target \|0⟩ or \|1⟩: constant gives 0 always, balanced gives 0 or 1 with 1/2 each. Target \|+⟩: always 0 | Proof 3; F3 |
| de-06 | The 1985 algorithm "could return an inconclusive result" (L33) | History | SOURCE-VERIFIED; the chance was missing | Own run of equation 3.23: right 1/2, "fail" 1/2, for all four functions | Deutsch p. 14; Cleve p. 5; F2 |
| de-07 | The exact version is in Cleve et al. 1998; Tapp independently in 1997 (L33) | History | SOURCE-VERIFIED | The credit to Tapp rests on Cleve et al. alone | Cleve pp. 4 and 5 |
| de-08 | One call and three H gates; no asymptotic gain (L33) | Count | PROVEN | The X that prepares the target was not counted; now said | Proof 1 |
| de-09 | Lab numbers and Guess (S) | Probabilities | PROVEN | See Lab. The text gave the Guess answer away | F1 |

## Proofs

1. U_f\|x⟩\|−⟩ = \|x⟩(\|f(x)⟩ − \|1 ⊕ f(x)⟩)/√2 = (−1)^f(x)\|x⟩\|−⟩. So \|+⟩ becomes ((−1)^f(0)\|0⟩ + (−1)^f(1)\|1⟩)/√2. After H the amplitude of \|z⟩ is ½[(−1)^f(0) + (−1)^(f(1)+z)]. The two terms are equal for z = f(0) ⊕ f(1) and opposite for the other z.
2. Let f be uniform on the four functions. After a call at x, the value at the other input is still 0 or 1 with chance 1/2 each, so the XOR is too. Any answer, also a random one, is right with chance 1/2. If a method were right with chance above 1/2 on all four functions, its average would be above 1/2. A method that is never wrong can never answer after one call, because both answers are possible.
3. With target \|0⟩ the state after the call is Σ_x \|x⟩\|f(x)⟩/√2. For a balanced f the two labels are orthogonal, so the input alone is an equal mixture and H gives 0 or 1 with chance 1/2 each. For a constant f the target factors out and the input gives 0.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. PDF and printed page numbers are equal unless both are given.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | arXiv v1, 1997 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | p. 3 kickback; p. 4 Section 2; p. 5 the circuit, the 1985 algorithm with 1/2 and 1/2, "no classical computation can accomplish", Tapp |
| Deutsch 1985 | https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf#page=14 | author copy | `18b422fdcbfa29098c65ecbe90797883d38ba8b065064b0234cbae0f48c26e43` | PDF p. 14 = printed p. 14, equations 3.21 to 3.23 |
| IBM Quantum Learning, Deutsch | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm | page of that day | `434ef41b67bcb8b3f17a5e566b57afcf891029ba42b5def7cba16da942082520` | same circuit and count |

## Lab

A separate script with its own state vectors read every step title, amplitude and chance from the page in Chromium at 390 px, for all 4 settings: 24 steps, 216 numbers, 0 differences, on the old build and on the new one. 100 shots in each setting gave no impossible result. No console error. There is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of the lab file, one at a time, in a copy: 42 changes, 1 not seen: a < in the Guess line. A second script changed each number in the file by +1 and by −1: 46 changes, 41 seen by the tests, 5 not seen. Every unseen change was then run over these 4 settings and 24 steps, with one-register and all-wire readings and 503 draws each (24144 draws, 0, 1/2 and 1 − 2^−53 among them): none changed a text, number, Guess or draw.

The new test for texts, rows and the Guess fails on the old lab file and passes on the new one. The older tests of the amplitudes pass on both.

## Findings

- F1, P2, L25, S line 10: the text and the example gave the answer of the Guess. New Guess: read the target after the last gate.
- F2, P2, L31, L33: the page did not say that one classical call is no better than a coin, nor that the 1985 algorithm fails with chance 1/2, nor that no classical method can do even that.
- F3, P2, L25: no worked signs, and nothing on a wrong target.
- F4, P2, L17: words that the lab shows were not explained.
- F5, P3: links went to whole papers. "Helper" for the answer wire is now "target", as in the lessons next to it.

Fixed in db2baeeb0ba104f69af28c532c158d99439977ab. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for, in 28f87f7b0f1f46a484330f376e1d85476eced4c8; what did not fit stays in the engineer level.

The strongest attack that failed: every one-query classical plan on all four functions, and the four possible starting targets, to find a better classical play or a circuit that needs no \|−⟩.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| de-10 | One classical call is right with chance exactly 1/2 on a uniform f, for every method | PROVEN | Proof 2 |
| de-11 | With target \|0⟩ a balanced f gives 0 or 1 at random | PROVEN | Proof 3 |
| de-12 | The 1985 algorithm: one call, right with 1/2, else it reports failure | SOURCE-VERIFIED | Deutsch p. 14; Cleve p. 5; own run |
| de-13 | No classical one-call method that is never wrong can ever answer | PROVEN; SOURCE-VERIFIED | Proof 2; Cleve p. 5 |
| de-14 | U_f may need the circuit of f forward and backward; a record of x ends the interference | PROVEN | Lessons oracles and uncomputation |
| de-15 | Guess: the target gives 0 or 1, half each | PROVEN | The target is \|−⟩ at the end (Proof 1) |

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Tapp 1997: no text of his was looked for.

### After the ten lessons were joined

Read again with other eyes; the proofs hold. The student level says that a call is a query. The lab paragraph now says what "Readout" shows. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 36 of the 46 changes inside lists, and ran each one over all settings, 24 steps and 24144 draws (0, 1/2 and 1 − 2^−53 among them). 41 changed a text, number, Guess or draw, and the tests saw all 41. The other 5 changed none. This gives the same counts as the run above.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the chance of one classical call. The 1985 version was read again at its source page.
