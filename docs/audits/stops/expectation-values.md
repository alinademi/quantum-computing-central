# expectation-values: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md), rows EV01 to EV10. It was read only after the attack and the lab run below.

L = `src/content/stops/expectation-values.mdx`, S = `src/lib/sims/expectation-values.ts`, T = `src/components/tools/ShotAverage.astro`.

**Scope (curriculum):** compute the average result ⟨ψ|A|ψ⟩ and see how repeated runs estimate it. **Needs:** observables, probability.

**Setting for every row:** finite dimension, Hermitian A with eigenvalues a, unit states.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ev-01 | The expectation value is the mean of results and equals ⟨ψ\|A\|ψ⟩ (L2, L3, L40 to L44) | Theorem; pure state | PROVEN | Repeated eigenvalues: weights add. The answer did not say what A and ψ are | Proof 1; Wilde eqs. 3.79 to 3.83; F6 |
| ev-02 | "The sample average has a standard deviation that shrinks like 1/√N" (L3, L62) | Independent shots | True only when ΔA > 0 | Eigenstate: the standard deviation is 0 for each N | Proof 2; F6 |
| ev-03 | Myth: ⟨Z⟩ can be 0, no single result (L5, L6) | Example | PROVEN | \|+⟩ | "need not be", so eigenstates are allowed |
| ev-04 | Kid: fair die 3.5; the average settles; more tries do not promise a closer one (L16, L18) | Theorem; independent rolls | PROVEN | +1, −1, then +1 on a fair ±1: error 0, then 1/3 | Proof 2 |
| ev-05 | Kid: qubits made the same way "give a different average when you ask them a different question" (L20) | Claim for every state | FALSE | RY(45°): ⟨Z⟩ = ⟨X⟩ = 1/√2. The lab shows it | F1 |
| ev-06 | Student: RY(60°), chances 3/4 and 1/4, ⟨Z⟩ = 1/2; spread 0.09 at 100 shots and 0.009 at 10,000; ⟨X⟩ = √3/2 ≈ 0.87 (L28 to L34) | Example | PROVEN | 0.0866, 0.00866, 0.866. No step led to ⟨X⟩ | Direct; F2 |
| ev-07 | Scope: "compute ⟨ψ\|A\|ψ⟩" at each level | Coverage | Missing at student level; at kid level no way to work out the average | - | F2 |
| ev-08 | Global phase cancels; tr(Aρ); ⟨Π_a⟩ is the chance of a; cos θ, sin θ; n·r (L46 to L52) | Theorem | PROVEN | Complex states, mixed states | Proof 1; batch 04, EV proof 3 |
| ev-09 | ΔA = √(1 − ⟨A⟩²) for a Pauli; 0 exactly for an eigenstate, or for a mixed state with support in one eigenspace (L54) | Theorem | PROVEN | diag(1, 1, −1) with ρ = diag(1/2, 1/2, 0) | Proof 1. "Support" had no meaning on the page: F6 |
| ev-10 | Mean ⟨A⟩ and standard deviation ΔA/√N (L56) | Theorem; independent shots of one state | PROVEN | Exact binomial sums with fractions | Proof 2 |
| ev-11 | "This needs independent shots: drift or links between runs break it" (L56) | Reason | FALSE as a need | Uncorrelated shots are enough, and with ΔA = 0 linked shots change nothing | Proof 2; F3 |
| ev-12 | N = max(1, ⌈(ΔA/ε)²⌉) for a standard deviation of at most ε (L56) | Theorem; ε > 0 | PROVEN | ΔA = 0 gives 1 | From ΔA/√N ≤ ε |
| ev-13 | N ≥ 2 ln(2/δ)/ε² keeps the chance of a miss by more than ε at most δ (L56) | Theorem; independent ±1 results, 0 < δ < 1 | PROVEN | 270 cases of the exact tail: at most 0.24 δ | Proof 3 |
| ev-14 | Linear; a Pauli sum term by term (L58) | Theorem | PROVEN | Complex coefficients give a matrix that is not Hermitian | F6 |
| ev-15 | Noncommuting Pauli strings anticommute and are never both sharp (L58) | Theorem | PROVEN | All 256 two-qubit pairs | Proof 4 |
| ev-16 | Commuting terms share a setting "directly" when they commute qubit by qubit, "otherwise with an extra circuit" (L58) | Theorem | Not exact | X⊗X and X⊗I also need gates (a Hadamard on each qubit). The real line is entangling or not | Proof 4; F6 |
| ev-17 | Qiskit Aer EstimatorV2.run estimates such values (L58) | Software fact | SOURCE-VERIFIED | The anchor exists | Manifest |
| ev-18 | Lab: odds, average, band, texts, Guess 0.5 (L62 to L65, S, T) | Samples from ideal odds | PROVEN, except the verdict on the edge of the band and the last digit of ties | See Lab | F4, F5 |

