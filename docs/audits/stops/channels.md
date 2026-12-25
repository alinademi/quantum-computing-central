# channels: adversarial re-audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/channels.mdx`, S is `src/lib/sims/channels.ts`, with line numbers at the audited commit. The earlier audit is [batch 05](../batch-05.md); it was opened only after the attacks below. Result: FIX. No P1. Five P2, all fixed.

Checks ran with own code for complex matrices (double precision, Node 24). No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ch-01 | A channel is a linear, trace-preserving, completely positive map; the lesson limits this to a fixed process on arbitrary inputs (L:3, 29, 46) | Definition; finite dimensions | SOURCE-VERIFIED | Correlated start with the environment tried: the lesson already excludes it | Watrous course PDF 294-297; Wilde PDF 149-150 |
| ch-02 | Trace-preserving and completely positive exactly when a Kraus form with Σ K†K = I exists; at most nm operators (L:46-52) | Theorem; linear map, input n, output m | PROVEN | 145 random channels in 2 and 3 dims: Choi matrix positive, rank ≤ nm, valid on larger entangled systems | P1; Wilde Theorem 4.4.1, PDF 151 |
| ch-03 | "Two rules make a channel" at the kid and student levels (L:21, 33-36) | Definition | FALSE | Linearity was missing, though the scope names it. A rule that is not linear could pass the two that were given | F1 |
| ch-04 | A list of operators is the starting point, then complete positivity is given as a further test (L:29, 36) | Wording | FALSE | Any list ρ → Σ KρK† passes that test by itself; the test is for maps given in another way | F2; P1 |
| ch-05 | One half of a maximally entangled pair is enough to test a qubit input (L:36) | Theorem (Choi) | PROVEN | Helper size 3 tried on 110 maps | P1; Watrous TQI Theorem 2.22, PDF 90 |
| ch-06 | Bit flip with chance ¼ on 0 gives 0 with ¾, 1 with ¼ (L:19, 31) | Worked example | PROVEN | Exact | ¾, ¼ are the squared entries of K₀ and K₁ on 0 |
| ch-07 | One operator with K†K = I is an isometry, unitary when n = m; the partial trace has K_b = I⊗⟨b\| (L:52) | Fact | PROVEN | 20 random 2 by 3 systems | A square matrix with K†K = I also has KK† = I |
| ch-08 | A kept branch is completely positive and never raises the trace; it lowers some trace unless the other K_j are 0 (L:54) | Theorem | PROVEN | 145 random branches; 128 had another nonzero operator, and all of those lowered some trace | P2 |
| ch-09 | Dividing by the branch chance is generally not linear, linear if the chance is constant (L:54) | Fact | PROVEN | diag(1, √½) on 0, on 1 and on their even mix | P2 |
| ch-10 | K'_j = Σ u_jk K_k with u unitary gives the same channel (L:54) | Theorem | PROVEN | Random unitary, padded list, any matrix as input | P3; Watrous TQI Corollary 2.23, PDF 92, gives the converse |
| ch-11 | The transpose is positive and not completely positive; the pair gives SWAP/2 with eigenvalue −½ (L:56) | Counterexample | PROVEN | Exact | P4 |
| ch-12 | Scaling by λ: eigenvalues (1+3λ)/4 once and (1−λ)/4 three times, positive for −1 ≤ λ ≤ 1, completely positive for −⅓ ≤ λ ≤ 1, and λ = −1 is the transpose followed by Y (L:56) | Theorem; one qubit | PROVEN | 110 values from −1.1 to 1.1 | P4 |
| ch-13 | Flipping the arrow predicts a negative probability on half of an entangled pair (L:6, 40) | Fact | PROVEN | λ = −1 gives −½ | P4 |
| ch-14 | Lab numbers (S:44-275) | Exact model output | PROVEN | 41,472 settings against own numbers. No wrong number | Lab comparison |
| ch-15 | Lab words: "=", 0, 1 and percents (S:283-315) | Text | FALSE | See F3 | F3 |
| ch-16 | Guess "25%" (S:317) | Quiz | FALSE | The start screen printed the answer | F4 |

## Proofs

**P1.** Let Φ be linear from n by n to m by m matrices, and J = Σ_ab Φ(|a⟩⟨b|)⊗|a⟩⟨b|. If Φ(ρ) = Σ K_kρK_k†, then for any helper (Φ⊗id)(R) = Σ (K_k⊗I)R(K_k⊗I)†, and a sum of matrices AA† form is positive semidefinite when R is. So Φ is completely positive. If Φ is completely positive, J is positive semidefinite, because J is Φ⊗id on a positive semidefinite matrix. If J is positive semidefinite, write J = Σ_l |v_l⟩⟨v_l| with rank J ≤ nm terms, and define K_l by v_l = Σ_a K_l|a⟩⊗|a⟩. Reading off the block (a, b) gives Φ(|a⟩⟨b|) = Σ_l K_l|a⟩⟨b|K_l†, and linearity gives a Kraus form. So the three statements are equivalent. J/n is Φ on half of (1/√n)Σ|jj⟩, which is Choi's test. Tr Φ(M) = Tr(M Σ K†K), and this is Tr M for every M exactly when Σ K†K = I.

**P2.** With Σ_j K_j†K_j = I, Tr K_kρK_k† = Tr ρK_k†K_k ≤ Tr ρ, because I − K_k†K_k is the sum of the other K_j†K_j and is positive semidefinite. If some other K_j is not 0, a unit vector v with K_jv ≠ 0 loses ‖K_jv‖² > 0. For K = diag(1, √½): 0 goes to 0 and 1 goes to 1 after division, but their even mix goes to diag(⅔, ⅓). If the chance is the constant p, the update is Φ/p, which is linear.

