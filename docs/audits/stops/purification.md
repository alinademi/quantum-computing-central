# purification: adversarial audit

Ticket [#656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 05](../batch-05.md), Group A. It was read after the claim list and the attacks below, except for a short look at its table headers just before the lab run.

L = `src/content/stops/purification.mdx`, S = `src/lib/sims/purification.ts`, T = `src/components/tools/HiddenPartner.astro`.

**Scope (curriculum):** purify any finite-dimensional density matrix; purifications on the same sufficient auxiliary space differ by a local unitary. **Needs:** schmidt.

**Setting for every row:** finite dimension, unit states, one copy unless the row says more.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pu-01 | Every finite-dimensional mixed state has a purification if the extra system is large enough (L3, L42 to L48) | Theorem | PROVEN | Rank 1 to 5, helper equal to the rank | Proof 1; Watrous pp. 356 and 357 |
| pu-02 | "Any two purifications that use the same extra system differ by a unitary" (L2, L3, L22) | Theorem | FALSE as written | Purifications of two different states: \|00⟩ and a Bell pair | F3; proof 2 |
| pu-03 | Myth: a qubit can look mixed because it is entangled; the same odds fit many lists (L6) | Theorem; "not always", "can" | PROVEN | A pure A has one list; the text speaks of a mixed one | Proof 3 |
| pu-04 | Kid: the recipe reaches each mixed qubit state; a larger system may need a larger partner (L18) | Theorem | PROVEN | Any Bloch vector: eigenvalues, then a turn | Proof 1 |
| pu-05 | Kid: "Building the pair is called purification" (L18) | Definition | Not exact | The word names the pure state, not the act | F4; Watrous p. 356 |
| pu-06 | Kid and student: no gate on the partner changes A; a full test on the partner leaves A pure for each result that can occur (L22, L32, L34) | Theorem; rank-one test | PROVEN | Chance 0: no state is claimed | Proof 3 |
| pu-07 | Student: 80/20 pair, 50/50 in the +/− test, the two lists (L28 to L34) | Example | PROVEN | Signs for the Hadamard gate and the quarter turn differ, as the text says | Direct |
| pu-08 | Scope: any density matrix can be purified | Coverage | Missing at student level | - | F2 |
| pu-09 | Rank of ρ_A many kets are enough (L42) | Theorem | PROVEN; that fewer never work was not said | Rank 3 with a qubit helper: impossible | Proof 1; F4 |
| pu-10 | Same R: unitary; other sizes: isometry from the smaller (L50 to L56) | Theorem | PROVEN | 400 random pairs of purifications, unequal helpers | Proof 2; Wilde Theorem 5.1.1 |
| pu-11 | Hughston, Jozsa and Wootters: each finite ensemble of ρ_A from some general measurement on R; a basis measurement is not always enough (L58) | Theorem; any purification | PROVEN | Ensembles with more members than the helper has levels | Proof 3; Watrous pp. 366 to 368 |
| pu-12 | Example with R_Y(90°) (L60) | Example | PROVEN | 0.8944 and ∓0.4472 | Direct |
| pu-13 | Guess: does A's 80% change? (S) | Question | FALSE as a fair question | The first screen says 80%, "the same for every gate on the partner" | F1 |
| pu-14 | Lab numbers (S, T) | Ideal model | PROVEN | See Lab | Lab |

## Proofs

1. ρ = Σ_{i≤r} p_i|i⟩⟨i| with p_i > 0. Ψ = Σ√p_i|i⟩|r_i⟩ with orthonormal r_i has unit length, and tr_R kills the terms i ≠ j, so it gives ρ. If Φ on A⊗R gives ρ, the Schmidt rank of Φ is rank ρ = r and is at most dim R. So r levels are needed and enough.
2. Let Ψ′ also give ρ and v_i = (⟨i|⊗I)Ψ′ over an eigenbasis. ⟨v_j|v_i⟩ = ⟨i|ρ|j⟩ = p_i δ_ij. So v_i = √p_i r′_i with orthonormal r′_i for p_i > 0, and v_i = 0 else. The map r_i → r′_i keeps inner products. It extends to a unitary when the helpers have equal size, and to an isometry from the smaller to the larger.
3. For a basis b_k of R let a_k = (I⊗⟨b_k|)Ψ. Then Σ|a_k⟩⟨a_k| = tr_R ΨΨ† = ρ, which a gate on R cannot change. Now let ρ = Σ_{k≤N} q_k|φ_k⟩⟨φ_k|. Ψ″ = Σ√q_k|φ_k⟩|k⟩ on a helper of size N purifies ρ. If N ≥ dim R, proof 2 gives an isometry V with Ψ″ = (I⊗V)Ψ, and E_k = V†|k⟩⟨k|V is a measurement on R that leaves φ_k with chance q_k. If N < dim R, add members with q_k = 0. For N > dim R a basis test has too few results.

The script used only Python's standard library, its own eigenvalue solver and seed 656, and none of the lesson's code. Worst gap 1.05e-8, tolerance 1e-7. Proof A4 in batch 05 reaches the same results another way.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out; some copies were reused from an audit of the same day after a check of the hash. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=356 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 356 to 358 (printed 350 to 352): definition, existence, "rank(ρ) ... necessary and sufficient" |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=363 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 363 and 364 (printed 357 and 358): unitary equivalence |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=366 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 366 to 368 (printed 360 to 362): the theorem of Hughston, Jozsa and Wootters |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=184 | v8 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | §5.1, Definition 5.1.1 p. 184, Theorem 5.1.1 p. 185 (PDF = printed) |

No new source. The cited pages were opened a second time the same day. No page was wrong.

## Lab

S is also used by the bit-commitment lesson, so it did not change. The new texts and the Guess are in `src/lib/sims/purification-words.ts`. The old `guess` and text functions stay in S, unused by this page.

- All 9,231 settings against own formulas: chances, states, purities and heights agree within 6.7e-16.
- Before the fixes: at 28 settings the two partner chances did not add to 100. Example: 51% and 60° said "51%" and "50%" where the values are 50.5% and 49.5%. In 166 texts a small real term was left out without a word in that line. Example: 76% and 1° said A is "1.00|0⟩".
- After the fixes a test reads both chances at each of the 9,231 settings: right within the rounding, 100 in sum, and 0% or 100% only for a sure result.
- Browser at 1280 px: 56 settings, 40 pairs, the preset and the Guess (one wrong and the right choice): 0 mismatches, 0 console errors. Pages at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: 0 problems.
- Planted errors: `mutall.mjs` made 80 changes in the new file (9 unseen) and 309 in S (101 unseen). Each unseen one was run over all settings: no text and no number to 1e-9 changed. Many of those in S are input checks and helper functions the page does not call.

## Findings

| No | Severity | Place | Why wrong | Fix |
|---|---|---|---|---|
| F1 | P2 | S, Guess | The start screen gave the answer | 1fee1386: the question is now what state A is left in |
| F2 | P2 | L30 | Student level never said that each finite mixed state has a purification, or how large the partner must be | 1fee1386 |
| F3 | P2 | L2, L3, L22 | "Of the same state" was missing | 1fee1386 |
| F4 | P3 | L18, L42, L50, S, T | A purification is a state, not an act; needed size; eigenvalue 0; exact states shown as "1.00\|0⟩", rounded numbers without "about", chances that did not add to 100. Student level now says that a purification is mathematics and not a history | 1fee1386, 19e58e8b |
| F5 | P2 | S, Guess | The student text gives the state after the 90° turn, so it answered the Guess; one choice was ruled out by the text | 2bd7d69b, 229d59a4: the question is now the 180° turn |
| F6 | P2 | L2, L56, T | "Auxiliary system" beside "extra system"; "isometry" and the lab words "ρ" and "purity" without a meaning | 854c44a0 |
| F7 | P3 | S | An amplitude of 0.99996 shown as 1.00 | c513ffc8 |
| F8 | P3 | L32, new text | "As many levels as there are chances above zero": repeats and "that many is enough" were not said | ea9e4090 |

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pu-02b | Two purifications of the same state on the same extra system differ by a unitary there | PROVEN | Proof 2 |
| pu-05b | Such a pair is called a purification of the first qubit's state | SOURCE-VERIFIED | Watrous p. 356 |
| pu-08b | Any mixed state of finite size has one: one partner state per chance above zero, √chance in front; the partner needs at least that many levels | PROVEN | Proof 1 |
| pu-08c | The purification does not say how A was made, only that such a pure pair is possible | PROVEN | Proof 1 gives a state for any ρ, whatever made it |
| pu-09b | No smaller R works; v_i = 0 for eigenvalue 0; Ψ′ = Σ√p_i\|i⟩\|r_i⟩ | PROVEN | Proofs 1, 2 |
| pu-13b | Guess: partner turned by 180° and read as 0 leaves A in \|1⟩, chance 20% | PROVEN | R_Y(180°) sends \|0⟩ to \|1⟩ and \|1⟩ to −\|0⟩: √0.8\|01⟩ − √0.2\|10⟩ |

## Not checked

- Screen readers (#587).
- The online link check for all references (weekly job).
- The heavy browser suites for the whole site. Only this lesson's pages and tests ran.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at all 9,231 settings, with 0 wrong. The review found that one sentence drew the least partner size from a construction that only shows what is enough; it was repaired before this revision.
