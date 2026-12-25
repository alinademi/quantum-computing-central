# partial-trace: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/partial-trace.mdx`, S is `src/lib/sims/partial-trace.ts`, T is `src/lib/sims/partial-trace.test.ts`, C is `src/components/tools/HalfPair.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md#partial-trace); it was opened only after the attacks below. Result: FIX. The mathematics holds. The lab showed the Guess answer at the start, one hint was false, and rounded numbers were not marked.

Numbers named "own" come from plain Python 3.12 with matrices written out by hand. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pa-01 | tr_B is the linear map with tr_B(M ⊗ N) = tr(N) M (L:40 to 44) | Definition | SOURCE-VERIFIED | Not only for states: any operator | Watrous (p. 288, printed 282); Wilde Definition 4.3.4 (p. 142, printed 142) |
| pa-02 | Block rule and index formula (L:32, 46) | Theorem; any finite dimensions | PROVEN | 300 random complex, mixed cases with parts of dimension 1 to 4: 5e-16. Rows and columns swapped give other values, so the order matters | P1 |
| pa-03 | It is the one operator that gives the right local values for every M (L:46) | Theorem | PROVEN | The page gave no reason; now it does. The rule for tracing out A was missing too | P2 |
| pa-04 | Same as measuring B in any orthonormal basis and ignoring the result (L:46) | Theorem | PROVEN | Random complex bases, unequal dimensions: 2e-15 | P3; Watrous (p. 287, printed 281) |
| pa-05 | A trace-preserving operation on B leaves ρ_A (L:46) | Theorem; all runs kept | PROVEN | Random channels: 4e-16. Keep only runs with B = 0: it changes, and the page has the condition | P3; Aaronson (pp. 48, 49, printed the same) |
| pa-06 | Half a Bell pair is I/2, every basis test is 50/50 (L:3, 6, 18, 32, 48 to 54) | Theorem; tests in an orthonormal basis | PROVEN | A trine test gives 1/3 each; "trine" was not explained | P4; Watrous (pp. 285, 286, printed 279, 280); Wilde eqs. 4.125 to 4.130 (p. 140, printed 140) |
| pa-07 | A photo half "still shows something exact", "every orthonormal basis" (L:22) | Kid text | FALSE as an explanation | The photo came only where it breaks, and the words are not for a kid | Rewritten: the photo first, "whichever basis you pick" |
| pa-08 | ρ_A pure exactly when a pure pair is a product; shared nonzero eigenvalues (L:58) | Theorem; pure pair | PROVEN | Unequal dimensions: tr ρ_A^k = tr ρ_B^k to 7e-16. Not true for a mixed pair, and the page says "pure" | P5 |
| pa-09 | Changing a setting reuses the random draws (C:42) | Claim about the lab | FALSE | A new setting clears all draws; the note below it said so | C; now "clears the results" |
| pa-10 | Lab numbers, texts and Guess (S, C) | Exact odds, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

## Proofs

