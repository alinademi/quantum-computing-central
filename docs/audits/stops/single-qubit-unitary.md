# single-qubit-unitary: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/single-qubit-unitary.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** the decomposition and all phase conventions held. Three P2 findings, all fixed: a statement about the poles that is false for the matrix U (F1), undefined symbols in the proof (F2), and tests that did not see a wrong phase factor (F3).

**Scope (curriculum):** write any one-qubit unitary as three rotations (Euler form) or U(θ,φ,λ), up to global phase. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| su-01 | Every one-qubit unitary is a global phase times RZ(φ)RY(θ)RZ(λ), RZ(λ) first (2, 3, 18, 24, 36) | Theorem | PROVEN | Random U(2), diagonal, anti-diagonal, real negative entries, first entry of size 10⁻⁹ | P1 | none |
| su-02 | Two angles fix the state of a pure qubit; three describe a general gate up to global phase; one gate may use fewer (5, 6) | Theorem, generic | PROVEN | Poles: fewer angles matter; the page says "may use fewer" | P2 | none |
| su-03 | Turns about a vertical, a horizontal and again the vertical line reach any orientation of a globe, some in several ways (16) | Theorem | PROVEN | Lines fixed in space, not on the globe: same product | P1, [rotations](rotations.md) P2 | none |
| su-04 | A shared phase is not seen alone and may matter under a control (18, 26, 36) | Theorem | PROVEN, SOURCE-VERIFIED | none broke | [rotations](rotations.md) P4; Cross et al. 2022 PDF p. 13 | none |
| su-05 | U(90°,0°,180°) is exactly H; the Euler product differs by a common phase (26) | Example | PROVEN, SOURCE-VERIFIED | The factor is −i | P3; Cross et al. 2022 PDF p. 12 | F4 |
| su-06 | At θ = 0° and 180° only a sum or difference of the other angles matters (26) | Stated for U and the Euler product | FALSE as written for U | U(180°,0°,0°) and U(180°,90°,90°) have the same difference φ − λ, but the second is i times the first: largest entry gap √2. Both settings are in the lab, next to this sentence | P4 | F1 |
| su-07 | U = e^(i(φ+λ)/2) RZ(φ)RY(θ)RZ(λ) with the given columns: 2022 OpenQASM 3 paper and Qiskit (32) | Theorem, attribution | PROVEN, SOURCE-VERIFIED | Entry by entry, random angles | P3; Cross et al. 2022 PDF p. 12, Qiskit UGate page | F4: Qiskit had no link |
| su-08 | The 2017 paper uses the Euler product without the prefactor (34) | Attribution | SOURCE-VERIFIED | none broke | Cross et al. 2017 PDF p. 5, eq. 2 | none |
| su-09 | The web specification has another factor e^(iθ/2) and is 2π-periodic in all three angles (34) | Attribution, theorem | PROVEN, SOURCE-VERIFIED | Random angles; read again on 2026-12-25 | P3; 3.0 page, footnote 1 | none |
| su-10 | Proof of coverage: second column, θ, φ, λ, and the cases a = 0, b = 0 modulo 4π (36) | Theorem | PROVEN | Modulus 2π in place of 4π fails (sign); a = 0 and b = 0 | P1 | F2 |
| su-11 | Lab presets, matrices, factor and gaps (40) | Gate simulation, numerical comparison | PROVEN; tested | See Lab | Lab | F3, F4 |
| su-12 | Guess: Hadamard preset from 0 gives 1 with chance 50% | Example | PROVEN | none broke | P3 | F4 |

Random search: 20,000 random inputs with uneven complex amplitudes and angles from −720° to 720° (own Python code, no lesson code). Largest error of any formula: 2·10⁻¹⁵ (2·10⁻¹⁴ for the power series of the exponential). A search is not a proof; the proofs follow.

## Proofs

