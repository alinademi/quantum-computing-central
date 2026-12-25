# entanglement-entropy: adversarial audit

Ticket [#656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 05](../batch-05.md), Group A. It was read after the claim list and the attacks below, except for a short look at its table headers just before the lab run.

L = `src/content/stops/entanglement-entropy.mdx`, S = `src/lib/sims/entanglement-entropy.ts`, T = `src/components/tools/HalfEntropy.astro`.

**Scope (curriculum):** quantify bipartite pure-state entanglement in ebits by either reduced von Neumann entropy; distinguish mixed-state entropy. **Needs:** schmidt, powers-and-logs.

**Setting for every row:** finite dimension, unit states, one copy unless the row says more.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ee-01 | Entropy of one half of a pure pair: 0 for a product, 1 bit (one ebit) for a Bell pair (L2, L3, L18, L20) | Theorem | PROVEN | Unequal sizes: S_A = S_B although the number of zeros differs | Proof 1; Wilde Theorem 11.2.1 |
| ee-02 | Myth: the entropy of one half "is above 0 because the information sits in the link between the halves" (L6) | Reason | FALSE as a reason | A product pair has a joint pure state too and entropy 0 | F3 |
| ee-03 | Kid: "a pure state of its own" (L20) | Word | Undefined at that place | - | F5 |
| ee-04 | Student: fair coin 1 bit, 90/10 about 0.47 (L30) | Example | PROVEN; a chance of 0 was not covered | 0.4690; log2(1/0) has no value | F5 |
| ee-05 | At most 1 bit for two qubits; a gate on one qubit keeps the weights; no basis gives less surprise than E (L32) | Theorem | PROVEN | 600 random complex states, random bases | Proofs 1, 2 |
| ee-06 | Needs a pure pair: the coin over 00 and 11 gives A 1 bit with no entanglement (L34, L62) | Counterexample | PROVEN | It is a mix of products | Direct |
| ee-07 | Student: many copies, "with local actions and messages" (L36) | Theorem; many copies | FALSE as written | A quantum message can carry half of a new Bell pair, so no rate limit holds | F2 |
| ee-08 | E = S(ρ_A) = S(ρ_B), S(ρ_AB) = 0, 0 log 0 = 0, E ≤ log2 min(d_A, d_B) and when equal, U_A⊗U_B, additivity (L42 to L46) | Theorem | PROVEN | 2 × 3 with equal weights reaches log2 2 | Proof 1; Wilde pp. 325 and 326 |
| ee-09 | Gibbs state: thermodynamic entropy is k_B ln 2 times S (L46) | Definition; equilibrium | PROVEN | Change of the log's base | S_th = −k_B tr ρ ln ρ |
| ee-10 | C formula and h(p) for two qubits (L48 to L56) | Theorem | PROVEN | Random complex states | μ² − μ + C²/4 = 0 |
| ee-11 | S(ρ) is the least Shannon entropy over orthonormal bases; rank-one POVM at least E; {I} gives 0 (L58) | Theorem | PROVEN | Random rank-one POVMs with more results than levels: none below E | Proof 2; Aaronson eq. 11.6 |
| ee-12 | Best rates for concentration and dilution are E, error to zero, not one copy (L60) | Theorem; LOCC, independent copies | SOURCE-VERIFIED | Conditions present | Wilde Theorem 19.4.1, p. 541; batch 05, A7 |
| ee-13 | Lab readout: "X bits ... above the entanglement entropy of X bits" (S) | Text | Contradicts itself | p = 5%, measured at 5°: 0.29 above 0.29 (0.2937 and 0.2864) | F1 |
| ee-14 | Lab readout: "under 0.01 bits ..., equal to the entanglement entropy" of 0 (S) | Text | FALSE | p = 0%, measured at 180°: rounding dust 4e-31 | F1 |
| ee-15 | Lab numbers, Guess 1 bit (S, T) | Ideal model | PROVEN | See Lab | Lab |

## Proofs

1. With Schmidt weights p_i = λ_i² (see [schmidt](schmidt.md), proof 1) both reduced states have the nonzero eigenvalues p_i, so both entropies are Σ p_i log2(1/p_i). A term with p = 0 adds 0, the limit of p log2(1/p). Each term is at least 0, so E = 0 only for one weight 1, a product. log is concave, so E ≤ log2 Σ p_i/p_i = log2 r ≤ log2 min(d_A, d_B), with equality only for equal weights and full r. U_A⊗U_B keeps p_i. For two pairs the weights are p_i q_j and the logs add.
2. Let E_j = |v_j⟩⟨v_j| with Σ_j E_j = I and t_ji = |⟨v_j|i⟩|² in the eigenbasis of ρ. Then Σ_j t_ji = 1, s_j = Σ_i t_ji = ‖v_j‖² ≤ 1 and q_j = Σ_i t_ji p_i. With f(x) = −x log2 x concave and f(0) = 0: f(q_j) ≥ Σ_i t_ji f(p_i), since the weights add to at most 1. Sum over j: H(q) ≥ Σ_i f(p_i) = S(ρ). An orthonormal basis is the case s_j = 1, and the eigenbasis reaches S(ρ).

The script used only Python's standard library, its own eigenvalue solver and seed 656, and none of the lesson's code. Worst gap 1.05e-8, tolerance 1e-7. Proofs A5 to A7 in batch 05 agree; A7 holds the many-copy proof.

## Source manifest

All opened 2026-12-25, HTTP 200, logged out; some copies were reused from an audit of the same day after a check of the hash. Copies are kept outside git and can be fetched again at the same address.

| Key | Address | Version | SHA-256 | Places read |
|---|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=78 | 2018 notes | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | §11.2, eqs. 11.5 and 11.6 p. 78; §11.2.1 from p. 78, eqs. 11.7 and 11.8 and the example .942 p. 79 (PDF = printed) |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=325 | v8 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | Theorem 11.2.1 p. 325, additivity p. 326 |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=541 | v8 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | Theorem 19.4.1 and Remark 19.4.1 p. 541; protocol p. 540 |
| bennett-1996-concentration | https://arxiv.org/pdf/quant-ph/9511030v1#page=5 | v1 | `38e44b76c092507786e21ea312e53295109e844e7c8417a1369ddc7d5f0190c0` | Ebit p. 2, Schmidt projection pp. 5 to 7, rate pp. 7 and 8, dilution pp. 15 and 16 (PDF = printed) |

No new source. The cited pages were opened a second time the same day. One row was wrong: `docs/references.md` gave pp. 14 to 16 for dilution, which is on pp. 15 and 16. The row now links to p. 5 of the PDF (1ea53a52).

## Lab

About 17 other lessons use S, so it did not change. The new texts and the Guess are in `src/lib/sims/entanglement-entropy-words.ts`. The old `guess`, `readout` and `pairKet` stay in S, unused by this page.

- All 138,269 settings against h(p) and (1 + (1 − 2p) cos(φ − α))/2: entropies agree within 1.2e-14.
- Before the fixes: 22,496 settings had the text of ee-13 and 28 had that of ee-14. Four real amplitudes showed as "0.00" and eight as "1.00" though not 1.
- After the fixes a test reads the sentence and the note at each of the 138,269 settings.
- Browser at 1280 px: 225 settings, Lowest, 200 shots (the limit) and the Guess (one wrong and the right choice): 0 mismatches, 0 console errors. Pages at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: 0 problems.
- Planted errors: `mutall.mjs` made 131 changes in the new file (28 unseen) and 364 in S (117 unseen, with 2 of them now seen by new tests). Each unseen one was run over the settings. The new file: no text and no number to 1e-9 changed. In S one is left: `/ n` against `* n` for the squared length n, which is 1 up to rounding. It changes the last bit of a weight, and the page prints no text from it: for one weight of 1 it writes "One weight is 100%".

## Findings

| No | Severity | Place | Why wrong | Fix |
|---|---|---|---|---|
| F1 | P2 | S, readout and T, note | "0.29 above 0.29", and "under 0.01 ... equal to" 0 | 1ea53a52: "by less than the rounded numbers show", and exact 0 |
| F2 | P2 | L36 | Messages must be ordinary (classical) ones | 1ea53a52, with n × E spelled out |
| F3 | P2 | L6 | The reason fits a product pair as well | 1ea53a52 |
| F4 | P3 | references.md, L60 | Page numbers; "ch. 19" was no exact place | 1ea53a52 |
| F5 | P3 | L20, L30, S, T | "Pure state" at kid level; a chance of 0; "≈" before exact kets; the Guess reason did not name the controls | 1ea53a52, 19e58e8b, 08ac88bb |
| F6 | P2 | S, Guess | The kid text gives 1 bit in any basis for a Bell pair, so it answered the Guess | 2bd7d69b: the question is now p at 90% against 10% |
| F7 | P2 | L46, L58 | "POVM" and "Gibbs" without a meaning or a link | 854c44a0 |
| F8 | P2 | L18 | Kid level did not say that either half gives the same count, which the curriculum asks for | ea9e4090 |
| F9 | P3 | L32, new text | "Any basis (a test with two results)" holds only for a qubit | ea9e4090 |

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ee-02b | It is above 0 because one half of an entangled pair has no pure state of its own, however exactly the pair is known | PROVEN | Proof 1: S = 0 only for one weight |
| ee-04b | A chance of 0 adds nothing | PROVEN | Proof 1 |
| ee-07b | n copies of a pure pair with entropy E: almost n × E Bell pairs with local actions and classical messages, and back from a little more; as n grows the error goes to zero and both rates go to E | SOURCE-VERIFIED | Wilde Theorem 19.4.1 and Remark 19.4.1, p. 541; Bennett et al. pp. 5 to 8, 15 and 16 |
| ee-08b | Kid: either half gives the same count | PROVEN | Proof 1: S(ρ_A) = S(ρ_B) for a pure pair |
| ee-13b | A value above E that rounds to the same number says so | PROVEN | Test over each setting |
| ee-15b | Guess: p at 10% and at 90% have the same entropy, about 0.47 bits | PROVEN | h(p) = h(1 − p) = 0.4690 |

## Not checked

- Screen readers (#587).
- The online link check for all references (weekly job).
- The heavy browser suites for the whole site. Only this lesson's pages and tests ran.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at 138,269 settings, with 0 wrong. The review found that the kid level did not say that either half gives the same count; it was added before this revision.
