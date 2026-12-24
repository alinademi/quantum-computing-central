# bosonic-codes: lesson build (#304)

[Issue #304](https://github.com/alinademi/quantum-computing-central/issues/304). Writer evidence for a new lesson. Written 2026-12-24 for commit bc67da18e213e5ab95559b05c6cea85e4ed36ba9. Line numbers refer to `src/content/stops/bosonic-codes.mdx` at that commit.

**Scope:** cat, binomial and GKP codes in one oscillator, the parity check, and break-even. **Needs:** cat-qubits, stabilizers. The two-wave cat qubit is linked, not repeated.

## Claim ledger

Sources: G = GKP (arXiv:quant-ph/0008040v3), B = Michael and others (1602.00008v3), O = Ofek (1602.04768v1), H = Hu (1805.09072v1), S = Sivak (2211.09116v1), N = Ni (2211.09319v2), K = Brock (2409.15065v2). PDF page numbers.

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| C1 | binomial code words, mean 2 photons, both even (28) | math | PROVEN | P1, test 1 | - |
| C2 | one loss gives 3 and 1 photons, odd, correctable (30, 50) | math | PROVEN | P1, tests 2 and 3; B pp. 1, 2 | - |
| C3 | two losses: even, logical 0 becomes logical 1, logical 1 half 0 and half outside (32, 50) | math | PROVEN | P2, test 4 | assumes recovery does nothing on even parity |
| C4 | four-component cat: both basis states even, parity shows a loss; two-wave cat does not (34) | source | SOURCE-VERIFIED | O p. 2; the cat-qubits lesson | - |
| C5 | break-even means the best qubit in the same device with no code (6, 36) | source | SOURCE-VERIFIED | O p. 1, H p. 3, S p. 5 | - |
| C6 | Ofek: 320 us, 10% longer (38) | source | SOURCE-VERIFIED | O p. 1 | preprint version |
| C7 | Hu: 2.8 times the uncorrected code, less than 8% short of break-even (39) | source | SOURCE-VERIFIED | H p. 3 | preprint version |
| C8 | Sivak: gain 2.27 +/- 0.07 (40) | source | SOURCE-VERIFIED | S pp. 5, 40 | preprint version |
| C9 | Ni: 16% longer (41) | source | SOURCE-VERIFIED | N p. 2 | preprint version |
| C10 | Brock: gains 1.82 and 1.87 over the best uncoded three and four level states (42) | source | SOURCE-VERIFIED | K p. 1 and supplement | preprint version |
| C11 | without a loss the state still changes; lengths agree to first order (52) | math | PROVEN | P3 | - |
| C12 | square GKP: shifts below sqrt(pi)/2 corrected, above it flips, tie at half (54) | math | PROVEN | P4, test 6; G p. 5 | - |

## Proofs

**P1.** a|4> = 2|3>, so a|0_L> = sqrt2 |3>. a|2> = sqrt2 |1>, so a|1_L> = sqrt2 |1>. Equal lengths and orthogonal images: the map from the code to the odd states keeps the qubit, so it can be undone. Each code word has mean photon number 2: (0 + 4)/2 and 2.

**P2.** a^2 |4> = sqrt12 |2>, a^2 |2> = sqrt2 |0>. So a^2 (c0|0_L> + c1|1_L>) = sqrt6 c0 |2> + sqrt2 c1 |0>. Start 0: |2> = |1_L>. Start 1: |0> = (|0_L> + E)/sqrt2 with E = (|0> - |4>)/sqrt2, orthogonal to the code. Start plus: (sqrt3 |1_L> + (|0_L> + E)/sqrt2)/2, so the chances are 1/8 (0), 3/4 (1), 1/8 (outside), and the chance to match plus is (sqrt3 + 1/sqrt2)^2 / 8 = (7 + 2 sqrt6)/16.

**P3.** With no jump in time t the amplitude of |n> is multiplied by e^(-kappa t n/2). So |0_L> becomes (|0> + e^(-2 kappa t)|4>)/sqrt2 and |1_L> becomes e^(-kappa t)|2>. Squared lengths (1 + e^(-4 kappa t))/2 = 1 - 2 kappa t + 4 (kappa t)^2 and e^(-2 kappa t) = 1 - 2 kappa t + 2 (kappa t)^2 differ at second order.

**P4.** The check reads the shift u (in units of sqrt(pi)) only modulo 1. The fix applies the smallest shift with that reading, so the net shift is the nearest integer k to u. Shifts by even multiples act as the identity on the code, odd ones as a logical flip. At |u - k| = 1/2 two integers are equally near.

## Source errors and errata

None found that the lesson depends on.

## Registry changes

Curriculum: "the first codes to beat break-even" becomes "experiments with them report beating break-even", because a "first" claim was not established: the sources are each group's own report and other kinds of code were not searched. Added sources michael-2016-binomial, ofek-2016-breakeven, hu-2018-binomial, sivak-2022-breakeven, ni-2022-breakeven and brock-2024-qudits (preprint versions). This stop's Learn more links are now Michael p. 1, Gottesman p. 5 and Sivak p. 5.

## Source manifest

| Key | Work | Version read | URL | Pages used | Bytes | SHA-256 |
|---|---|---|---|---|---|---|
| G | Gottesman, Kitaev, Preskill: Encoding a qubit in an oscillator | arXiv v3, 13 May 2001 | https://arxiv.org/pdf/quant-ph/0008040v3 | 5 | 418755 | 0af3317f2d02b5f7983cb08368551d66ad03d299a84ef6654c034bb78a70c735 |
| B | Michael and others: New class of quantum error-correcting codes for a bosonic mode | arXiv v3, 18 July 2016 | https://arxiv.org/pdf/1602.00008v3 | 1, 2 | 953193 | d802a8c4f75698a518f2a85447df84695da045aede972c32f165d38016057089 |
| O | Ofek and others: Demonstrating quantum error correction that extends the lifetime of quantum information | arXiv v1, 15 February 2016 | https://arxiv.org/pdf/1602.04768v1 | 1, 2 | 2984846 | 7665ba93f8b024d89723148e214c61ff6c2d5d076c495cad6ceb4ddd9d29f8ae |
| H | Hu and others: Demonstration of quantum error correction and universal gate set on a binomial bosonic logical qubit | arXiv v1, 23 May 2018 | https://arxiv.org/pdf/1805.09072v1 | 3 | 3539060 | 260f9742665a80338a167da157cdffb287c5f03e8ab3e68c9761bebdb1ddc05b |
| S | Sivak and others: Real-time quantum error correction beyond break-even | arXiv v1, 16 November 2022 | https://arxiv.org/pdf/2211.09116v1 | 5, 40 | 19898816 | e343cc8ab09e3a03f45fac6e7f55dda75a0442b0baa1cfd99e8b5d4f53359e57 |
| N | Ni and others: Beating the break-even point with a discrete-variable-encoded logical qubit | arXiv v2, 5 April 2023 | https://arxiv.org/pdf/2211.09319v2 | 2 | 10375701 | 063dceab2e51b1d506190f32e41f8a70281c0528e19baa06d7cfae8afe6c9254 |
| K | Brock and others: Quantum error correction of qudits beyond break-even | arXiv v2, 8 October 2024 | https://arxiv.org/pdf/2409.15065v2 | 1, supplement | 13908211 | 0dcfee4a2580b8fbc747c903b6cc2761d7211fedc3913d2a163525f1053f775b |

Not checked: journal versions, live link replay, the full browser suite, screen readers (#587).

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#304](https://github.com/alinademi/quantum-computing-central/issues/304).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
