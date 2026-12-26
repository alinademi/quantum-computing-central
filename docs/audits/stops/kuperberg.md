# kuperberg: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-algos/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md) (kuperberg rows), was read only after the attack, the source reads and the lab runs.

L = `src/content/stops/kuperberg.mdx`, S = `src/lib/sims/kuperberg.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ku-01 | Coset states give qubits \|0⟩ + e^{2πiks/N}\|1⟩, k known, s unknown (L23) | Theorem | SOURCE-VERIFIED | Kuperberg PDF p. 4 (printed 173): k uniformly random, the residual state as stated | SIAM |
| ku-02 | CNOT then measurement: result 0 gives k + l, result 1 gives k − l up to global phase, each with chance 1/2 (L25, L31) | Theorem | PROVEN | All 64 settings, exact amplitudes in my own code: 896 numbers, 0 differences | Proof 1 |
| ku-03 | N = 16, k = 3, l = 5: sum 8 reveals the parity of s; difference 14 (L25) | Worked value | PROVEN | ω^{8s} = (−1)^s | Proof 1 |
| ku-04 | Label 0 reveals nothing; label N/2 gives (−1)^s (L25, L31) | Theorem | PROVEN | \|0⟩ + \|1⟩ does not depend on s | Proof 1 |
| ku-05 | Powers of two: matching labels give differences with more trailing zeros (L25) | Theorem | PROVEN | If k ≡ l (mod 2^j), then 2^j \| k − l. For odd k, l exactly one of k ± l is divisible by 4 | Proof 1 |
| ku-06 | Original sieve: 2^{O(√log N)} queries, time and quantum memory, N a power of 2, Algorithm 3.1 and Theorem 3.2 (L5, L17, L25, L31) | Research theorem | SOURCE-VERIFIED | PDF p. 2 (printed 171) Theorem 1.1 and the space remark; PDF p. 5 (174) Theorem 3.2, O(8^{√n}) queries and time | SIAM |
| ku-07 | The sieve itself, its constants (missing) | Learner can follow | FALSE as missing | The page said only "progressively matching low label bits"; no level said why the count is subexponential | F2 |
| ku-08 | Sections 5 and 7: general cyclic N and abelian hidden shifts, same bound (L31) | Research theorem | SOURCE-VERIFIED | PDF p. 8 (177): Algorithm 5.1, O(8^{√log₂N}) for all N; PDF p. 12 (181) Theorem 7.1, 2^{O(√n)} for finitely generated abelian groups | SIAM |
| ku-09 | Classical birthday search, O(√N) queries (L33) | Theorem, f takes no value twice | PROVEN | The order is tight. The lower bound is Proof 4, not Theorem 1.1. Kuperberg p. 2 states "at least 2N^{1/2} queries on average" in a remark after that theorem, without a proof | Proofs 2 and 4 |
| ku-10 | "later variants trade time for space" (L33) | Claim | P2 as vague | Regev 2004 (Sources of the curriculum) and Kuperberg 2011 were not stated | F2 |
| ku-11 | A polynomial-time algorithm is not ruled out (L25) | Open problem | SOURCE-VERIFIED | Regev 2004 p. 1: "no efficient solution to the dihedral HSP is known"; CSIDH p. 22 (printed 21) list of algorithms; arXiv search of 2026 papers found none | Search |
| ku-12 | Childs, Jao and Soukharev: subexponential time under GRH (L33) | Research theorem | SOURCE-VERIFIED | arXiv v3 Theorem 5.4: L_q(1/2, √3/2) under GRH | CJS |
| ku-13 | Relevant to CSIDH, a commutative class-group action; not SIDH (L17, L25, L33) | Fact | SOURCE-VERIFIED | CSIDH PDF p. 21 (printed 20) §7.2 and PDF p. 22 (21): the hidden-shift view f₀, f₁; Peikert p. 4: no implication for SIDH | CSIDH, Peikert |
| ku-14 | CSIDH sizes: dated, sources disagree (missing) | Scope fact | added | CSIDH abstract: CSIDH-512 at NIST category I; Peikert abstract: about 2¹⁶ evaluations and 2⁴⁰ bits, "strongly invalidates" the claim | F3 |
| ku-15 | Lab texts, rows, branches (S) | Lab | PROVEN | All 64 settings on the page, 5 steps each | Lab |
| ku-16 | Guess: labels 3 and 5, result 1, difference (S) | Guess | FALSE as a test | The student text says "the difference branch has label 14" for the same labels | F1 |
| ku-17 | Hostile input (S) | Lab | FALSE, P3 | Any string ran: s = '' as 0, k = 'abc' gave NaN amplitudes | F4 |

## Proofs

1. With ω = e^{2πi/N}, |ψ_k⟩|ψ_l⟩ = ½(|00⟩ + ω^{ls}|01⟩ + ω^{ks}|10⟩ + ω^{(k+l)s}|11⟩). CNOT from the first to the second qubit swaps |10⟩ and |11⟩. Result 0 leaves (|0⟩ + ω^{(k+l)s}|1⟩)/√2, result 1 leaves ω^{ls}(|0⟩ + ω^{(k−l)s}|1⟩)/√2; each branch has norm² 1/2 for every s. Label 0 gives |0⟩ + |1⟩, which does not depend on s. Label N/2 gives |0⟩ + (−1)^s|1⟩, and a measurement in the ± basis reads the parity. For odd k and l, (k + l) + (k − l) = 2k ≡ 2 (mod 4), so exactly one of them is divisible by 4.
2. Query f at A random points and g at A random points; a collision f(a) = g(b) gives s = b − a (or a − b, by the convention). Each of the A² pairs collides with chance 1/N, so A of order √N gives a constant chance. This needs that f takes no value twice.
3. Sieve count (Kuperberg §3.1): with m = ⌈√(n − 1)⌉, pairing halves the list and keeping only the difference branch halves it again, so |L_{j+1}| ≈ |L_j|/4. From |L₀| = Θ(8^m) this leaves Θ(2^m) after m rounds. The top bit of k was never used for a decision, so it is an unbiased bit and about half of the final states have label N/2. Kuperberg proves this with |L_j| ≥ C_{m−j} 2^{3m−2j} and a Chernoff bound (PDF pp. 5 to 6).
4. Classical lower bound. Let g(x) = f(x + s), let s be uniform on N values, and let the values of f be random labels, all different. Fix the coins of the method and the list of labels that are handed out in order. A method may read the labels and choose its next place by them. But as long as there is no hit f(a) = g(b), each new place gets the next label of the list, so the places of the queries do not depend on s. So the set of tested values does not depend on s either. The pair (a, b) hits exactly for s = a − b. So q_f queries to f and q_g to g hit for D ≤ q_f·q_g values of s. For the other N − D values all answers have the same distribution, so one guess at the end is right for at most one of them on average. The chance of success is at most (D + 1)/N ≤ (q_f·q_g + 1)/N ≤ (q²/4 + 1)/N for q queries in total. Success 2/3 needs q of at least about 1.63√N. The average over the coins and the lists keeps the bound. The constant 2 of Kuperberg's remark is not used: when f and g are asked in turn at places that give new differences each time, a random s is found after about (4/3)√N queries on average.

## Source manifest

All fetched logged out on 2026-12-25 with User-Agent "quantum-lesson-check", HTTP 200. Copies in `papers-663/kuperberg/` outside Git. Re-fetch from the URLs.

| Key | URL | Version | SHA-256 | Places checked (PDF page, printed page) |
|---|---|---|---|---|
| kuperberg-2005-dihedral (reader link) | https://www.math.ucdavis.edu/static/research/infovault/greg/SIAM_JC-35-05.pdf | SIAM J. Comput. 35(1), author copy | `d3a306e16c2ed98f900d1b69446b058014c268c9cc9f1c288f88280f317c4828` | PDF p. 2 (171) Theorem 1.1, quantum space; p. 4 (173) states, CNOT, Algorithm 3.1; p. 5 (174) Theorem 3.2; p. 6 (175) end of proof; p. 8 (177) Algorithm 5.1 for all N; p. 12 (181) Theorem 7.1 |
| kuperberg-2005-dihedral (arXiv) | https://arxiv.org/pdf/quant-ph/0302112v2 | arXiv v2 | `6f8e6699ddeba7d00b18ebe4e9aa38f1524e3f043c4d31cef0bef2a8aa63a728` | same text, used to compare |
| regev-2004-dihedral (new row) | https://arxiv.org/pdf/quant-ph/0406151v1 | arXiv v1 | `5bf9bc391e01dbbedb5be59b87ede9393e02746cc5a413f6d91582012191228a` | p. 1 abstract (polynomial space); p. 2 time 2^{O(√(log N log log N))} |
| kuperberg-2011-another (new row) | https://arxiv.org/pdf/1112.3333v1 | arXiv v1 | `f1112a499386b876553846277397c33fccfd5ec3da5bf57300b49c9a9c3326bf` | p. 1 abstract: exp(O(√log N)) quantum time, exp(O(√log N)) classical space, O(log N) quantum space |
| childs-2014-isogeny (as linked) | https://arxiv.org/pdf/1012.4019v3 | arXiv v3 | `5a3dc1dc9dec1aaa39fb0932325dd380b77e71fd845f8507cd6cab3d624895f0` | p. 1 abstract (GRH only); p. 11 Theorem 5.4 |
| castryck-2018-csidh | https://pure.tue.nl/ws/portalfiles/portal/115703333/2018_383.pdf | author repository copy | `791ecb62db780df01bd7ec627a96f9e2316d2f6adf9079f299a0cdaad57e6d89` | PDF p. 1 is a cover page; PDF p. 2 (printed 1) abstract (NIST category I); PDF p. 21 (20) §7.2; PDF p. 22 (21) Kuperberg, Regev, Kuperberg 2011, hidden-shift view |
| peikert-2020-csidh (new row) | https://web.eecs.umich.edu/~cpeikert/pubs/csidh-sieve.pdf | version of 23 February 2020 | `d4785e2863eebe97eb3a2909e02d669d138b2080c6e96e42c70d8d4fd2e89675` | p. 1 abstract: about 2¹⁶ evaluations, 2⁴⁰ bits, "strongly invalidates"; p. 4 no implication for SIDH |
| alagic-2025-ir8545 | https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf | March 2025 | `d802f4849a52d18001533cef86e0950f31350643cc06881ee62b2382e1ea0e9d` | PDF p. 23 (printed 16) §3.4: SIKE follows SIDH; in mid-2022 the secret isogeny was found from the public key |
| sutherland-2022-sidh | https://math.mit.edu/~drew/CastryckDecruSikeAttack.pdf | 1 August 2022 | `33f7725edc2d36ab1feb407cb79ed7bfdc523c84740a751a1d00d2a6c5911546` | p. 2: SIDH, a classical computer, SIKEp434 in less than an hour |

Search on 2026-12-25 (arXiv API, newest first): `abs:dihedral AND abs:"hidden subgroup"` and `abs:CSIDH`; one web search. Newest relevant: a cyclotomic generalization of the sieve (September 2026, not about the dihedral case) and an ePrint concrete estimate of CSIDH-type attacks (2026/2215), which was not opened, because this audit sends no requests to eprint.iacr.org. Neither gives a polynomial algorithm.

## Lab

A browser script read all 64 settings and all 5 steps on the main build at http://127.0.0.1:4650 (390 px): 896 numbers (amplitudes of steps 1 and 2, branch states, labels, chances) against my own state vectors (cmpk.py: the four amplitudes above, CNOT as a swap of the last two, branches renormalized), 0 differences, no console error.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `kuperberg.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `kuperberg.test.ts`, `batch08-group5.test.ts`. 78 changes and 122 changes of numbers: 18 were seen by no test, and 1 made the program run forever.

