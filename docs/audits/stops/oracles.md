# oracles: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). Its text was read only after the attack on the math and the first run of the lab file.

L = `src/content/stops/oracles.mdx`, S = `src/lib/sims/oracles.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| or-01 | "An assumed black-box unitary that encodes a function, often by XOR ... or by changing phase" (L3) | Definition | PROVEN as a definition; it did not say how x is treated or that a query count is not a gate count | None found | F1 |
| or-02 | Myth: the bit oracle keeps the input and XORs the output, reversible also for many-to-one f (L5, L6) | Theorem | PROVEN | 400 random f with 1 to 3 input bits and 1 to 3 output bits on uneven complex states, error 2e-15 | Proof 1 |
| or-03 | Kid: a second use brings the mark back; signs on "yes" questions; one reading is no list (L16) | Theorem | PROVEN | None found | Proof 1 |
| or-04 | \|110⟩ to \|111⟩; CZ; amplitudes +1/2, +1/2, +1/2, −1/2; XOR by two CNOTs; constant 1 is a global phase (L22) | Examples | PROVEN | All 6 functions, all inputs | Lab |
| or-05 | Target \|−⟩ gives the phase oracle (L22, L28) | Theorem, one output bit | PROVEN; the reverse way and several output bits were missing | Random targets: only \|+⟩ and \|−⟩ avoid a link | Proofs 2 and 3; F1 |
| or-06 | Compute, XOR the answer, reverse; garbage can spoil interference (L28) | Method | PROVEN; SOURCE-VERIFIED | None found | Proof 5; manifest |
| or-07 | Some f need s = Ω(2^n/log n) gates; at most L^(s+1) circuits for L ≥ 2 (L28) | Theorem; fixed finite gate set, bounded size, poly(n) wires | PROVEN | L = 1 breaks the count, and the page excludes it | Proof 4 |
| or-08 | A phase oracle alone cannot tell f from its complement, a controlled one can (L28) | Theorem | PROVEN | None found | Proof 3 |
| or-09 | "Oracle query counts treat the oracle as a primitive; actual construction can be expensive" (L28); nothing on run time, and only a hint at student level (L22) | Limit of the claim | PROVEN, but the Scope item was missing for the student | Read L22 for the cost | F1 |
| or-10 | Lab note "The logical gates XOR the function into the target, preserving the input" on input ++ (S) | Statement about the state | FALSE for a superposition | AND on ++ with target 0: the target alone has purity 5/8, so the two input qubits are no longer in the pure state \|++⟩ | Proof 2; F2 |
| or-11 | Lab numbers, Guess "11" (S) | Truth tables, amplitudes | PROVEN | See Lab | F3 |
| or-12 | Learn more: "Section 3, Eq. (3.4), phase kickback" | Pointer | FALSE: Eq. (3.4) is the state before the oracle; the signs are in Eq. (3.5) | Opened PDF page 7 | F4 |

## Proofs

1. (x, y) to (x, y ⊕ f(x)) twice gives (x, y ⊕ f(x) ⊕ f(x)) = (x, y). So the map permutes the basis states and is its own inverse, for every f and any number of output bits.
2. U_f|x⟩|χ_s⟩ = 2^(−m/2) Σ_y (−1)^(s·y)|x⟩|y ⊕ f(x)⟩. Put y' = y ⊕ f(x), then s·y = s·y' ⊕ s·f(x), so the sign (−1)^(s·f(x)) comes out. For m = 1 and target |u⟩ the output is Σ a_x|x⟩X^f(x)|u⟩. If both values of f occur and X|u⟩ is not a multiple of |u⟩, this has Schmidt rank 2. X|u⟩ is a multiple of |u⟩ only for |+⟩ and |−⟩. The purity of the target is 1 − 2p(1 − p)(1 − |⟨u|X|u⟩|²), with p the chance of f = 1.
3. H on y before and after turns the factor (−1)^(y f(x)), which is Z^f(x) on y, into X^f(x) on y: this is U_f. O_(1⊕f) = −O_f. In a circuit with k uses of O_f and other gates that do not depend on f, the change from f to its complement multiplies the final state by (−1)^k, so all odds stay the same. U_f on |x⟩|0⟩ gives f(x) and tells them apart.
4. The number of circuits with at most s gates is at most 1 + L + ... + L^s ≤ L^(s+1) for L ≥ 2. Each builds at most one of the 2^(2^n) bit oracles. So (s + 1)log₂L ≥ 2^n for the hardest f, and log₂L = O(log n).
5. If C|x, 0, 0⟩ = |x, g(x), f(x)⟩ on basis states, then C, m CNOTs into y and C reversed give |x, 0, 0⟩|y ⊕ f(x)⟩. By linearity this holds for every input state. With t gates replaced by O(1) Toffolis and CNOTs each, this is O(t + m) gates. A helper left in g(x) multiplies the coherence of x and x' by ⟨g(x')|g(x)⟩, which is 0 when they differ.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/query-model-of-computation#query-gates | page of that day | `862e76a41e09b156bce359689374824d7a79ef71d9e95ef4bac713a601275d55` | Section Query gates: U_f for f with m output bits; counting queries ignores the cost of the query gates |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description#phase-query-gates | page of that day | `14e52ce690ad3e55bcbc47ef9f251f8a672ec0d8722189990983d6f47a5b6a69` | Section Phase query gates: Z_f, one workspace qubit in \|−⟩ |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage | page of that day | `16cea4e73a4630ea553b9ddecf9c676f7c1d092da70148b3d35ad57c3fd53459` | (y, 0, x) to (y ⊕ f(x), 0, x), garbage stops interference, O(t) gates |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1#page=7 | v1 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF = printed p. 7: Eqs. (3.4) and (3.5) |
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6#page=29 | v6, 27 August 2026 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 29, printed 17: queries, the phase query, and that a gap in queries does not by itself give a gap in the circuit model |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 90 settings, at the last step, with every seventh setting also sampled. Amplitudes agree within 1e-5 (the page shows six digits), odds within the rounding to whole percents, and a real 0 is shown as 0%. There was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 200 changes, 6 not seen after the last test was made stricter (8 before it). Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the gap to the direct matrix, which is 0 for every right circuit (the matrices are compared in a test of their own), × for ÷ by 1 or −1, a condition that the menu can never split, and a comparison at a limit that no chance meets.

## Findings

- F1, P2, L3, L16, L22, L28: Scope (bit or phase query; oracle access against circuit cost). Missing: how to get a bit oracle from a phase oracle and the condition for it, f with several output bits, why x to f(x) alone fails, and why a query count is no run time. The student read nothing on cost. Fixed in 2d10a649f41fe77975845f25735a02f3317104e7; the output copies in the gate count in c18c460c6646453f0481101ff5df12b1d1bd15f5.
- F2, P2, S: or-10. The note now says what the state shows, for each setting. Fixed in 2d10a649f41fe77975845f25735a02f3317104e7.
- F3, P2, L22: the text above the lab gave the answer to the Guess. New Guess: the chance of 11 right after the phase oracle. Fixed in 2d10a649f41fe77975845f25735a02f3317104e7.
- F4, P3, `docs/references.md`: or-12, now PDF page 7 and Eq. (3.5). Fixed in ac77a7b70c826e001252298f4fc7dcad99e671f5.
- F5, P2, L16: ++, target −, "copy x1", Toffoli, CZ, "Matrix gap" and matrix rows were not explained for the kid. Fixed in 2d10a649f41fe77975845f25735a02f3317104e7 and 845e1c3db71f7d5c0c477178cf9a389445c5e074.
- F6, P3, S: a text that no setting could show was removed, and the tests now use the key of each menu. Fixed in e3336b4397471b9375adc8f48087f6ae8b6df299.

The strongest attack that failed: random complex inputs with random targets, to find a third target state that gives signs with no link. The purity formula in Proof 2 held to 2e-15.

## After the ten lessons were joined

Helpers "keep a record", not a trace; "polynomially many helpers" in place of "workspace"; the kid level names the oracle, "Bit flip" and "Phase flip" as in the menu; the student level says what CZ does here and what a global phase is. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 90 settings, 215 steps, 1380 amplitudes and chances, 450 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 200 changes, 6 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 6 changed a number, a text, the Guess or a draw.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 56 changes, 6 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (12.5% reads 13%), under the heading "ideal probability (rounded)".
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 512084a6f69da0ae0738a66d2544f7d71217c93b

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| or-13 | U_f for m output bits; the signs (−1)^(s·f(x)) | PROVEN | Proofs 1 and 2 |
| or-14 | Any other target gets linked to inputs with different values | PROVEN | Proof 2 |
| or-15 | Bit oracle = H on y, controlled phase oracle, H on y; impossible without a control | PROVEN | Proof 3; a test with an uneven complex input |
| or-16 | O(t + m) gates from a classical circuit with t gates | PROVEN; SOURCE-VERIFIED for O(t) | Proof 5 |
| or-17 | A query bound holds for black-box use; it does not apply to an algorithm that looks inside the circuit; a gap in queries does not by itself give a gap in run time | PROVEN as a statement on the model; SOURCE-VERIFIED | de Wolf, printed p. 17 |
| or-18 | Guess: 25% | PROVEN | (−1/2)² = 1/4 |
| or-19 | Lab notes for target 0: the value, "not linked" for a constant f, "entangled" for the other four functions on ++ | PROVEN | Proof 2; the test computes the purity from the state |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 90 settings of the lab, the controlled phase oracle, and the gate counts.
