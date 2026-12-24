# remote-state-prep: lesson build (#121)

[Issue #121](https://github.com/alinademi/quantum-algos/issues/121). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3733f81eed56899673b553849b5c2382c2b5e17f. Line numbers refer to `src/content/stops/remote-state-prep.mdx` at that commit. Sim `src/lib/sims/remote-state-prep.ts`, tests `remote-state-prep.test.ts`.

**Scope:** prepare a known state far away with fewer classical bits than teleportation needs. **Needs:** teleportation (built).

**Model:** Alice knows the target pure state ψ; ideal local operations; prior entanglement; one-way classical bits. q0 is Alice's, q1 Bob's. Φ+ = (|00⟩+|11⟩)/√2; * is complex conjugation in the 0/1 basis.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rsp-01 | Alice measures in {ψ*, its opposite}; each result 1/2; Bob has ψ or ψ⊥ (16-18, 30-31, 44) | Ideal circuit | PROVEN | P1; Bennett et al. 2001 PDF pp. 1-2 | none |
| rsp-02 | One Bell pair and one bit are exact on a great circle agreed in advance: Z for the equator, Z then X for real amplitudes (2, 3, 6, 20, 32, 46) | Ideal circuit | PROVEN | P2; Pati PDF p. 1 and Bennett PDF p. 1 state the same families | See Source errors |
| rsp-03 | With a half turn about r on bit 1, fidelity is 1−(n·r)²; with any fixed gate on bit 1 the exact family lies on one great circle (20, 46) | This protocol only | PROVEN | P2; off-circle test | none |
| rsp-04 | With one Bell pair and one bit no protocol prepares every qubit state exactly every time, also with any measurement, any bit-dependent operation and shared randomness (5-6, 48) | No-go | PROVEN | P3 | Says nothing about more entanglement |
| rsp-05 | Without entanglement, k bits prepare at most 2^k pure states exactly, so no fixed number covers every qubit (50) | No-go | PROVEN | P4; Bennett PDF p. 1 gives a causality argument | none |
| rsp-06 | Teleporting an unknown qubit uses one Bell pair and needs 2 bits (3, 50, 54) | Resource | PROVEN and SOURCE-VERIFIED | P5; Bennett PDF p. 1 | Only the bit count is claimed as needed |
| rsp-07 | Preparing n qubits exactly needs at least n bits (50) | Lower bound, any entanglement | PROVEN | P6; Bennett et al. 2005 Theorem 7, PDF p. 4 | none |
| rsp-08 | Column method: m = n 2^n columns; a column works with 2^−n; none with chance at most e^−n; then teleport; bits per qubit go to 1; pairs n² 2^n (3, 6, 38, 52) | Construction | PROVEN | P7; Bennett PDF pp. 1-2 | none |
| rsp-09 | n = 10: 10,240 columns, 102,400 pairs, 14 bits usual, 34 bits with chance about 0.0045% (54) | Numbers | PROVEN | P7; numbers test | (1−2^−10)^10240 = 4.52×10^−5, just above 0.0045%, so the lesson says "about" |
| rsp-10 | 2005 result: about one Bell pair and one bit per qubit for many qubits, small failure chance (56) | Reported research theorem | SOURCE-VERIFIED | See Reported theorem | Marked as reported in the lesson |
| rsp-11 | Before the bit arrives Bob's qubit is fully random (34) | No-signalling | PROVEN | P1: the two results give ½(ψ + ψ⊥) = I/2 | none |
| rsp-12 | Worked example: (√3\|0⟩+\|1⟩)/2; Z then X exact for both results; Z gives 3/4 on result 1, average 7/8 (36) | Example | PROVEN | P2 with n = (√3/2, 0, 1/2), r = z: 1−1/4; tests | none |
| rsp-13 | Kid level: measuring Bob's one qubit gives one answer and changes it; he cannot read the arrow (22) | Picture limit | PROVEN | A 0/1 measurement has two outcomes and leaves that basis state; one bit cannot name a point on the sphere | none |
| rsp-14 | Lab rows, 30 settings; Guess 3/4; "Exact simulation"; cost counted in classical bits and Bell pairs (60-62) | Model output | PROVEN | Tests run all 30 settings; Guess computed from the sim | none |

## Proofs

**P1.** (⟨a|⊗I)Φ+ = Σ_j conj(a_j)|j⟩/√2 = |a*⟩/√2. With a = ψ* this is ψ/√2; with the state at right angles to ψ* it is ψ⊥/√2. Each has squared norm 1/2.

**P2.** Let n be the Bloch vector of ψ. ψ⊥ has −n. A half turn about r sends −n to m = n − 2(n·r)r, and fidelity is (1 + n·m)/2 = 1 − (n·r)². A fixed gate on bit 1 is exact for ψ only if its rotation R has R n = −n. A rotation with eigenvalue −1 is a half turn, and its −1 eigenvectors form the plane at right angles to its axis. So every exact n lies on that great circle. Z turns about z (equator); Z then X is Y up to a phase, so it serves y = 0 (real amplitudes); X serves x = 0.

**P3.** Fix a value of the shared random data. Alice has a two-element POVM {M_0, M_1} that depends on ψ; Bob has channels T_0, T_1 that do not. Bob's part for message m is σ_m = M_m^T/2, so σ_0 + σ_1 = I/2. Exactness: T_m(σ_m/tr σ_m) = ψ whenever tr σ_m > 0 (ψ written for its projector). Shared data: each ψ succeeds for almost every value, so one value works for all ψ in a countable dense set D.
Case A: some σ_0 (say) has full rank for some ψ0 in D. Every state ρ obeys ρ ≤ k σ_0 for some k, so T_0(ρ) ≤ k' ψ0, so T_0(ρ) = ψ0 for every ρ. Then message 0 never occurs for any other ψ in D, so σ_1 = I/2 there, and T_1(I/2) = ψ for infinitely many different ψ. Contradiction.
Case B: no σ_m has full rank for any ψ in D. Two operators of rank at most 1 that add to I/2 are ½ v and ½ v⊥. So T_0(v) = ψ and T_1(v⊥) = ψ. The image of the Bloch ball under the affine map of T_0 lies in the ball, is compact and convex and contains a dense part of the sphere, so it is the whole ball. An affine map of the ball onto itself is orthogonal with no shift. Determinant −1 is a rotation times a transpose, which is not completely positive. So T_0 and T_1 are unitaries U_0, U_1. Then v is U_0†ψ and v⊥ is U_1†ψ, so ⟨ψ|U_0 U_1†|ψ⟩ = 0 for every ψ in D, hence for every ψ. That forces U_0 U_1† = 0, which no unitary is. ∎

**P4.** With no entanglement Bob's state depends only on the message and the shared random data. For a fixed value of that data there are at most 2^k states. Take any 2^k + 1 different target states: almost every value must serve all of them, which needs 2^k + 1 different outputs.

**P5.** Suppose an unknown qubit, also half of a pair, is sent exactly with k bits. Superdense coding puts one of 4 messages into one qubit of a pair; send that qubit this way. Replace the k bits by Bob's blind guess: he is right with chance at least 2^−k and then decodes the message. Without communication he can be right with chance at most 1/4. So k ≥ 2. Teleportation uses 2 bits and one Bell pair.

**P6.** Suppose n qubits are prepared exactly with k bits. Alice picks one of 2^n basis states and prepares it; Bob reads it. With the bits replaced by a blind guess he is right with chance at least 2^−k without communication, which is at most 2^−n. So k ≥ n.

**P7.** By P1 each pair measured for qubit j succeeds with chance 1/2, independently. A column of n pairs succeeds with 2^−n. With m = n 2^n columns, none succeeds with chance (1−2^−n)^m ≤ exp(−m 2^−n) = e^−n. The message is a column number or "none": ⌈log2(m+1)⌉ = n + log2 n + O(1) bits. The fallback teleports the n known states on n fresh pairs with 2n more bits, so the expected cost per qubit still goes to 1. Pairs: m n = n² 2^n. For n = 10: 14 bits, 34 with the fallback, chance 4.518×10^−5 (at most e^−10 = 4.540×10^−5).

## Reported theorem

Bennett, Hayden, Leung, Shor and Winter, [quant-ph/0307100v3](https://arxiv.org/pdf/quant-ph/0307100v3#page=4), PDF p. 4.

- Theorem 5: "The above protocol realises remote state preparation for an arbitrary state |ψ⟩ ∈ K exactly with a probability of failure of exactly ε/(1+ε) ≤ ε. In particular, exact probabilistic r.s.p. with error ε is possible using log D + 2 log(10/ε) + log log(20D/ε) cbits and log D ebits."
- Corollary 6: "Probabilistic exact remote state preparation is possible with 1 cbit and 1 ebit per qubit, asymptotically."

Why it is reported and not re-proved: it rests on a randomisation argument for random unitaries that is a research result of its own (deep-theorem exception). The lesson states the same model: the sender knows the state, prior maximally entangled pairs, one-way classical bits, a large number of qubits, a small failure chance. D = 2^n for n qubits. The proof was not checked here.

## Source errors and errata

- Pati, PDF p. 3, gives "σx σy" as Bob's correction for states on the real (polar) circle. σx σy is i σz, which does not work. The correct operation is i σy, for example Z then X (P2). The lesson uses the correct one.
- Bennett et al. 2001 has an erratum, [PRL 88, 099902 (2002)](https://link.aps.org/pdf/10.1103/PhysRevLett.88.099902): the proof of a version of Lo's conjecture (the paragraph with Eq. (2), pp. 077902-2 to -3) is wrong; Leung and Shor give a correct one for oblivious protocols. "Except for this strengthening, our conclusions remain unchanged." The lesson uses nothing from that paragraph.
- Errata search, 2026-12-24: Crossref `updated-by`, `relation`, `update-to` and `filter=updates:` for DOIs 10.1109/TIT.2004.839476, 10.1103/PhysRevA.63.014302 and 10.1103/PhysRevLett.87.077902 returned none, also for the last, which does have the erratum above (found on its APS page). No erratum was found for the other two. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git (no license to redistribute); re-fetch from the URL. Text read with `pdftotext`.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | License | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| bennett-2001-rsp | https://arxiv.org/pdf/quant-ph/0006044v5 | arXiv v5 | 200, 138124 | `866701c41b7d4c372424a43e9cdb5cbab8afc54e3e2c41e19017c6cba83144d1` | arXiv distribution license | Title and authors, PDF p. 1 | PDF pp. 1-2 |
| pati-2000-rsp | https://arxiv.org/pdf/quant-ph/9907022v3 | arXiv v3 | 200, 93518 | `df6860fd112a8996207114f68c1b576bc55ada6cb923ee601598faacc06eb839` | arXiv distribution license | Author; arXiv title differs from the journal title | PDF pp. 1-3 |
| bennett-2005-rsp | https://arxiv.org/pdf/quant-ph/0307100v3 | arXiv v3 | 200, 394859 | `32d09b533fa74618827fdf3ad713002d2c5cc85ddcf3309cd9e5aad7785729c2` | arXiv distribution license | Title and authors, PDF p. 1 | PDF p. 4: Theorems 5 and 7, Corollary 6 |
| lo-2000-rsp | https://arxiv.org/pdf/quant-ph/9912009v2 | arXiv v2 | 200, 161784 | `bb6a66d3255200b2012dcbac41ee936330b81c398f3bab660e5595dc7e41b7dc` | arXiv distribution license | Title and author, PDF p. 1 | Reader pick; no lesson claim rests on it |
| none (erratum) | https://link.aps.org/pdf/10.1103/PhysRevLett.88.099902 | PRL 88, 099902 (2002) | 200, 21191 | `a2a77623c337c630ffe2780852861c47ee846ad272bb65d344c36ff9beb541bb` | © APS | Erratum title and authors | Whole, 1 page |

## Independent review, 2026-12-24, revision 841060763b5740dffc2a935d344359bbbd7feb42

PASS. The review is the `Review:` line for this revision on [#121](https://github.com/alinademi/quantum-algos/issues/121).
