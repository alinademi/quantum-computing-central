# universal: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 07](../batch-07.md). It was read only after the attack on the math and the first run of the labs.

L = `src/content/stops/universal.mdx`, S = `src/lib/sims/universal.ts`, K = `src/lib/sims/solovay-kitaev.ts` (shared, not changed).

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| uv-01 | One-qubit gates or rotations plus CNOT build every n-qubit unitary up to global phase (L18, L24, L30) | Theorem, any fixed n, no extra qubits | PROVEN | Rotations have determinant 1, so the phase condition is needed; the page has it | Proof 1; barenco pp. 27, 28 |
| uv-02 | H, T and CNOT approximate every n-qubit unitary up to phase (L24, L30) | Theorem, any tolerance above 0 | PROVEN; the page gave no reason | Could the angle be a fraction of a full turn? No, it is not | Proof 2; boykin p. 4 |
| uv-03 | A finite set does not build every gate exactly (L6, L18, L24) | Theorem | PROVEN | One qubit is enough: RZ(φ) for 0 ≤ φ < 2π | Proof 3 |
| uv-04 | "a well-chosen box", "a suitable alphabet" (L18, L24) | Condition | Missing: the page did not say what goes wrong with another set | H, S and CNOT never come near T; H and Toffoli never come near S on the same qubits | Proof 4; F2 |
| uv-05 | "Universality in an encoding refers to the encoded space" (L3) | Definition | True, but explained nowhere on the page | | aharonov pp. 2, 3; F2 |
| uv-06 | Replacing m gates with error at most ε/m each gives at most ε (L30) | Theorem, operator norm, phases aligned | PROVEN | 300 random circuits of 1 to 12 gates, no break | Proof 5 |
| uv-07 | Solovay-Kitaev for a finite inverse-closed set with a dense subgroup of SU(d), d fixed (L30) | Theorem | SOURCE-VERIFIED; the condition on inverses is enough, not needed | | dawson p. 4; bouland p. 2 |
| uv-08 | Almost all n-qubit unitaries need exponentially many one- and two-qubit gates (L30) | Theorem, exact, no extra qubits | PROVEN | | Proof 6 |
| uv-09 | R_Y(π/2)R_Z(π) = −iH; CZ = H CNOT H on the target (L24, L30) | Identities | PROVEN | Own matrices, error 2e-16 | Arithmetic |
| uv-10 | "some transformations need enormously many rules" (L18) | Wording | Replaced: a gate is built from steps, not rules | | F5 |
| uv-11 | First lab: states, chances, comparison phase, error (S) | Amplitudes | PROVEN | See Labs | |
| uv-12 | Second lab: best list and error for each budget (K) | Bounded search | PROVEN for the listed settings to five decimals, by an own search | See Labs. The Guess answer stood in the table at load | F3 |

## Proofs

