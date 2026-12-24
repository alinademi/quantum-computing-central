# coin-flipping: lesson build (#179)

[Issue #179](https://github.com/alinademi/quantum-algos/issues/179). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2c482b1dcc10871193938a60188fdfdd7ae8ba5c. Line numbers refer to `src/content/stops/coin-flipping.mdx` at that commit. Sim `src/lib/sims/coin-flipping.ts`, tests `coin-flipping.test.ts`.

**Scope:** weak coin flipping can have bias as small as you like; strong coin flipping has Kitaev's 1/sqrt(2) cheating limit. **Needs:** bit-commitment (built). The limit 1/sqrt(2) is a cheating chance; as a bias it is 1/sqrt(2) - 1/2.

**Model:** Ambainis's three-level protocol with a tilt t of the states (t = 1/2 is the published one), perfect devices, no noise. Closed forms and state vectors, no shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cf-01 | Strong, weak, cheating chance, bias; an abort is not a win for a strong cheater (30-32, 57) | Definition | SOURCE-VERIFIED | Ambainis, PDF p. 1; Mochon, section 1.1; Chailloux and Kerenidis, section 2 | Bias and cheating chance kept apart |
| cf-02 | In weak flipping an honest player who catches the other can declare herself the winner (57) | Convention | SOURCE-VERIFIED | Mochon, PDF p. 7 | none |
| cf-03 | The protocol; honest runs pass and give a fair coin (34-39) | Protocol | PROVEN | P1; Ambainis, PDF p. 6; tests | none |
| cf-04 | Cheating Bob: 3/4, and 1 - t/2 with a tilt (41, 61) | Calculation, optimal | PROVEN | P2; tests (random measurements) | none |
| cf-05 | Cheating Alice: 3/4, and (1+t)/2 with a tilt, entangled Alice included (43, 63-69) | Calculation, optimal | PROVEN | P3; tests (random entangled strategies) | none |
| cf-06 | For each value, P_A P_B >= 1/2, under the stated conditions (3, 6, 22, 47, 71-75) | Theorem | PROVEN | P4 | Uses strong duality (Watrous, Theorem 1.18) |
| cf-07 | Classical, under the stated conditions: Alice can force 0 or Bob can force 1, and the same swapped (49, 82-84) | Theorem | PROVEN | P5 | Honest runs never abort and always agree |
| cf-08 | With aborts in honest runs the classical limits differ (86) | Reported | SOURCE-VERIFIED | Hänggi and Wullschleger, Theorem 1 | Only that they differ is used |
| cf-09 | With computing assumptions classical protocols exist, against limited cheaters (49, 86) | Reported | SOURCE-VERIFIED | Chailloux and Kerenidis, PDF p. 1 | No scheme is described |
| cf-10 | Weak: bias eps for every eps > 0; Mochon preprint, peer-reviewed proof 2016 (3, 6, 22, 47, 79) | Theorem, reported | SOURCE-VERIFIED | R1 | Deep theorem, reported |
| cf-11 | Rounds (1/eps)^O(1/eps) for those protocols; at least exp(Omega(1/sqrt eps)) for any (22, 79) | Theorem, reported | SOURCE-VERIFIED | R2 | Rounds only |
| cf-12 | Strong: both cheating chances at most 1/sqrt 2 + eps, built from weak (80) | Theorem, reported | SOURCE-VERIFIED | R3 | none |
| cf-13 | The first message is a weak form of bit commitment (88) | Statement | PROVEN | P2, P3: hiding and binding are both partial | none |
| cf-14 | A lost or disturbed system makes an honest Alice fail the check (51) | Statement | PROVEN | A disturbed state passes a projection onto the sent state with chance below 1 | none |
| cf-15 | Kid picture and its break (16-24) | Picture | PROVEN | P2-P4 in plain words | none |
| cf-16 | Lab rows, Guess, badge, not-shown list (92-94) | Model output | PROVEN | P2, P3; tests | none |

## Proofs

**P1.** Bob measures the projector onto the named state. The honest state passes with chance 1. b is uniform and independent of a, so a XOR b is uniform.

**P2.** Bob must send one bit after receiving the system, so any strategy is a two-outcome measurement, then b. He gets his value exactly when his measurement names a. Not knowing x, he holds rho_a = the mean over x of the two states: t|0><0| + (1-t)|a+1><a+1| (the cross terms carry (-1)^x and cancel). The trace distance of rho_0 and rho_1 is 1 - t, and by Holevo and Helstrom the best chance for two equally likely states is 1/2 + (1-t)/2 = 1 - t/2.

**P3.** Fix her target coin c. She sends the three-level system M, possibly entangled with E that she keeps; rho_M = sigma does not depend on b, which she has not heard. After b she needs a = b XOR c (any other a gives the wrong coin), and picks x by a measurement on E that may depend on b. Let sigma_x be the unnormalized state of M when she names x: sigma_0 + sigma_1 = sigma. She succeeds with sum_x <phi_ax|sigma_x|phi_ax>. With k = a+1 and sigma_x positive, |sigma_x(0,k)|^2 <= sigma_x(0,0) sigma_x(k,k), so each term is at most (sqrt(t sigma_x(0,0)) + sqrt((1-t) sigma_x(k,k)))^2. The triangle inequality for the vectors over x gives at most (sqrt(t p_0) + sqrt((1-t) p_k))^2, p_i = sigma(i,i). b is uniform, so a is; average over k = 1, 2:

t p_0 + (1-t)(1-p_0)/2 + sqrt(t(1-t)p_0) (sqrt p_1 + sqrt p_2), using p_1 + p_2 = 1 - p_0.

sqrt p_1 + sqrt p_2 <= sqrt(2(1-p_0)) turns this into (sqrt(t p_0) + sqrt((1-t)(1-p_0)/2))^2, and Cauchy and Schwarz on (sqrt t, sqrt((1-t)/2)) and (sqrt p_0, sqrt(1-p_0)) bounds it by (t + (1-t)/2) = (1+t)/2. The pure state with p_0 = 2t/(1+t), p_1 = p_2, naming x = 0, reaches it. At t = 1/2: p_0 = 2/3, value 3/4.

**P4.** Setting. Finite-dimensional A (Alice), B (Bob), M (messages), start |0>|0>|0>. In round j one player applies U_j to M and the own space; finitely many rounds N. Measurements are postponed: a measurement or a classical message inside the protocol is a unitary that copies into the player's space, and a cheater cannot reach that space. At the end Alice has projectors Pi_A, Bob Pi_B, for the value c. Honest runs never abort and always agree, so Pi_A psi_N = Pi_B psi_N, and ||Pi_A psi_N||^2 = Pr[c] = 1/2.

Cheating Alice. Only Bob's state matters. Let rho_j be the state of B after round j, rho_0 = |0><0|. In Bob's round Alice chooses any state tau_j of B and M with tr_M tau_j = rho_(j-1) (she holds a purification of everything outside B, so every such tau_j is reachable and no other is), and rho_j = tr_M(U_j tau_j U_j†). In Alice's round rho_j = rho_(j-1). P_A = max tr(Pi_B rho_N) over such sequences: a semidefinite program with a compact, nonempty feasible set. Multipliers: Z_j for the equation giving rho_j, Y_(j-1) for tr_M tau_j = rho_(j-1). The dual is to minimize <0|Z_0|0> subject to Z_N >= Pi_B; on Bob's rounds Y_(j-1) (x) I_M >= U_j† (Z_j (x) I_M) U_j and Z_(j-1) >= Y_(j-1) (so Y may be taken equal to Z_(j-1)); on Alice's rounds Z_(j-1) >= Z_j. These are the certificates on the page. Weak duality in one line: tr(Z_j rho_j) <= tr(Z_(j-1) rho_(j-1)) in both kinds of round. Taking Z_N = 2I, Z_(N-1) = 3I, and so on satisfies all inequalities strictly, the primal is feasible and its value finite, so by Slater's theorem (Watrous, Theorem 1.18, part 1) the two optima are equal: P_A = inf <0|Z_(B,0)|0>. Every certificate is positive (by induction from Z_N >= Pi_B >= 0).

Cheating Bob. The same with A, Alice's rounds and Pi_A, giving Z_(A,j).

Together. F_j = <psi_j| Z_(A,j) (x) I_M (x) Z_(B,j) |psi_j>. If round j is Bob's: psi_j = U_j psi_(j-1), and U_j does not touch A, so F_j = <psi_(j-1)| Z_(A,j) (x) U_j†(I (x) Z_(B,j))U_j |psi_(j-1)> <= <psi_(j-1)| Z_(A,j) (x) I (x) Z_(B,j-1) |psi_(j-1)> <= F_(j-1), using that a tensor product keeps an operator inequality when the other factor is positive, and Z_(A,j) <= Z_(A,j-1). Alice's round is the mirror image. So F_N <= F_0 = <0|Z_(A,0)|0> <0|Z_(B,0)|0>. And F_N >= <psi_N| Pi_A (x) I (x) Pi_B |psi_N> = ||Pi_A Pi_B psi_N||^2 = 1/2. Hence the product of any two certificate values is at least 1/2, and so is P_A P_B. This holds for each c. It is Kitaev's argument, as in Ambainis, Buhrman, Dodis and Röhrig, section 5; Kitaev's 2003 talk was not read.

**P5.** Two parties, finitely many messages from finite sets, private coins, no shared randomness. The chance of a transcript in an honest run is p_A(transcript) p_B(transcript), each factor depending only on that player's coins and the other's messages. So given a full transcript of positive chance the two coin sets are independent. Alice's output depends on her coins and the transcript, Bob's on his and the transcript; they are independent given the transcript and always equal, hence both are a fixed function of the transcript. The tree of transcripts of positive chance has at each node one speaker. Claim at each node: Alice can force 0 or Bob can force 1. Leaves: by the output. Alice's node: if some child lets Alice force 0, she sends that message; otherwise every child lets Bob force 1. Bob's node: the mirror image. A cheater only sends messages that are in the tree, so the honest player's replies stay in the tree and the honest output is the leaf's value. Swapping 0 and 1 gives the second statement.

## Reported theorems

Why reported: each is the main result of a long research paper.

- **R1.** Mochon, arXiv:0711.4114 (2007), abstract: the existence of quantum weak coin flipping with arbitrarily small bias. It is a preprint. Aharonov, Chailloux, Ganz, Kerenidis and Magnin (SIAM J. Comput. 2016) give a simplified, published proof. Model: unlimited cheaters, noiseless channel, honest operations without error.
- **R2.** Aharonov and others, abstract: the number of rounds of their construction is (1/eps)^O(1/eps). Miller, abstract: "any quantum weak coin-flipping protocol with bias eps must use at least exp(Omega(1/sqrt eps)) rounds of communication".
- **R3.** Chailloux and Kerenidis, Corollary 1: for any eps > 0 there is a strong coin flipping protocol with cheating probability 1/sqrt 2 + eps.

## What goes out of date

The round counts: better explicit protocols and tighter bounds may appear. Reported as of this date.

## Source errors and errata

- None found in the parts read. Mochon's arXiv note says the main result had then only been checked by the author; the page names the published proof next to it.
- Errata search, 2026-12-24: Crossref `filter=updates:` for the six DOIs above and 10.1007/s10623-015-0157-4 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 (the Watrous copy earlier) with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| ambainis-2004-coin | https://arxiv.org/pdf/quant-ph/0204022 | arXiv v1 | 244278 | `fe652d46bce2dd67fa9e6743a819c49bbb302652b6c5ff2e20727232bb97d477` | Title, arXiv API; DOI record, Crossref | PDF pp. 6-7, protocol and Theorem 1 |
| ambainis-2004-multiparty | https://arxiv.org/pdf/quant-ph/0304112 | arXiv v2 | 189295 | `625ffd4566558ea5394f085914df9a7449c15f09497217e8172114cc9a534d9b` | Title, arXiv API; DOI record, Crossref | Section 5, PDF p. 9 (Lemma 14, Theorem 12) |
| mochon-2007-coin | https://arxiv.org/pdf/0711.4114 | arXiv v1 | 705836 | `a2a64035d6d58bc7bb55a65cf5fb846549cf2049b83c4325339b84db64e44d52` | Title, arXiv API | PDF p. 1; section 1.1, PDF pp. 6-7 |
| aharonov-2016-coin | https://arxiv.org/pdf/1402.7166 | arXiv v1 | 504264 | `26d68e22cd9bd1c4529fc5f9292f06209306353245dff6873252352012b0b227` | Title, arXiv API; DOI record, Crossref | PDF p. 1 (abstract: existence and rounds), p. 3 |
| miller-2020-coin | https://arxiv.org/pdf/1909.10103 | arXiv v2 | 680597 | `3c79e80eb6ac48d6140f460303024592e97fd0498d9748e376e2fefe2b47f0ef` | Title and STOC 2020 journal reference, arXiv API | PDF p. 1 (abstract: the round bound) |
| chailloux-2009-coin | https://arxiv.org/pdf/0904.1511 | arXiv v1 | 136237 | `3ab46c8cb81a83a553ea6adf39f54a6b1f6986390d5a4d13f804466f4dcd42d8` | Title, arXiv API; DOI record, Crossref | PDF p. 1; Theorem 1 p. 9; Corollary 1 p. 10 |
| hanggi-2011-coin | https://arxiv.org/pdf/1009.4741 | arXiv v2 | 219232 | `f709ee59f7f51ec0e88f76d540c6b291e436e74b289844a9c1e2eabc4320d949` | Title, arXiv API; DOI record, Crossref | Theorem 1, PDF p. 3 |
| broadbent-2015-beyond | https://arxiv.org/pdf/1510.06120v2 | arXiv v2 | 525495 | `b1f38c435e3414eb0dfef963fea7adbd0d614b400af0d9ec77448d942ea1a1f8` | Title, arXiv | Section 3.6, PDF p. 17 (heading) |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | as served | 2459123 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | Author's own site | Theorem 1.18, PDF p. 63 |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#179](https://github.com/alinademi/quantum-algos/issues/179).
