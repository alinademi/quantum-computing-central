# monogamy: adversarial audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited 2026-12-25 at commit 45aae724e8f4cc2290464c0245f4e040373f11b5. Line numbers refer to `src/content/stops/monogamy.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md), read only after the attack below.

**Verdict:** every number and theorem holds. The reason for the main fact was missing or invalid at student and engineer level, and the lab answered its own Guess. Both are fixed.

**Scope (curriculum):** a qubit that is maximally entangled with another is uncorrelated with the rest; squared-concurrence monogamy for qubits. Present at all three levels after the fix.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| mo-01 | A qubit maximally entangled with one qubit shares no correlation with a third (2, 3, 6, 17, 49) | Theorem; two qubits at tangle 1, any rest | PROVEN | Looked for a mixed two-qubit state of tangle 1: none, P1. A mixed total state changes nothing | P1; Aaronson 10.1.2, PDF p. 74 | M1 |
| mo-02 | Student: Carol matches half the time in 0/1 and in +/−, so nothing links her to Alice (29) | Argument from two tests | FALSE as an argument | Counterexample: Alice and Carol share a random list in the Y test. They match half the time in 0/1 and in +/−, and always in Y. The conclusion holds here, but by P1, not by the two tests | P1 | M1 |
| mo-03 | Preparation, the state, 75% and about 85% at 45° (29, 31, 51-57) | Circuit, Born rule | PROVEN | All 91 angles computed apart from the lab, largest difference 1.8e-8 | P2 | none |
| mo-04 | Tangle by the spin-flip formula (33, 41) | Definition | SOURCE-VERIFIED | Checked against the determinant form on pure states | Coffman et al., p. 3 | none |
| mo-05 | τ_AB + τ_AC + τ_ABC = 4 det ρ_A ≤ 1, τ_ABC ≥ 0, the same for every focus (43-49) | Theorem; pure states of three qubits | PROVEN; SOURCE-VERIFIED | 1,500 random complex states, all three focus qubits: largest error 2.1e-8 | P3; Coffman et al., Eq. 11-12 p. 5, Eq. 21-24 p. 9-10 | none |
| mo-06 | Mixed states: the sum is at most the smallest average, their Eq. 14 (49) | Theorem; convex roof | PROVEN; SOURCE-VERIFIED | Random mixed states: largest sum 0.854 | P4; Coffman et al., Eq. 13-14 p. 6 | none |
| mo-07 | The bound for any number of qubits (59) | Theorem; qubits only | SOURCE-VERIFIED | 600 random states of 4 and 5 qubits: least slack −4e-16, that is 0 up to rounding | Osborne and Verstraete, Eq. (1) p. 1, proof p. 2-3 | none |
| mo-08 | Values of the family, GHZ (0, 0, 1) and W (4/9, 4/9, 0) (33, 35, 57) | Values | PROVEN | Own code: same | P2 | none |
| mo-09 | It can fail beyond qubits: three-level antisymmetric state, 1 + 1 against 4/3 (59) | Counterexample; tangle as smallest average of 2(1 − tr ρ_A²) | PROVEN; SOURCE-VERIFIED | Own code: 1, 1, 4/3 | P5; Ou, state (10) and result (14), p. 2 | M4 |
| mo-10 | Entanglement of formation, 0.601 each at 45°; concurrences add to √2 (59) | Values | PROVEN | 0.600876 each, sum 1.20175 | P2; Coffman et al., p. 7 (0.601) | none |
| mo-11 | A list can be shared by any number; GHZ pairs look like shared lists; an even number of − (21, 35) | Fact | PROVEN | GHZ minus any qubit is the even mix of 00 and 11, which is separable | P2 | none |
| mo-12 | Pizza picture and where it breaks (19, 23) | Picture | PROVEN | The sum may stay below the whole (W: 8/9). The page says "never more than" | P3 | none |
| mo-13 | Lab: chances, tangles, words; Guess (63-66) | Exact simulation, sampled | PROVEN after the fix | See Lab | Lab | M2, M3 |

The page makes no claim about key distribution, so none was checked. The curriculum does not ask for one.

## Proofs

**P1.** Let λ₁ ≥ … ≥ λ₄ be the square roots of the eigenvalues of ρρ̃ for ρ = ρ_AB. ρ̃ = (σ_y⊗σ_y)ρ*(σ_y⊗σ_y) has the same eigenvalues as ρ, so tr ρ̃² = tr ρ². By Cauchy and Schwarz Σλᵢ² = tr(ρρ̃) ≤ √(tr ρ² · tr ρ̃²) = tr ρ² ≤ 1. Tangle 1 means λ₁ − λ₂ − λ₃ − λ₄ = 1, so λ₁ ≥ 1 and tr ρ² = 1: ρ_AB is pure. (20,000 random mixed states of rank 1 to 4: tr(ρρ̃) never above tr ρ².) If ρ_AB = |φ⟩⟨φ|, every vector at right angles to φ on AB has chance 0 in the whole state, so the whole state lives on φ ⊗ C and equals ρ_AB ⊗ ρ_C.

**P2.** H and CNOT give (000 + 110)/√2, the gate gives (000 + cos t 110 + sin t 101)/√2. In 0/1, Bob matches with chance (1 + cos² t)/2 and Carol with (1 + sin² t)/2. In +/−, the chances are (1 + cos t)/2 and (1 + sin t)/2, since XX on the pair has mean cos t or sin t. At 45°: 3/4 and 0.8536. For α100 + β010 + γ001 the pair AB is α10 + β01 mixed with 00. The vector 00 adds no concurrence and has no spin-flip overlap with the first, so the tangle is 4|αβ|². W: 4/9 each and 4 · (2/3)(1/3) = 8/9 in all, so 0 is left. GHZ: each pair is an even mix of 00 and 11, tangle 0; XXX leaves GHZ unchanged, so the number of − is even. E = h((1 + √(1 − 1/2))/2) = 0.600876.

