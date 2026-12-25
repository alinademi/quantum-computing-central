# observables: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md). It was read only after the attack and the lab run below.

L = `src/content/stops/observables.mdx`, S = `src/lib/sims/observables.ts`, T = `src/components/tools/ObservableMeter.astro`.

**Scope (curriculum):** tie a finite-dimensional ideal projective measurement to a Hermitian matrix with real eigenvalues and spectral projectors. **Needs:** postulates, hermitian-matrices.

**Setting for every row:** complex matrices of finite size, unit state vectors.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ob-01 | An observable is a Hermitian matrix; an ideal measurement gives an eigenvalue, with Born odds on its eigenspaces (L2, L3, L6, L27, L41 to L45) | Postulate, finite dimension | SOURCE-VERIFIED | Repeated eigenvalue: one result, not two. The page says "eigenspaces" | Watrous, PDF pp. 410 and 411 (404 and 405) |
| ob-02 | Myth: multiplying by A gives a vector, not a result (L5, L6, L57) | Model | PROVEN | Eigenvector input: Av = λv is still a vector | (1, 2) for Surprise on \|0⟩, length √5 |
| ob-03 | Kid: the results "are not just the numbers on the grid's diagonal" (L19) | Claim about every qubit matrix | FALSE as written | Z and \|1⟩⟨1\|, two of the four lab presets: every result is on the diagonal | F1 |
| ob-04 | Kid: each result has states that give it every time; a superposition of states for different results gives one of them at random (L21) | Theorem | PROVEN | Repeated eigenvalue: "one or more states" | Eigenvectors; Born rule |
| ob-05 | Kid: "clean projective measurement", "space of states for the result" (L23) | True, but with words that have no meaning at this level | FALSE as a kid text | - | F2 |
| ob-06 | Eigenvalues real; odds add to 1; a repeat gives the same result (L29 to L31) | Theorem; the repeat is ideal and comes right away | PROVEN | Degenerate diag(1, 1, −1): the sum over the two basis vectors is needed, and the page has it | Proof 1 |
| ob-07 | (1, 2; 2, −2): 2 and −3, (2, 1)/√5 and (1, −2)/√5, odds 4/5 and 1/5 from \|0⟩ (L35) | Example | PROVEN | By hand: trace −1, determinant −6 | Direct |
| ob-08 | Spectral form, p_k = ⟨ψ\|Π_k\|ψ⟩, state Π_kψ/√p_k for p_k > 0 (L39 to L49) | Theorem and ideal (Lüders) update | PROVEN, SOURCE-VERIFIED | p_k = 0 is excluded on the page; ψ was not said to be a unit vector | Proof 1; Watrous PDF pp. 410 and 411 (404 and 405) for the general form; Wilde PDF pp. 87 and 88 for one qubit; F5 |
| ob-09 | "Hermiticity makes this a measurement" (L51) | Reason | Sufficient, not necessary | diag(1, i) is not Hermitian and its odds still add to 1. The needed part is the orthonormal eigenbasis | Proof 2; F5 |
| ob-10 | (1, 1; 0, 2) has eigenvectors \|0⟩ and \|+⟩; odds for \|0⟩ add to 3/2 (L51) | Counterexample | PROVEN | Over all states the sum runs from 1 − 1/√2 to 1 + 1/√2 | Proof 2 |
| ob-11 | Z, (I − Z)/2 and ħZ/2 are one measurement, with the six labels given (L53) | Theorem | PROVEN | The order flips for \|1⟩⟨1\|: \|0⟩ reads 0. The page has it | Same projectors |
| ob-12 | Repeated eigenvalue: Z⊗Z reads the parity and leaves a\|00⟩+b\|11⟩ as it was (L53) | Theorem | PROVEN | Complex a and b | Π₊ keeps \|00⟩ and \|11⟩; Watrous, PDF p. 412 |
| ob-13 | Each one-qubit observable is a₀I + a·σ, eigenvalues a₀ ± \|a\| at ±â; a = 0 has one eigenvalue; Surprise a₀ = −1/2, a = (2, 0, 3/2) (L55) | Theorem | PROVEN | a = 0; "every vector" took in the zero vector | Proof 3; F5 |
| ob-14 | ⟨0\|A\|0⟩ = 1 = (4/5)·2 + (1/5)(−3) (L57) | Example | PROVEN | - | 8/5 − 3/5 |
| ob-15 | Student level gives one limit of the model (science rules) | Coverage | Missing | - | F3 |
| ob-16 | Lab: eigenvalues, odds, counts, texts, Guess 80% (L60 to L63, S, T) | Samples from ideal odds | PROVEN, except the amplitude line | See Lab | F4 |