**P3.** Σ_j K'_jρK'_j† = Σ_kl (Σ_j u_jk ū_jl) K_kρK_l† = Σ_k K_kρK_k†.

**P4.** The transpose of AA† is ĀA^T, positive semidefinite. On the pair it gives ½Σ_ab |b⟩⟨a|⊗|a⟩⟨b| = SWAP/2, and SWAP is −1 on (|01⟩−|10⟩)/√2. For E(ρ) = λρ + (1−λ)Tr(ρ)I/2 the pair gives λ|Φ⁺⟩⟨Φ⁺| + (1−λ)I/4, so the eigenvalues are as stated, and both are ≥ 0 exactly for −⅓ ≤ λ ≤ 1. The Bloch vector r goes to λr, which stays in the ball for every r exactly when |λ| ≤ 1. For ρ = (a b; c d), E at λ = −1 is Tr(ρ)I − ρ = (d −b; −c a) = Yρ^TY.

## Lab comparison

All 5 maps, every slider value, 72 start angles (41,472 settings): operators, chances, output point, trace, eigenvalues and verdicts against own numbers. No number or verdict was wrong. The text was wrong as in F3. After the fix the same settings give none of these faults.

The built page was opened with Playwright at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility problem. In the browser 346 readouts of the three labs of this ticket part were compared with the lab file; no difference. A slider set to text or far out of range falls back to a value in range.

Planted errors: a script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time (527 changes), and ran the lab's tests. 66 passed; one more made a loop that never ends. Each of these was then run over all lab settings and compared with the real lab. Three give another result, all in the choice of an operator for a random draw that lies within rounding (about 10⁻¹⁶) of the edge between two operators; no chance, number or verdict changes. The others change nothing a reader can see: a sum in the other order, a guard for input the sliders cannot give, or an error message for such input. Not tried: changes in the component and in shared files.

## Findings

| ID | Severity | Place | Note | Fixed in |
|---|---|---|---|---|
| F1 | P2 | L:21, 33 | Linearity missing at the kid and student levels | 1fd2e6fd |
| F2 | P2 | L:36, 46-56 | Which rules an operator list passes by itself was not said; Choi's test, used for −⅓, was not stated; "positive" and id were not explained | 1fd2e6fd, 12b52f78 |
| F3 | P2 | S:71, 283-315 | Rounded numbers after "=": √0.003 for 0.0025; chances 63%, 13%, 13%, 13% for λ = 0.5; distance 1.00 for a state that is not pure (γ or p of 1%); survival 1.00 while shots are lost | cc6fb3d5 |
| F4 | P2 | S:317 | The Guess asked for a number that the start screen shows. New question on the lowest scale factor; the lab intro no longer gives the answer | cc6fb3d5, 1fd2e6fd |
| F5 | P3 | L:60 | "loses shots" is not true when the qubit starts as 0: now "can lose shots" | 1fd2e6fd |
| F6 | P3 | L:56 | SWAP was not said in words | 7850264a |
| F7 | P2 | S, Guess | The engineer text gives −⅓, so it answered the second Guess | 2bd7d69b, 229d59a4: the question is now the share of lost shots |
| F8 | P3 | S | A coordinate of 0.996 shown as 1.00 and one of 0.002 as 0.00 | c513ffc8 |
| F9 | P3 | L:36 | "Maximally entangled qubit pair" where the lesson says Bell pair | 854c44a0 |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out; all answered HTTP 200. Copies are kept outside Git because redistribution was not checked. Refetch: get the URL and compare the hash. Where the version column says latest or only, the arXiv listing was read. No erratum was looked for unless a row says so.

| Key | URL | Version | SHA-256 | Pages read (PDF / printed) and what they say |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 294-297 / 288-291, linear maps and the transposition example; 310 / 304, Kraus form; 312 / 306, depolarizing sets |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | v8 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 147-151, linear, completely positive, trace preserving, Theorem 4.4.1, Choi's test (the converse is an exercise there; proved in P1) |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | author copy, 598 pages | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | 90 / 82, Theorem 2.22; 92 / 84, Corollary 2.23. Errata list of 21 June 2021 (SHA-256 `53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054`) read: no item touches these claims |

## Not checked

- The lesson says nothing on entropy, unital channels, or which channels can be undone; the scope does not ask for them.
- Screen readers: tracked in #587.
- Text cuts and drawn pictures are not read by the tests; the pictures were looked at only through the page checks (load, overflow, contrast, keyboard names).

## Changed claims, 2026-12-25, revision d53f747f35692b8432b41b7c0daf78dfa0d39ef5

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ch-r01 | Kid: feeding a coin's pick of two qubits gives the same coin's mix of the two results. Student: a mix of inputs gives the same mix of outputs | PROVEN | Linearity with weights q and 1 − q |
| ch-r02 | Student: any list of operators obeys the linear and completely positive rules by itself, so only the sum needs a check | PROVEN | P1 |
| ch-r03 | Engineer: a linear map with input dimension n is completely positive exactly when its result on half of (1/√n)Σ\|jj⟩ is positive semidefinite | PROVEN | P1; Watrous TQI Theorem 2.22 |
| ch-r04 | Guess: "Damping, drop left out" at γ = 100% loses half of the shots that start as \|+⟩; every survivor is \|0⟩ | PROVEN | K₀ = diag(1, 0): ⟨+\|K₀†K₀\|+⟩ = ½ |
| ch-r05 | Lab: "=" only before exact numbers; no real chance or eigenvalue shows as 0 or 1 | PROVEN | All weights and eigenvalues are multiples of 1/400, so four decimals are exact |

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code at 41,472 settings, with 0 wrong. The bound λ ≥ −1/3 and the transpose example were derived again.
