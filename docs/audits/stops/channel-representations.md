# channel-representations: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. The aim was to prove the math wrong. The earlier audit ([batch 5](../batch-05.md)) was opened only after the attacks below. Line numbers refer to `src/content/stops/channel-representations.mdx` at that commit; "tool" is `src/components/tools/ChannelThreeWays.astro` and "sim" is `src/lib/sims/channel-representations.ts`.

**Scope:** Represent a channel by an isometry and discarded environment, a suitably enlarged unitary dilation, or its Choi matrix.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| cr-01 | Any one-qubit channel is a unitary on the qubit and a helper that starts as 0, then the helper is dropped (2-3, 6, 18, 32, 44-51) | Theorem; CPTP linear map, one qubit in and out, helper starts pure and with no link to the qubit | PROVEN | Tried a map with no such form: any one must fail CP or TP. Tried unequal sizes: ruled out by dim W = dim G in line 44 | C1, C3 |
| cr-02 | One or two helper qubits are enough; levels = Choi rank are enough; at most 4, in general nm for an isometry (18, 32, 53) | Theorem | PROVEN | Random isometries with 1 to 5 discarded levels: Choi rank 1, 2, 3, 4, 4, never 5 | C2, C3 |
| cr-03 | A noisy step needs no new physics; a certain bit flip is reversible; the helper and its links can hold the lost information (5-6, 16, 20, 24) | Myth and limits | PROVEN | Read "noise is always irreversible" into it: line 6 denies it. p = 1 gives X, a unitary | C1, C6 |
| cr-04 | A channel is a CPTP linear map with no outcome selected (30) | Definition | SOURCE-VERIFIED; last words PROVEN | A selected branch loses trace, so the last words are needed and are there. A selected outcome with Kraus operators K_1 to K_r is ρ to Σ K_jρK_j†, with trace Σ tr(K_jρK_j†) = tr(Eρ), E = Σ K_j†K_j. If this is 1 for every state, then ⟨v∣(E − I)∣v⟩ = 0 for every unit v, so E = I (E − I is Hermitian). Then that outcome has chance 1 for every state, and nothing is selected. One Kraus operator is the case r = 1 | TQI Definition 2.13, PDF p. 81 (printed 73), and PDF p. 85 (printed 77): completely positive and trace preserving |
| cr-05 | Bit flip with chance p: the helper in its own basis says "flipped" with chance p; another basis changes labels, not the channel (20, 32, 55) | Theorem | PROVEN | All 101 strengths, 181 turns, 6 starts: joint odds match an own Kraus calculation | C4, C6 |
| cr-06 | The Choi matrix is the channel on the second qubit of the Bell pair, times 2 (3, 22, 34, 63) | Theorem; input first | PROVEN | Factor 2 and order checked on random channels | C2 |
| cr-07 | Doing nothing: 1 in the four corners. Bit flip p = 0.2: 0.8 in the corners, 0.2 in the four middle entries; start 0 gives 0 with chance 80%, block 0.8 and 0.2 (34) | Worked numbers | PROVEN | Direct 4 by 4 matrices | C6 |
| cr-08 | Two channels are the same exactly when their tables match (22, 36, 63) | Theorem | PROVEN | Checked with non-Hermitian complex inputs, not only states | C2 |
| cr-09 | A = U(\|0> ox I) is an isometry; two isometries for the same map with the same dim G differ by a unitary on G (53) | Theorem | PROVEN | Tried spare levels in G (rank below dim G): the partial isometry still extends to a unitary | C4 |
| cr-10 | Kraus blocks A_k = (<k\| ox I)A, sum A_k^dag A_k = I, turned list A'_j = sum_k V_jk A_k (55) | Theorem | PROVEN | Index order of V tried both ways: only this one matches (V ox I)A | C1, C4 |
| cr-11 | J formula, input first; TQI puts the output first (57-61) | Definition | SOURCE-VERIFIED | Course PDF p. 314 (printed 308) against TQI eq. 2.65, PDF p. 86 (printed 78): opposite orders, as said | manifest |
| cr-12 | Phi(rho) = Tr_X[(rho^T ox I) J] (63) | Theorem | PROVEN | Without the transpose the formula misses by up to 3.7 on random inputs; with it, below 1e-15 | C2 |
| cr-13 | A linear map is a channel exactly when J >= 0 and Tr_Y J = I (63) | Theorem, both directions | PROVEN | Tried to drop either condition: transpose breaks the first, rho -> rho/2 the second | C3 |
| cr-14 | The transpose map sends states to states, its J is the swap, eigenvalue -1 (63) | Counterexample | PROVEN | (0,1,-1,0) is the eigenvector | C5 |
| cr-15 | From positive J: scaled eigenvectors, unstacked, give Kraus operators (65) | Theorem | PROVEN | Degenerate eigenvalues: any orthonormal basis works | C3 |
| cr-16 | Phase flip p = 1/2: J = \|00><00\| + \|11><11\|; {I, Z}/sqrt 2 and the two projectors differ by a 45 degree turn up to a sign (67) | Worked example | PROVEN | The sign is on \|1><1\| | C6 |
| cr-17 | Lab: turning changes the unitary, not J or the ideal odds; the samples reuse their draws (71; tool) | Model output | PROVEN; run | 438,744 settings against closed forms, largest gap 1.1e-15 | Lab |
| cr-18 | Lab: the Choi rank is the fewest workspace levels; depolarizing needs four Kraus operators for p > 0 (tool; sim `CHANNELS`) | Theorem; workspace starts pure | PROVEN | p = 0 and p = 1 tried for all four channels: 1/1, 1/1, 1/4, 1/2 | C2, C6 |
| cr-19 | Lab readout: "a shot gives \|0> with chance 94% and \|1> with chance 7%" (sim `describe`, depolarizing, p = 0.13) | Readout | FALSE, fixed | The odds are 93.5% and 6.5%. Whole percents add to 101% on 58 (strength, start) pairs, all depolarizing | c0bf4f89 |
| cr-20 | Guess: 80% | Model output | PROVEN | cos^2 and sin^2 of the turn cancel in the sum over results | C4, C6 |
| cr-21 | Reading links: Stinespring PDF p. 303 (printed 297), Choi PDF p. 314 (printed 308), TQI Section 2.2.2 PDF p. 85 (printed 77) | Links | SOURCE-VERIFIED | Opened at each page | manifest |