## Proofs

1. Let A = A†. If Av = λv with ‖v‖ = 1, then λ = ⟨v\|Av⟩ = ⟨Av\|v⟩ = λ*, so λ is real. A maps the vectors at right angles to v into themselves, since ⟨v\|Aw⟩ = λ⟨v\|w⟩ = 0. Repeat there: an orthonormal eigenbasis. Group equal eigenvalues: A = Σ λ_kΠ_k and Σ Π_k = I. So Σ p_k = ⟨ψ\|ψ⟩ = 1. After result k the state φ = Π_kψ/√p_k has Π_kφ = φ, so the next ideal measurement gives λ_k with chance 1.
2. Let v₁, v₂, ... be unit eigenvectors and S = Σ \|v_k⟩⟨v_k\|. The odds add to 1 for each unit state exactly when ⟨ψ\|S\|ψ⟩ = 1 for all of them, that is S = I. Then 1 = ⟨v_j\|S\|v_j⟩ = 1 + Σ_{k≠j} \|⟨v_k\|v_j⟩\|², so the vectors are orthogonal, and S = I makes them a basis. So without an orthonormal eigenbasis the odds fail for some state. For (1, 1; 0, 2): M\|+⟩ = 2\|+⟩ and \|⟨+\|0⟩\|² = 1/2, sum 3/2. diag(1, i) has the basis \|0⟩, \|1⟩ and the eigenvalue i.
3. A Hermitian 2 by 2 matrix has real diagonal entries p, q and off-diagonal x − iy, x + iy. Take a₀ = (p+q)/2 and a = (x, y, (p−q)/2). (a·σ)² = \|a\|²I and a·σ has trace 0, so its eigenvalues are ±\|a\|. On the state with Bloch vector ±â the average of a·σ is ±\|a\|, its extreme value, so that state is the eigenvector.
4. A Hermitian 2 by 2 matrix has at most two different eigenvalues, so at most two results. The three effects (2/3)\|t_k⟩⟨t_k\| for three real unit vectors 60° apart (as lines) add to I, and each result can happen. So a three-result qubit measurement comes from no Hermitian matrix on the qubit alone.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=410 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 410 to 412: distinct eigenvalues are the outcomes, projections, Z⊗Z |
| zwiebach-2016-804 | https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/be7c26e13550f3b3cc7f3f7a87f00d44_MIT8_04S16_LecNotes9.pdf#page=1 | Lecture 9, 3 March 2016 | `cde42766358a0ac3a2e862273522f35b1a4a9652145fe9ab563706ab9cf1c001` | pp. 1 to 3 |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=87 | v8, 774 pages | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | PDF pp. 87 and 88: projectors, state after a result |

Both reader links open at the named part. No new source.

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. Corrected: Wilde pp. 87 and 88 treats Z and one-qubit bases only, so the general form of ob-08 needs Watrous pp. 410 and 411. The measurement postulate is on p. 3 of Zwiebach's Lecture 9.

## Lab

