# Science rules

This file is part of [AGENTS.md](../AGENTS.md) and has the same authority. Read all of it, and [the audit standard](audits/README.md), before you plan, edit or review science work (AGENTS.md, Science work).

## Order of work

- `docs/curriculum.md` is the source of truth for lessons: id, Needs, Level, Scope, Sources.
- Build prerequisites first. A lesson's Needs should be built, or bridged on the page.
- Keep notation and definitions the same across lessons. Define a symbol on first use.

## A lesson

Files: `src/content/stops/<id>.mdx`, `src/lib/sims/<id>.ts`, a tool in `src/components/tools/`, tests in `src/lib/sims/*.test.ts`.

- **description:** what the page teaches. Never says the lab is live, real or an experiment.
- **answer:** names the idea or method and its main claim. True when read alone.
- **Three levels, one idea.** Simplify the words, never the math.
  - **kid:** an everyday picture of the idea, and where the picture breaks. No jargon.
  - **student:** the real idea in plain words, one worked example with small numbers, one limit.
  - **engineer:** exact definition, the key formula or complexity with its assumptions. A derivation only when the Scope needs it.
- **myth:** a belief people really hold, and the counterexample. No strawman.
- Every Scope item appears at every level (kid in plain words).
- Judge by content, never length. No filler. Short is fine when nothing is missing.

## Science

- Every definition, formula and theorem is exact. State assumptions, limits and where it applies.
- Check against a textbook or the original paper. Cite the section, theorem or table when a claim leans on it. Add every source to `docs/references.md`.
- Prove every asserted theorem, formula, bound and derivation yourself, under its exact assumptions. A citation, abstract, numerical example, existing test or reviewer's opinion is not a proof.
- One exception: a deep published research theorem, whose proof is the main work of a long paper and too long to rebuild in the ledger, may be reported, not re-proved. Textbook results and short proofs are still proved. When unsure, prove it or ask the owner. Name it as that paper's result (authors, year, theorem or section, a link at that part), state its exact model and assumptions, and never make it stronger. If it is only a preprint, say so and do not call it established. Check it against the source body at that location. Everything the lesson adds (formulas, examples, numbers, consequences, labs) is still proved.
- Check factual and experimental claims against the primary source body at the exact location. A correctly stated open problem is not an asserted theorem.
- Every external scientific or reading link a reader sees, in lesson text too, follows the rules at the top of `docs/references.md`: free to read (no paywall, no login), opens at the exact part (section, `#page=N`, abstract page), never a doi.org or home page. The reader must never have to hunt.
- Speed claims state: the cost model (queries, gates or time), the input access (oracle, QRAM, block encoding), the error, the best known classical method, and whether it is proven, conjectured or experimental. Mention dequantization where it applies. Never infer scaling from toy sizes.
- Keep the state of the art current and credit the right paper. Date recent results. Mark preprints.
- Where the Scope is about cost or a milestone, give the real numbers with their source.
- Keep established science, theory, experiment and speculation apart.

## Conventions

| Notation | Convention |
|---|---|
| Ket and bra | `\|ψ⟩` is a column vector; `⟨ψ\|` is its conjugate-transpose row. A pure state is a unit ket. Label classical probability vectors as such, even when using the same basis kets. |
| Inner product | `⟨a\|b⟩ = Σⱼ aⱼ* bⱼ`: conjugate-linear in the first argument, linear in the second (`inner(a,b)` in quantum.ts). `‖a‖² = ⟨a\|a⟩`. |
| Dagger | `A† = (A*)ᵀ`: conjugate transpose; `*` or an overbar alone denotes complex conjugation, `T` alone denotes transpose. |
| Tensor and wire order | q0 is leftmost (most significant); `\|ab⟩ = \|a⟩ ⊗ \|b⟩`, basis order 00, 01, 10, 11. The first tensor factor is the slow index. For sequential column-vector maps, the rightmost matrix acts first. |
| Log | `log₂` for bits and entropy in bits, `ln` for base e, `log_b` for another base. An unbased log is fine in asymptotic bounds only, where any fixed base greater than 1 gives the same order. |
| Imaginary unit | `i² = −1`; `z = x + iy` with real x and y, and `e^(iθ) = cos θ + i sin θ`. An index named i must be clear from context. |
| Modular arithmetic | For integer a and positive integer N, `a mod N` is its unique residue in 0 through N−1, including for negative a. Write `a ≡ b (mod N)` for congruence. For real phases, state the separate wrap period. |
| XOR | `a ⊕ b = (a+b) mod 2` on bits; apply it bit by bit on equal-length strings. Use `⊕` for a direct sum only if the objects and meaning are explicit. |
| Equality | `=` is exact; `≈` or the words “about”/“near” denote an approximation. State precision or tolerance for numerical results. |
| Angles | Formulas and math functions use radians unless explicitly marked with ° or degrees. Convert degrees before calling the math engine. A phase `φ` in `e^(2πiφ)` is measured in turns, modulo 1. |
| Fidelity | Fidelity is squared: F = \|⟨ψ\|φ⟩\|², and F(ρ,σ) = (tr√(√ρ σ √ρ))². Label it with its formula. |
| Units and rotations | ħ = 1 unless stated. R_P(θ) = e^(−iθP/2). |

