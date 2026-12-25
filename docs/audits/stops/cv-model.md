# cv-model: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers in the table refer to `src/content/stops/cv-model.mdx` at that commit, unless the row says "new text". Earlier audit: [batch-08](../batch-08.md), read only after the attack below.

**Verdict:** the formulas are right. The conditions for classical simulation had no named theorem, squeezing had no decibels, the kid level used unexplained words, the lab showed rounded and exact values alike, and the text gave the answer of the Guess. All fixed on the issue branch.

**Scope (curriculum):** compute with continuous quadratures of bosonic modes; Gaussian operations and suitable non-Gaussian resources with finite-energy limits. All parts are at every level after the fixes.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cv-01 | [x,p] = i, vacuum V = I/2 (28) | ħ = 1 | PROVEN | none broke. Sources use other units (1/4 or 1), so the page now names one of them | P1; Braunstein and van Loock, PDF p. 9 (vacuum 1/4) | F6 |
| cv-02 | Squeezed variances e^(∓2r)/2; displacement moves only the means; rotation V → OVOᵀ (22, 28) | Pure one-mode Gaussian state | PROVEN | A sum over photon numbers (400 levels) gave the same variances at r = 0.3, 0.7, 1 within 2·10⁻¹⁵ | P1 | none |
| cv-03 | det V = 1/4 and Δx·Δp = √(1/4 + V_xp²) ≥ 1/2 (28) | Pure one-mode Gaussian state | PROVEN | none broke. Equality only for V_xp = 0 | P1 | none |
| cv-04 | r = ln 2 gives 1/8 and 2; after a move by 1 and 90° the means are 0 and 1 and the variances swap (22) | x is squeezed | PROVEN | none broke | P1 | none |
| cv-05 | Gaussian inputs, operations and quadrature measurements have an efficient classical description (22, 28) | Displaced squeezed starts, x or p measurements, feed-forward of Gaussian operations, finite precision | SOURCE-VERIFIED | Photon counting would break it. The page did not name the theorem or this exception | Bartlett et al., Theorem 2, PDF p. 4 | F2 |
| cv-06 | Gaussian controls give only degree ≤ 2; one cubic or Kerr Hamiltonian gives all polynomials (22, 28) | Formal commutators; both signs of each control | PROVEN; SOURCE-VERIFIED | "Universal" for every unitary with one uniform error is not shown, and the page says so | P2; Lloyd and Braunstein, PDF pp. 3-5 | none |
| cv-07 | Kerr plus Gaussian controls give universal qubit gates (28) | One photon in two modes | PROVEN | The old text gave no gate | P3 | F3 |
| cv-08 | Kid: "a non-Gaussian resource is needed" for "a universal encoded computer" (16) | Kid level | FALSE as kid text: words not explained | A reader at this level cannot follow it | reading | F4 |
| cv-09 | One measurement does not give unlimited information (5, 6) | Finite energy | PROVEN | "Limited" had no number; with shared entanglement the number changes | P4 | F5 |
| cv-10 | Lab: mean, variance, covariance, determinant, product (34-37) | Ideal | PROVEN against closed forms | see Lab | Lab | F1 |
| cv-11 | New text: r = 1 is about 8.7 dB and e² ≈ 7.4 times smaller variance (student) | Variance ratio | PROVEN | 10·log₁₀ e² = 8.686. An amplitude ratio would give the same number of dB only with 20·log₁₀ | P1 | F5 |
| cv-12 | New text: x eigenstates cannot be normalized; squeezed vacuum has sinh² r photons (engineer) | Ideal | PROVEN | sum over photon numbers: 1.3810978455 at r = 1 | P1; Braunstein and van Loock, PDF p. 12 | none |
| cv-13 | New Guess: r = 1, 45° makes Δx·Δp about 1.9; each variance is the average of e^(−2)/2 and e²/2 | Vacuum start | PROVEN | cosh(2)/2 ≈ 1.881 | P1 | F1 |

## Proofs

**P1.** S = diag(e^(−r), e^r) on V = I/2 gives a = e^(−2r)/2 and b = e^(2r)/2. After a rotation by θ: Var x = a cos² + b sin², Var p = a sin² + b cos², Cov = (a−b) sin cos. In double angles: (cosh 2r ∓ sinh 2r cos 2θ)/2 and −(sinh 2r sin 2θ)/2. The determinant of S is 1, so det V stays 1/4 and Var x·Var p = 1/4 + Cov². At 45° the product Δx·Δp is cosh(2r)/2. The mean energy (Var x + Var p)/2 = n + 1/2 gives n = (cosh 2r − 1)/2 = sinh² r. If Var x goes to 0, Var p and the energy grow without limit, so no state in the space has one exact x.

**P2.** [x, p] = i takes one x and one p away, so [degree 2, degree m] has degree at most m. For the other way: from (x²+p²)² the commutators with p, x and the squeezer give x³ and p³, and [x³, pᵐxⁿ] and [p³, pᵐxⁿ] raise the degree by one (Lloyd and Braunstein, PDF p. 4). Beam splitters carry this to many modes (PDF p. 5). From x³ alone the squeezers, rotations and beam splitters give the cube of any linear form, and [xᵈ, (x²p+px²)/2] = i·d·x^(d+1).