## Proofs

Notation: X is the input qubit, Y the output qubit, E_ab = |a><b|.

**C1, circuit to Kraus.** A = U(|0>_W ox I) has A^dag A = I because U^dag U = I. Tr_G[A rho A^dag] = sum_k (<k| ox I) A rho A^dag (|k> ox I) = sum_k A_k rho A_k^dag, and sum_k A_k^dag A_k = A^dag A = I. Such a map is linear, keeps the trace, and stays positive with any bystander, since (A_k ox I) P (A_k ox I)^dag >= 0. So it is CPTP. For G = W and a helper start |0>, this is the lesson's formula.

**C2, the Choi matrix.** 2 |Phi+><Phi+| = sum_ab E_ab ox E_ab. Apply the map to the second factor: this is J. Next, Tr[rho^T E_ab] = <b| rho^T |a> = rho_ab, so Tr_X[(rho^T ox I) J] = sum_ab rho_ab Phi(E_ab) = Phi(rho), for any 2 by 2 matrix rho. So J fixes Phi, and Phi fixes J by its definition. If Phi has r Kraus operators, then J = sum_k v_k v_k^dag with v_k = sum_a |a> ox A_k|a>, so rank J <= r. That is the lower bound on the workspace. J is nm by nm, so its rank is at most nm = 4.

**C3, J to a circuit.** Tr_Y J = sum_ab E_ab Tr Phi(E_ab), which is I exactly when Tr Phi(E_ab) = delta_ab, that is, when Phi keeps the trace. If Phi is CP, J is 2 times (id ox Phi) of a state, so J >= 0. Conversely let J >= 0 and Tr_Y J = I. The spectral theorem gives J = sum_(k<=r) v_k v_k^dag with r = rank J. Set A_k|a> = the part of v_k next to |a>. Then sum_k A_k E_ab A_k^dag is the (a, b) block of J, which is Phi(E_ab), so Phi = sum A_k . A_k^dag. This is CP, and keeping the trace gives sum A_k^dag A_k = I. Stack the A_k in A, a 2r by 2 matrix with orthonormal columns. Add 2r - 2 more orthonormal columns: a unitary U on r levels times a qubit, whose columns at W = 0 are A. For r = 3 use r = 4 with A_4 = 0, so qubits are enough.

**C4, freedom.** (V ox I)A has blocks (<j|V ox I)A = sum_k V_jk A_k, and the partial trace over G does not see V. Conversely let A and A' give the same map with the same G. By C2, sum v_k v_k^dag = sum v'_k v'_k^dag. Put the v_k in the columns of M, and v'_k in M'. M M^dag = M' M'^dag, so by the polar form M = P Q and M' = P Q' with P = sqrt(M M^dag) and partial isometries Q, Q' with the same final space, the range of P. The spaces where they vanish have equal size, so Q' = Q R for a unitary R on G. Then M' = M R, so A'_j = sum_k R_kj A_k, and V = R^T is unitary.

**C5, transpose.** sum_ab E_ab ox E_ba is the swap. It sends |01> - |10> to minus itself. rho^T has the eigenvalues of rho, so states go to states.

