# clifford-t: adversarial audit (#660)

[Issue #660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/clifford-t.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the math held. Four P2, all fixed: a Bloch row with −0.000 and no mark for rounding (F1), "the six stabilizer states" never named (F2), a Guess whose answer stood in the text (F3), tests that did not see wrong lab rows (F4). One P3, fixed.

**Scope (curriculum):** add T to Clifford gates for approximate universality; count T and T† in a specified fault-tolerant resource model, not universal runtime. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ct-01 | T = diag(1, e^(iπ/4)); T² = S, T⁴ = Z, T⁸ = I, T† reverses T (16, 22, 28) | Theorem | PROVEN | Exact equality, no global phase left over | P1 | none |
| ct-02 | T is not Clifford: TXT† = (X + Y)/√2 (28) | Theorem | PROVEN | See clifford-group cg-06 | P1 | none |
| ct-03 | Adjacent powers merge into Clifford gates and at most one T; sometimes no T is left (6, 22, 28) | Theorem for one run on one wire | PROVEN | Runs with T† and odd lengths. The lab says "after adjacent merging" and does not claim a minimum for a whole circuit | P2 | none |
| ct-04 | For each n the Clifford group modulo phase is finite (28) | Theorem | PROVEN; SOURCE-VERIFIED | 24 and 11520 for n = 1, 2 | P3; Watrous page | F5: one sentence tied "for fixed n" to the efficient simulation too |
| ct-05 | THTH: Bloch rotation with half-angle cosine cos²(π/8), an irrational multiple of 2π; distinct axes; dense one-qubit set (28) | Theorem | PROVEN; SOURCE-VERIFIED | Half angle/π = 0.17444…; no fraction with denominator below 20000 fits. The numeric search is not the proof | P4; Boykin et al. PDF p. 4, section 3, equations 5-14, and Theorem B.1, PDF p. 10 | F5: only one axis was named |
| ct-06 | With CNOT: any finite-qubit unitary up to global phase, approximately (3, 16, 22, 28) | Theorem, conditional on exact synthesis by one-qubit gates and CNOT ([universal](/learn/universal/), in the Needs) | PROVEN on that condition; SOURCE-VERIFIED | Global phase: T and H alone cannot give every phase, and the page says "up to global phase" | P4; Boykin PDF p. 4 | none |
| ct-07 | Bravyi-Gosset: start in all zeros, 0/1 measurements at the end; probability to fixed relative error and failure probability; samples to fixed distribution error; polynomial in circuit size, exponential in T count; upper bounds, no hardness (6, 28) | Reported research theorem | SOURCE-VERIFIED | Swapped tasks, missing error, missing output size: all there. The page gives no exponent (paper: at most 0.5 t for a probability, about 0.228 t for a sample) | Bravyi and Gosset PDF p. 1-2, equations 1-4 | none |
| ct-08 | Clifford circuits with stabilizer input and Pauli measurements are simulated efficiently (3, 28) | Theorem | PROVEN | See clifford-group cg-08, P4 there | clifford-group ledger | none |
| ct-09 | T can be expensive in many fault-tolerant designs; T count and T depth are used; architecture dependent (16, 22, 28) | Report | SOURCE-VERIFIED | "Always expensive" would be too strong; the page says "many", "often", "can" | Dalzell et al. p. 354 (T count, T depth as layers that contain T, harder in many but not all schemes); Bravyi and Gosset PDF p. 1 | none |
| ct-10 | T on plus leaves the six stabilizer states (32) | Example | PROVEN | T on 0 or 1 does not leave them; the intro names plus | P5 | F2 |
| ct-11 | Lab rows (32) | Gate simulation | Bloch row FALSE as shown; the rest PROVEN and tested | −0.000 for an exact 0; 0.707 with no mark for rounding, at all 104 steps | Lab | F1, F4 |
| ct-12 | Guess: four T merge to none | Example | PROVEN | The student text and the menu entry "T⁴ = Z" both say so | P2 | F3 |

Searched for errata and later versions on 2026-12-25: Bravyi and Gosset v3 corrects the text on the hidden shift algorithm, not equations 1 to 4; no erratum found for Boykin et al. Later work lowers the exponents; the page claims neither an exponent nor a best known method.

## Proofs

**P1.** Powers of a diagonal matrix: T^k = diag(1, e^(ikπ/4)). TXT† has entries 0, e^(−iπ/4), e^(iπ/4), 0.

**P2.** A run of T and T† is T^m for an integer m. T^m = S^(m/2) for even m, and S^((m−1)/2) T for odd m. For odd m the run is not Clifford, so one T is needed. T, T, H, T: S, H, T, one T.

**P3.** Up to phase, a Clifford is fixed by the images of X_j and Z_j, 2n signed strings out of 2·4^n. A finite set of gates up to phase is closed and is not all of the infinite group, so it is not dense.

**P4.** Up to phase T = e^(−iπZ/8) and HTH = e^(−iπX/8). Half the trace of the product is cos²(π/8) = cos α. If α/π were rational, 2 cos α = e^(iα) + e^(−iα) would be an algebraic integer. But 2 cos²(π/8) = 1 + √2/2 is a root of 2x² − 4x + 1, which cannot be divided by 2 over the integers. So α/π is irrational and the powers of THTH come close to every rotation about its axis. The axis is along (cos π/8, sin π/8, cos π/8). HTHT = H(THTH)H has the same angle; H swaps x and z and flips y, so its axis is along (cos π/8, −sin π/8, cos π/8), another line. The closure in SO(3) contains all rotations about both axes. Its Lie algebra contains both axis vectors and their cross product, so it is everything. In SU(2) a turn by 2π gives −I, so nothing is missing there. Approximating each one-qubit gate of an exact circuit with m such gates to error ε/m gives total error at most ε (telescoping, unitary norm 1).

**P5.** T turns the Bloch sphere by 45° about z: plus = (1, 0, 0) goes to (1/√2, 1/√2, 0). The stabilizer states of one qubit are the eigenstates of ±X, ±Y, ±Z: the six points on the axes. Clifford gates permute the signed Paulis, so they permute these six, and H and S reach all six from 0. From plus, HTH gives 0, 0, plus.

## Lab

All 24 settings, 104 screens (every step), were read from the page in Chromium before and after the fixes. A script compared title, amplitudes, chances and every row with own numbers (own Python matrices; the exponential from its power series). Before: the Bloch row was wrong at all 104 steps (no mark for rounding, 0.000 or −0.000 for 0); all else agreed. After: no difference. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script: 76; before the fixes 24 were not seen, among them the count of other gates and the Bloch row. The lab now has 73. After: 6 not seen. They change the sign that T† adds in a count where only even or odd matters, the end mark of the list, the comparison at 1 − 10⁻⁹, or a wrong choice inside the search for the right index. These were run again over all 24 settings, with shots at the draws 0, 1/2 and 1 - 2^-53: none changed a text, a number, a draw, a menu or the Guess.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `clifford-t.ts:8` | The page showed "0.707, 0.707, −0.000": a minus zero, and rounded numbers without a mark. Now "≈ 0.707107, ≈ 0.707107, 0" | 8a7b390dec30aaf69d6a8576dac3f034787a3b22 |
| F2 | P2 | `clifford-t.mdx:22, 32` | The lab asks whether the state is "one of the six pure stabilizer states"; the page never named them | 8a7b390dec30aaf69d6a8576dac3f034787a3b22 |
| F3 | P2 | `clifford-t.ts:12`, `clifford-t.mdx:22` | Text and menu give the answer. New Guess: plus through H, T, H, against the belief that one T always leaves the six states | 8a7b390dec30aaf69d6a8576dac3f034787a3b22 |
| F4 | P2 | `clifford-t.test.ts` | Tests did not see a wrong Bloch row, wrong labels or a wrong count of other gates | 8a7b390dec30aaf69d6a8576dac3f034787a3b22 |
| F5 | P3 | `clifford-t.mdx:16, 22, 28` | "For fixed n" stood before both the finite group and the simulation; only one rotation was named for "distinct axes"; no example of a merge; "magic-state" without a link; "complex amplitudes" at kid level | 8a7b390dec30aaf69d6a8576dac3f034787a3b22 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011 | v2, 5 August 2025, 416 pages; copy fetched for #644 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | PDF p. 354, printed the same: Clifford and T gates, T count, T depth |
| boykin-1999-universal | https://arxiv.org/pdf/quant-ph/9906054 | v1, 16 June 1999, 10 pages | `f2545094a1aae50eca36ae142ecd9609d0630042bf9e5afb87c6280ceee1176a` | PDF p. 3, equation 2: the set H, T, CNOT. PDF p. 4 (printed the same), section 3: density in SU(2), cos λπ = cos²(π/8), two orthogonal axes, then CNOT. PDF p. 10: Theorem B.1 |
| bravyi-2016-clifford | https://arxiv.org/pdf/1601.07601 | v3, 9 April 2019, 20 pages | `9eec83e784f5a7fa9800ba5e21462c8776adf9f79796785e9614dd65dbb380ca` | PDF p. 1 (printed the same): gate set, all-zero input, equation 1, cost of logical T. PDF p. 2: equations 2 to 4 and the two tasks |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf | file of 191 pages | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | PDF p. 19, printed p. 11, chapter 3: Clifford+T is dense and the most common choice for fault-tolerant computing |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | web page | `f5ed533c8089c0e1bdcd747b063b35bef5ef2dac4b1a1cc9497ff0caa35f9147` | Section "Clifford operations": finitely many for each n; not universal |

## Not checked

- The proof of Bravyi and Gosset; it is reported as their result under the exception for research theorems.
- The best exponents known today; the page gives none.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 3366578d82cc8889f809e4ee31fbd07fd3acce2e

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ct-10b | Student: from 0, Clifford gates reach only the six states 0, 1, plus, minus, plus i, minus i, up to global phase; T turns plus into the state halfway between plus and plus i | PROVEN | P5 |
| ct-03b | Student: T, T, H, T has three T symbols; merging leaves one | PROVEN; tested | P2 |
| ct-04b | Engineer: for each n the group is finite, so Clifford gates alone cannot approximate every unitary; the simulation takes time polynomial in qubits, gates and measurements | PROVEN | P3; clifford-group P4 |
| ct-05b | Engineer: HTHT turns by the same angle about another axis | PROVEN | P4 |
| ct-11b | Lab: Bloch row with six digits, "≈" before each rounded number, 0 for zero | PROVEN; tested | 24 settings, every step |
| ct-12b | Guess: plus through H, T, H ends in one of the six states | PROVEN; tested | P5 |

## Changed claims, 2026-12-25, revision b3e7901ebf35e97b652d2d70b61aa234d1cf509e

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| The cost of T depends on the architecture and changes over time; circuit-cost has two dated examples | SOURCE-VERIFIED | Ledger of circuit-cost, cc-06 |
| Fault-tolerant designs correct errors while they compute (student) | Definition | Fault tolerance: errors are corrected during the computation, faulty gates included |
| The Bravyi-Gosset link opens PDF p. 2, with both tasks. The page still gives no exponent; classical-simulation does, for the same two tasks | SOURCE-VERIFIED | 1601.07601v3, PDF p. 1, abstract, and p. 2, equations 2 to 4 |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried: the six one-qubit stabilizer states and the irrational angle of THTH, with separate code. The two simulation bounds were read again at the source page.