## Proofs

1. A = Σ a_k\|a_k⟩⟨a_k\| in an orthonormal eigenbasis, so ⟨ψ\|A\|ψ⟩ = Σ a_k\|⟨a_k\|ψ⟩\|², the sum of results times chances. For ρ = Σ w_j\|ψ_j⟩⟨ψ_j\| average over j: tr(Aρ). The variance is Σ p_k(a_k − ⟨A⟩)² = ⟨A²⟩ − ⟨A⟩², which is Σ w_j‖(A − ⟨A⟩)ψ_j‖². It is 0 exactly when each ψ_j with w_j > 0 is in the eigenspace of ⟨A⟩.
2. Let X_i be N results with mean μ and variance s², uncorrelated. The average has mean μ and variance (1/N²) Σ_{i,j} Cov(X_i, X_j) = s²/N, because the terms with i ≠ j are 0. Independent results are uncorrelated. Chebyshev: the chance to miss by ε or more is at most s²/(Nε²), which goes to 0.
3. For X = ±1 with mean μ let f(t) = ln E e^{t(X−μ)}. Then f(0) = f′(0) = 0, and f″(t) is the variance of a ±1 variable with other odds, so at most 1. So f(t) ≤ t²/2. For N independent results Markov's inequality with t = ε gives a chance of at most e^{−Nε²/2} on each side, 2e^{−Nε²/2} in all. This is at most δ when N ≥ 2 ln(2/δ)/ε².
4. On each qubit two Pauli factors commute or anticommute, so two strings commute up to a sign. If PQ = −QP and Pψ = pψ, Qψ = qψ with p, q = ±1, then pqψ = −pqψ, so ψ = 0. A projective measurement that gave both values would leave a state sharp in both. Now let P and Q commute but not qubit by qubit. A measurement with product results that fixes both values in each shot needs product vectors φ₁⊗φ₂⊗... that are eigenvectors of P and of Q. Then each φ_i is an eigenvector of both factors on qubit i, and at a qubit where the factors anticommute there is none. So the results are entangled vectors, and the circuit that turns them into the standard basis entangles. If they commute qubit by qubit, one basis per qubit is enough.

The script for the random and exact checks (Robertson and Hoeffding, seed 653) uses only Python's standard library and none of the lesson's code.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=87 | v8, 774 pages | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | PDF pp. 87 to 89, eqs. 3.72 to 3.87 |
| zwiebach-2016-804 | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/72de1b688f3f40e1c42b26b3da29585a_MIT8_04S16_LecNotes8.pdf#page=4 | Lecture 8 | `211ec0d365577e50d59d325f8285dcbb48a364ac5c85e95d2df607a720bf54cc` | p. 4, eqs. 2.18 to 2.20: the average over many copies |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=212 | 2018 notes, 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF pp. 212 and 213, Section 25.2.2: the expected energy is on the second page |
| Qiskit Aer documentation | https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.primitives.EstimatorV2.html#qiskit_aer.primitives.EstimatorV2.run | Page of that day | `125b8951e836c3a9ec79cc71c5a5b45efc604c1b817b97c8b08605162cdf4f32` | Class text and the entry for `run` |

No new source.

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. No page was wrong: Zwiebach eqs. 2.18 to 2.20 on p. 4, the expected energy on Aaronson p. 213, `run` in the Qiskit page.

## Lab

- All 25 angles times both observables, against cos θ and sin θ: averages, odds and spreads agree within 1e-12.
- All 22,572,405 possible tallies of 2 to 1,000 shots. In 436 of them the average lies exactly on the edge of the band. The lab called 66 of these "outside" while it printed the same number twice. Example: RY(−150°), X, 48 shots, 9 of them +1: "Typical error ... about 0.125 ... Realized error here: 0.125, so this one is outside the band" (F4).
- 352 averages that end in a tie were rounded toward 0, for example 0.0375 to 0.037 (F5).
- Browser: all 50 settings with 101 shots each, before and after the fixes, at 1280 px: average, band and texts match, 0 console errors. The run stops at 1,000 shots. The slider stops at ±180°. There are no text fields.
- Planted errors: `mutall.mjs` made 256 changes in S, one at a time. The first run left 38 unseen, the last run 34. What is left: order of two arguments that gives the same value; `<` against `<=`; clean-up of rounding dust; two tests of the same fact (the odds are exact together or not at all); a fallback no setting reaches. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. None changes a number, a text, a verdict, the picture or a draw.