## Labs

- Every `<Lab>` has a `model` badge that matches what the code does (one or more):
  - **Exact simulation:** a state or channel evolved from gates or a Hamiltonian.
  - **Ideal probabilities:** closed-form odds, no shots.
  - **Sampled from ideal model:** software draws from theoretical odds.
  - **Math calculation:** an exact or numerical mathematical calculation, with the numerical tolerance stated where applicable.
  - **Classical demo:** a classical calculation that shows the idea.
  - **Resource model:** calculated cost estimates.
  - **Real data:** sourced measurements (needs `source`).
- Add `notShown` when the lab skips a step the Scope needs, or when the page compares speed (name the cost model).
- **Guess then run:** every new lesson puts `<Guess {...guess} />` first inside its `<Lab>`. Export `guess` from the sim with `makeGuess` (`src/lib/guess.ts`). Compute `answer` from the sim, never by hand, and test it against an independent value. One question on the lab's key idea, 2 to 4 choices, wrong choices that people really believe, and a `why` of one or two sentences that names the lab setting that shows it. Add one to older lessons when you touch them.
- For simulated outputs, reserve "measured", "observed" and "sampled" for drawn shots. Sourced real experimental measurements may be described as measured; label the source and model. Ideal numbers say "ideal".
- Readouts name the start state. Model-derived numbers come from the sim; real data comes from the cited source.
- The lab intro promises only what the lab does. Settings are big enough to show the claimed effect.
- The accessibility rule for labs is in AGENTS.md, Done means.

## Tests

- For new science claims, derive or verify the expected result independently before writing the sim or its test.
- Compare against an independent construction: matrices built from `src/lib/quantum.ts` gates, a closed form derived separately, or published values. Never the sim's own formula.
- Check invariants (norm, probabilities sum to 1, unitarity), edge cases and every lab setting.
- Exact results are exact. Numerical results state their tolerance.

## Done means

- References: every source and reader link the work relies on must pass the [source and reference gate](audits/README.md#reference-gate-and-local-source-copies-519). Verify provenance, free logged-out full body and exact location, keep the lawful local body and manifest (for new, changed and never audited claims, see Audit), and record the full registry `--links` replay and any unrelated failures separately. An unresolved in-scope access, identity or evidence failure means blocked, not done. Global failures stay open under #9; do not call a scoped pass a global pass.
- The online canonical metadata check can be reused only with a verified green baseline and unchanged registry/checker inputs.
- Each lesson is reviewed on its own against AGENTS.md and this file before it is merged, also inside a batch.

## Audit

- Follow [the scientific audit and acceptance standard](audits/README.md) for science work: lesson builds, audits, proof follow-ups and verification. Link the pinned evidence and issue.
- The full claim ledger and source manifest are required for new lessons, for claims that change (including claims that depend on the change) and for claims never audited. Claims audited earlier and unchanged keep their earlier audit; do not redo the paperwork. These older audits may have no saved source copies. A reported or suspected error in any lesson is always checked in full.
- A small science fix (one claim, number, attribution or link) needs the proof or the exact source for that claim, the affected tests and one independent review. It is not a whole-lesson re-audit. The checks in Done means, above and in AGENTS.md, still apply.
- An audit is done only when the lesson itself is correct and verified: every asserted claim proven or source-verified as the standard requires (an unchanged claim audited earlier keeps that audit); the whole lesson checked (description, answer, myth, all three levels, Scope and Needs, worked examples, lab outputs, Guess, code, tests, reading links); every applicable gate passed on the candidate revision; every reference verified. A report, a list of findings or a follow-up ticket is not completion.
- The auditor owns each lesson to completion. Fix wrong or unsupported claims surgically, or coordinate a verified repair on a separate issue branch, then verify again. If genuinely blocked, record the exact missing proof or evidence, what was tried and the next action; keep the audit blocked, not done, and resume when possible. A handoff is not completion.
- The auditor checks everything above for every lesson and verifies every claimed fix. A batch is complete only when every lesson in it meets this standard; sampling is not enough.
- Report per lesson PASS or FIX, each finding with file:line and the exact fix. P1, P2 and P3 are defined in AGENTS.md, Review and merge. Any P1 or P2 is FIX; a lesson with only P3s is PASS, with the P3s listed.
- For P1 science claims, prefer an observer from a different model.
