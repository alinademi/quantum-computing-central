# biased-noise: lesson build (#306)

[Issue #306](https://github.com/alinademi/quantum-computing-central/issues/306). Writer evidence for a new lesson. Written 2026-12-24 for commit 56405cf8a9e4ae19c2f9cabb56102894afff0ba7. Line numbers refer to `src/content/stops/biased-noise.mdx` at that commit.

**Scope:** codes shaped for one dominant error: repetition codes on cat qubits and the XZZX surface code, their thresholds by noise model, and the limits. **Needs:** surface-code, cat-qubits. AWS repetition code numbers are linked, not repeated.

## Claim ledger

Sources: T = Tuckett, Bartlett, Flammia (arXiv:1708.08474v3), F = Tuckett and others (1907.02554v2), X = Bonilla Ataides and others (2009.07851v3), P = Puri and others (1905.00450v1), G = Guillaud and Mirrahimi (1904.09474v4), D = Darmawan and others (2104.09539v2). PDF page numbers.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | majority of n qubits against phase flips; any bit flip changes the qubit; odd number (6, 30) | math | PROVEN | P1, tests 1 and 3 | - |
| C2 | 5% and 1000 times rarer: 0.054%, 0.048%, 0.056% at 7, 9, 11 (32) | math | PROVEN | P1, test 2 | independent flips |
| C3 | XZZX reads two qubits one way and two the other; does especially well at bias (34) | source | SOURCE-VERIFIED | X pp. 1, 2 | - |
| C4 | a gate can turn a common error into a rare one; cat qubits allow some gates that keep the bias (36) | source | SOURCE-VERIFIED | P p. 1; G p. 1 | - |
| C5 | eta = pZ/(pX+pY) (44) | source | SOURCE-VERIFIED | T p. 1, X p. 2 | the lab uses pZ/pX |
| C6 | square XZZX patch under phase flips: one d-qubit repetition code on the main diagonal, all else exact (46) | math | PROVEN | P2, test 6 | perfect checks |
| C7 | 43.7% and 28.2%; XZZX numerically matches the hashing bound and appears to exceed it for some noise (50) | source | SOURCE-VERIFIED | T p. 1; X pp. 1, 3 | data errors only |
| C8 | 6.32% and about 5%; XZZX about 10% (51) | source | SOURCE-VERIFIED | F pp. 1, 3; X p. 6 | phenomenological |
| C9 | 0.98% against 0.50% at bias 100, p_Z, gate error near 2%; 0.80% with ordinary gates (52) | source | SOURCE-VERIFIED | D pp. 8, 9 | simple circuit model |
| C10 | considerably fewer qubits at large bias (54) | source | SOURCE-VERIFIED | X p. 2 | their model |
| C11 | a repetition code on cat qubits is another route (54) | source | SOURCE-VERIFIED | G p. 1 | proposal |

## Proofs

**P1.** n odd, independent flips. The majority fails when more than half the qubits have a phase flip: sum over k > n/2 of C(n,k) p^k (1-p)^(n-k). Each bit flip applies logical X in the phase-flip repetition code, so an odd number of them flips the qubit: (1 - (1 - 2q)^n)/2. The two are independent, so fail = a + b - ab.

**P2.** Rotated d by d layout, check with upper-left corner (a,b) reads X on (a,b), (a+1,b+1) and Z on (a,b+1), (a+1,b). A Z error is seen only by the X parts, and both lie on the diagonal r - c = a - b. So each check sees one diagonal. Diagonal k != 0 has d - |k| qubits, d - |k| - 1 checks that see two of them and one boundary check that sees one end: its parity matrix has full rank, so its errors are fixed exactly. The main diagonal has d qubits and d - 1 pair checks and no end check: a repetition code. Test 6 counts this for d = 3 to 11; all d^2 - 1 checks commute and are independent (checked for d = 3 to 9).

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Curriculum: "cost far less" becomes "can need fewer qubits in the noise models studied". Added sources tuckett-2017-biased, tuckett-2019-biased, puri-2019-bias-preserving and darmawan-2021-kerrcat (preprint versions). This stop's Learn more links are now XZZX p. 1, Guillaud and Mirrahimi p. 1 and Darmawan p. 9.

## Source manifest

| Key | Work | Version read | URL | Pages used | Bytes | SHA-256 |
|---|---|---|---|---|---|---|
| T | Tuckett, Bartlett, Flammia: Ultrahigh error threshold for surface codes with biased noise | arXiv v3, 6 February 2018 | https://arxiv.org/pdf/1708.08474v3 | 1, 2 | 334659 | 10546148e908dc786f95e16152b0d5e36f9625a89a45f3c6a1340b1ada732f39 |
| F | Tuckett and others: Fault-tolerant thresholds for the surface code in excess of 5% under biased noise | arXiv v2, 1 April 2020 | https://arxiv.org/pdf/1907.02554v2 | 1, 3 | 1377495 | 57d579cf9b66aab2911d150793ebaf9c4c60e31d1c70f11e577531b747418ade |
| X | Bonilla Ataides and others: The XZZX surface code | arXiv v3, 19 April 2021 | https://arxiv.org/pdf/2009.07851v3 | 1, 2, 3, 6 | 734368 | 4b4f244f949b0d1e862ff44e6328f33abab93654cd64a7e5f1ada0467ccaafd7 |
| P | Puri and others: Bias-preserving gates with stabilized cat qubits | arXiv v1, 1 May 2019 | https://arxiv.org/pdf/1905.00450v1 | 1 | 9011087 | 428d416c8c60101af91e3f3cb152ed605f9fd3cc2b88a5cb15d7dff5aa65a203 |
| G | Guillaud, Mirrahimi: Repetition cat qubits for fault-tolerant quantum computation | arXiv v4, 17 December 2019 | https://arxiv.org/pdf/1904.09474v4 | 1 | 3410030 | 55f10f8c2b4179524b3493f2724050385efea19fa755933d4355d7bc2a5f2161 |
| D | Darmawan and others: Practical quantum error correction with the XZZX code and Kerr-cat qubits | arXiv v2, 18 October 2021 | https://arxiv.org/pdf/2104.09539v2 | 8, 9 | 6679581 | 809149344e94392151a3935a4ec9615930e19d7aee414a9d022a7ac07036e5e5 |

Not checked: journal versions, live link replay, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#306](https://github.com/alinademi/quantum-computing-central/issues/306).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