1. Two-level steps reduce a unitary to a diagonal one, entry by entry, so it is a product of gates that change only two basis amplitudes. A Gray code of controlled flips moves the two labels until they differ in one bit. Then a one-qubit gate with n − 1 controls is left. With one control: write U = e^(iα)AXBXC with ABC = I. With more controls: take V with V² = U and use V for b, V† for a ⊕ b, V for a; the exponent is a + b − (a ⊕ b) = 2ab. One-qubit gates are three rotations and a phase.
2. Let c = cos(π/8), s = sin(π/8). R_Z(π/4)R_X(π/4) = (cI − isZ)(cI − isX) = c²I − ics(X + Z) − s²ZX, and ZX = iY, so it is c²I − is(cX + sY + cZ). The vector (c, s, c) has squared length 1 + c², and s²(1 + c²) + c⁴ = 1, as it must be. So cos(θ/2) = c² = 1/2 + 1/(2√2), θ ≈ 62.799°. If θ/2 were a rational multiple of π, then 2cos(θ/2) = u would be a sum of two roots of unity, so an algebraic integer. But u = 1 + √2/2 is irrational with minimal polynomial u² − 2u + 1/2. So the powers are dense in the turns about this axis. H swaps X and Z and changes the sign of Y: the second axis is (c, −s, c), not parallel. The closure is a closed subgroup of SU(2) that contains two different circles, so its Lie algebra contains two independent vectors and their cross product, and it is all of SU(2). Then proof 1 and proof 5 give n qubits.
3. For fixed n there are finitely many circuits of each length, so countably many in all. The R_Z(φ) with 0 ≤ φ < 2π have different ratios e^(iφ) of their two entries, so they differ also up to phase, and they are uncountable.
4. H, S and CNOT send Pauli strings to Pauli strings with a sign. A unitary is fixed up to phase by what it does to the 2n generators, so for fixed n there are finitely many. A finite set is closed and does not contain T, which sends X to (X + Y)/√2. For H and Toffoli: a real matrix times any phase has diagonal entries whose ratio is real, or an entry 0. For S the ratio is i, and the entries have size 1, so the distance to S is bounded away from 0.
5. The sum over k of U_m…U_(k+1)(U_k − V_k)V_(k−1)…V_1 telescopes. Each term has norm at most ε/m, because the other factors are unitary. For |ψ⟩ and a projector P: | ‖PUψ‖² − ‖PVψ‖² | ≤ 2‖U − V‖.
6. Up to phase the n-qubit unitaries have 4ⁿ − 1 real parameters and a gate on two qubits has 15. With k gates there are finitely many wirings, each a smooth map from at most 15k parameters. If 15k < 4ⁿ − 1 the image has measure 0.
7. One qubit, best phase: the eigenphases of e^(−iα)U†V can be made ±δ. Then the operator distance is 2sin(δ/2) and the Frobenius distance is √2 times it. Checked on 100 random pairs with a grid of phases, difference at most 0.001, the size of the grid error.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked (PDF = printed page unless said) |
|---|---|---|---|---|
| barenco-1995-elementary | https://arxiv.org/pdf/quant-ph/9503016v1#page=27 | v1 | `e329e6e56e234a4c572f8eb2d493b07864e308027fe142985fb76e62229e154d` | p. 10 Lemma 5.1, p. 21 Lemma 7.5, pp. 27 and 28 Section 8: exact construction by two-level steps and a Gray code, "using no work bits" |
| boykin-1999-universal | https://arxiv.org/pdf/quant-ph/9906054v1#page=4 | v1 | `f2545094a1aae50eca36ae142ecd9609d0630042bf9e5afb87c6280ceee1176a` | p. 4 Section 3, eqs. 5 to 14: cos λπ = cos²(π/8), irrational, two axes. It uses other axes and another polynomial than proof 2 |
| aharonov-2003-toffoli | https://arxiv.org/pdf/quant-ph/0301040v1#page=3 | v1 | `377bac7435aee33c7a468e38c2215b57f3f37ccb3bc090b7b130ae77da0ba900` | p. 2 Definition 1, the extra qubit for the real and imaginary part. p. 3 Theorem 2, and that real gates "cannot approximate complex unitary matrices" |
| dawson-2005-solovay | https://arxiv.org/pdf/quant-ph/0505030#page=4 | current copy | `4cd7033be2dd4265b228ff0a834d07715558b398b8fa16d8365392638fd4ea7e` | p. 4 Theorem 1 |
| bouland-2021-inverse-free | https://arxiv.org/pdf/2112.02040v1#page=2 | v1, preprint | `ef385bc596946e8715f7a969b98c32e88719c6460830fe6ab87dcd526886609a` | p. 2, theorem on any gate set that densely generates SU(d), no condition on inverses. The proof was not checked line by line |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=28 | copy of 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 28, printed 16, Section 2.2 |