A second script ran each of these 18 over all 64 settings of the lab: every step, text and number, the Guess, refused inputs, and 160960 draws (0, 1/2 and 1 − 2⁻⁵³ for each step, the others random). Over these 64 settings and 160960 draws, none changed a text, number or draw.

With the lab file of `55a30b23`, these tests fail: 2 of 3 in `kuperberg.test.ts`, 1 of 4 in `batch08-group5.test.ts`.

## Findings

- F1, P2, S: the Guess was answered by the student text. New Guess: labels 7 and 3; which result gives more zeros at the end; the sum 10 = 1010 has one, the difference 4 = 100 has two. This Guess was still answered by the texts ("equal last bits give more zeros"), so it now has the labels 7 and 5: the sum 12 = 1100 has two zeros, the difference 2 = 10 has one. Fixed in a541087a.
- F2, P2, L31, L33: no sketch of why the sieve is subexponential, and "later variants trade time for space" without Regev 2004 (a curriculum source) or Kuperberg 2011. Engineer now gives the round count (about 8^m states, one in four kept per round, about 2^m left) and both later algorithms with their costs.
- F3, P2, L33: CSIDH costs were not dated and the dispute not named. Added: the CSIDH authors (2018, NIST level 1 for CSIDH-512) against Peikert (2020).
- F4, P3, S: inputs outside the menus are refused.
- F5, P2, student: nothing on isogeny cryptography. Added. Fixed in db602d923f2faaf7f10ee07170226fdcaa589dda.
- F6, P2, engineer: the classical lower bound was cited to Theorem 1.1, which does not state it, and the page did not say that f takes no value twice. The page now proves the bound and cites the remark as a remark. Fixed in db602d923f2faaf7f10ee07170226fdcaa589dda.
- F7, P2, kid: the polygon and its hidden mirror line (the dihedral problem) were not named. Added. Fixed in db602d923f2faaf7f10ee07170226fdcaa589dda.
- F8, P3, engineer: no word on the 2022 attack that broke SIDH. Added with two sources. Fixed in db602d923f2faaf7f10ee07170226fdcaa589dda.