- All 729 matrices times all 181 angles (131,949 settings). The odds were worked out here from the average alone, P = (⟨A⟩ − lo)/(hi − lo). Eigenvalues, odds and amplitudes agree within 1e-12.
- In 816 of the 260,640 amplitudes shown, a real one read 0.00, next to the words "Each chance is \|amplitude\|²". Example: rows (−2, −2) and (−2, −1), angle 38: amplitude −0.0003, odds "under 1%" (F4).
- Browser: 77 settings with 100 copies each, before and after the fixes, at 1280 px: eigenvalues, odds and counts match, 0 console errors. The run stops at 300 copies. The sliders stop at their ends. There are no text fields.
- Planted errors: `mutall.mjs` made 322 changes in S, one at a time. The first run (after the first new tests) left 69 unseen, the last run 45. What is left: order of two arguments that gives the same value; `<` against `<=`; clean-up of rounding dust; the text of an error the page never reaches; a second formula that gives the same numbers. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. One did change the page: without the exact eigenvectors for equal diagonal entries, a sure result such as \|+⟩ with rows (−2, −2) and (−2, −2) reads "under 1%" and "over 99%". A test now holds it (427d78630affec12beaabb1bd86e041a0ff2be71). Of the rest: none changes a number, a text, a verdict, the picture or a draw.

## Findings

| ID | Severity | What was wrong | Fix |
|---|---|---|---|
| F1 | P2 | L19: "not just the numbers on the diagonal" is false for each diagonal matrix, also in the lab | `75ab6be4` |
| F2 | P2 | L23: "projective" and "space of states" at kid level; Hermitian and real not named in plain words | `75ab6be4` |
| F3 | P2 | No limit at student level: nothing on real devices or on measurements that come from no Hermitian matrix | `75ab6be4` |
| F4 | P2 | S `calcText`: a real amplitude shown as 0.00 and one below 1 as 1.00; the Guess reason named no control | `6a678be7` |
| F5 | P3 | L51 reason; "coherence" with no meaning given; "every vector"; unit state not said | `75ab6be4`, `6a678be7` |
| F6 | P2 (tests) | Texts built in T were seen by no test; preset names, one copy with the larger result, wide piles and the complex projector were not tested | `6a678be7`, `1c264568` |
| F7 | P3 | "Ideal" (kid) and "eigenspace" (student) had no meaning where they were used; POVM not named as in the other lessons | `d0c490c9` |
| F8 | P2 | The starting lab showed the answer to the Guess | `05b78d61` |
| F9 | P3 | S `vecText`: "1.00\|0⟩ + 0.02\|1⟩" for a start state close to \|0⟩, while the amplitude line said "≈1" | `81f6d1b8` |

Nothing the earlier audit accepted is refuted in its math. It passed F1 to F4 without a remark.

## Not checked

- Screen readers: not run, see #587.
- N&C is not cited here and was not read.

## Changed claims, 2026-12-25, revision 81f6d1b8c97c42a24238a4841290d01df8dcd821

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ob-17 | Kid: the results are always ordinary numbers and need not be on the diagonal; at the start of the lab they are not | PROVEN | Proof 1; ob-07 |
| ob-18 | Kid: an ideal measurement keeps the part of the state that goes with the result, so asking again right away gives the same result | PROVEN | Proof 1 |
| ob-19 | A Hermitian matrix on a qubit has at most two eigenvalues; a general measurement of one qubit can have three results | PROVEN | Proof 4; the [POVM lesson](../../../src/content/stops/povm.mdx) |
| ob-20 | Hermiticity is enough; diag(1, i) has an orthonormal eigenbasis but not all real eigenvalues; without such a basis the odds fail for some states | PROVEN | Proof 2 |
| ob-21 | Amplitude line: 0 and ±1 only when exact, "≈0" and "≈±1" when close | PROVEN | Test over all 131,949 settings against tan 2u = 2b/(a − d) |
| ob-22 | Guess reason: (2/√5)² = 4/5 with Surprise and \|0⟩ | PROVEN | ob-07 |
| ob-23 | Guess: Surprise and \|1⟩ give 2 with chance (1/√5)² = 1/5. It replaces ob-22 | PROVEN | ob-07 |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at all 131,949 settings. Small errors were planted in the lab code, one at a time, to see if its tests fail.
