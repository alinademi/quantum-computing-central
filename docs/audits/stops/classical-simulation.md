# classical-simulation: adversarial audit

Ticket [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 07](../batch-07.md). It was read only after the attack and the lab run below.

L = `src/content/stops/classical-simulation.mdx`, S = `src/lib/sims/classical-simulation.ts`, M = `src/components/tools/SimulationMemory.astro`, W = `src/lib/sims/classical-simulation-words.ts` (new).

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| cs-01 | A dense pure state of n qubits has 2ⁿ complex amplitudes; structured states can have shorter descriptions (L3 to L6, L17, L23) | Counting; example | PROVEN | Product, GHZ and stabilizer states are the short examples | Proofs 1, 3 |
| cs-02 | 16 bytes per amplitude: 30 qubits need 16 GiB before overhead, each qubit doubles it (L23) | Two 64-bit floats per amplitude | PROVEN | 16 · 2³⁰ = 2³⁴ bytes. GiB, not GB | Proof 1 |
| cs-03 | A dense density matrix has 4ⁿ entries; a generic pure state needs exponentially many parameters (L29) | Counting | PROVEN | None found | Proof 1 |
| cs-04 | Circuits of H, S and CNOT from \|0…0⟩ keep stabilizer states; n signed Pauli rules (L23, L29) | Theorem | PROVEN | S needs to be in the list; it is | Conjugation keeps the Pauli group |
| cs-05 | Tableau: O(n²) space, O(n) per gate, O(n²) worst case per Z measurement (L29) | Theorem | SOURCE-VERIFIED | None found | Aaronson and Gottesman, PDF pp. 3 and 4 |
| cs-06 | Clifford+T: polynomial in the size times exponential in the T count (L29) | Upper bound, stabilizer input | SOURCE-VERIFIED | It is an upper bound; the page says so | de Wolf, Section 20.5, PDF p. 190 (printed 178) |
| cs-07 | One specified event: G^{O(1)}e^{O(w)} operations (L29) | Constant arity, basis-state input | SOURCE-VERIFIED | Not all outcomes; the page says so | Markov and Shi, Theorem 4.6, PDF p. 12 |
| cs-08 | Bond dimensions: product 1; GHZ 2; crossed pairs 2^{min(k,n−k)}; neighbor pairs 2 and 1 (L23, L29) | Fixed order of wires, n even for pairs | PROVEN | Exact rank of 48 cuts, n = 2, 4, 6, 8, with fractions: all agree | Proof 2 |
| cs-09 | T\|+⟩ product: bond dimension 1, not a stabilizer state (L29) | Example | PROVEN | X has mean 1/√2, not 0 or ±1 | Proof 3 |
| cs-10 | Generator list n(2n+1) bits (L29, M) | Count | PROVEN | n rules, 2n Pauli bits and one sign each | Aaronson and Gottesman, PDF p. 3 |
| cs-11 | The sizes and chances shown by M are exact as printed | Display | FALSE | 44,739,200 bytes showed as 42.667 MiB, and a chance of 6.25% as 6% | F3 |
| cs-12 | Low treewidth and costs that depend on the task, at each level | Scope | FALSE at the kid and student levels | Both facts were only in the engineer text | F2 |
| cs-13 | Guess: neighboring pairs have the smaller bond dimension (S32) | Question | FALSE as a question | True, but the student text gave the answer: "the largest bond dimension is just 2" | F1 |

## Proofs

1. A state of n qubits has one amplitude per basis label, 2ⁿ of them. Two 64-bit floats are 16 bytes, so the vector takes 2^{n+4} bytes: 2³⁴ = 16 GiB for 30 and 2⁴⁴ = 16 TiB for 40. A density matrix has 2ⁿ × 2ⁿ entries.
2. The bond dimension at a cut is at least the Schmidt rank, and repeated singular value decompositions reach it. GHZ has two terms with orthogonal factors on both sides: rank 2. A cut through m Bell pairs has rank 2^m. With partners i and i + n/2, cut k separates min(k, n−k) pairs. For neighbors a cut at odd k separates one pair and a cut at even k none.
3. For T\|+⟩ the mean of X is cos(π/4) = 1/√2. In a stabilizer state the mean of each Pauli string is 0 or ±1. After H the chances are (2 ± √2)/4.
4. A gate on a constant number of qubits writes each new amplitude from a constant number of old ones: O(2ⁿ) per gate, O(G·2ⁿ) for G gates.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. A web page has the date it was read; its SHA-256 can change with each visit. Title and authors on each body match the registry.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| markov-2008-tensor | https://arxiv.org/pdf/quant-ph/0511069v7 | v7 | `026852e582f63832e83599b700a070f56350af0da3a0c4460eec7736915f4f50` | PDF p. 12: Theorem 4.6 |
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | v5 | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | PDF p. 3: n(2n+1) bits; p. 4: tableau with 2n(2n+1) bits and costs |
| bravyi-2016-clifford | https://arxiv.org/pdf/1601.07601v3 | v3 | `9eec83e784f5a7fa9800ba5e21462c8776adf9f79796785e9614dd65dbb380ca` | PDF p. 2, equations (2) to (4): both tasks |
| de Wolf lecture notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | version of 27 August 2026 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Section 20.5: PDF p. 189 (printed 177) has the method, p. 190 (printed 178) the cost, r times a polynomial, with r exponential in t |

