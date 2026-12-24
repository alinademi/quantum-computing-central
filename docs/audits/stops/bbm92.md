# bbm92: lesson build (#205)

[Issue #205](https://github.com/alinademi/quantum-algos/issues/205). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0eadaa7feb767054e43f087db9bbcc3476a65051. Line numbers refer to `src/content/stops/bbm92.mdx` at that commit. Sim `src/lib/sims/bbm92.ts`, tests `bbm92.test.ts`. After that commit, review changed only line 61: the lab's badge is now Math calculation, because the lab reads a table of derived values and evolves no state, and its not-shown list says so.

**Scope:** BB84 run on Bell pairs; used in recent deployed entanglement links. The curriculum line said "the form most entanglement-based links actually use"; no source counts links, so it was changed. **Needs:** e91 (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| bb-01 | Each side measures half of a pair in Z or X, keeps matching bases, compares a sample; no Bell test (3, 18, 28) | Protocol | SOURCE-VERIFIED | Pirandola p. 14; Gisin p. 9 | none |
| bb-02 | With an ideal pair, ideal measurement and Eve on Bob's side, the run matches BB84 (3, 30, 32, 43-51) | Theorem | PROVEN | proof 1 | ideal source only, stated |
| bb-03 | BB84 is secure for sources whose averaged states do not depend on the basis, with random basis and a qubit measurement by Bob after one common channel (53) | Theorem | SOURCE-VERIFIED, reported | Koashi and Preskill p. 1 | exception: its proof is the work of the paper |
| bb-04 | Alice's two measurements on her own system leave Bob's average state the same; this is enough only with Bob's qubit measurement (53) | Theorem | PROVEN | proofs 2 and 4 | none |
| bb-05 | Key rate 1 - 2h(Q) for long keys, positive below about 11%; lower when error correction leaks more (55) | Theorem and calculation | SOURCE-VERIFIED (rate); PROVEN (limit) | Koashi and Preskill p. 2; proof 3 | long keys |
| bb-06 | Fixed-bit boxes: no errors, spy knows all, S at most 2 (6, 57) | Theorem | PROVEN | proof 4 | none |
| bb-07 | Nice: BBM92, time and energy, more than 325 h over 50 km, about 7 kbit/s; a 100 km link also (36) | Experiment | SOURCE-VERIFIED | Lecaron pp. 1, 2, 6 | preprint read; journal version not read |
| bb-08 | Stuttgart: quantum dot, frequency converted, 1.59 km, 206 bit/s over 19 h, 4.7% (37) | Experiment | SOURCE-VERIFIED | Vyvlecka pp. 1, 5 | preprint |
| bb-09 | Kid picture and its break (16-22) | Picture | PROVEN | plain form of bb-01 and bb-06 | none |
| bb-10 | Lab rows, Guess, badge, not-shown list (61-64) | Model output | PROVEN | proof 5; bbm92.test.ts | none |

## Proofs

**1. Match with BB84.** Z and X basis states |a> have real amplitudes, so (<a| x I)(|00> + |11>)/sqrt2 = |a>/sqrt2. The squared norm is 1/2, and Bob is left in |a>. Eve's operation acts on Bob's qubit (and her own system), Alice's measurement on hers, so they commute, and Alice may be taken to measure first. Then Bob's side receives |a> with a uniform and the basis uniform, which is BB84.

**2. Average state.** Let rho be any state of Alice's system A' and what is sent, and {M_g} a measurement on A' for one basis. The sum over g of Tr_A'[(M_g x I) rho (M_g x I)^dagger] equals Tr_A'[rho], because the M_g^dagger M_g add to the identity. This holds for both bases, so the average sent state does not depend on the basis. It says nothing about what Bob's device does.

**3. Error limit.** In Koashi and Preskill's protocol, error correction uses up h(Q) previously shared bits per sifted bit and privacy amplification removes h(Q). If error correction uses f h(Q) with f > 1, the net is 1 - (1 + f) h(Q), which has a smaller positive range. 1 - 2h(Q) = 0 at Q = 0.1100.

**4. Fixed bits.** Source gives both boxes the bits (z, x), uniform. Alice's box prints z or x, so given her basis and averaged over her bit, what Bob holds is the uniform pair (z, x): the same for both bases. The results agree in both bases, and whoever chose z and x knows them. Bob's box is not a qubit measurement: no qubit state gives certain results in both Z and X, since the Bloch vector has length at most 1. For S: with fixed a0, a1, b0, b1 = +-1, one of b0 + b1 and b0 - b1 is 0 and the other is +-2, so a0(b0 + b1) + a1(b0 - b1) = +-2, and an average of such values is at most 2 in size.

**5. Lab.** White noise: 0.9 of the pair plus 0.1 of I/4 gives differing results with chance 0.05 in either basis. A 00 or 11 mixture: 0 in Z, 1/2 in X. Bob's qubit measured in a random Z or X: 1/4 in each, and the best guess of a kept bit is right with chance 1/2 + 1/4 = 3/4. Largest CHSH score of a two-qubit state: with correlation matrix T, S = a0.T(b0 + b1) + a1.T(b0 - b1). Write b0 + b1 = 2 cos(t) c and b0 - b1 = 2 sin(t) c', with c, c' orthogonal unit vectors. Then S <= 2(cos(t) |Tc| + sin(t) |Tc'|) <= 2 sqrt(|Tc|^2 + |Tc'|^2) <= 2 sqrt(t1^2 + t2^2), and equality is reached. t1, t2 are the two largest singular values: (1, 1), (0.9, 0.9), (1, 0), (0.5, 0.5). The fixed-bit boxes give at most 2 by proof 4.

## What goes out of date

The two link reports (bb-07, bb-08).

## Source errors and errata

None found. Errata search: not run. Bennett, Brassard and Mermin (1992) is paid and was not read; the protocol is cited from Pirandola and Gisin.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| koashi-2003-uncharacterized | https://arxiv.org/pdf/quant-ph/0208155v2 | arXiv v2 | 135443 | `b827bc8ce1a8e0b82730e85cee753fef89a947ca4b8f31f1c3009607bf214daf` | Same title as Crossref 10.1103/PhysRevLett.90.057902 | PDF pp. 1-3 |
| pirandola-2020-advances | https://arxiv.org/pdf/1906.01645v1 | arXiv v1 | 3523508 | `ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014` | Registry row | PDF p. 14 (III.D.2) |
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | arXiv v2 | 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | Registry row | PDF p. 9 (II.D.3) |
| lecaron-2026-deployed | https://arxiv.org/pdf/2511.02578v2 | arXiv v2, not the journal version | 3495541 | `bee6fc4a11f6b947b99696490c0731c572dfdd35b38b7fc4dfd260d12f41a525` | Same title and first authors as Crossref 10.1088/2058-9565/aea928 | PDF pp. 1, 2, 6 |
| vyvlecka-2026-bbm92 | https://arxiv.org/pdf/2610.37268v1 | arXiv v1, preprint | 23462395 | `848f7468c200158acb0fad600e0afb838b99bef9e98fefc0fd2a4379e45185f0` | Title and authors on p. 1 | PDF pp. 1-5 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#205](https://github.com/alinademi/quantum-algos/issues/205).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
