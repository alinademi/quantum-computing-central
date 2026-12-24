# tensor-network-sim: lesson build (#232)

[Issue #232](https://github.com/alinademi/quantum-computing-central/issues/232). Writer evidence for a new lesson. Audited 2026-12-24 at commit bf03adfe53c27c4b05b078b923b6c74c95dd818b. Line numbers refer to `src/content/stops/tensor-network-sim.mdx` at that commit.

**Scope:** compress low-entanglement states (MPS and more); the tool that keeps challenging advantage claims. This lesson covers contraction and order cost, compression by dropping small Schmidt values, what is lost, and two dated records. Matrix product state memory is in [simulators](simulators.md), GHZ and Bell bond sizes in the classical-simulation lesson, and the claim stories in [sycamore-2019](sycamore-2019.md) and [utility-2023](utility-2023.md).

**Model:** k copies of cos t |00> + sin t |11> all crossing one cut, t from 0 to 45 degrees, and a bond that keeps the chi largest Schmidt values. No gates, no second cut, no network cost.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tn-01 | A tensor network stores a state as linked small tables; summing a shared index is a contraction (3, 16, 28) | Definition | SOURCE-VERIFIED | Vidal p. 2; Markov and Shi p. 1 | none |
| tn-02 | It works well when the tables stay small; cutting them loses accuracy (3, 18) | Theorem | PROVEN | P1, P2 | none |
| tn-03 | Keeping the chi largest values gives the closest vector in the 2-norm, weight equals the best squared overlap (30, 42) | Theorem (Eckart-Young) | PROVEN | P1 | Stated for one cut and the 2-norm |
| tn-04 | cos 30 and sin 30 give weights 0.75 and 0.25 (30) | Exact | PROVEN | cos^2 30 = 3/4 | none |
| tn-05 | (AB)v takes D^3 + D^2 multiplications, A(Bv) takes 2D^2 (32) | Exact | PROVEN | P3 | Plain matrix products |
| tn-06 | Equal weights across Bell pairs: every dropped value loses an equal share (34) | Theorem | PROVEN | P1; tests | none |
| tn-07 | Vidal's form: about (2 chi^2 + chi) n numbers; gate costs of order chi^2 and chi^3; polynomial chi gives polynomial time (40) | Source statement | SOURCE-VERIFIED | Vidal p. 2 (Lemmas 1, 2), p. 3 (Theorem 1) | Nearest-neighbor gate |
| tn-08 | A bond of size chi holds at most log2 chi bits (40) | Theorem | PROVEN | P4 | none |
| tn-09 | With several cuts the best value is at most the worst single cut; the example multiplies to 0.25 (44) | Theorem | PROVEN | P5 | none |
| tn-10 | T gates, treewidth d: T^O(1) exp[O(d)] time (46) | Theorem | SOURCE-VERIFIED | Markov and Shi p. 1 | An upper bound |
| tn-11 | Belief propagation is fully controlled without loops; loops add an uncontrolled error, in general smaller for larger loops (46) | Source statement | SOURCE-VERIFIED | Tindall et al. p. 2 | Their wording, in general |
| tn-12 | November 2021: 2^20 independent samples, estimated fidelity 0.37%, 15 hours on 512 GPUs, connections left out (50) | Record | SOURCE-VERIFIED | Pan, Chen and Zhang pp. 1-2 | Same numbers as sycamore-2019 |
| tn-13 | 26 June 2023: network shaped like the 127-qubit chip, belief propagation, laptop; bond doubles each step; one average after 5 steps in under 10 s (20, 34, 51) | Record | SOURCE-VERIFIED | Tindall et al. pp. 1-3; utility-2023 for the date | Same as utility-2023 where they overlap |
| tn-14 | The cost depends on entanglement and wiring; one success does not carry to every circuit (5-6, 22, 34) | Consequence | PROVEN and SOURCE-VERIFIED | P2, P4; Markov and Shi p. 1 | No verdict on any claim |
| tn-15 | Lab: Schmidt value counts, kept and dropped weight, entropy (55-58) | Model output | PROVEN | P1, P4; tests; browser pass | none |

## Proofs

**P1. Truncation across one cut.** Put the state's amplitudes in a matrix A, rows for one side and columns for the other, with singular values s_1 >= s_2 >= ... (the Schmidt values); the 2-norm of the state is the Frobenius norm of A. Let B have rank at most chi and let P be the orthogonal projector onto its column space. Column by column, PA is the closest point to A in that space, so ||A - B||^2 >= ||A - PA||^2 = ||A||^2 - ||PA||^2. Now ||PA||^2 = tr(P A A†) = sum_i s_i^2 w_i with w_i = <u_i|P|u_i> between 0 and 1 and sum_i w_i <= tr P <= chi. With the s_i^2 falling, this is at most W = sum of the first chi of them. Keeping the first chi terms reaches it, so it is the closest. For normalized B of rank at most chi, <A, B> = <PA, B>, so |<A, B>|^2 <= ||PA||^2 <= W, and the kept terms rescaled to length 1 reach W.

**P2. Loss is real.** By P1, whenever more than chi values are nonzero, W < 1 and every state with bond chi differs from the target. Dense example: k Bell pairs have 2^k equal values 2^-k, so W = chi / 2^k.

**P3. Order.** D by D times D by D takes D^3 multiplications and a D by D matrix times a vector D^2. So (AB)v takes D^3 + D^2 and A(Bv) takes D^2 + D^2; the results are equal because matrix products are associative.

**P4. Entropy.** Across the cut there are at most chi nonzero weights p_i. The entropy -sum p_i log2 p_i over chi outcomes is largest when they are equal, log2 chi (concavity of the logarithm). For the lab's pairs the weights are products over independent pairs, so the entropy is k times that of one pair.

**P5. Several cuts.** A state with bond at most chi at every cut has it at each single cut, so by P1 its squared overlap is at most each cut's W. Example: a chain A, B, C with one 45-degree pair between A and B and another between B and C, chi = 1 at both cuts, forces a product a ⊗ b ⊗ c (b may join B's two qubits). Its overlap is <b| (<a|pair1> ⊗ <c|pair2>), of length at most ||<a|pair1>|| times ||<c|pair2>||, each at most 1/sqrt 2. So the squared overlap is at most 1/4, and the product |000...> reaches it.