**P1.** V†V = I gives abs(det V)² = 1. With χ = arg(det V)/2, W = e^(−iχ)V has determinant 1. Let its first column be (a, b), of length 1. The second column has length 1 and is orthogonal to it, so it is ξ(−b*, a*) with abs(ξ) = 1, and det W = ξ = 1. Since abs(a)² + abs(b)² = 1, one θ in [0, π] has cos(θ/2) = abs(a), sin(θ/2) = abs(b). The Euler product has first column (e^(−i(φ+λ)/2) cos(θ/2), e^(i(φ−λ)/2) sin(θ/2)) and determinant 1, so it equals W when −(φ+λ)/2 = arg a and (φ−λ)/2 = arg b, each up to 2π. φ = arg b − arg a and λ = −arg a − arg b solve both. If b = 0 only the first is needed, if a = 0 only the second; each fixes its sum or difference modulo 4π.

**P2.** A pure state up to phase is a point on the sphere: two angles. SU(2) is the set abs(a)² + abs(b)² = 1 in four real numbers: three free ones, and a phase completes U(2).

**P3.** Multiply the Euler product by e^(i(φ+λ)/2): columns (cos, e^(iφ) sin) and (−e^(iλ) sin, e^(i(φ+λ)) cos) of θ/2. For (90°, 0°, 180°): rows (1, 1)/√2 and (1, −1)/√2, and the prefactor is e^(iπ/2) = i, so the Euler product is −iH. (1 + e^(iθ))/2 = e^(iθ/2) cos(θ/2) and −i(1 − e^(iθ))/2 = −e^(iθ/2) sin(θ/2): the web matrix is e^(iθ/2) U.

**P4.** At θ = 0, U = diag(1, e^(i(φ+λ))): only the sum, exactly. At θ = 180°, U has the entries −e^(iλ) and e^(iφ), which is e^(i(φ+λ)/2) times a matrix that depends on φ − λ only. So the difference is enough only up to a common phase.

## Lab

All 4,392 settings and 4 steps (17,568 screens) were read from the page in Chromium, before and after the fixes, and every amplitude, odds, matrix row, factor and gap compared with the own numbers: no wrong value. All three Guess choices were clicked. The page text gives the rows of H but not the chance that the Guess asks for.

Planted changes by script: 80. Before: 32 not seen. Two of them gave a wrong number on the page: the phase factor with (φ+λ)·2, and with φ−λ. After: 6 not seen. Five swap the two sides of a product or a distance, or put 0 where the right value is always 0. One reads the other entry of the Guess state, and both are 50%. The 6 were run again over the 17,496 menu settings and four steps, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: none of them changed a text, a number, a count or the Guess there.