[Shi 2003](https://arxiv.org/abs/quant-ph/0205115v2), v2, p. 2, Theorem 1.1, was opened too (SHA-256 `99d6536a470603889442c51daf0bebeebf2d8487462e41910c8d8a0cfaf07399`). The Toffoli lesson cites it.

## Labs

First lab: a separate script with its own state vectors read each gate from the step titles of the page in Chromium: all 36 settings, 108 steps, 432 amplitudes and chances, 0 differences.

Second lab: all 56 settings in Chromium. For each, the shown list of gates was multiplied with own quaternions, and its length and error compared with the readout, the table and an own search. 0 differences at five decimals.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the first lab file, one at a time, in a copy: 78 changes, 5 not seen by the tests. Those 5 were run over all 36 settings with several draws. None changed a text, a number or a draw. The file with the second Guess has no code besides the call to the search, and its texts are asserted in full.

## Findings

- F1, P2, L24, L30: no definition of exact and approximate with an error, and no reason for density. Both are now on the page, with the angle, the two axes and the error sum.
- F2, P2, L3, L18, L24: uv-04 and uv-05. The page now shows two sets that fail, H, S, CNOT and H, Toffoli, and says what the extra qubit does.
- F3, P2, L42: the second Guess asked about RZ(30°) with 4 or 28 gates, and the lab shows that table at load. New Guess on a turn that is not shown at load, computed from the search. The solovay-kitaev lesson still uses the old one.
- F4, P2, L18, L36: no lab word was explained at the kid level, and the kid text had no example of either kind of set.
- F5, P3: answer and myth in plain words; Guess reason names its controls; uv-10; Barenco and Boykin links open at the page.

All fixed in 88eb2ab0b29e304201c2d0dd3ec2b891a39ed4b9.

The strongest attack that failed: a rational angle for the turn made of H and T. Its number u is not an algebraic integer.

## Changed claims, 2026-12-25, revision bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| uv-13 | The product of T and HTH turns by about 62.8° about (c, s, c), never a fraction of a full turn; with H before and after, a second axis | PROVEN | Proof 2 |
| uv-14 | H, S, CNOT reach finitely many gates for fixed n; H and Toffoli never come near S on the same qubits | PROVEN | Proof 4 |
| uv-15 | One more qubit marks the real and imaginary part, and then H and Toffoli are enough | SOURCE-VERIFIED | Aharonov, pp. 2 and 3 |
| uv-16 | The inverse condition in Solovay-Kitaev is not needed | SOURCE-VERIFIED (preprint) | Bouland and Giurgica-Tiron, p. 2 |
| uv-17 | At least (4ⁿ − 1)/15 gates for almost all unitaries, exact, no extra qubits | PROVEN | Proof 6 |
| uv-18 | A measurement chance changes by at most 2ε; for one qubit the Frobenius distance is √2 times the operator distance | PROVEN | Proofs 5 and 7 |
| uv-19 | Guess: for 17° about y and at most four gates, no gate at all is nearest | PROVEN | The test multiplies all 120 lists of 1 to 4 gates |
| uv-20 | Heading "Errors add up slowly" (page at 512084a6f69da0ae0738a66d2544f7d71217c93b) | Unclear: they add at most one by one, and "slowly" has no measure | Proof 5. Now "Errors only add up" |

## After the ten lessons were joined

The kid level says what a matrix row is, because the lab shows them. Changed in 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 36 settings, 108 steps, 432 amplitudes and chances, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such.

One more finding, P3: uv-20, fixed in bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 21 changes, all seen by the tests. In the file of the second Guess, 8 changes, 7 not seen. None of the 7 changed the question, the choices, the answer or the reason.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- The journal texts behind a paywall (Barenco, Boykin). The free preprints were read.
- That the second lab finds the best list of all: it is a bounded search with rounded keys. The page says "the best list it finds".

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: the angle of 62.8°, the counting argument, and all words of at most 4 gates against the second Guess.