**P3.** The beam splitter sends |11⟩ to (|20⟩ − |02⟩)/√2. The phase e^(iπn²/2) is i for n = 1 and e^(2πi) = 1 for n = 2, so |11⟩ comes back with phase 1. One photon alone picks up i in either arm and comes back with i. A phase −i per photon then gives 1, 1, 1 and (−i)² = −1: CZ. (x²+p²)² = (2n+1)² = 4n² + 4n + 1, so the Kerr term gives this phase after a phase shifter.

**P4.** At fixed mean n̄ the thermal state has the largest entropy, (n̄+1)log₂(n̄+1) − n̄ log₂ n̄: for any state ρ with that mean, −Tr ρ log τ depends only on n̄, and relative entropy is not negative. The Holevo quantity is at most the entropy of the average state. For n̄ = 1 this is 2·1 − 0 = 2 bits.

## Lab

All 64 settings were compared with the closed forms of P1, text included. `=` stands only before exact values.

A script changed each condition, comparison, + - * /, index, call and text of `cv-model.ts`, one at a time: 148 changes, 18 not seen by a test. They were run again over all 64 settings, the Guess, bad inputs, 2000 random draws and draws 0, 1/2 and 1 − 2⁻⁵³: 10 changed nothing. The other 8 are names (three controls, four step titles, one note) in the object `lab`, which shared tests import but no page shows.

The canvas is not tested by a script; it was looked at in the browser only.

Browser: the new build at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no automated accessibility violation.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Working copies are kept outside Git; fetch them again from the URL. PDF pages first; "printed" only where the paper prints another number.

| Key | URL and version | SHA-256 | PDF pages opened |
|---|---|---|---|
| lloyd-1999-cv | https://arxiv.org/pdf/quant-ph/9810082v1 | a44f5bad8851cac7b6a3f135745e85993fd2db5339c91e3df061672677f7e3ff | 3, 4, 5, 6 |
| bartlett-2002-gaussian | https://arxiv.org/pdf/quant-ph/0109047v2 | 69b49db322eefbe4ea7ed6a0ea473466bceb82b1d6d4c54ef273dd1d12720dff | 1, 2, 3, 4 |
| braunstein-2005-cv | https://arxiv.org/pdf/quant-ph/0410100v1 | 7d89a10afaa3718517d0cf6f060ab64ef8f99d7f4c7d53a9b881143161f70dad | 9, 12, 48, 49, 50 |

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `cv-model.ts:21`, `GaussianQuadrature.astro:22` | Text above the lab says that squeezing narrows one variance, close to the answer of the Guess; the readout wrote rounded and exact values the same way | 96a82047e1fadbe6175a54de3afa7dc5ba6803b6 |
| F2 | P2 | lines 22, 28 | Theorem not named; photon counting not named as the exception | 2a52ffef5466f354d1297bf17df87dc87d9aecb5 |
| F3 | P2 | line 28 | "Can also approximate universal qubit gates" without a gate | 2a52ffef5466f354d1297bf17df87dc87d9aecb5 |
| F4 | P2 | line 16 | cv-08 | 2a52ffef5466f354d1297bf17df87dc87d9aecb5 |
| F5 | P2 | lines 6, 22, 28 | Finite energy without a number: no decibels, no photon number, no limit on the bits | 2a52ffef5466f354d1297bf17df87dc87d9aecb5, 466dfd7dfb55ac55931229322859fda2be2227ab |
| F6 | P3 | line 28, references | Units of other texts; two reading links opened an abstract page | 2a52ffef5466f354d1297bf17df87dc87d9aecb5 |
| F7 | P2 | `cv-model.ts`, Guess | The choice "It becomes smaller" was ruled out by the student text, which says that the product is never below 1/2. New choices: 1/2, about 1.9, about 3.7 (the long variance alone) | 29ea8c8ad7f99dfbe71e3ddac6e15e5099e28868 |
| F8 | P3 | engineer level, CZ gate | "Kerr gate" and exp(i(π/2)n²) were not linked: n = (x² + p² − 1)/2 was missing, and why two photons get phase 1 | 52f34b2c3319247e0b1807a0a93964f2bd243abe |
| F9 | P3 | answer line and student level | "Cubic phase" was explained only at engineer level | 0fbc5fc6dd07a731d2a5e9d6c9d2cfa8eadd2a02 |

## Changed claims, 2026-12-25, revision 0fbc5fc6dd07a731d2a5e9d6c9d2cfa8eadd2a02

- cv-05 names the theorem, its conditions and the exception. cv-07 gives the gate. cv-11, cv-12 and cv-13 are new.
- cv-07: the text now says that exp(i(π/2)n²) with n = (x² + p² − 1)/2 is a Kerr gate up to a rotation, and that two photons leave the first beam splitter together. PROVEN: the CZ was built again on photon numbers 0 to 2: 00, 10, 01 get +1 and 11 gets −1.
- cv-14: 2 bits at a mean of one photon. PROVEN: g(1) = 2, and 20000 random distributions with mean 1 stay below 1.96 bits.
- Long paragraphs split at sentence ends.
- A cubic phase is explained as a phase that grows like x³ (the gate e^(iγx³) of the engineer level).

## Against the earlier audit

It agrees on the covariance formulas, the Gaussian simulation and the polynomial control. It accepted the unmarked rounded readout (cv-10) and the Guess close to the text (F1).

## Not checked

- Screen readers by hand: not run, tracked in #587.
- The journal texts behind a paywall. The arXiv versions in the manifest were read.
- Convergence of the commutator construction on all states: not proved, and the page does not claim it.

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all 64 readouts, and the CZ gate built from photon states. The conditions of the simulation theorem were checked.
