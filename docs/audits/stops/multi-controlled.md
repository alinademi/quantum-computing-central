# multi-controlled: adversarial audit

Ticket [#658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md), findings F06-MC-01 to F06-MC-05. It was read only after the attack below.

L = `src/content/stops/multi-controlled.mdx`, S = `src/lib/sims/multi-controlled.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| mc-01 | C^kX maps t to t ⊕ ∏a_j, and flips only if all k controls are 1 (L3, L24, L32) | Definition; k ≥ 0 | PROVEN | Empty product is 1, so k = 0 is X, as the page says | Proof 1 |
| mc-02 | The ladder uses k−2 clean helpers and 2k−3 Toffolis, 6(2k−3) CNOTs (L24, L32) | Count; k ≥ 2, helpers start at 0, a six-CNOT Toffoli | PROVEN | Helper started at 1: wrong output, so the start at 0 is needed. It was not said: finding M3 | Proof 1; Lab |
| mc-03 | Four keys, spare tokens, three two-key flips for three keys, tokens cleared by the reverse steps (L16) | Picture of mc-02 | PROVEN | Same count as k = 3 | Proof 1 |
| mc-04 | 2^(m−1)∏b_j is the signed sum of subset parities (L34) | Identity; m ≥ 1 | PROVEN | All weights, m = 1 to 12 | Proof 2 |
| mc-05 | The phase ladder: 2^m−1 phase gates of ±π/2^(m−1), (m−2)2^m+2 CNOTs, two H; for three controls 34, 15 and 2 (L16, L34) | Count; m = k+1 | PROVEN | m = 1 to 12, and the lab's own gate lists | Proof 2 |
| mc-06 | "Other no-helper constructions take only quadratic gate count" (L26); the engineer text named only a quadratic bound (L34) | State of the art | FALSE | An exact circuit without helpers and of linear size, built and run for 2 to 13 wires | Finding M2; Proof 3 |
| mc-07 | Barenco et al., Cor. 7.6: any controlled U with no extra qubit, quadratic size, one-qubit gates and CNOT (L34) | Theorem; any two wires can meet | SOURCE-VERIFIED | Looked for a hidden helper: none. The corollary gives order n² with both kinds of bound | PDF and printed p. 21 |
| mc-08 | "With fewer helpers you can reuse the original keys in a longer sequence" (L16) | Cost claim | FALSE as a rule | One clean helper needs the same 2k−3 Toffolis, k = 3 to 15 | Finding M4 |
| mc-09 | Claudon et al. describe newer exact and approximate designs with other helper assumptions (L34) | Source | SOURCE-VERIFIED | True, but it does not say that they cut depth and not size | PDF pp. 4 and 5, Propositions 1 to 3 (printed numbers equal PDF numbers) |
| mc-10 | An abstract gate can need many hardware operations; cost depends on helpers and gate set (L6) | Statement | PROVEN | mc-02 against mc-05 | Direct |
| mc-11 | Lab states, counts and notes (L38 to L41, S) | Exact calculation | PROVEN | See Lab | Lab |
| mc-12 | Guess: three controls, one clean helper, how many Toffolis (S) | Guess | FALSE as a question | The start screen shows "Clean ladder: Toffolis 3" above the answer | Finding M1 |

## Proofs

1. By induction the j-th helper holds the AND of the first j+1 controls, as it starts at 0 and a Toffoli adds the product of its two controls. The last Toffoli adds (AND of k−1 controls)·a_(k−1) to t. The compute steps, run backward, give every helper 0 again, since t is not one of their wires. That is (k−2) + 1 + (k−2) = 2k−3 Toffolis. The circuit permutes basis states, so the result holds for every superposition.
2. Let w wires of m be 1. A parity over S is (1 − (−1)^(|S ∩ W|))/2. The signed sum over nonempty S is −½[Σ(−1)^|S| − 1] + ½[Σ(−1)^(|S|+|S∩W|) − 1]. For m ≥ 1 the first sum is 0. The second is ∏ over wires, 2 for a wire in W and 0 for each other wire: 2^m if w = m, else 0. The total is 2^(m−1) if w = m, else 0. So the phases ±π/2^(m−1) add up to π only for all ones. Counts: Σ over s of C(m,s)·2(s−1) with s ≥ 1 = m2^m − 2(2^m − 1) = (m−2)2^m + 2.
3. Linear size, exact, no helper. Take one of the m = n+1 wires as t and read the other n as a number x. Let c = 2^−(n+1) of a full turn. (a) If t = 1, add the phase cx: one controlled phase per bit. (b) Add 1 to x modulo 2^n. (c) If t = 1, add the phase −cx. (d) Subtract 1 from x. (e) Add the phase c on t. For t = 0 nothing is left. For t = 1 and x < 2^n − 1 the phase is cx − c(x+1) + c = 0. For x = 2^n − 1 it is cx − 0 + c = c2^n, half a turn. So this is the multi-controlled Z, and H on the target on both sides gives C^kX. Steps (a), (c) and (e) cost O(n).
   Step (b) may borrow t. Split x into a low part of h = ⌊n/2⌋+1 bits and a high part. Compute AND(low) into a borrowed wire b, with high wires borrowed: Barenco et al., Lemma 7.2, 4(h−2) Toffolis for h ≥ 3. With b borrowed: flip all high bits if b = 1, take b from the high part, change b by AND(low), add b, change b back, and undo the flips. The high part gains AND(low) for b = 0 and for b = 1. Adding a bit b costs O(n) with the low wires borrowed, because x − g − (NOT g) = x + 1 for any g, with an adder that needs no helper. The adder, b := a + b modulo 2^n for n ≥ 2, with bit 0 the lowest, is this gate list:
   1. CNOT a_i → b_i for i = 1 to n−1.
   2. CNOT a_i → a_(i+1) for i = n−2 down to 1.
   3. Toffoli (a_i, b_i) → a_(i+1) for i = 0 to n−2.
   4. For i = n−1 down to 1: CNOT a_i → b_i, then Toffoli (a_(i−1), b_(i−1)) → a_i.
   5. CNOT a_i → a_(i+1) for i = 1 to n−2.
   6. CNOT a_i → b_i for i = 0 to n−1.

   After line 3, a_i holds a_i ⊕ c_i, with c_i the carry into bit i, because c_(i+1) = a_i ⊕ (a_i ⊕ b_i)(a_i ⊕ c_i). Line 4 puts b_i ⊕ c_i on b_i and undoes line 3, line 5 undoes line 2, and line 6 gives b_i ⊕ c_i ⊕ a_i, the sum bit. That is 2n − 2 Toffolis and 5n − 6 CNOTs, and no helper. The subtraction is the list run backward.
   Then add 1 to the low part the same way: T(n) = T(⌊n/2⌋+1) + O(n) = O(n).
4. Lower bound: with fewer than k CNOTs the k+1 wires fall into two groups that no gate links, so the circuit is a product over the groups. C^kX with k ≥ 1 is not. This is Barenco et al., Lemma 7.7.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| barenco-1995-elementary | https://arxiv.org/pdf/quant-ph/9503016 | v1, 23 Mar 1995 | 2026-12-25 | `e329e6e56e234a4c572f8eb2d493b07864e308027fe142985fb76e62229e154d` | 200 | PDF p. 18 (Lemma 7.2), 20 (Cor. 7.4), 21 (Lemma 7.5, Cor. 7.6), 22 (Lemma 7.7); printed numbers are the same |
| claudon-2024-mcx | https://arxiv.org/pdf/2312.13206v6 | v6 | 2026-12-25 | `46839154caabb7a658c7c2c3246c99785fb9075b8c0fb0bbde4ce12bf562be73` | 200 | p. 1 (Gidney 2015: exact, linear size, no ancilla), pp. 4 and 5 (Propositions 1 to 3) |
| khattar-2025-conditionally-clean | https://arxiv.org/pdf/2407.17966v2 | v2; journal: Quantum 9, 1752 (2025) | 2026-12-25 | `8d4892b08148b638c8fc7f84bd6b158594bb738413a68e9dfffb7ac3d3013d0a` | 200 | p. 4 (Table 1), p. 9 (Section 5.2: n-bit Toffoli, 2n−3 Toffolis, 1 clean ancilla); printed the same |
| nie-2024-toffoli | https://arxiv.org/pdf/2402.05053v1 | v1, 7 Feb 2024, preprint | 2026-12-25 | `54ab9d56933e63e3cc1edf748e24c2d2f9fa9a7ac9daea777e8db79b259b71d5` | 200 | p. 8, Theorem 6: depth O(log² n), size O(n), no ancilla |

Title and author on each body match the registry. Not committed: no license to redistribute was checked. The blog post by Gidney was not opened; the page credits it through Claudon et al. Crossref showed no journal version of Nie et al. on 2026-12-25.

## Lab

A separate Python script recomputed the state after every gate, every count and every printed row for all 54 settings. No difference. It also ran the circuits above: one clean helper with 2n−3 Toffolis for n = 3 to 15, the helper back at 0 (every input up to 4,096 of them, else edge inputs and 1,500 random ones); Proof 3 for 2 to 13 wires (every input up to 1,024 of them, else the same kind of sample); the borrowed ladder with 4(m−2) Toffolis for m = 3 to 7. The circuit of Proof 3, with the adder listed there, was counted again: 274,623 gates for 512 controls and 551,891 for 1,024, about 536 and 539 per control. A Toffoli counts as 15 gates, and each X, H, CNOT and phase gate as one. Another adder or another split gives another constant. The shown phase ladder is far smaller at the sizes of this lab: only the growth is linear.

In Chromium, on the built candidate at 390 px: every step of all 54 settings (1,332) had the expected title, note, rows and percentages, and each Guess choice gave the right verdict. No console errors. The page check at its set widths found 0 problems.

One-place changes of the final lab file: 199 tried, 5 passed the tests. Each of the 5 was run over the 54 settings (1,332 steps) with 103 draws (0, 1/2, 1 − 2^−53 and 100 fixed random ones) per step. Four changed no text, number or draw: the order of two factors, and three + against − where the added index is always 0 for 2 to 4 controls.

The fifth is + against − before the last remainder in the phase, `(units % 2d + 2d) % 2d`. The phase is then the same angle less a full turn. It moves the last bits of the stored numbers in 680 steps, by at most 4.5e-16, and no shown text, amplitude or percentage. With 1,003 draws per step (the same three edge draws and 1,000 fixed random ones) all 94 steps in which a draw moves were looked at: each moves only at the draw exactly 1/2, between two outcomes with chance 1/2 each, and no draw lands on an impossible outcome. No shown number, verdict or answer depends on it, so there is no test for it.

On the joined build every step of all 54 settings (1,332 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

## Findings

- **M1, P2, S, fixed in `9e58366379cf5904fdcafabf2a9f4ed8e8528b9b`.** The Guess was answered by the start screen. It now asks how the phase ladder grows from three to four controls: 34 to 98 CNOTs, so 64 more.
- **M2, P2, L26 and L34, fixed in `62096368e9445c583c7945c965dd44ff35474035`.** Linear size is known, and Proof 3 gives it.
- **M3, P2, L24 and L32, fixed in `daadd3cbe50d4bc093ffe18b90066ba3eefaf86a`.** "Clean" was not explained, and the count holds only for helpers that start at 0.
- **M4, P2, L16 and L32, fixed in `62096368e9445c583c7945c965dd44ff35474035`.** Fewer helpers do not have to mean more gates: one clean helper is enough for 2k−3.
- **M5, P2, S, fixed in `e578c0ded19e265da11be8ebb043b364a4fc3d8f`.** The lab asked the reader to inspect the scratch bits but never said which wires they are. With two controls it said that every scratch wire returns to 0, and there is none.
- P3, fixed in `e006302463ef7b33d148c06f6449a43921568750`: "amplitudes" at kid level.
- **M6, P2, L26, fixed in `2ac8e8dde9460a0a0e42ef3a1c83a4d312d2a117`.** The student level named "parities of subsets" and did not say what a parity is or why the phases work. The answer named neither helpers nor cost, which are the Scope.
- **M7, P2, kid level, fixed in the same commit.** The lab words (helper, clean ladder, phase ladder, First +) were not explained there.
- **M8, P3, S, fixed in the same commit.** One thing had three names (helper, scratch, ancilla); the lesson now says helper, and names ancilla once. A CNOT that undoes a CNOT was called "CNOT†"; it is a CNOT. The setting values and the Guess words have tests in `1862cc870dd182974cf6b944c146bd3d36a66706`.
- **M9, P3, fixed in `fbbb0bc0ab43ffcd2f3e0a5210aaee8956a09259` and `1f513f7293b8585f61fcc30eeb10e2e4ac9ba430`.** Three results had no link to their page (Claudon et al., Proposition 1, p. 4; Barenco et al., Corollary 7.6 and Lemma 7.7, pp. 21 and 22), Barenco et al. had no year, and the answer did not say that the helpers are clean.

## Changed claims, 2026-12-25, revision 1f513f7293b8585f61fcc30eeb10e2e4ac9ba430

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| mc-13 | A clean helper starts at 0 and is returned to 0 | PROVEN | Definition; Proof 1 uses both |
| mc-14 | For k ≥ 3 one clean helper is enough for 2k−3 Toffolis; checked controls serve as further helpers | SOURCE-VERIFIED | Khattar and Gidney, Section 5.2, p. 9; also run for k = 3 to 15 |
| mc-15 | C^kX has exact circuits without helpers of size O(k) | PROVEN | Proof 3; Nie, Zi and Sun, Theorem 6, p. 8; Claudon et al., p. 1, for Gidney 2015 |
| mc-16 | Size O(k) and depth O(log² k) together, in a 2024 preprint | SOURCE-VERIFIED | Nie, Zi and Sun, Theorem 6, p. 8. The depth was not proved again here |
| mc-17 | Fewer than k CNOTs cannot link all k+1 wires, so no smaller order is possible | PROVEN | Proof 4 |
| mc-18 | Depth O(log³ k), exact, one borrowed helper returned to its state | SOURCE-VERIFIED | Claudon et al., Proposition 1, p. 4. Not proved again here |
| mc-19 | Lab: the role of every wire, and "Two controls need no helper." | PROVEN | Test "step 1 names the role of every wire" |
| mc-20 | Guess: 64 more | PROVEN | (m−2)2^m+2 is 34 for m = 4 and 98 for m = 5 |
| mc-21 | The phase ladder at student level: a phase gate on the parity of every group of wires, forward for odd size and back for even size; for two controls 7 groups of 45°, 180° for 111 and 0 for 110 | PROVEN | Proof 2 with m = 3. For 111: 4 odd groups have parity 1, 3 even groups parity 0. For 110: 2 − 2 + 0 |
| mc-22 | Two controls take 10 CNOTs and 7 phase gates, three take 34 and 15; the number of groups about doubles with each control | PROVEN; tested | (m−2)2^m + 2 and 2^m − 1 for m = 3 and 4 |
| mc-23 | H on the target before and after turns the job into a sign on the part with all wires at 1 | PROVEN | HXH = Z; Proof 2 |
| mc-24 | Answer: for k at least 2, a common way takes k − 2 clean helpers, which start and end at 0, and 2k − 3 Toffolis | PROVEN | Proof 1 |

## Not checked

- Screen reader (#587).
- The best constant for each helper count. The page claims none.

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 54 settings of the lab again with separate code and found no wrong value. It built the linear-size circuit without helpers from the gate list in Proof 3: exact on every basis input for 2 to 14 wires, and the counts 274,623 and 551,891 were confirmed. It also built the circuit with one helper for 3 to 14 controls.

Open, small (P3): in `multi-controlled.ts:38`, + against − before the last remainder moves a draw at exactly 1/2 to the other of two outcomes with equal chance. No shown value changes, and no test covers it.
