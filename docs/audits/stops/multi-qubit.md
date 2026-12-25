# multi-qubit: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers in the first table refer to `src/content/stops/multi-qubit.mdx` at that commit. Earlier audits: [batch-03](../batch-03.md), MQ1 to MQ10, and [repair 396](../repairs/396.md), read only after the attack below.

**Verdict:** no wrong statement found. One P2, fixed: "coherent" at the kid level, a word with no meaning on this page or in the lesson it needs.

**Scope (curriculum):** write full pure-state vectors of n qubits with 2^n amplitudes, and learn the bit order rules. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| mq-01 | A full pure-state vector of n qubits has 2^n amplitudes, one per bit string; each qubit doubles the count (2, 3, 6, 15, 17, 25, 33) | Theorem, pure states | PROVEN; SOURCE-VERIFIED for one entry per string, the count 2^n is ours | n = 1; "needs" 2^n numbers would be false for product states, and the page does not say it | P1; Watrous pp. 43, 44 (PDF pp. 49, 50) | none |
| mq-02 | Coins: 8 patterns for 3, 16 for 4 (15) | Counting | PROVEN | none broke | P1 | none |
| mq-03 | A standard basis measurement of all qubits gives one string x with chance abs(amplitude)^2; the chances add up to 1 (3, 6, 17, 27, 39) | Born rule, ideal | PROVEN from the rule, SOURCE-VERIFIED | Complex amplitudes, zero amplitudes | P1; Watrous p. 49 (PDF p. 55) | none |
| mq-04 | 30 qubits: over a billion; 50 qubits: 2^50 slots but one string of 50 bits (6, 25) | Numbers | PROVEN | 1,073,741,824 and 1,125,899,906,842,624 | P1 | none |
| mq-05 | A mixed state is not one such vector; it is a positive matrix of trace one, with rank above 1; a pure state has rank 1; the odds are the diagonal (3, 17, 27, 39) | Theorem | PROVEN; SOURCE-VERIFIED for the matrix, rank 1 of a pure state and the diagonal | A mix of equal states is pure; the page says "several" states and defines mixed by rank | P2; Watrous pp. 257, 259, 261 (PDF pp. 263, 265, 267) | none |
| mq-06 | H on each of two qubits from 00: all amplitudes 1/2; the equal mix has the same odds; H on each again gives 00 always for the pure state and leaves the mix uniform; ranks 1 and 4 (21, 27, 41) | Worked example | PROVEN | Own 4 by 4 matrices: (1, 0, 0, 0) and 1/4 four times | P2 | F1 is on the wording |
| mq-07 | The list is in counting order; the string read as a binary number is its place, from 0; 10 is entry 2 (29, 43) | Theorem | PROVEN, SOURCE-VERIFIED | First or zeroth place: "counting from 0" is there | P3; Watrous p. 29 (PDF p. 35) | none |
| mq-08 | This site: qubit 0 on the left, weight 2^(n-1-k). Qiskit: on the right, weight 2^k. The course in Learn more follows Qiskit (19, 29, 45) | Convention | SOURCE-VERIFIED | Course text for circuits and for tuples | Watrous pp. 49, 68 (PDF pp. 55, 74) | none |
| mq-09 | "Qubit 0 is 1, qubit 1 is 0" is 10 here and 01 in Qiskit; for n = 3 entries 4 and 1 (29, 45) | Worked example | PROVEN | none broke | P3 | none |
| mq-10 | The two vectors differ by reversing the bits of every index; a gate on qubit k sits in slot k from the left or from the right; this is no SWAP of the qubits (45) | Theorem | PROVEN | 200 random complex product states and random gates, n up to 5, uneven inputs: gap below 1e-15 | P3 | none |
| mq-11 | Independently prepared pure qubits: amplitudes multiply, alpha_x is the product of the factors (47 to 51) | Theorem | PROVEN | Complex phases, order of the factors | P4 | none |
| mq-12 | 2n numbers, fewer than 2^n from n = 3 on; not a minimum and not a count of free parameters (17, 25, 53) | Theorem | PROVEN | n = 1: 2 and 2; n = 2: 4 and 4; n = 3: 6 and 8 | P4 | none |
| mq-13 | Pure states that do not factor are entangled; some families, such as stabilizer states, have short descriptions (6, 17, 25, 53) | Definition; reported fact | SOURCE-VERIFIED | n signed Pauli strings, 2n^2 + n bits | Aaronson pp. 40, 252, 253 | none |
| mq-14 | Lab text, numbers, dots, Guess (56 to 59) | Exact vector, samples | PROVEN; tested | See Lab | Lab | F2 |

## Proofs

**P1.** There are 2^n strings of n bits (each new bit doubles the list). The products of one-qubit basis kets are orthonormal and span the space, so a unit vector is one list of 2^n numbers with squared sizes that add up to 1. Projecting on string x gives chance abs(alpha_x)^2.

**P2.** A density matrix is a mix of projectors on pure states; p_x = <x|rho|x> is its diagonal entry. A projector on one ket has rank 1. A positive matrix of trace one and rank 1 is a projector on one ket, so a state that is not pure has rank above 1. For two qubits all of plus-plus is 1/2. H H = I, so H on each sends plus-plus to 00, and (H x H)(I/4)(H x H) = I/4. The first matrix has rank 1, the second rank 4.