## Findings

| ID | Severity | What was wrong | Fix |
|---|---|---|---|
| F1 | P2 | L20: "give a different average" is false at RY(45°) | `60eaaaae` |
| F2 | P2 | Scope: ⟨ψ\|A\|ψ⟩ missing at student level, ⟨X⟩ given with no step, no rule for the average at kid level | `60eaaaae` |
| F3 | P2 | L56: "needs independent shots", "break it" | `60eaaaae` |
| F4 | P2 | S `describe`: an average on the edge of the band called outside | `7b4b2b63` |
| F5 | P3 | S `num`: ties rounded by their binary form; the Guess reason did not use the labels on the page | `7b4b2b63` |
| F6 | P3 | L3 and L62: zero spread; L54 "support"; L58 real coefficients, "directly", "extra circuit" | `60eaaaae` |
| F7 | P2 (tests) | Texts built in T were seen by no test; the readouts were tested by their parts, not to the end | `7b4b2b63`, `1c264568` |
| F8 | P3 | L58: one sentence held four facts, and "sharp" and "unsharp" had no meaning | `88aca8d2` |
| F9 | P2 | The starting lab showed the answer to the Guess | `93492127` |
| F10 | P2 | S `describe`: "about 0.026 ... Realized error here: 0.026, so this one is outside the band" at RY(15°), Z, 97 of 100. The numbers are 0.025882 and 0.025926. The text now adds "by less than the rounded numbers show", "exactly on its edge" where they are equal, and "about" before a rounded error | `104ba83a`, `c02bd2b4` |

EV06 and EV07 of the earlier audit accepted the wording of F3 and of ev-16. The math there stands.

## Not checked

- Screen readers: not run, see #587.
- Hoeffding's 1963 paper: not opened. The bound is proved here (Proof 3).
- EstimatorV2 was not run, only its documentation read.

## Changed claims, 2026-12-25, revision c02bd2b460d4eb92b9152dd4c8500e633d1e7ab3

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ev-19 | The average of N independent shots has standard deviation ΔA/√N (answer) | PROVEN | Proof 2 |
| ev-20 | Kid: results times chances, added: 21/6 = 3.5 and 3/4 − 1/4 = 1/2; when results vary, more tries reduce the spread | PROVEN | Proofs 1 and 2 |
| ev-21 | Kid: a different question can give a different average | PROVEN | ev-05, ev-06 |
| ev-22 | Student: ⟨ψ\|Z\|ψ⟩ = 3/4 − 1/4 = 1/2 and ⟨ψ\|X\|ψ⟩ = 2(√3/2)(1/2) = √3/2 | PROVEN | Direct |
| ev-23 | The 1/√N law assumes independent shots of one state, uncorrelated is enough; drift or links can break it | PROVEN | Proof 2; shots that all copy the first one keep the standard deviation ΔA |
| ev-24 | No single projective measurement gives both values of two noncommuting strings | PROVEN | Proof 4 |
| ev-25 | One qubit at a time when the strings commute qubit by qubit, otherwise an entangling circuit, as for X⊗X and Z⊗Z | PROVEN | Proof 4 |
| ev-26 | Lab: on the edge counts as inside; ties round away from 0 | PROVEN | Tests in whole numbers |
| ev-27 | Two anticommuting Pauli strings: no state gives a sure result for both | PROVEN | If Aψ = aψ and Bψ = bψ with a, b = ±1, then 0 = (AB + BA)ψ = 2abψ, so ψ = 0 |
| ev-28 | Guess: ⟨X⟩ at RY(60°) is √3/2, about 0.87 | PROVEN | ev-22 |
| ev-29 | Lab: the note on two equal printed numbers stands exactly when they are equal | PROVEN | Test over every angle, both observables and 14 run lengths |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at 25,074,900 settings. Small errors were planted in the lab code, one at a time, to see if its tests fail.
