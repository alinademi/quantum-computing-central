# six-state: lesson build (#176)

[Issue #176](https://github.com/alinademi/quantum-computing-central/issues/176). Writer evidence for a new lesson. Audited 2026-12-24 at commit 64548a732267b783ad3280d556428575ddc66e02. Line numbers refer to `src/content/stops/six-state.mdx`.

**Scope:** use three bases instead of two, which tolerates more noise at a lower sifting rate. **Needs:** bb84, bloch (built). The scope line holds for the same kind of processing and for bases chosen equally often; the lesson says both.

**Model (lab):** ideal single qubits; each basis chosen equally often; a spy who measures a share of the qubits, each in a random one of the protocol's bases, and sends on what she read. Key rate: plain one-way, asymptotic, from the error rate alone.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| six-state-01 | Six-state is BB84 with a third basis; six states; three axes at right angles; unbiased (3, 16, 28) | Definition and fact | PROVEN | P1; test "three bases"; Bruss p. 1 | none |
| six-state-02 | Equal choice: kept 1/3 against 1/2 (2, 3, 18, 30) | Arithmetic | PROVEN | P1; tests | none |
| six-state-03 | Resend spy: errors 1/3 against 1/4 of touched kept bits (6, 20, 30) | Theorem | PROVEN | P2; tests count Born chances | none |
| six-state-04 | Spy's guess 2/3 against 3/4 (32) | Theorem | PROVEN | P2; tests | For this spy |
| six-state-05 | 600 qubits: about 200 kept with 67 wrong; about 300 with 75 (30) | Arithmetic | PROVEN | P2 | Averages |
| six-state-06 | Both can choose one basis almost always and keep nearly everything in long runs (36) | Protocol fact | SOURCE-VERIFIED | Scarani p. 44 | none |
| six-state-07 | Plain one-way rates r = 1 - 2h(Q) and 1 - H(...) with their conditions (44-50) | Theorem | PROVEN from two published theorems | P3; Scarani pp. 44-45, eq. (A6); test against (A6) | Devetak-Winter and the reduction to identical attacks are used, not proved |
| six-state-08 | Zeros at 11.00% and 12.62%; the first is the BB84 lesson's about 11% (3, 50, 54) | Computed values | PROVEN | P3; tests; Scarani prints 12.61 | The lesson rounds 12.619 to 12.62 |
| six-state-09 | At 10% errors 0.051 and 0.031 bits per qubit sent; below about 8% BB84 gives more (34) | Computed values | PROVEN | Tests; the two cross at 8.3% | none |
| six-state-10 | One way with added noise and block codes: about 12.9% and 14.59% (55) | Published calculations | SOURCE-VERIFIED | Smith, Renes and Smolin p. 1; Kern and Renes pp. 1-2 | Not rechecked; short search |
| six-state-11 | Two way: 20% and 27.6% (56) | Published theorem | SOURCE-VERIFIED | Chau pp. 1, 4 | Proof not checked |
| six-state-12 | One-way upper bounds about 14.6% and 16.23% (57) | Published bound | SOURCE-VERIFIED | Kraus, Gisin and Renner p. 4 | Proof not checked. The 14.6% is a result they report from earlier work |
| six-state-13 | No key by any processing at 25% and 33.3% (58, 60) | Theorem | PROVEN | P4; Gottesman and Lo p. 4 | none |
| six-state-14 | A preprint claims 20% and 27.64% are exact limits (62) | Claim of a preprint | SOURCE-VERIFIED as a claim | Shi and others v1, p. 1 | Not peer reviewed, not checked; its authors report AI assistance |
| six-state-15 | Bruss: best symmetric single-qubit attack learns less than against BB84 (64) | Published theorem | SOURCE-VERIFIED | Bruss pp. 1-3, eq. (17), Fig. 1 | Not rederived |
| six-state-16 | Six-state has in general no squashing model; a passive basis choice has one; proofs can do without (38, 66) | Published statement | SOURCE-VERIFIED | Scarani p. 27 | none |
| six-state-17 | Myth, picture, lab rows, badges, not shown, guess (5, 6, 22, 70-72) | Model output and analogy | PROVEN | Tests run every setting; P2, P3 | At 40%: 10% and 13.3% errors |

## Proofs

**P1.** The bases are the eigenbases of Z, X and Y. Two states from different bases have overlap squared 1/2, which is direct arithmetic. If Alice and Bob each choose uniformly among n bases, they match with chance n x (1/n)^2 = 1/n.

**P2.** A kept position has Bob measuring in Alice's basis. The spy uses that basis with chance 1/n: she reads the bit and sends the same state, so no error, and she knows the bit. Otherwise her result is uniform whatever the bit, and the state she sends is in another basis, so Bob's result is uniform: error 1/2, and her guess is right half the time. So the error is (1 - 1/n)/2 = 1/4 or 1/3, and her guess 1/n + (1 - 1/n)/2 = 3/4 or 2/3. Touching a share f of the qubits gives f times the error and 1/2 + f(guess - 1/2).

**P3.** In the entangled form the shared pair can be taken Bell-diagonal with weights w1..w4 (symmetrization, and the reduction from any attack to identical ones: published, Scarani Appendix A). The error rates in the three bases are sums of two of w2, w3, w4. All three equal to Q gives w2 = w3 = w4 = Q/2 and w1 = 1 - 3Q/2. The spy holds a purification, so her entropy is H(w), and given Alice's bit it is h(Q). The Devetak-Winter rate is I(A:B) - I(A:E) = (1 - h(Q)) - (H(w) - h(Q)) = 1 - H(w). With only two error rates known (BB84), the free weight is chosen to maximize H(w), giving 1 - 2h(Q).

**P4.** Let the spy measure every qubit in a random one of the bases and send on the state she read; by P2 the error rate is 1/4 or 1/3 in every basis. Call her record E. Bob's data are made from the state she prepared and his own randomness, so given E, Alice's data X and Bob's data Y are independent. A public message is made by one side from its own data, its own randomness and the earlier messages, so after any conversation C, X and Y are still independent given (E, C) (induction over the messages). Alice's key K is made from X, C and her randomness, Bob's key K' from Y, C and his: K and K' are independent given (E, C). So P(K = K') = average of sum_k P(k | E, C) P'(k | E, C) <= average of max_k P(k | E, C), which is the chance that the spy's best guess of K is right. If the keys nearly always agree, she nearly always knows the key. The same holds if Bob keeps quantum data, since his state is prepared from E.

