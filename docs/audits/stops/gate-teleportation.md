# gate-teleportation: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/gate-teleportation.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the math held. Five P2, all fixed: the used-up helper state was named only at kid level (F1), no reason for S and no meaning of fidelity for students (F2), the answer promised "a desired gate" but no rule said which gates (F3), a Guess whose answer stood in the text (F4), tests that did not see wrong lab texts and chances (F5). One P3, fixed.

**Scope (curriculum):** implement T with a prepared magic state, Clifford operations, measurement and a result-dependent correction; account for the consumed resource. The last part was missing at student and engineer level.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| gt-01 | CNOT from data to T on plus, then measuring the helper: result 0 leaves T, result 1 leaves T† up to phase (22, 28) | Theorem; ideal gates | PROVEN | Exact arithmetic for five inputs. With CNOT from helper to data the circuit gives another correction (SX), so the direction matters; the page says "from the data" | P1 | none |
| gt-02 | Both results have probability 1/2 (22, 28) | Theorem, every input | PROVEN | Also when the data qubit is entangled with others. A helper that is not balanced breaks it | P1 | F1 (reason was missing) |
| gt-03 | S repairs result 1 (22, 28) | Theorem, up to phase | PROVEN | Tried I, X, Z, S†, T and SX: each fails for some input | P1 | F2 |
| gt-04 | Plus, result 1, no S: squared fidelity 1/2; with S: 1 (22) | Example | PROVEN | 0 and 1 give 1 without S, so the number depends on the input | P2 | F4 |
| gt-05 | Clifford gates from stabilizer states cannot make the helper state (28) | Theorem | PROVEN | Clifford gates permute the signed Paulis, so a pure state with Bloch vector (1/√2, 1/√2, 0) is out of reach. Also with Pauli measurements | P3 | none |
| gt-06 | T from magic states is used in many codes; distillation purifies noisy copies (6, 22, 28) | Report | SOURCE-VERIFIED | "Always" would be wrong. The page says "many" and "when distillation is used" | Bravyi and Kitaev sections III and VI; Watrous page | none |
| gt-07 | Uses a resource "to implement a desired gate" (3) | Overclaim as it stood: no condition | FALSE as a general statement; PROVEN with the condition | A generic gate U gives corrections UPU† that are as hard as U itself | P4; Gottesman and Chuang equations 2 to 4 | F3 |
| gt-08 | Lab rows and texts (32) | Gate simulation | PROVEN and tested | All 10 settings, all 5 steps, own numbers | Lab | F5 |

arXiv abstract pages opened on 2026-12-25: v2 is the last version of Bravyi and Kitaev, v1 of Gottesman and Chuang; no erratum is noted there. Journal errata were not searched.

## Proofs

**P1.** Let the data be a|0⟩ + b|1⟩ and ω = e^(iπ/4). After CNOT the state is (a|00⟩ + aω|01⟩ + bω|10⟩ + b|11⟩)/√2. Helper 0 leaves (a|0⟩ + ωb|1⟩)/√2, helper 1 leaves (ωa|0⟩ + b|1⟩)/√2. So K₀ = T/√2 and K₁ = ωT†/√2, and K†K = I/2 for both. The chance is 1/2 for each input, and for a part of an entangled state by linearity. ST† = T, so S K₁ = ωT/√2.

**P2.** Without S the squared overlap with T is (|a|² + |b|²·i) in absolute value squared: |a|⁴ + |b|⁴. For plus this is 1/2, for 0 and 1 it is 1. The average over both results without S multiplies the off-diagonal entries of ρ by (ω + ω*)/2 = cos 45° = 1/√2.

**P3.** A Clifford gate permutes the signed Pauli strings, so it sends stabilizer states to stabilizer states. For one qubit these have Bloch vectors ±x, ±y, ±z.

**P4.** Teleporting through (I ⊗ U) on n Bell pairs gives U P|ψ⟩ = (UPU†) U|ψ⟩ for a known Pauli string P. The correction is UPU†. It is Clifford for every P exactly for the gates in the third set of Gottesman and Chuang, equation 2. For T: TXT† = e^(−iπ/4)SX and TZT† = Z, checked entry by entry.

## Lab