The texts of the shared gate lab were repaired in 75195c66a2f571f04bfaaee186c02c0253945a04 and a4e50d70cae7659336fc52e36c2d1a719b25233a (`gate-lab-text.ts`, tested): a true minus, i in place of 1i, commas between matrix entries, "≈" before a rounded detail, 100% for an exact 100%, one period at the end, no word on other wires for one qubit. The page was opened again at 320 and 1280 px, with the first and with the last choice of every menu, and a script read every step. Since e9086a030e98aee78041bae8a0643a4fb96c920e "≈" stands before each rounded matrix entry and not before the whole row, and the note under the lab says that any other number can be rounded too; the page was opened again.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `single-qubit-unitary.mdx:26` | su-06: "up to a common phase" was missing | 581d50fb9867ec35eb26cc7e5fc44a6d85eb4b78 |
| F2 | P2 | `single-qubit-unitary.mdx:36` | U(2), SU(2), det and atan2 were used and defined neither here nor in the Needs; no reason for abs(det V) = 1 | 581d50fb9867ec35eb26cc7e5fc44a6d85eb4b78, 15a71bc363a7dc95e5998df302072c304b1f2d4c |
| F3 | P2 | `src/lib/sims/single-qubit-unitary.test.ts` | Phase factor row, labels and Guess text not tested | 581d50fb9867ec35eb26cc7e5fc44a6d85eb4b78 |
| F4 | P3 | lines 18, 26, 32, `single-qubit-unitary.ts:10, 14` | Kid level said "unitary" and did not name the lab's angles; the common phase −i not given; no link for Qiskit; the row "Global phase relating U and Euler" did not say which way; Guess reason named no control | 581d50fb9867ec35eb26cc7e5fc44a6d85eb4b78, 4df167b8b3d642e18174e6e380100003b38f5af1 |
| F5 | P3 | line 18, lab rows | The rows marked Euler and the factor f were not explained at the kid level | a4e50d70cae7659336fc52e36c2d1a719b25233a |
| F6 | P3 | `single-qubit-unitary.mdx:36` | The proof compared first columns only and did not say that the Euler product has determinant 1, which fixes its second column | 2705c6d88253811f32c22ee47cd414955874ed7e |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. The place was opened in the PDF or page text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| cross-2017-openqasm | https://arxiv.org/pdf/1707.03429v2 | v2, 13 July 2017, 24 pages | `47eca259335e69e5e42bbf7d4fb96e923f1d9c6295b3911fd38a8d0b61776aed` | PDF p. 5, printed p. 5, eq. 2: U = R_z(φ)R_y(θ)R_z(λ), any element of SU(2) |
| cross-2022-openqasm | https://arxiv.org/pdf/2104.14722v2 | v2, 16 March 2022, 60 pages | `cfc87e3f2ca8339253e0a7ed46f136ce26290ee35456528a52cf346ae3013dba` | PDF p. 12, printed p. 12, section 4.1, eqs. 1 and 2: U, R_z(α) = exp(−iαZ/2), R_y(β) = exp(−iβY/2). PDF p. 13: a global phase becomes relative under a control |
| openqasm-3-spec | https://openqasm.com/versions/3.0/language/gates.html | 3.0 page | `e84f1870cec23554aac937a1cc4449cdb863eaaa3e158cd6777e365fe7b0a7d4` | "Built-in single-qubit gate U" and footnote 1: new matrix, 2π-periodic in all three angles, "a different global phase from previous versions" |
| ibm-u-convention | https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.UGate | latest version on that day | `d0b6ad0d0848ca57166022e19ec7a459aba8f9f8266a71d93b21ab29700cfc39` | Matrix representation; Euler form with the factor e^(i(φ+λ)/2); the note on the phase against OpenQASM 3.0 and 2.0 |

## Not checked

- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision fcb36d650efc50245ed3ffa7ac65d026cbb365b2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| su-05b | H has rows (1, 1)/√2 and (1, −1)/√2; the Euler product, the three rotation matrices multiplied, is −i times H (student) | PROVEN | P3 |
| su-06b | Up to a common phase, only φ + λ matters at θ = 0° and only φ − λ at θ = 180° (student) | PROVEN | P4 |
| su-07b | Qiskit uses this matrix (engineer, now with a link) | SOURCE-VERIFIED | Qiskit UGate page, matrix and Euler form |
| su-10b | U(2) is the set of 2×2 unitary matrices, SU(2) those with determinant 1, the determinant of rows (p, q), (r, s) is ps − qr, abs(det V)² = det(V†V) = 1, and exactly one θ in [0, π] fits (engineer) | PROVEN | P1; cos(θ/2) falls strictly from 1 to 0 on [0, π] |
| su-11b | Row "Phase factor f in U = f × Euler" | PROVEN; tested at all 729 angle choices and 3 presets | P3 |
| su-03b | Kid: the three angles are λ, θ and φ, in the order of the turns, and U is the same gate as one grid of numbers, a matrix; the Euler rows are the matrix of the three turns together, and f is the shared phase between the two | PROVEN up to the shared phase named in the sentence before | P3 |
| su-10b | Each rotation matrix has determinant 1, so the Euler product has too and equals W as soon as the first columns agree (engineer) | PROVEN | det RZ = e^(−iα/2) e^(iα/2) = 1, det RY = cos² + sin² = 1; the first column and determinant 1 fix the second column |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found that the proof did not say that the Euler product has determinant 1 (F6), now repaired.
