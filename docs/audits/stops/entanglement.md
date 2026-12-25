# entanglement: adversarial audit

Ticket [#651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited commit `3b790ae0b47b85df68274a613571dbe073d9abd7`, 2026-12-25. Line numbers are at that commit; later fixes move lines. The earlier audit is [batch 03](../batch-03.md). It was read only after the attack below.

L = `src/content/stops/entanglement.mdx`, S = `src/lib/sims/entanglement.ts`, C = `src/components/tools/LinkedPairs.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| en-01 | A pure pair is entangled when it is not one state per qubit; a mixed one when it is not a chance mix of such pairs (L2, L3, L20, L28, L38, L46) | Definition; two qubits | PROVEN | Consistent: a pure state that is a mix of products is itself a product, since a pure state is extreme | Watrous, entangled states, p. 46; Zwiebach §2 |
| en-02 | Product exactly when ψ00ψ11 − ψ01ψ10 = 0 (L28 one direction, L38 to L42 both) | Theorem; unit two-qubit vector, complex | PROVEN | 200,000 random complex products: gap 0 each time. The other direction is by proof only | Proof 1; Zwiebach eqs. 2.43 to 2.49 |
| en-02a | "The amplitude matrix of a product has rank one, so \|ψ⟩ is a product exactly when" (L38) | Reason | FALSE | It gives only "a product has gap 0". "Gap 0 means a product" needs that every nonzero rank-one matrix has the form a_j b_k | Finding F2 |
| en-03 | H on A, then CNOT, on 00 gives Φ+, gap 1/2 (L30, L44); \|+⟩\|+⟩ has gap 0 (L44) | Example | PROVEN | Matrices multiplied out | Aaronson §5.3.2, eq. 5.7 |
| en-04 | U ⊗ V multiplies the gap by det U det V, so cannot create entanglement (L44) | Theorem; unitary gates | PROVEN | 5,000 random complex unitary pairs and states | det(UAVᵀ) = det U det A det V, and det U det V ≠ 0 |
| en-05 | Φ+ agrees in both tests; the coin pair always, then half the time (L18, L30, L32, L52) | Theorem; ideal | PROVEN | H ⊗ H leaves Φ+ alone; on 00 or 11 it gives four chances of 1/4 | Proof 2 |
| en-06 | Separable pairs score at most 150% (L3, L32, L52; C note) | Theorem; one-qubit states of any purity, any mix | PROVEN | 200,000 random complex products reach 1.4996, none passes 1.5 | Proof 2 |
| en-07 | √(1−p)\|00⟩ + √p\|11⟩ has P_X = 1/2 + √(p(1−p)) (L52) | Theorem; 0 ≤ p ≤ 1 | PROVEN | All p = k/100, ends included | Proof 2 |
| en-08 | The test works one way: (\|01⟩ + \|10⟩)/√2 scores 1 (L32, L54) | Counterexample | PROVEN | Also Φ− scores 1 and Ψ− scores 0 | Proof 2 |
| en-09 | Boxes with fixed answers can reach 200%, so the score is a witness and not a Bell inequality (L6, L22, L32, L54) | Counterexample | PROVEN | Both boxes answer 0 in both tests | By hand |
| en-10 | "Violating a Bell inequality ... requires locality and measurement independence" (L54) | Theorem | FALSE | The reverse. A nonlocal model breaks it: Bob sees x and answers x AND y, Alice answers 0, and S = 4. Those are the assumptions of the bound; a violation says that they cannot both hold | Finding F1 |
| en-11 | "Z/Z", "X/X", "separable", "singlet" in the answer and the myth; "X/Z axes" and "local models" at student level (L3, L6, L32) | Terms | FALSE | No level but the engineer one gives them a meaning, and the needed lessons (measurement, multi-qubit) do not either | Finding F3 |
| en-12 | The myth has its counterexample (L5, L6) | Myth | FALSE | "Linked means entangled" is refuted by a linked pair that is not entangled. The text only said what Φ+ does | Finding F3 |
| en-13 | Lab: ket, amplitudes, source, split test, chances, score, verdict; Guess 50% | Exact and sampled | PROVEN | See Lab | Lab |
| en-14 | "\|ψ⟩ ≈ \|00⟩", "\|ψ⟩ ≈ (\|00⟩ + \|11⟩)/√2" (C36, C246) | Lab text | FALSE (P3) | Those kets are exact | Finding F4 |

## Proofs

1. If ψ_jk = a_j b_k then ψ00ψ11 − ψ01ψ10 = a0b0a1b1 − a0b1a1b0 = 0. Now let the gap be 0. ψ is a unit vector, so its matrix has a nonzero column v. A 2×2 matrix with determinant 0 has both columns on one line, so the columns are v b0 and v b1, and ψ_jk = v_j b_k. Scale v and b to length one; the lengths multiply to 1, because ψ has length 1.
2. The chance to agree is P = (1 + E)/2, with E the mean of the product of the two ±1 results. H Z H = X, so the second test measures XX. For a product of one-qubit states, E_ZZ + E_XX = z_a z_b + x_a x_b ≤ |r_a||r_b| ≤ 1. A mix averages this. So P_Z + P_X = 1 + (E_ZZ + E_XX)/2 ≤ 3/2, and |00⟩ reaches it. H ⊗ H takes s|00⟩ + t|11⟩ to amplitudes (s+t, s−t, s−t, s+t)/2, so P_X = (s+t)²/2 = 1/2 + st. At s = t the middle two are 0. Φ− is (s, −t): P_X = 0. Ψ+ has P_Z = 0 and H ⊗ H takes it to (|00⟩ − |11⟩)/√2, so P_X = 1. Ψ− keeps its form: both 0.
3. A Bell inequality needs two settings on each side (L54). If Bob has one setting and nothing signals, let the hidden variable be his result b with its chance P(b), and let Alice answer with P(a|x, b). This is a local model with every joint chance right, for every state, so nothing can be violated.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | Reader link `#page=52`: "Entangled states", printed pp. 46 and 47 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | current file | 2026-12-25 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | 200 | Reader link `#page=40`: §5.3.2. It calls Φ+ "the Singlet"; this site uses that name for (\|01⟩ − \|10⟩)/√2, as Zwiebach does |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf | Fall 2013 | 2026-12-25 | `45ce009e73358d06b6bb3829d758fbda885b47d3fcc6938bab4d4e135ae93b8f` | 200 | Reader link `#page=8`: §2, eqs. 2.39 to 2.49 |

Copies are not committed. Fetch them again from the URLs.

## Lab

A separate Python script built the pairs from 2×2 matrices and gave the chances. In Chromium, on the built site before and after the fixes: both sources at all 101 slider values. The three Born rule numbers and the verdict matched every time. 200 pairs fill both panels, and more presses add none. Both sources were run to full. No console errors.

`mutall.mjs` changed one condition, sign, index, call, argument order or text of the lab file at a time, in a copy. Before: 113 of 356 changes went unseen. The new tests compare whole texts with texts written by hand. After: 69 of 371. What is left was judged by reading: float dust limits and `<` against `<=` at them, order of the factors in a product, complex branches that the real pairs never reach, rounding of a slider value that is already whole, the split of |00⟩ and |11⟩ where both qubits are the same, and words inside the Guess text.

## Findings

- **F1, P1, L54, fixed in `9a61d3cbff3becaef26328dedc001a376bd04f67`.** The text said that a violation requires locality. It is the bound that assumes it.
- **F2, P2, L38, fixed in `ed1d1a9ee5775943c59512781ce5da46f5aa3414`.** A reason for one direction was given for both.
- **F3, P2, L3, L6, L22, L32, fixed in `eb3c5bf30ea30bf220457adec61371a332a97f4c`.** Words with no meaning yet on a beginner page, and a myth without its counterexample. The kid level also left out that no signal may pass.
- **F4, P3, L52, S260, C36, fixed in `a3f3d13d173297c38fb4c7351e60a3d47080fd13`.** Exact kets now have "=", the Bloch vector letters are named, and the Guess reason names the lab setting.

Batch 03 accepted the determinant statement (its proof has both directions; the page did not) and asked for the locality conditions that F1 now puts on the right side.

## Changed claims, 2026-12-25, revision dbeae183b0115fe3de5ef9bbc04eaab4cd371f53

| ID | Claim | Status | Evidence |
|---|---|---|---|
| en-15 | A nonzero 2×2 matrix has the form a_j b_k exactly when its rank is one | PROVEN | Proof 1 |
| en-16 | A Bell inequality holds for every local model whose hidden variables are independent of the settings; a violation rules out all such models | PROVEN | Definition of a Bell inequality; the CHSH case is in [bell-test](bell-test.md), Proof 1 |
| en-17 | It needs at least two settings on each side | PROVEN | Proof 3 |
| en-18 | A coin pair is linked and not entangled; after H on each qubit it agrees half the time, Φ+ every time (myth) | PROVEN | Proof 2 |
| en-19 | No pair of qubits without entanglement always agrees in both tests (answer, myth) | PROVEN | Always in both would be 200%; Proof 2 gives at most 150% |
| en-20 | A Bell test can rule out boxes or notes with fixed answers, if no signal can pass and the tests are picked independently of them (myth, kid, student) | PROVEN | [bell-test](bell-test.md), Proofs 1 and 2 |

## Not checked

No screen reader run (#587). The pages were looked at in Chromium only.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: "always agrees" was told with no "ideal" (P3). Lab: at p = 49% and 51% the score 199.98% read "100% + over 99% = 200%", the score of the Bell pair (P2), and rounded sums used "=" (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| en-21 | In the ideal case the two results of Φ+ agree every time in both tests (answer, kid, student) | PROVEN | Proof 2 |
| en-22 | Lab: 1/2 + √(0.49 × 0.51) = 0.9999, so the score is "just under 200%"; "≈" for each sum that is not a whole percent | PROVEN | All 101 slider values and both sources checked in Chromium against own numbers |

Lab commit `a62b3c62ab65466eb907ff7bb173cd9d37d37f16`. `mutall.mjs`: 392 changes, 69 not seen, for the reasons above. A second script put a mark at the end of every text piece of the sim, one at a time. 99 pieces, 8 not seen at first. Three texts and the Guess are now tested whole; what is left are inner keys where both ways give the same answer.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`. The note under the lab said "locality" and "proper trial accounting"; it now says what they mean. Lab: a coin that always picks one state was shown as a mix of two (P3), fixed in `d3086fd638ff5aa90ba6013c6e181831247809c9`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| en-23 | Lab names: the 0/1 test and the +/− test, qubits A and B, a Hadamard gate on A then a CNOT, an RY gate for an uneven pair; the split test: a pair in one state splits exactly when the products of the outer and the inner amplitudes are equal (kid) | PROVEN | Proof 1 |
| en-24 | Lab: at p = 0% and 100% the coin source shows two states | FALSE | It then always gives \|00⟩, or always \|11⟩ |
| en-24b | There it shows the one state | PROVEN | Tested at 0, 1, 99 and 100% |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 399 changes, 66 not seen. A new script then ran each unseen change at all 101 slider values and for both sources, and compared all chances, texts, draws and dot places with those of the real lab. None differed. The plain "1%" and "99%" at the slider ends, and a draw of exactly 0, have tests now (`cedbfb387f152d04418fc69645631216d338e105`). So these changes were tried, not only read. The sentence above, that what is left cannot change a page, was written after reading the list, not after trying it: before this round it left out these cases.

The cited page of every source row above was opened again on 2026-12-25. This ledger has no row with the status SOURCE-VERIFIED. The pages of the three reader links were opened again and hold what the manifest says.

## Changed claims, 2026-12-25, revision 9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf

Fixed in `9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| en-25 | At p = 0% the lab uses no gates, and the pair stays 00 (kid) | PROVEN | √(1−0) = 1 and √0 = 0; the lab says "Started as 00, with no gates" there |

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The lab output was checked at all 101 slider values. Small errors were planted in the lab code, one at a time, to see if its tests fail.