**P3.** Two strings first differ at some place; the weight there is larger than the sum of all later weights, so the alphabet order is the number order, and x is entry sum x_j 2^(n-1-j). Qubit k is at place k from the left, or at place n-1-k, so its weight is 2^(n-1-k) or 2^k. The map between the two lists reverses each index. If R is this permutation, the new vector is R v and a gate G becomes R G R: the factor moves from slot k on the left to slot k on the right. The physical state is the same.

**P4.** The tensor product is linear in each factor, so the coefficient of x is the product of the <x_k|phi_k>. The factors hold 2 numbers each, 2n in all. 6 < 8 at n = 3, and a step from n to n + 1 adds 2 on the left and doubles the right, so 2n < 2^n for all n >= 3.

## Lab

Old page, in Chromium: all 120 ways to set 1 to 4 qubits, in both orders (240 cases). Order line, state line, number of amplitudes, which strings are not zero, their entry numbers, the chance, the weight of qubit 0, and that the same shots move to the reversed strings were compared with a separate script. No difference. The same on the new build: no difference. 6,000 new shots of plus-plus gave each string 1,455 to 1,554 times on the old page and 1,445 to 1,598 times on the new build (1,500 expected, standard deviation 34). The 1,598 is 2.9 standard deviations high, so the shot function was run again on its own with 4,000,000 fresh random draws: 999,411 to 1,001,220 per string (1,000,000 expected, standard deviation 866), so this was chance.

Mutation script: 178 changes, 30 not seen. After the new tests 18 are left, and none can change a number on the page: tests against a tiny limit with "below" changed to "at most" (6), a check that is already covered by the odd count (1), a list of one item that is never asked for (1), the first or the second of amplitudes that are all equal (5), and the inputs of the Guess answer, where any three settings give 8 (5). One of the closed gaps could have changed a result: a draw equal to the chance.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `multi-qubit.mdx:21` | "A coherent pure state": the word is used nowhere else on the page and is not in the superposition lesson | 6b7fd7b3e6aeb931465aec2448556541eb736a01 |
| F2 | P3 | `src/lib/sims/multi-qubit.test.ts` | See Lab: untested edges and texts | d7883e6fd39ebc569a3fdae835070b6225bb9582, 4f9821142aa5fba73aca094abfe092962612ad6d |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for both. Copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 34, 35, 49, 55, 74, 262 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | pp. 38 to 40, 252, 253 |

## Not checked

- The Qiskit documentation itself: the order is taken from the course text. Native screen readers (#587).

## Changed claims, 2026-12-25, revision 4f9821142aa5fba73aca094abfe092962612ad6d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| mq-06b | A pure state is not the same as a random mix of bit patterns (kid) | PROVEN | P2. For a single pattern the two agree, but one pattern is not a random mix |

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: "standard basis" stood in the answer and the student text with no meaning there or in the lesson it needs, and the student text used "pure" with no meaning (P2); "endianness" from the Scope was missing for students, and the Guess reason said "dimension" (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| mq-03b | For a pure state, an ideal measurement of every qubit as 0 or 1 (the standard basis) gives one string, with chance \|amplitude\|² (answer, student) | PROVEN | mq-03 |
| mq-05b | A pure state is one definite quantum state; a mixed state, a random mix of different states, is not one such vector (answer, student) | PROVEN | mq-05: rank 1 against rank above 1 |
| mq-09b | The choice of which qubit is which digit is called endianness (student) | Definition | The engineer text gives both names |
| mq-14b | Guess reason: each additional qubit doubles the number of rows | PROVEN | 2^(n+1) = 2 × 2^n |

Commits `bfdcd2a14c026082c772aa1b7a7c617394f2ddd8` and `8b6cdc4ee15a09cb7d2c3381c3036b4c0c652a6e`. Script: 178 changes, 18 not seen, the same as above, with and without `batch-03-regressions.test.ts`. A second script put a mark at the end of every text piece of the sim, one at a time. 46 pieces, 2 not seen at first: "are 0." is now tested whole; the other is the fixed key of the Guess.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`. Lab: "Both are 0.71" and "All 8 are 0.35" for 1/√2 and 1/√8 (P3), fixed in `d806d20711f8541a1d264f9651a5bf17f24ffd92`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| mq-20 | The full list is called a vector; product states, where each qubit is set on its own, have a shorter description; the row of qubits is a register (kid) | PROVEN | mq-01, mq-13 |
| mq-21 | Lab: "Both are 0.71", "All 8 are 0.35" | FALSE | 1/√2 = 0.70711, 1/√8 = 0.35355 |
| mq-21b | Lab: "about" before each rounded amplitude in a sentence | PROVEN | Tested whole |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 186 changes, 21 not seen. A new script then ran each unseen change at all 120 settings of 1 to 4 qubits, in both bit orders, and compared all chances, texts, draws and dot places with those of the real lab. None differed. So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: mq-05 (the pages named held no word on rank or on the diagonal), mq-01 (one entry per string is on both pages; the count 2^n is ours), and printed pages for mq-03, mq-07 and mq-08. Watrous: the printed page is the PDF page minus 6. Aaronson: the same page.

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The cited pages whose rows had been corrected were opened again. Small errors were planted in the lab code, one at a time, to see if its tests fail.
