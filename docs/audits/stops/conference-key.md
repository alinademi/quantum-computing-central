# conference-key: lesson build (#203)

[Issue #203](https://github.com/alinademi/quantum-algos/issues/203). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0d35c12d6b3fefc87024a369226cc6855e12fb51. Line numbers refer to `src/content/stops/conference-key.mdx` at that commit. Model `src/lib/sims/conference-key.ts`, tests `conference-key.test.ts`.

**Scope:** give one shared key to many parties at once using GHZ states. **Needs:** ghz-paradox, e91 (both built). Two-person keys are in bb84 and e91 and are linked.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ck-01 | GHZ Z results agree; X parity is even; three people see +++, +--, -+-, --+ (16-31) | Theorem | PROVEN | P1; tests | none |
| ck-02 | A Z reading of one qubit leaves Z agreement and makes the X parity fail half the time (20, 33) | Theorem | PROVEN | P2; tests | Said for that attack only |
| ck-03 | Pairwise keys can be turned into one group key (37) | Source fact | SOURCE-VERIFIED | Murta p.1 | none |
| ck-04 | N-BB84 steps (45-51) | Source fact | SOURCE-VERIFIED | Grasselli p.5 | none |
| ck-05 | Trusted parties, randomness and devices; any attack on the quantum channel; authenticated public messages (53) | Source fact | SOURCE-VERIFIED | Grasselli p.1-2 | none |
| ck-06 | r = 1 - h(Q_X) - max h(Q_ABi), many rounds (55-59) | Published theorem, reported | SOURCE-VERIFIED | Grasselli Theorem 3 p.7; Murta p.5 Eq. 25; P6 | Not re-proved, and the page says so |
| ck-07 | White noise: Q = v/2, Q_X = Q (63) | Theorem | PROVEN | P3; Grasselli p.9; tests | none |
| ck-08 | Depolarized sent qubits: Q = v/2, Q_X = (1-(1-2Q)^(N-1))/2 (64) | Theorem | PROVEN | P4; Grasselli p.10; tests list every Pauli history | none |
| ck-09 | Zero points 11.0, 7.9, 6.4, 5.5, 4.0% (66-72) | Calculation | PROVEN | P5; tests | Ours, said on the page |
| ck-10 | Six-state tolerates more noise (74) | Source fact | SOURCE-VERIFIED | Murta p.5-6 | Named only |
| ck-11 | Pairs rate (1-2h(Q))/(N-1) under one state per use; 0.541, 0.239, 0.040, 0.115 (76-79) | Calculation | PROVEN | P7; tests | Our network model, said |
| ck-12 | With a free parallel link to every Bob, pairs are at least as good (81) | Theorem in our model | PROVEN | P8 | Marked as our reasoning |
| ck-13 | 4 users, 1.15e6 finite-key bits, fibre 20, 10, 20 km (85) | Experiment | SOURCE-VERIFIED | Proietti p.1-2 | none |
| ck-14 | 4 users on a 6-photon network, ratio 2.13 +- 0.06, two pairs per use (86) | Experiment | SOURCE-VERIFIED | Pickston p.2-3 | none |
| ck-15 | Guess answer 5.8% and lab values | Calculation | PROVEN | P4; tests | none |

## Proofs

**P1.** GHZ = (|0...0> + |1...1>)/sqrt 2. A Z reading gives all zeros or all ones, each 1/2. In the X basis the amplitude of the string with sign vector s is (1 + product of s_i) / (sqrt 2 * 2^(N/2)). It is zero when the number of minus signs is odd, and equal for all the others. So each of the 2^(N-1) even strings has chance 2^(1-N); for N = 3 these are four strings at 1/4.

**P2.** A Z reading of one qubit leaves |0...0> or |1...1>. The Z bits still agree. In the X basis either state gives independent fair signs, so the parity is odd with chance 1/2.

**P3.** rho = (1-v) GHZ + v I/2^N. From GHZ, Z_A and Z_Bi always agree and the X parity is never wrong. From I/2^N each happens wrongly with chance 1/2. So Q = v/2 and Q_X = v/2.

**P4.** Depolarizing rho -> (1-v) rho + v I/2 on one qubit is the Pauli mixture I with 1-3v/4 and X, Y, Z with v/4 each. It acts on the N-1 Bob qubits, not on Alice's. Z_A Z_Bi changes when Bob i gets X or Y: chance v/2, so Q_ABi = v/2 = Q. X on all qubits changes sign for each Bob that got Y or Z: chance v/2 = Q each, independently. The parity is wrong for an odd number: (1 - (1-2Q)^(N-1))/2. This Q is the same Q as in Q_ABi, under the same model.

**P5.** On 0 <= Q <= 1/4, h(Q) and h(Q_X(Q)) rise with Q, so 1 - h(Q_X) - h(Q) crosses zero once. The values come from bisection; the tests check 1 = h(Q_X) + h(Q) at each and compare with the listed percentages within 0.05 points.

**P6.** In Theorem 3 the correction terms are xi(., n, m), proportional to sqrt((n+m)(m+1)/(n m^2)), and fixed logarithms. With n and m growing and m/n going to zero, xi goes to zero and the logarithms divided by n go to zero. What is left is 1 - h(Q_X) - max h(Q_ABi). The security proof itself is theirs.

**P7.** To give one key to all, Alice needs a key with each of the N-1 Bobs and sends one of them to the others, hidden with the other keys. With one pair per network use, N-1 uses give one group bit times the pairwise rate 1-2h(Q). (For a pair, Q_X = Q in both noise models, P3 and P4 with N = 2.)

**P8.** If every use delivers all N-1 pairs, the pair rate per use is 1-2h(Q). For N >= 2 and 0 <= Q <= 1/2, (1-2Q)^(N-1) <= 1-2Q, so Q <= Q_X <= 1/2 and h(Q_X) >= h(Q). Hence 1 - h(Q_X) - h(Q) <= 1 - 2h(Q).

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| murta-2020-conference | https://arxiv.org/pdf/2003.10186v2 | v2 | 200, 696095 | `a09575e3b6c22444b93be856ac400d047cd6196524fce4eaf58bcf0349e16d69` | arXiv identifier and title page; Crossref 10.1002/qute.202000025 | PDF pages 1-6 |
| grasselli-2018-finitekey | https://arxiv.org/pdf/1807.04472v4 | v4 | 200, 1242403 | `ee0f4b1ff1ade659e8b0de0a986881668daa725c3ee83eef1529fb7797dfa0e6` | arXiv identifier; Crossref 10.1088/1367-2630/aaec34 | PDF pages 1, 2, 5-10 |
| pickston-2023-network | https://arxiv.org/pdf/2207.01643v2 | v2 | 200, 4390891 | `7318f11a495033d3fd52facafa9de1f269ca746d79339887cd7763de7db13963` | arXiv identifier; Crossref 10.1038/s41534-023-00750-4 | PDF pages 1-3 |
| proietti-2021-cka | https://arxiv.org/pdf/2002.01491v2 | v2 | 200, 2068193 | `5d39f2e5983c7a18bebe8985d2dadcc642b527137a18d8f198d99314787e15da` | arXiv identifier; Crossref 10.1126/sciadv.abe0395 | PDF pages 1-2 |

**Not checked:** journal versions against the preprints; errata; device-independent and anonymous variants; later experiments.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#203](https://github.com/alinademi/quantum-algos/issues/203).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
