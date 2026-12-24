# oblivious-transfer: lesson build (#180)

[Issue #180](https://github.com/alinademi/quantum-algos/issues/180). Writer evidence for a new lesson. Audited 2026-12-24 at commit 1742ea535b1a73de4c0c673f1024dbe23ed282f9. Line numbers refer to `src/content/stops/oblivious-transfer.mdx` at that commit. Sim `src/lib/sims/oblivious-transfer.ts`, tests `oblivious-transfer.test.ts`.

**Scope:** two-party secure computation fails in general, but works if the cheater's quantum memory is small or noisy. **Needs:** bit-commitment (built).

**Model:** BB84 qubits; a cheating receiver who, for each qubit on its own, either stores it through depolarizing noise or measures it at once in the halfway basis. Ideal chances, no shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ot-01 | 1-out-of-2 oblivious transfer (2, 3, 30) | Definition | SOURCE-VERIFIED | DFRSS, p. 9; Wehner and others, p. 1 | none |
| ot-02 | Lo: under the stated setting, a protocol that is ideal for Alice lets Bob get f(i,j) for all j; so no oblivious transfer without limits (3, 6, 18, 32, 54-58) | Theorem | PROVEN | P1; Lo, pp. 6-7 | Ideal case on the page |
| ot-03 | Two-sided, with errors: secure against Bob means Alice gets 1 - 28 eps (60) | Theorem, reported | SOURCE-VERIFIED | Buhrman and others, Theorem 2 | none |
| ot-04 | Secure computation fails in general, not for every function; one-sided i XOR j works (3, 32, 62) | Statement | PROVEN | P2 | none |
| ot-05 | The simple protocol (20, 36-40) | Protocol | SOURCE-VERIFIED | DFRSS, Figure 1; Wehner and others, Protocol 1 | none |
| ot-06 | An honest Bob gets his string; a cheating Alice never learns c (40, 42, 64) | Statement | PROVEN | P3 | none |
| ot-07 | A cheating Alice cannot make the two strings depend on c; ideal devices (42, 64) | Theorem, reported | SOURCE-VERIFIED | DFRSS, Proposition 4.5 | Separate proof, as the page says |
| ot-08 | Random strings turn into chosen ones with one-time pads (64) | Construction | PROVEN | P3 | none |
| ot-09 | Small memory: the statement of Theorem 4.6 with its protocol, security notion and error (44, 66) | Theorem, reported | SOURCE-VERIFIED | DFRSS, Definition 4.4 and Theorem 4.6 | none |
| ot-10 | 2005: commitment and Rabin transfer; 2015: weak string erasure up to n - O(log^2 n) (66) | Theorem, reported | SOURCE-VERIFIED | Damgård and others, abstract; Dupuis and others, p. 4 | The second is not oblivious transfer |
| ot-11 | Noisy memory: the attack model; product bound; the protocol's error bound; general memories (44, 68) | Theorem, reported | SOURCE-VERIFIED | Wehner and others, pp. 3-4; König and others, Theorem I.1 | Each qubit on its own |
| ot-12 | Storing is right with chance (1+r)/2; measuring at once cos^2(pi/8); crossover at r = 1/sqrt 2 (24, 46, 76-78) | Calculation | PROVEN | P4; tests | These are two plans, not all plans |
| ot-13 | With no memory, no measurement beats cos^2(pi/8) on average (70) | Theorem | PROVEN | P5; random-measurement test | none |
| ot-14 | All 20 bits with each qubit on its own: about 4% (46) | Calculation | PROVEN | P6; tests | Not a bound for joint attacks |
| ot-15 | The memory limit is only needed during the wait (72) | Statement | PROVEN | P7 | none |
| ot-16 | Classical memory limits only reach about the square (72) | Reported | SOURCE-VERIFIED | Damgård and others, p. 1 | none |
| ot-17 | Kid picture and its break (16-24) | Picture | PROVEN | P1, P3, P4 in plain words; the scrambling is the protocol's hash step | none |
| ot-18 | Lab rows, Guess, badge, not-shown list (76-78) | Model output | PROVEN | P4, P6; tests | none |

## Proofs

**P1 (Lo, ideal case).** Alice input i in {1..n}, Bob input j; Bob is to get f(i,j). Purify the protocol: classical messages and measurements become unitaries, so for given inputs the final state is pure on Alice's side A and Bob's side B (finite dimensions). (a): Bob's final measurement M_j gives f(i,j) with certainty. (b): no strategy of Alice gives information on j. Let Alice prepare sum_i |i>_D |i>_A / sqrt n, keep D, and run the protocol; call the final state psi_j. By (b) her reduced state on DA is the same for every j. Two purifications of one state differ by a unitary on the other side, so (I_DA (x) U) psi_j = psi_j'. The protocol never acts on D except as a control, so <i|_D psi_j is (1/sqrt n) times the final state for the input i, and applying <i|_D to the equation shows that the same U maps that state for j to the one for j', for every i. Now Alice has a definite i and Bob runs with j. M_j (projective, with any ancilla counted in B) has a certain result on this state, so the state is in one eigenspace and is unchanged. Bob applies U, gets the state for j', reads f(i,j'), and goes on. For oblivious transfer f((s_0,s_1), c) = s_c, so he reads both strings.

**P2.** For bits i, j and f = i XOR j: Alice sends i; Bob computes i XOR j. Alice receives nothing, and Bob learns i, which already follows from j and f(i,j).

**P3.** In the protocol Alice sends qubits and later the bases and hash functions; Bob sends nothing. So her state does not depend on c. An honest Bob measured every qubit of basis c in the right basis, so he has x on I_c and computes f_c of it. With random s_0, s_1 in hand, Alice sends t_0 XOR s_0 and t_1 XOR s_1; Bob recovers t_c, and t of the other index stays hidden as far as s of that index does.

**P4.** Store: the noise gives r rho + (1-r) I/2; measuring in the announced basis is right with chance r + (1-r)/2 = (1+r)/2. Measure at once in the basis cos(22.5°)|0> + sin(22.5°)|1> and its orthogonal state: for each of the four BB84 states the matching outcome has chance cos^2(22.5°) = (1 + 1/sqrt 2)/2. The two are equal at r = 1/sqrt 2.

**P5.** With no memory Bob's whole strategy before he hears the basis is one measurement; afterwards he can only process its result and the basis, which is the same as naming in advance a guess (g_0, g_1) per result (randomness can be put into the measurement). Success is (1/4) sum over results of tr[E_(g0 g1) (|g_0><g_0| + |g_1><g_1|_x)]. The operator in the bracket is a sum of two projectors on states with overlap 1/sqrt 2, so its largest eigenvalue is 1 + 1/sqrt 2. The effects add to I, with traces adding to 2. So success is at most (1/2)(1 + 1/sqrt 2).

**P6.** If Bob treats each of n qubits on its own and the bits and bases are independent, the events are independent: chance p^n. 0.853553^20 = 0.0421.

**P7.** The attack needs the qubits, unharmed, at the time the bases are said. A measurement made or noise suffered before then is not undone by hardware built afterwards.

## Reported theorems

Why reported: each is the main result of a research paper.

- **DFRSS, Theorem 4.6:** "Rand 1-2 QOT^l is eps-sender-secure against R_q for a negligible (in n) eps if n/4 - 2l - q in Omega(n)." R_q: receivers with at most q qubits of quantum memory when step 3 (the announcement) is reached. **Proposition 4.5:** the protocol is perfectly receiver-secure.
- **Buhrman, Christandl and Schaffner, Theorem 2:** for an eps-correct protocol, eps-secure against Bob, Alice has a strategy giving v~ with Pr[f(u,v) = f(u,v~)] >= 1 - 28 eps for all u.
- **Wehner, Schaffner and Terhal:** individual-storage attacks, S_i = N o P_i with N depolarizing and P_i any one-qubit to one-qubit operation with classical output. Theorem 2: max Delta(S_i) = (1+r)/2 for r >= 1/sqrt 2 and 1/2 + 1/(2 sqrt 2) below, where Delta^2 bounds the product of the two guessing chances. Section II.A: delta_sec <= 2^(l/2 - 1) Delta_max^(n log(4/3)/2), with log to base 2 (Lemma 4).
- **König, Wehner and Wullschleger, Theorem I.1 (informal statement):** oblivious transfer and commitment from O(n) qubits if the chance to decode nR bits through the memory, R < 1/2, is exponentially small.
- **Dupuis, Fawzi and Wehner:** weak string erasure secure while the adversary stores strictly less than n - O(log^2 n) qubits.

## What goes out of date

The memory bounds: they have improved over time (n/4 here for this transfer; n/2, then n - O(log^2 n), for weak string erasure). Stated as of this date.

## Source errors and errata

- None that affects a claim on the page. Lo's section IV treats non-ideal protocols; the page does not rely on it and cites Buhrman and others for errors.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1007/978-3-540-74143-5_20, 10.1109/TIT.2014.2371464, 10.1103/PhysRevLett.109.160501 and 10.1007/s10623-015-0157-4 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| lo-1997-insecurity | https://arxiv.org/pdf/quant-ph/9611031 | arXiv v2 | 233097 | `617574b6500fdc281f1d09f1963678ba53d8bbf2fe5f0ced28bfa0360da36d50` | Title, arXiv API | Section II, PDF pp. 6-7; section III, pp. 8-11 |
| buhrman-2012-insecurity | https://arxiv.org/pdf/1201.0849 | arXiv v2 | 540108 | `3e930b60b538eef9d80c8df0a9ec0bcf26059a7694f1e597c38745ba935c3c24` | Title and journal reference, arXiv API; DOI record, Crossref | Lemma and Theorem 2, PDF pp. 3-4 |
| dfrss-2007-uncertainty | https://arxiv.org/pdf/quant-ph/0612014 | arXiv v2 | 350371 | `9f83371d3ab23a44c988b7eeb97bcbc29a7b59d74f43e2eb4dc03fc5a263536f` | Title, arXiv API; DOI record, Crossref | Definition 4.4, p. 9; Figure 1 and Proposition 4.5, pp. 10-11; Theorem 4.6, p. 11 |
| damgard-2008-bounded | https://arxiv.org/pdf/quant-ph/0508222 | arXiv v2 | 335027 | `5bbf074a91a994ccd720343954432160b26fe58f38944305fa93b088a60da503` | Title, arXiv API | PDF p. 1 (abstract); section 3, Rabin transfer |
| dupuis-2015-sampling | https://arxiv.org/pdf/1305.1316 | arXiv v3 | 684540 | `64014780d0f850b36063eb4ede002740e578398bb77ed83e34639951ed4ca01a` | Title and journal reference, arXiv API; DOI record, Crossref | PDF p. 4, bounded storage |
| wehner-2008-noisy | https://arxiv.org/pdf/0711.2895 | arXiv v3 | 470747 | `a34ef6f96dcc16819d7adb9ca88418232d6d13019771c3a592eb66f739319987` | Title and journal reference, arXiv API | Protocol 1 and Theorem 2, PDF pp. 3-4; Lemma 4, p. 9 |
| konig-2012-noisy | https://arxiv.org/pdf/0906.1030 | arXiv v4 | 526735 | `5755782cfd9daab6344e0341ed181fafc0a260bd850b552947d93077d7c16a22` | Title and journal reference, arXiv API | Theorem I.1, PDF p. 3 |
| broadbent-2015-beyond | https://arxiv.org/pdf/1510.06120v2 | arXiv v2 | 525495 | `b1f38c435e3414eb0dfef963fea7adbd0d614b400af0d9ec77448d942ea1a1f8` | Title, arXiv | Section 3.4, PDF p. 14 (heading) |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#180](https://github.com/alinademi/quantum-algos/issues/180).
