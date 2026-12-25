# quantum-arithmetic: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). It was read only after the attack on the math and the first run of the lab.

L = `src/content/stops/quantum-arithmetic.mdx`, S = `src/lib/sims/quantum-arithmetic.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| qa-01 | Myth and L18: two numbers cannot be replaced by their sum alone (L5, L6, L18) | Theorem | PROVEN | 3 + 1 = 2 + 2 | A map with two equal outputs has no inverse |
| qa-02 | "keeps A and changes B into B+A, so subtracting A undoes it" (L24) | Theorem | PROVEN with room for the sum or modulo 2^m; the student level did not say this | 3 + 3 does not fit in two bits | Proof 1; F2 |
| qa-03 | \|a,b⟩ to \|a,(b+a) mod 2^m⟩, inverse subtracts a (L30) | Theorem, two different registers | PROVEN | The same register twice: 0 and 2^(m−1) both go to 0 | Proof 1 |
| qa-04 | A three-bit accumulator never overflows for two-bit numbers (L30) | Bound | PROVEN | Largest sum 3 + 3 = 6 < 8 | Arithmetic |
| qa-05 | Comparator with three cases that exclude each other (L24, L30) | Theorem, n = 2 | PROVEN; false flag at equality checked | All 32 inputs, also a = b and flag 1 | Proof 4 |
| qa-06 | Cuccaro: forward and backward sweep, MAJ and UMA, one helper (L24, L30) | Construction | PROVEN; what the two gates do was not on the page | n = 1 to 5, all inputs and both values of z | Proof 2; F1 |
| qa-07 | Vedral, Barenco and Ekert, "section II.A", a linear number of helpers (L30) | Source pointer | FALSE pointer: II is "Basic concepts". The adder is in III.A, p. 3 | Opened the paper | F3 |
| qa-08 | Fourier adder with exact rotations, no carry helpers (L24, L30) | Theorem | PROVEN | All a, b for m = 1 to 4 and n up to m, error 6e-15 | Proof 3 |
| qa-09 | Example: 01 with 010, 11 with 100, each amplitude 1/√2 (L24, L30) | Worked value | PROVEN | Own state vector | Linearity |
| qa-10 | What each adder costs (nowhere, but the Scope is to build them) | Omission | Missing | | Proof 2, 3; F1 |
| qa-11 | Lab numbers and Guess (S) | Amplitudes, chances | PROVEN | See Lab. The Guess answer, 100 for 11 + 01, was in the text above it | F4 |

## Proofs

1. For fixed a, b to (a + b) mod 2^m is a bijection with inverse b − a mod 2^m. Two's complement with m bits stands for the same residues, so the map is the same if a and b both have m bits. An a with n < m bits must first get its sign bit repeated: without this its value is off by 2^n when it is negative, and 2^n is not 0 modulo 2^m. Checked on all inputs for n = 1 to 5 and m = n to 7.
2. MAJ: a ⊕ (c ⊕ a)(b ⊕ a) differs from a only if b and c both differ from a, and then b = c is the majority. If one of them equals a, a is the majority. By induction the wire of a_i holds c_(i+1), and the copy gives z ⊕ c_n. UMA: the same Toffoli restores a_i, the CNOT from a_i restores c_i, and the last CNOT gives b_i ⊕ a_i ⊕ c_i. Then the wire of c_i, which is a_(i−1) after its MAJ, is ready for the next UMA. Each MAJ and UMA has 2 CNOTs and 1 Toffoli: 2n Toffolis and 4n + 1 CNOTs. The improved circuit of the paper (Fig. 5) was written again from its text: right on all inputs for n = 4 and 5, and for n = 4, 5, 6, 8, 12 it has 2n − 1 Toffolis, 5n − 3 CNOTs, 2n − 4 X gates, and 2n + 4 layers when X gates are not counted, as the paper says. In the circuit of Vedral and others the first carry step has 1 Toffoli and each other one 2, so n steps up and n − 1 back give (2n − 1) + (2n − 3) = 4n − 4 Toffolis for n ≥ 2, with n − 1 helpers. Checked on all inputs for n = 1 to 5.
3. F\|b⟩ has the phase e^(2πi by/2^m) at y. Times e^(2πi ay/2^m) this is the phase of a + b, and it depends on a + b modulo 2^m only. With a = Σ a_i 2^i and y = Σ y_j 2^j the phase is a product over pairs (i, j), and it is 1 if i + j ≥ m. The pairs left: Σ_(i<n) (m − i) = nm − n(n−1)/2. The usual QFT circuit has one H for each wire and one controlled phase for each pair of wires. If a is known, all factors for one y_j join to one phase.
4. Two bits: a < b if the high bits are 0, 1, or if they are equal and the low bits are 0, 1. The three cases exclude each other, so three flips never cancel. For n bits: flipping every bit gives 2^n − 1 − a, and 2^n − 1 − a + b ≥ 2^n is the same as b − a ≥ 1. For a = b the sum is 2^n − 1 and there is no carry. Checked on all inputs for n = 1 to 5, with both flag values: 2n Toffolis.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cuccaro-2004-adder | https://arxiv.org/pdf/quant-ph/0410184v1#page=2 | v1 | `a13d655d7dd8f605374458f750fd2d8f98fa3253ec03bf76b151f7d81d43d9c0` | PDF = printed pages. pp. 2, 3: carry rule, MAJ, UMA, adder with one helper. p. 4 Fig. 5, p. 5: gate counts and depth ("Assuming n ≥ 2", code valid for n ≥ 4). p. 7: comparator from the high bit |
| draper-2000-adder | https://arxiv.org/pdf/quant-ph/0008033v1#page=6 | v1 | `2b0e72264668beae4206158af9cff3a98ba795bc8a2c44f5efd6084164673e25` | PDF = printed. p. 4 transform with positive sign, p. 6 Section 5: the phases, and that a known addend needs no control bits |
| vedral-1996-arithmetic | https://arxiv.org/pdf/quant-ph/9511018v1#page=3 | v1 | `9eb976615500de3f40df7125bf3a4be73438e9aabbcb97fea9456acb39f615a1` | PDF p. 3, Section III.A, plain adder: temporary register of n − 1 qubits for the carries, undone. The page writes the carry as "ai AND bi AND ci−1"; the gate in Fig. 3 gives the majority |

Gidney, [arXiv 1709.06648v3](https://arxiv.org/abs/1709.06648v3), "Halving the cost of quantum addition", was opened too (SHA-256 `26cc5c81171026f61b4f994df92d1390e4a51986dd01779689fc69745d616e22`). It lowers the T count by measuring helpers. The lesson makes no claim about T counts or about the best adder, so it is not cited.

## Lab

A separate script with its own state vectors read each gate from the step titles of the page in Chromium: all 96 settings, 1296 steps, 52224 amplitudes and chances, no difference above 2e-6 (the page shows six digits), and a real 0 is the only thing shown as 0%. No console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy: 178 changes. At first 50 were not seen; new tests compare every row, title, note and menu entry with typed values. Now 19 are left. Each was run over all 96 settings with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, numbers compared to 1e-9 and every text compared: none changed a text, a number, a draw or the Guess.

## Findings

- F1, P2, L24, L30: the Scope is to build adders and comparators, but the page only named MAJ, UMA, "carry sweep" and the phases. The carry rule, both gates, a comparator for any length, a worked sum and the gate and helper counts are now on the page.
- F2, P2, L18, L24: nothing on room for the sum below the engineer level; nothing on equality; no lab word explained for the kid.
- F3, P2, L30: qa-07, a wrong section. The three paper links now open at the page.
- F4, P2, S, L30: the text gave the Guess answer. New Guess: A in 0 and 1 together, plus 3.
- F5, P3, L3, L6: answer and myth now say what the adder and the comparator keep.

All fixed in f8e3b7672e267a433b807d6466926c81aa91e9bd.

The strongest attack that failed: equal numbers, both values of the flag and of the carry-out wire, and all inputs up to 5 bits, for circuits rebuilt from the papers.

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. The carries are "leftover records", and q4 is named the helper. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 96 settings, 1296 steps, 52224 amplitudes and chances, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such.

Two more findings were fixed after the join. P2: qa-21, signed numbers of different lengths, in d6b8c727f91e56f7a205e543bef645450b8ce302. P2: the page says that a measurement gives one of the two sums, so only one of the old Guess choices had the right form. Now all three choices have it, and the kid level says that a "+" is one place that is 0 and 1 at once. Fixed in 9a39c7c753e9cc796aeeea4ca7a4fe8e4d37f623.

The one-change-at-a-time run was repeated on the lab file with the new Guess: 175 changes, 18 not seen. Over all 96 settings and the draws above, none of the 18 changed a number, a text, the Guess or a draw. Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 164 changes, 8 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The journal text of Vedral and others (PRA 54, 147) is paid and was not opened. The arXiv version was read.
- MS Katas RippleCarryAdder, named in the curriculum row, was not opened. No claim rests on it.
- The shared lab shows ideal chances as whole percents, under the heading "ideal probability (rounded)".

## Changed claims, 2026-12-25, revision bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| qa-12 | Sum bit, carry as majority; 3 + 1 = 100 place by place | PROVEN | Proof 2; Cuccaro p. 2 |
| qa-13 | MAJ and UMA in place; 2n Toffolis, 4n + 1 CNOTs, one clean helper | PROVEN | Proof 2 |
| qa-14 | Improved form: 2n − 1, 5n − 3, 2n − 4, depth 2n + 4, n ≥ 4 | SOURCE-VERIFIED | Cuccaro p. 5; counts and depth rebuilt for five values of n |
| qa-15 | Vedral and others: n − 1 clean helpers, about 4n Toffolis | PROVEN | Proof 2; Vedral p. 3 |
| qa-16 | [a < b] is the last carry of (2^n − 1 − a) + b; 2n Toffolis, one helper | PROVEN | Proof 4 |
| qa-17 | Phase count nm − n(n−1)/2; m H and m(m−1)/2 phases in each transform; smallest angle 2π/2^m; at most m phases for a known a | PROVEN | Proof 3; the lab has 5 and 3 |
| qa-18 | H, Z, H adds 1 modulo 2 | PROVEN | HZH = X |
| qa-19 | One register cannot hold both numbers; two's complement uses the same circuit if a and b both have m bits, and a shorter a first gets its sign bit repeated; −2 is 10 and 110 | PROVEN | Proof 1 |
| qa-20 | Guess: A in 0+ and B in 11 give 3 or 4, not 4 or 5 and not 3 or 5, each with chance 1/2 | PROVEN | 0 + 3 and 1 + 3, amplitudes 1/√2; the test checks every choice against the lab rows |
| qa-21 | "Signed numbers in two's complement are added by the same circuit", with no word on the length of a (page at 512084a6f69da0ae0738a66d2544f7d71217c93b) | FALSE | n = 2, m = 3: a = 10 (−2) and b = 000 give 010 (2), not 110 (−2). Wrong for 16 of 32 inputs, all with the sign bit of a set. Replaced by qa-19 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: the adder and the comparator on all inputs for 1 to 5 bits, signed numbers on 14,508 inputs, and the gate counts of the phase adder.