**C6, the four lab channels.** With s = the Kraus lists of the tool, C2 gives, in the order 00, 01, 10, 11:
bit flip, 1-p on (00,00), (00,11), (11,00), (11,11) and p on the four middle entries; phase flip, diagonal (1,0,0,1) with corners 1-2p; depolarizing, diagonal (1-p/2, p/2, p/2, 1-p/2) with corners 1-p; damping, diagonal (1,0,g,1-g) with corners sqrt(1-g).
Ranks: a 2 by 2 block [[a,b],[b,d]] has rank by ad - b^2. Bit flip: 1 at p = 0 or 1, else 2. Phase flip: 1 - (1-2p)^2 = 4p(1-p), the same. Depolarizing: corner block eigenvalues 2 - 3p/2 and p/2, middle p/2 twice, so 1 at p = 0 and 4 for p > 0. Damping: corner determinant 1-g - (1-g) = 0, plus g, so 1 at g = 0 and 2 for g > 0.
Bit flip on any state psi: U(|0>|psi>) = sqrt(1-p)|0>|psi> + sqrt(p)|1>X|psi>, so the helper reads 1 with chance p. p = 0.2, start 0: 0.8. At p = 1 the map is X . X, a gate.
Phase flip at 1/2: (I + Z)/2 = |0><0| and (-I + Z)/2 = -|1><1|, the 45 degree turn of (I, Z)/sqrt 2.

## Lab comparison

- Own closed forms and an own Kraus calculation (not the sim) against the sim: 4 channels, 101 strengths, 181 turns, 6 starts = 438,744 settings. Largest gap: joint odds 1.1e-15, start-state odds 1.0e-15. J checked at 39 of the 181 turns: 4.4e-16. Choi rank right at every one of those.
- The page in Chromium: 840 settings by the real controls. Every J cell, the rank, both odds, the shot count and the "did not change" sentence match. The Guess marks 80% as right.
- Hostile slider values (empty, -5, 1e9, abc, NaN, 1e400): the browser clamps them or uses the middle; no NaN shown.
- Random channels (300, one to five Kraus operators, complex): C2 to C4 hold to 7e-16.

## Findings

| Severity | Where | What | Fix |
|---|---|---|---|
| P2 | sim lines 336 and 359-362, tool lines 61-62 and 197 | cr-19: the two ideal odds were rounded to whole percents, so 58 settings showed odds that add to 101% (93.5% and 6.5% shown as 94% and 7%) | c0bf4f89: one decimal; a test sweeps every strength and start |

The math of the lesson text was not broken. The strongest attack was on "differ by a unitary V" when G has spare levels, where the vectors v_k do not fix V; C4 shows that V still exists.

Earlier audit: its repairs still hold. It ran the odds as numbers, not as shown text, so it did not see cr-19.

## Source manifest

Retrieved 2026-12-25, logged out, HTTP 200. Copies are kept outside Git; fetch them again from the URLs.

| Key | URL and version | SHA-256 | Identity and rights | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | title and author on arXiv; not redistributed | PDF pp. 303-304 (Stinespring, W and G sizes), 314-317 (J, Choi state, both conditions, examples, the four equivalent statements) |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325 | author's page; personal use only | PDF pp. 81, 85-92, 95-97: Definition 2.13, eqs. 2.64-2.66, Prop. 2.20, Cor. 2.21, Thm. 2.22, Cor. 2.24, Cor. 2.27 |
| TQI errata | https://cs.uwaterloo.ca/~watrous/TQI/TQI.errata.pdf, 21 June 2021 | 53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054 | author's page | whole; no entry for Section 2.2.2. Entry 4 (printed p. 191) confirms the Choi rank bound used here |

Theorem 2.22 in the book asks for a nonzero map. A channel is never zero, so nothing is lost.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: cr-04 and cr-11. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Changed claims, 2026-12-25, revision 02e52968ab58b9e98c2999a47c5e7980668b6329

- cr-19: the readout, the slider text and the two odds rows show at most one decimal, so the two odds add to 100%. Evidence: the closed forms in C6 and the test "the two ideal odds in the readout add to 100%", which failed before the fix.
- No lesson text, formula or source changed.

## Not checked

- Native screen readers: not run (#587).
- The online course page itself was not opened. "The IBM course" was checked in the author's own edition of it on arXiv.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). The lab was compared with a separate sweep of 16,968 settings. Small open points are listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `channel-representations.test.ts` only. A script changed the lab code in 422 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 127 changes passed, now 93 do. Of those left, 11 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 22 swap two arguments whose order does not matter; 60 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over all four channels, every strength from 0 to 100% and four turns each, every whole-degree turn at six strengths, and all starts: the numbers, verdicts and texts stayed the same, but two changes draw other values in the free fill columns of the unitary. That is also right: at all 404 settings the first two columns and the Choi matrix are the same and the matrix is unitary. The texts "gives a different chance", "stayed" and "changed too" can never show for a true circuit. Expected values come from a separate calculation. |