## Lab

A separate script with its own integers checked all 25 pairs of qubit count and state pattern, and all 10 pairs of pattern and basis, in Chromium before and after the fixes: no wrong value and no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test files: 172 changes in S, 15 not seen, and 65 changes in W, 4 not seen. Of the 15, four are the first letters of error texts, one is the note of a step that the page does not show, one is a language setting that gives the same text here, and one is min(k, n−k) against min(n−k, k). The other eight are in the old Guess in S, which no page uses now. Of the 4, two are spare choices inside the calculation of the answer, and two are < against ≤ at limits that no value meets. Each of the 19 was then run over 10 qubit counts, 5 patterns, both bases, 6 direct calls with wrong arguments, the draws 0, 1/2, 1 − 2⁻⁵³ and 100 pseudo-random ones. Four changed only the error of a direct call with wrong arguments, one only a step note that the page does not show, six only the old Guess, and eight changed nothing in that run. Over the 160 chances of the ten settings none was within a factor of ten of either limit.

## Findings

- F1, P2, S32: cs-13. The Guess now asks for the size at 40 qubits. Fixed in 7785d4a65eba535f2f0e7e8873c4d574f3501935.
- F2, P2, L17, L23, L29: cs-12. Fixed in the same commit. The engineer level now also has the dense running time and the two Bravyi-Gosset tasks.
- F3, P2, M: cs-11. A rounded size has "≈"; a chance that is a multiple of 1/64 prints in full, and others have "≈". Fixed in the same commit.
- F4, P3: crossed pairs, GHZ, bond dimension, MPS and T count were not explained; the X readout spoke of eigenvalues; four sources had no exact link, and three picks opened abstracts. Fixed in the same commit.

The strongest attack that failed: a cut of the crossed or neighbor pairs whose rank is not the one printed.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed.
- S was not edited, because the reviewed lesson on simulators uses it. The new words are in W, and the old Guess stays in S unused.
- The theorems of Markov and Shi, and of Bravyi and Gosset, were read at the source, not proved again.
- Elapsed time and real memory use were not measured. The page says so.

## Changed claims, 2026-12-25, revision 7785d4a65eba535f2f0e7e8873c4d574f3501935

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| cs-14 | A simple chain of steps is easier to follow than a tangle; one chance can take less work than all chances (kid) | PROVEN as "easier" for the methods named | cs-07; Proof 1 |
| cs-15 | Tensor networks can help when entanglement is low or the treewidth is low (student) | SOURCE-VERIFIED | cs-07, cs-08 |
| cs-16 | n/2 crossed Bell pairs need 2^{n/2} at the middle cut (student) | PROVEN | Proof 2 |
| cs-17 | One result, a sample and the full list can have very different costs (student) | SOURCE-VERIFIED | Bravyi and Gosset, PDF p. 2 |
| cs-18 | G gates of constant size on a dense vector: O(G·2ⁿ) operations | PROVEN | Proof 4 |
| cs-19 | One output probability in poly(n,m) + 2^{0.5t}t³; w sampled bits in poly(n,m) + 2^{0.23t}t³w³, at fixed errors | SOURCE-VERIFIED | Bravyi and Gosset, PDF p. 2, equations (2) to (4) |
| cs-20 | 40 qubits take 16 TiB (Guess) | PROVEN | Proof 1; tested |

## Changed claims, 2026-12-25, revision ee168a81dfef0138f05e9828e5cc6bfe2145360e

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| Same exponents; now "n qubits that start in all zeros" | SOURCE-VERIFIED | Bravyi and Gosset v3, PDF p. 1, abstract: poly(n,m) + 2^{0.5t}t³ for a probability, poly(n,m) + 2^{0.23t}t³w³ for a sample of w bits; input 0ⁿ. PDF p. 2: relative error and failure probability in (2), distance in L₁ in (3), β ≤ 1/2, γ ≈ 0.228 |
| Letters: w is the output size only, tw the treewidth, m the gate count, M the circuit size of Markov and Shi | Notation | Theorem 4.6, PDF p. 12: time T^{O(1)} exp[O(tw(G_C))], their T is the size |
| The de Wolf link opens PDF p. 190 | SOURCE-VERIFIED | The exponential in t is on that page, not on p. 189 |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried: the memory numbers and the cut ranks, with separate code. The conditions in the sources were read again.