Fixed in c25ac8c4cc6c3c67753404d61f1318089dc58fe0.

The strongest attack that failed: the sign and phase of the difference branch. Result 1 carries the global phase ω^{ls}; the page says "up to global phase", and the lab note says so too.

Earlier audit: batch 08 agrees on the math. It did not ask for Regev 2004 on the page; this audit adds it as a curriculum source.

## Changed claims, 2026-12-25, revision de750cc6ed95c9ab1c8696a65bd186678a86f7ea

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| ku-18 | m ≈ √n; each round keeps about one state in four; about 8^m states leave about 2^m; about half have label N/2 because the top bit was never used | SOURCE-VERIFIED, PROVEN (count) | Proof 3; Kuperberg PDF pp. 4 to 6 |
| ku-19 | Regev 2004: polynomial space, time 2^{O(√(log N log log N))} | SOURCE-VERIFIED | Regev pp. 1 to 2 |
| ku-20 | Kuperberg 2011: quantum time 2^{O(√log N)}, classical space 2^{O(√log N)}, O(log N) quantum space | SOURCE-VERIFIED | Kuperberg 2011 p. 1 |
| ku-21 | No polynomial-time algorithm known, none ruled out | SOURCE-VERIFIED (open problem) | ku-11 |
| ku-22 | CSIDH authors (2018): CSIDH-512 for NIST level 1; Peikert (2020): about 2¹⁶ evaluations, 2⁴⁰ bits, "strongly invalidates"; both depend on the cost of one evaluation | SOURCE-VERIFIED | CSIDH PDF p. 2; Peikert p. 1 |
| ku-23 | Guess with labels 7 and 3: the difference has more zeros at the end | FALSE as a test | The texts say that equal last bits give a difference with more zeros. Replaced by ku-24 |
| ku-24 | Guess: 7 + 5 = 12 = 1100₂ (two zeros), 7 − 5 = 2 = 10₂ (one zero). For different odd labels the difference wins only if the last two bits agree | PROVEN | Test, all pairs of 1, 3, 5, 7 |
| ku-25 | Engineer: the state after the CNOT; Hadamard and measurement read the last bit of s | PROVEN | Proof 1. Second check: all k, l, s for N = 16 and N = 12 |
| ku-26 | Engineer: one state in four per round; 8^m leave about 2^m; about half have label N/2 | PROVEN (count) | Proof 3. Own simulation from 4 · 8^m labels: m = 2, 3, 4 left 15.0, 32.0 and 57.5 on average (4 · 2^m is 16, 32, 64), with a share of 0.49, 0.52 and 0.44 at N/2 |
| ku-27 | Classical: any fixed chance of success needs order √N queries | PROVEN | Proof 4. This row first named Theorem 1.1 as the source, which was wrong: the theorem is about the quantum algorithm |
| ku-28 | SIDH uses no commutative group action, so the attack says nothing about it | SOURCE-VERIFIED | Peikert p. 4, footnote 2 |
| ku-29 | Summary lines: 2 to a power of order √n for time and memory, n bits, ideal access | SOURCE-VERIFIED | ku-06 |
| ku-30 | The chance to name a random s is at most (q_f·q_g + 1)/N | PROVEN | Proof 4. Own check of all sets of up to 3 places each for N = 5, 7, 8 and 9: never above the bound |
| ku-31 | If f takes a value twice, an equal value need not give s | PROVEN | f constant: every pair is equal |
| ku-32 | Student: CSIDH needs keys large enough against the sieve | SOURCE-VERIFIED | ku-13, ku-14; Scope line of the curriculum against each level |
| ku-33 | Kid: the secret number stands for one mirror line of a polygon | SOURCE-VERIFIED | Kuperberg PDF p. 2, slope of a hidden reflection |
| ku-34 | SIDH: secret keys found in 2022 on an ordinary computer | SOURCE-VERIFIED | NIST IR 8545 PDF p. 23; Sutherland p. 2 |
| ku-35 | Label 0 says nothing about s, now at engineer level | PROVEN | Proof 1 |

## Not checked

- Screen reader (#587). Browsers other than Chromium. The new page in a browser: see the ticket's final checks.
- The full proof of Theorem 7.1 (a sketch in the paper) and of Childs, Jao and Soukharev, Theorem 5.4; reported as research theorems.
- ePrint 2026/2215 (no requests to eprint.iacr.org).

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the formula for one pair, the size of the sieve by simulation, and the classical bound by a full search over adaptive methods for N = 5 to 12. All 64 settings of the lab were computed again.