**P3.** Write a for the four amplitudes with A = 0 and b for those with A = 1, and p_ij = a_i b_j − a_j b_i, with i, j the values of BC. Then 4 det ρ_A = 4 Σ|p_ij|² over i < j. The two spin-flip matrices are M_AB with entries −2p₀₂, −2p₁₃ and −(p₀₃ + p₁₂) off the diagonal, and M_AC with −2p₀₁, −2p₂₃ and −(p₀₃ − p₁₂). For rank at most 2, τ = ‖M‖² − 2|det M|. The two norms add up to 4 det ρ_A, and p₀₁p₂₃ − p₀₂p₁₃ + p₀₃p₁₂ = 0 makes the two determinants equal in size. So τ_ABC = 4|det M_AB| ≥ 0. Written out in the amplitudes it does not change when the qubits are permuted. 4 det ρ_A = 4x(1 − x) ≤ 1.

**P4.** Use P3 on each member of the best decomposition of the mixed state. The pair tangles are smallest averages, so they are at most the average over the members.

**P5.** One system of the antisymmetric state has ρ = I/3, so 2(1 − 1/3) = 4/3. A pair is the even mix over the antisymmetric plane of dimension 3. Every vector there has the two equal nonzero weights 1/2, so 2(1 − 1/2) = 1 in every decomposition.

## Lab

All 91 angles and GHZ were compared with separate code: tangles, both match chances, both partners. Largest difference 1.8e-8. Every text is now tested to its last word. The old Guess asked for the chance shown on the start screen; the new one asks about Carol at 60°, which neither the start screen nor the text gives. In the browser every control was used by keyboard at 320 and 1280 px, with no error and no overflow.

`mutall` made 303 one-place changes; 51 go unseen (60 of 288 before). Each was run over all angles, both states, all texts and the drawn runs: none changes a number, a text or a draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| M1 | P2 | lines 29, 49 | Student level had the main fact only as two matching tests, which do not prove it (mo-02). Engineer level said that tangle 1 forces a pure pair without the reason. | 67b1ce66e908c4bec978b3bfdbc6f6e0328ec4e1 |
| M2 | P2 | `monogamy.ts:298` | The Guess was answered on the start screen ("Expected to match 50%"). | 67b1ce66e908c4bec978b3bfdbc6f6e0328ec4e1 |
| M3 | P2 | `monogamy.ts`, `PassTheLink.astro` | Rounded numbers stood without ≈. | 67b1ce66e908c4bec978b3bfdbc6f6e0328ec4e1 |
| M4 | P2 | line 59 | The three-level failure was named, but its measure was not defined. | 67b1ce66e908c4bec978b3bfdbc6f6e0328ec4e1 |
| M5 | P3 | sim, references | "1 degrees"; the label "Tangle" did not say with whom; the page of one paper was wrong in the reference list. | 67b1ce66e908c4bec978b3bfdbc6f6e0328ec4e1 |
| M6 | P2 | `monogamy.test.ts` | The Guess texts and one readout ending could change unseen. | e0e828f333093a661c9e5ced0ce1cf0ceda8c820 |
| M7 | P2 | Guess | The student text gives the 75% at 45° that the second Guess asked for. | 2bd7d69ba0c19a34bfc0e620c0ba5a6b9f346fba and 229d59a4c0de7eb62a56c033cba096c48d662f94 |
| M8 | P2 | lines 2, 3, 33, 49 | "Convex roof" had no meaning; "fully entangled" and "maximally entangled" were not tied together. | 854c44a05b592e1fac4c1db5bc9e4cbe8612fbf4 |
| M9 | P3 | line 49, new text | The engineer reason for "pure" used, without saying so, that the tangle is convex (Coffman et al., p. 6, footnote 2). The new proof does not need it. | ea9e4090968c55da04a1350d6f787a31b0beea1f |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. PDF page first, printed page in brackets where it differs. The cited page of every row was opened.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| coffman-2000-distributed | https://arxiv.org/abs/quant-ph/9907047v2 | v2 | `5baa5c51c776fea5f13857d5fdfe77d795082c17b07906dbdc02fd86a27e885e` | p. 3 definition; p. 5 Eq. 11-12; p. 6 Eq. 13-14; p. 7 family and 0.601; p. 8-10 three-way tangle |
| osborne-2006-monogamy | https://arxiv.org/abs/quant-ph/0502176v5 | v5 | `e471eb2b48a74b6de8068c2bf446a93de21aa282ea28479db6402b3c7ee125e1` | p. 1 Eq. (1); p. 2-3 proof and mixed states |
| ou-2006 (link in the text) | https://arxiv.org/abs/quant-ph/0612127v3 | v3 | `1a31931bb5fc6f5907199d2abe9b2ef4a413e85ac4559f0faf732ee782f2b5d4` | p. 2, state (10), result (14) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=73 | as served 2026-12-25 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 73-74, 10.1.2 |

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

New: the reason why tangle 1 leaves no link of any kind (P1; engineer level now has the direct proof), at student and engineer level; the measure used for three-level systems (P5); the Guess and its reason: at 60° Carol matches with 1/2 + sin²60°/2 = 7/8 and Bob with 1/2 + cos²60°/2 = 5/8 (P2).

## Not checked

The proof of the bound for any number of qubits was read in the paper, not worked out again here; batch-05 has its own version, which was not checked again. The journal texts of the papers. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at all 91 angles and for GHZ, with 0 wrong. The review tried to break the new proof with 80,000 random states of rank 1 to 4: the largest tangle of a mixed state was 0.995.