## Source errors and errata

- Lo, "Proof of unconditional security of six-state quantum key distribution scheme" (arXiv quant-ph/0102138v2) proves about 11%, not the 12.7% often credited to it. The lesson does not cite it.
- Smith, Renes and Smolin: the arXiv version read is v2.
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| bruss-1998-sixstate | https://arxiv.org/pdf/quant-ph/9805019v2 | v2 | 96989 | `ecb42ef66d24c4b9bde63520e91e35bdbec2e0aca86b3c9815275ff6312737df` | pp. 1-3 |
| scarani-2009-qkd | https://arxiv.org/pdf/0802.4155v3 | v3 | 1179575 | `dd1e1948a272ee049e1777ee426c84fb001035c9482105c456227d89e2823c5a` | pp. 23, 27, 44-45 |
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | v2 | 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | p. 9 |
| gottesman-lo-2003-two-way | https://arxiv.org/pdf/quant-ph/0105121v2 | v2 | 324574 | `bce0a7962085114e945b45e603883c6034fa78e82e34f8bc2bce3be946445aff` | pp. 1, 4 |
| kraus-2005-bounds | https://arxiv.org/pdf/quant-ph/0410215v2 | v2 | 149620 | `877e0feead250c336a8cdeaa30a39a277bf618c1f0f1bd561013454b09385ddb` | pp. 1, 4 |
| smith-2008-structured | https://arxiv.org/pdf/quant-ph/0607018 | v2 | 135394 | `172ab7f8108dc9f2111d03d2bd278fb7500a164e6663b34e3250630319963527` | p. 1 |
| kern-2007-one-way | https://arxiv.org/pdf/0712.1494v1 | v1 | 261745 | `506bab04404d6507f5e4469a655aa0e38f7df7145c5c1f8ab4c7dad5a02bcc2f` | pp. 1-2 |
| chau-2002-two-way | https://arxiv.org/pdf/quant-ph/0205060v1 | v1 | 124236 | `8445cc4810ecf4f113682632864e55c540581e1b2980f321ec8d3815469be162` | pp. 1, 4 |
| shi-2026-thresholds | https://arxiv.org/pdf/2612.15380v1 | v1, 9 December 2026 | 471022 | `bc70ae25d0f5b68c58c34cc7e15075afb87b13bd873a9505f5c3c31e276afec5` | pp. 1-4 |

## Not checked

Journal versions; the proofs of Chau, Kraus and others, Kern and Renes, Smith and others and the preprint; a full search for better thresholds (short search on 2026-12-24); finite keys and real devices; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision b72aaa56c8871ee5db0aa61daab27b643a3d36ed

PASS. The review is the `Review:` line for this revision on [#176](https://github.com/alinademi/quantum-computing-central/issues/176).
