# di-randomness: lesson build (#194)

[Issue #194](https://github.com/alinademi/quantum-algos/issues/194). Writer evidence for a new lesson. Audited 2026-12-24 at commit d409b53a17c4eb3b9994ab7889c0670053a0046e. Line numbers refer to `src/content/stops/di-randomness.mdx` at that commit. Sim `src/lib/sims/di-randomness.ts`, tests `di-randomness.test.ts`.

**Scope:** a Bell violation certifies new random bits from untrusted boxes, under stated assumptions; the CURBy beacon has done this in public. **Needs:** quantum-random, bell-test, randomness-extraction (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dr-01 | A violation means the outputs were not all fixed or guessable in advance (3, 20, 34) | Theorem | PROVEN | proofs 1 and 2 | needs the listed assumptions |
| dr-02 | Trust in the build is not needed; no signalling, independent inputs, no leak and honest recording are (5, 6, 22, 40-44) | Assumptions | PROVEN; SOURCE-VERIFIED | proofs 1, 2; Pironio p. 3; Kavuri p. 4 | each a separate item |
| dr-03 | Random input bits are needed; the method expands a seed (3, 22, 46) | Requirement | SOURCE-VERIFIED | Pironio p. 3 | not from nothing |
| dr-04 | S at most 2 for answers fixed in advance, about 2.828 for quantum theory (32) | Theorem | PROVEN | proof 1 at m = 0; proof 2 | also in the bell-test lesson |
| dr-05 | S = 2.5: guess at most about 83%, 0.27 bits (36) | Calculation | PROVEN | proof 1; test | one round, S known exactly |
| dr-06 | P_guess bound, quantum theory, quantum side information (56-64) | Theorem | PROVEN | proof 1 | reached by a tilted pair, test |
| dr-07 | P_guess bound, no signalling only (66-70, 74) | Theorem | PROVEN | proof 2 | reached by a mixed box, test |
| dr-08 | At the quantum maximum 1 bit against 0.33; side information does not help (72) | Consequence | PROVEN | proofs 1-3 | none |
| dr-09 | Pironio: 42 bits, 99% confidence, two atoms (78) | Experiment | SOURCE-VERIFIED | Pironio pp. 1, 5 | the bound as first stated was improper (dr-10) |
| dr-10 | That bound was later restated for classical side information (78) | Correction | SOURCE-VERIFIED | Pironio and Massar pp. 1, 3; Fehr and others p. 1 | the corrections do not restate the 42 |
| dr-11 | Bierhorst: 1024 bits within 1e-12, no signalling, side information effectively classical (79) | Experiment | SOURCE-VERIFIED | Bierhorst pp. 1, 3 | reported |
| dr-12 | Liu: net gain 2.57e8 bits, 19.2 h, soundness 3.09e-12, quantum adversaries (80) | Experiment | SOURCE-VERIFIED | Liu p. 1 | reported |
| dr-13 | CURBy: 512 bits a pulse, 7434 of 7454 in 40 days, error 2^-64, its assumptions, classical side information (24, 48, 81) | Experiment | SOURCE-VERIFIED | Kavuri pp. 2, 4, 16 | preprint read; the beacon's site was not checked for pulses today |
| dr-14 | Trusted-device generators are simpler but need a model (83) | Comparison | PROVEN | a device trusted to follow a model needs that model | none |
| dr-15 | Kid picture and its break (16-26) | Picture | PROVEN | plain form of dr-01 to dr-03 and dr-13 | none |
| dr-16 | Lab rows, Guess, badge, not-shown list (87-90) | Model output | PROVEN | di-randomness.test.ts | none |

## Proofs

Setting: two separate devices. Device A has two observables A0, A1 and device B has B0, B1, each squaring to the identity (general measurements become such on a larger space, and mixed states become pure ones). The A's commute with the B's. S = <A0 B0> + <A0 B1> + <A1 B0> - <A1 B1>. m = <A0>. One round, S known exactly.

**1. Quantum theory: |m| <= sqrt(2 - S^2/4).** Put P = B0 + B1 and Q = B0 - B1, so S = <A0 P> + <A1 Q>. Then PQ + QP = 2 B0^2 - 2 B1^2 = 0 and P^2 + Q^2 = 4. P^2 = 2 + B0 B1 + B1 B0 commutes with B0, B1 and all A's, so the state splits over its eigenspaces with weights w, and S and m are the w averages of their values S_k, m_k on each. On one eigenspace write P^2 = 4 cos^2 t, Q^2 = 4 sin^2 t. If cos t = 0 or sin t = 0 then S_k <= 2. Otherwise T = P/(2 cos t) and U = Q/(2 sin t) square to 1 and anticommute, and S_k = 2 cos t <A0 T> + 2 sin t <A1 U> <= 2 sqrt(e^2 + y^2), with e = <A0 T>, y = <A1 U>. Put s = <T>. A1 U and T anticommute, so y^2 + s^2 <= 1: for anticommuting X, Y of square 1, (x X + z Y)^2 = x^2 + z^2. A0 and T commute, so (1 + a m_k + c s + a c e)/4 >= 0 for a, c = +-1, giving |m_k + e| <= 1 + s and |m_k - e| <= 1 - s, hence e^2 + m_k^2 <= 1 + s^2. Adding, y^2 + e^2 <= 2 - m_k^2. So S_k <= 2 sqrt(2 - m_k^2), which also holds in the two edge cases since |m_k| <= 1. The function sqrt(2 - m^2) is concave, so S = sum w S_k <= 2 sqrt(2 - (sum w m_k)^2) = 2 sqrt(2 - m^2). The best guess of the output is right with probability (1 + |m|)/2.

**2. No signalling: |m| <= 2 - S/2.** Means m_x and n_y exist independently of the other input. For outputs +-1, P(outputs differ) >= |m_x - n_y|/2, so E_xy <= 1 - |m_x - n_y|, and likewise -E_xy <= 1 - |m_x + n_y|. So S <= 4 - (|m_0 - n_0| + |m_0 - n_1| + |m_1 - n_0| + |m_1 + n_1|). The triangle inequality gives |m_0 - n_1| + |m_1 + n_1| >= |m_0 + m_1| and |m_0 - n_0| + |m_1 - n_0| >= |m_0 - m_1|, and the two right sides add to at least 2 |m_0|. So S <= 4 - 2 |m_0|.

**3. Side information.** The adversary measures her system, or otherwise splits the runs into cases e with weights p_e, without changing the boxes' average behaviour, so the average of S_e is S. In each case the bound f(S_e) from proof 1 or 2 applies. For quantum theory f(S) = 1/2 + sqrt(2 - S^2/4)/2 is concave in S; for no signalling f(S) = 3/2 - S/4 is linear. So sum p_e f(S_e) <= f(S). Her guess of the output from e is right with probability at most that. This holds for any measurement she makes, so it covers quantum side information in the one-round quantum case.

## What goes out of date

The list of experiments (dr-09 to dr-13).

## Source errors and errata

Pironio 2010: the formal min-entropy claim was improperly stated, as dr-10 records. Errata search otherwise: not run. The registry's earlier pick of a course lecture for this stop was replaced.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| pironio-2010-random | https://arxiv.org/pdf/0911.3427v3 | arXiv v3 | 699522 | `6d8715f2db00bfa592eb25efd2f722ac3e38f5e8b8eee7491662614766fe57c1` | Same title as Crossref 10.1038/nature09008 | PDF pp. 1, 3, 5, 7 |
| pironio-2013-private | https://arxiv.org/pdf/1111.6056v5 | arXiv v5 | 256433 | `6493707bcd9d7c7b74b5d60e40fa82d5ee93b9e70df70044c2d0697b943629d9` | Same title as Crossref 10.1103/PhysRevA.87.012336 | PDF pp. 1, 3 |
| fehr-2013-composability | https://arxiv.org/pdf/1111.6052v3 | arXiv v3 | 217770 | `4654ec995df01603a6a5e30846f278965d6d1f83a85888a69675c3dc338bd975` | Same title as Crossref 10.1103/PhysRevA.87.012335 | PDF p. 1 and the introduction |
| bierhorst-2018-random | https://arxiv.org/pdf/1803.06219v1 | arXiv v1 | 656038 | `b6511a41a6b35b53eba6581a9bb0ce5a64b170681d056081e2666e03b232033e` | Same title as Crossref 10.1038/s41586-018-0019-0 | PDF pp. 1, 3 |
| liu-2021-expansion | https://arxiv.org/pdf/1912.11159v2 | arXiv v2 | 2139991 | `d3396e5a7197566bb34e0a5a11075d5617a4ee05f1bbc6d13472dbc310d22f95` | Same title as Crossref 10.1038/s41567-020-01147-2 | PDF p. 1 |
| kavuri-2025-curby | https://arxiv.org/pdf/2411.05247v1 | arXiv v1, not the journal version | 12607207 | `f4ef6a2d1beab7c166bddbbdce529fead5b7d49c7ecbd2e91b1f590677bdb38c` | Same title as Crossref 10.1038/s41586-025-09054-3 | PDF pp. 1, 2, 4, 16 |
| acin-2016-certified | https://arxiv.org/pdf/1708.00265v1 | arXiv v1 | 636587 | `66031b33560d1cd82b8a1bc3695f56634ecef88552f373cdc46a88b1dd9f5bf8` | Title and authors on p. 1 | reading pick only; p. 1 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#194](https://github.com/alinademi/quantum-algos/issues/194).