## Reported results

The two records are their authors' reports and were not repeated here. Pan, Chen and Zhang estimate their fidelity; it is not an exact value.

## Source errors and errata

None found in the parts used. Journal versions were not compared with the arXiv versions read.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| vidal-2003-simulation | https://arxiv.org/pdf/quant-ph/0301063v2 | v2 | 200, 131943 | `2ca9960857b61c588c27e6c1f317b054306e374974295da4f5d1bf5590482e6b` | Title and author | PDF pp. 1-3 |
| markov-2008-tensor | https://arxiv.org/pdf/quant-ph/0511069v7 | v7 | 200, 245766 | `026852e582f63832e83599b700a070f56350af0da3a0c4460eec7736915f4f50` | Title and authors | PDF p. 1 |
| tindall-2024-kicked | https://arxiv.org/pdf/2306.14887v3 | v3 | 200, 1763209 | `eb93b5d42ffb80173fe618b431e35521be8feab2615800eb34113f8cc8d150a5` | Title and authors | PDF pp. 1-4 |
| pan-2022-sycamore | https://arxiv.org/pdf/2111.03011v2 | v2 | 200, 2359508 | `e37d2b18d1a7f6679afee79387702d220a5785406e646aad31eac3f62d06408a` | Title and authors | PDF pp. 1-2 |

## Checks

Given/When/Then tests in `src/lib/sims/tensor-network-sim.test.ts`: kept weight against a brute-force sum over all 2^k products up to 8 pairs; 1 at chi = 2^k and at angle 0; chi / 2^k for Bell pairs; never falls as chi grows; entropy limits; every lab choice and bad input; the guess. Swapping the two weights in the formula made two tests fail, and it was restored.

Not checked: any tensor network library or run, more than one cut in the lab, contraction-order search.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#232](https://github.com/alinademi/quantum-computing-central/issues/232).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Wording only (55, lab intro): "the best |⟨exact|small⟩|²" is now "the best fidelity with the exact state". Line 42 gives the formula. Status as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