**P1, blocks.** The operators |a⟩⟨a'| ⊗ |b⟩⟨b'| span all operators, and tr |b⟩⟨b'| is 1 for b = b' and 0 else. So the entry (a, a') is Σ_b ⟨ab|ρ|a'b⟩: the trace of block (a, a'). For tr_A the same step adds the diagonal blocks.

**P2, only one.** For ρ = M' ⊗ N', tr[(M ⊗ I)ρ] = tr(MM') tr(N') = tr(M tr_B ρ), and both sides are linear in ρ. If X fits too, tr(M(X − ρ_A)) = 0 for every M. M = (X − ρ_A)† gives the sum of |entries|² of X − ρ_A, so X = ρ_A.

**P3, measuring or changing B.** For any operation with ΣK†K = I on B, tr[(M ⊗ I)Σ(I ⊗ K)ρ(I ⊗ K†)] = tr[(M ⊗ I)ρ]. By P2, ρ_A stays. Measuring in a basis is the case K = |b⟩⟨b|.

**P4, Bell pair.** The entries (00,00) and (11,11) are 1/2 and lie on diagonals of blocks; (00,11) and (11,00) do not. So ρ_A = I/2 and ⟨u|ρ_A|u⟩ = 1/2 for every unit u. A trine operator has trace 2/3, so its chance is 1/3.

**P5, pure pair.** With the coefficients in a matrix C, ρ_A = CC† and ρ_B is the transpose of C†C. These have the same nonzero eigenvalues. Rank one means C = uvᵀ, a product.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. The cited place of every SOURCE-VERIFIED row was opened and read. Page numbers are PDF pages; the printed page is given where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1, the only one | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | pp. 285 to 288 |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | arXiv v8 | 2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee | Section 4.3.3 (pp. 139 to 142) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 6.1.3 (pp. 48, 49) |

No separate search for errata of the books and lecture notes was made; every formula taken from them is also proved above.

## Lab comparison

All 202 settings (0 to 100%, with and without the CNOT) and all counts of 100, 200 and 300 pairs were rebuilt from whole-number arithmetic: state, four sums, matrix, purity, angle, odds and every text to its end. Before the fix the lab opened on the Bell pair, so the odds 50% / 50% of the Guess stood on the page. Exact amplitudes such as 0.80 and 0.60 had "≈", rounded angles such as 66.4° had nothing, and an exact 28.5% (57 of 200) could show as 28%. After the fix: 0 differences. In the browser every control and hostile slider values (−5, "abc", 1e9) ran at 320 and 1280px without an error.

The last run changed S in 365 places, one at a time; `partial-trace.test.ts` ran (only this file). The tests see 325 (229 of 295 before). Each of the other 40 was then run over all 202 settings, with 1, 100, 200 and 300 fixed random pairs in a test. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, none of the 40 changed a text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: the other order of a sum or product, `<` against `<=` at a limit that this run did not reach, a pure state read from its other column, and test names that the type check would catch.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | C:8 | The Guess answer could be read in the start of the lab | [4364cce4](https://github.com/alinademi/quantum-computing-central/commit/4364cce4a66679b1e6b0a521f49fb41a16481e56) |
| P2 | C:42 | pa-09 | [4364cce4](https://github.com/alinademi/quantum-computing-central/commit/4364cce4a66679b1e6b0a521f49fb41a16481e56) |
| P2 | S:156 to 233 | Rounded and exact numbers not told apart; the Guess did not use the labels on the page | [4364cce4](https://github.com/alinademi/quantum-computing-central/commit/4364cce4a66679b1e6b0a521f49fb41a16481e56) |
| P2 | L:16 to 22 | pa-07; RY, ρ_A, purity and the Born rule in the lab were not explained at the kid level | [dad12674](https://github.com/alinademi/quantum-computing-central/commit/dad12674867d99b8a4c8233237284159ea3bcf2e) |
| P2 | L:46, 54 | pa-03, pa-06: no reason for "the one operator", no rule for the other part, "trine" not explained | [dad12674](https://github.com/alinademi/quantum-computing-central/commit/dad12674867d99b8a4c8233237284159ea3bcf2e) |
| P2 | T | 66 changes of the lab were seen by no test | [4364cce4](https://github.com/alinademi/quantum-computing-central/commit/4364cce4a66679b1e6b0a521f49fb41a16481e56), [8cc4a1a7](https://github.com/alinademi/quantum-computing-central/commit/8cc4a1a75e4bf93dfd40f466569affa1068ceff4) |
| P3 | L:30 | "Complex-conjugated" at the student level | [dad12674](https://github.com/alinademi/quantum-computing-central/commit/dad12674867d99b8a4c8233237284159ea3bcf2e) |
| P2 | L:28 to 34 | The student level did not explain the RY gate of the lab, the purity, or why a pure A means a product | [35fc3d5f](https://github.com/alinademi/quantum-computing-central/commit/35fc3d5ffafe8a691d691d45be4031e01e0ff4f8) |
| P2 | T | 1 change of the pair count in the readout was seen by no test | [c51cfff4](https://github.com/alinademi/quantum-computing-central/commit/c51cfff4a78b87bf5f458eb56846dccf9381c52e) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The kid level starts with the photo and explains the lab words. The engineer level gives the rule for tracing out A, proves that the reduced state is the only one that fits, and says what a trine test is. The lab starts at 20% with no CNOT, says that a new pair clears the results, and marks rounded numbers. The student level explains the RY gate, the purity and the product.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The audit above rebuilt all 202 settings and all counts of 100, 200 and 300 pairs from whole-number arithmetic, 0 differences.