All 10 settings and 50 steps were read from the page in Chromium before and after the fixes and compared by script with own numbers (own Python, no lab code): amplitudes, chances, the fidelity row and the status text. No difference. All Guess choices were clicked: only the right one is accepted. Every control works, takes keyboard focus and is at least 24 px high. No free text field exists. The page check at 320, 390, 768 and 1280 px in light and dark found 0 problems, and there were no console errors.

Planted changes by script: 62; before the fixes 34 were not seen. After: 3 not seen. They swap the two states inside the fidelity, or touch the search for the right Guess index. Run again over these 10 settings and 300 draws (at 0, 1/2 and 1 − 2⁻⁵³), none changed a text, number or draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `gate-teleportation.mdx:22, 28` | Scope: the consumed state was not said above kid level. "Both occur with probability 1/2" gave no reason and no "for every input" | c70562c2f9cab1f8651683ff264b822545a2e518 |
| F2 | P2 | `gate-teleportation.mdx:22` | "apply S to correct it" without why; "squared fidelity" never explained; the state T on plus not written out | c70562c2f9cab1f8651683ff264b822545a2e518 |
| F3 | P2 | `gate-teleportation.mdx:3, 28` | The answer says "a desired gate". A generic gate has corrections that are not easier than the gate. The page now states the rule and its condition | c70562c2f9cab1f8651683ff264b822545a2e518 |
| F4 | P2 | `gate-teleportation.ts:10` | The student text gave the answer 1/2. New Guess: input 0, answer 1 | c70562c2f9cab1f8651683ff264b822545a2e518 |
| F5 | P2 | `gate-teleportation.test.ts` | 34 of 62 planted changes were not seen, among them wrong notes and titles | c70562c2f9cab1f8651683ff264b822545a2e518 |
| F6 | P3 | `gate-teleportation.mdx:28` | Links opened whole papers. They now open the exact pages | 75342950cfe389560eb405b0b9c60593f118b889, eac2d5bf3dc77b849fa7fae7b22d17fb8d6177bc |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| gottesman-1999-gate | https://arxiv.org/pdf/quant-ph/9908010v1 | v1, 2 August 1999, 6 pages | `662646baa5b1a43e1b3d71fd33bd0cab34e23f6ba215cdf4b5eff7bb09d13c17` | PDF p. 3, section II: the sets C1 and C2, equation 2 for C3 (names the π/8 gate), equations 3 and 4 for the teleport rule. Section II starts at the foot of PDF p. 2 |
| bravyi-2005-magic | https://arxiv.org/pdf/quant-ph/0403025v2 | v2, 16 December 2004, 15 pages | `10f50c4d23b916068cb5e0de5e77db100bbaf33b8355da61dfaddcd4d61f2a59` | PDF pp. 4 and 5, section III: magic states with Clifford operations are enough; both results have chance 1/2. PDF p. 9, section VI: distillation of H-type states |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/fault-tolerant-quantum-computing/controlling-error-propagation | web page | `10cb65332e950203b65566cb98079b97cc53b4f6b02594b44ed573c9ab9b899a` | Section "Implementing gates with magic states" |

## Not checked

- Noisy helper states and distillation thresholds: the page gives no number.
- The printed Nature and Physical Review copies; the arXiv texts were read.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 2b4d02d066a5daae988c6fb767f63ff1b1ecff68

| ID | New claim | Status | Evidence |
|---|---|---|---|
| gt-02b | Student: 1/2 each, whatever the data is. Engineer: K₀ = T/√2, K₁ = ωT†/√2, K†K = I/2, also for entangled data | PROVEN; tested | P1 |
| gt-03b | Student: T† turns the phase by −45° and S by +90°, together T | PROVEN | P1 |
| gt-04b | Without the correction the average keeps the diagonal and multiplies off-diagonal entries by 1/√2 | PROVEN; tested | P2 |
| gt-07b | The general rule works for each gate U with UPU† Clifford for every Pauli string P; T qualifies | PROVEN; SOURCE-VERIFIED | P4; Gottesman and Chuang, equations 2 to 4 |
| gt-09 | Each T uses up one magic state | PROVEN | The helper is measured |
| gt-10 | Guess: input 0, result 1, no S gives fidelity 1 | PROVEN; tested | P2 |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all 10 settings of the lab and both corrections. The source pages were read again.
