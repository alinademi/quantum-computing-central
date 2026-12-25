# quantum-parallelism: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). Its text was read only after the attack on the math and the first run of the lab file.

L = `src/content/stops/quantum-parallelism.mdx`, S = `src/lib/sims/quantum-parallelism.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| qp-01 | One call acts on a superposition; a standard-basis reading gives one pair, not a table (L2, L3) | Theorem | PROVEN; how much one call can tell at most was missing | Searched for a better reading: it exists, see qp-08 | Proofs 1 and 3; F1 |
| qp-02 | Myth: reading the queried register is like classical random sampling (L6, L26) | Theorem | PROVEN | Uneven amplitudes: pairs with \|a_x\|² | Proof 1 |
| qp-03 | "Quantum query advantages use coherent effects such as interference" (L6) | Consequence | PROVEN in this sense: a standard-basis reading right after the call can be copied by a classical sampler | A constant f shows that one call can be enough without interference, but then a classical call is enough too | Proof 1 |
| qp-04 | Kid and student texts: a new wave for each reading; four pairs with chance 1/4 (L16, L24) | Example | PROVEN; "amplitude" and the lab words were not explained for the kid | None found | F3 |
| qp-05 | Holevo: n qubits give at most n bits without shared entanglement; count the output qubit too (L32) | Reported theorem | SOURCE-VERIFIED | Checked the entanglement condition | Manifest |
| qp-06 | Deutsch with \|+⟩ and \|−⟩: H and a reading give f(0) ⊕ f(1); two classical queries needed (L34) | Theorem | PROVEN | All four functions | Proof 4 |
| qp-07 | Deutsch 1985 had an inconclusive outcome; Cleve et al., Section 2, gave the exact version (L34) | History | SOURCE-VERIFIED; the chance 1/2 and the independent work of Tapp were missing | Read PDF p. 5 | F4 |
| qp-08 | Nothing said that a cleverer reading beats sampling at naming the table | Missing condition | The page's own claim stays true, but its limit was not stated | n = 1: chance 3/4 against 1/2 | Proof 3; F1 |
| qp-09 | The link between x and f(x) and its effect on interference (nowhere) | Scope omission | Missing | With target 0 and f(0) ≠ f(1), H gives 1/2 | Proofs 2 and 4; F1 |
| qp-10 | Lab, Guess "1/4" (S) | Probabilities | PROVEN | See Lab | F2 |

## Proofs

1. U_f Σ a_x|x⟩|0⟩ = Σ a_x|x⟩|f(x)⟩ by linearity. The states |x, f(x)⟩ are orthogonal, so the pair (x, f(x)) has chance |a_x|². A classical sampler draws x with these chances and calls f once.
2. Group x by the value of f: Σ_b |w_b⟩|b⟩ with orthogonal |w_b⟩. So the Schmidt rank is the number of values of f on the inputs with a_x ≠ 0.
3. U_f = I ⊗ |+⟩⟨+| + O_f ⊗ |−⟩⟨−|. Split the fixed start state |s⟩ (with any workspace) by the target: |v⟩ = the |+⟩ part, |v_x⟩ = the part of the |−⟩ part with input x. After the call it is |v⟩ + Σ_x (−1)^f(x)|v_x⟩, in a fixed space of dimension at most N + 1. Let Π project on it, and let M_f be the measurement operators. For a uniformly random f the chance to name f is 2^(−N) Σ_f tr(M_f ρ_f) ≤ 2^(−N) Σ_f tr(M_f Π) = 2^(−N) tr Π ≤ (N + 1)/2^N. The Holevo quantity is at most the entropy of the average state, so at most log₂(N + 1). The value is reached: start with equal weight on the target |+⟩ part and on each input, which gives (|0...0⟩ + Σ_x (−1)^f(x)|e_x⟩)/√(N + 1), with e_x the N-bit string with a single 1 at place x. The state 2^(−N/2) Σ_z (−1)^(z·f)|z⟩ belongs to a basis, one for each f, and has squared overlap (N + 1)/2^N with it. A classical call fixes one bit and leaves N − 1 to guess: 2/2^N.
4. Deutsch: (2.2) of Cleve et al. by the kickback; the input is ±|+⟩ or ±|−⟩. With target 0 and f(0) ≠ f(1) the input alone is I/2, and H leaves it so. One classical value leaves the other one open, so the XOR is open.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dewolf-notes | https://arxiv.org/pdf/1907.09415v6#page=28 | v6, 27 August 2026 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF pp. 28 and 29, printed 16 and 17: Section 2.3; PDF p. 140, printed 128: Theorem 3; PDF p. 141, printed 129: the bound d/N |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1#page=5 | v1 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF = printed p. 5: Eqs. (2.2) to (2.5), Deutsch 1985 with chance 1/2, Tapp; p. 4: the problem and the classical limit |
| vandam-1998-interrogation | https://arxiv.org/pdf/quant-ph/9805006v3#page=5 | v3; DOI, title and pages also checked at Crossref | `92fe376287a35ea4b3d6fb612e74f3435ff47a75a2252bc6785f81baf97f352d` | PDF = printed p. 5: Eq. (12); p. 7: Eq. (15), the classical chance 2^(k − N) |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 54 settings, at the last step, with every seventh setting also sampled. Amplitudes agree within 1e-5 (the page shows six digits), odds within the rounding to whole percents, and a real 0 is shown as 0%. There was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 38 changes, 2 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are a comparison at a limit that no chance meets and an absolute value that no menu value needs.

## Findings

- F1, P2, L24, L26, L32: Scope (interference and accessible information). Missing: the link between input and answer, why the target decides if interference is left, and a limit on what one call can tell. "Not a general truth table" stood with no number. Fixed in 845e1c3db71f7d5c0c477178cf9a389445c5e074.
- F2, P2, L24: the text above the lab gave the answer to the Guess. New Guess: the chance that q2 reads 1 for AND. Fixed in 845e1c3db71f7d5c0c477178cf9a389445c5e074.
- F3, P2, L16: "amplitude" and all lab words were unexplained for the kid. Fixed in 845e1c3db71f7d5c0c477178cf9a389445c5e074.
- F4, P3, L34 and `docs/references.md`: the chance 1/2 and Tapp added, links open at the page. Fixed in 845e1c3db71f7d5c0c477178cf9a389445c5e074 and ac77a7b70c826e001252298f4fc7dcad99e671f5.
- F5, P3, tests: the menu keys were not tested. Fixed in e3336b4397471b9375adc8f48087f6ae8b6df299.

The strongest attack that failed: random start states with extra workspace for 1, 2 and 3 input bits, to find more than N + 1 dimensions over all f. The rank was 3, 5 and 9.

## After the ten lessons were joined

"Any number of extra qubits" in place of "workspace". The numbers and the proof are the same. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 54 settings, 108 steps, 864 amplitudes and chances, 216 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 38 changes, 2 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 2 changed a number, a text, the Guess or a draw.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 15 changes, 5 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (12.5% reads 13%), under the heading "ideal probability (rounded)".
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.
- The full proof of the Holevo bound. It is reported from de Wolf's notes; the lesson that proves it is `holevo-bound`.
- The scan of Holevo 1973 was not opened again. Batch 06 read it.

## Changed claims, 2026-12-25, revision 512084a6f69da0ae0738a66d2544f7d71217c93b

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| qp-11 | (x, f(x)) with chance \|a_x\|²; product state only if f is constant where a_x ≠ 0 | PROVEN | Proofs 1 and 2 |
| qp-12 | After one call all states lie in N + 1 dimensions, so at most log₂(N + 1) bits | PROVEN from the Holevo bound | Proof 3 |
| qp-13 | Chance to name the whole table at most (N + 1)/2^N, reached; classical 2/2^N; 3/4 and 1/2, 5/16 and 1/8 | PROVEN; SOURCE-VERIFIED for the circuit | Proof 3; van Dam, Eq. (12) with k = 1 |
| qp-14 | With target 0 and different values, H gives 0 or 1 with equal chance | PROVEN | Proof 4 |
| qp-15 | Deutsch's original gave no answer with chance 1/2; Tapp independently | SOURCE-VERIFIED | Cleve et al., p. 5 |
| qp-16 | Guess: 25% | PROVEN | Only \|11, 1⟩ has answer 1 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: the span of the states after one call, the bound of log₂(N + 1) bits, and the guessing chances for a random f.
