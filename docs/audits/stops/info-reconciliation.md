# info-reconciliation: lesson build (#204)

[Issue #204](https://github.com/alinademi/quantum-algos/issues/204). Writer evidence for a new lesson. Audited 2026-12-24 at commit 41c00835fadb6fb9b8cb199a9348c37a7d0f6bba. Line numbers refer to `src/content/stops/info-reconciliation.mdx` at that commit. Sim `src/lib/sims/info-reconciliation.ts`, tests `info-reconciliation.test.ts`.

**Scope:** fix the errors between two raw keys over a public channel (Cascade, LDPC codes) while leaking little. **Needs:** intercept-resend (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ir-01 | Raw keys differ at rate Q; reconciliation makes Bob's equal to Alice's by public talk; what is said tells the spy something (3, 30) | Definition | PROVEN; SOURCE-VERIFIED | proof 1; Scarani pp. 21, 22 | none |
| ir-02 | r public bits raise the best guess chance at most 2^r times; I(X;M) at most r (6, 46) | Theorem | PROVEN | proof 1 | classical side information |
| ir-03 | With one message, leak at least n h(Q) - h(eps) - eps n (3, 48-54) | Theorem | PROVEN | proof 2 | one message; nothing claimed for more |
| ir-04 | The worked Hamming case: 001, 100, 101 = place 5; two errors become three (32, 34) | Calculation | PROVEN | proof 3; test over all words | toy code |
| ir-05 | At Q = 2%: fails about 0.8% of blocks, f = 3.0 (34) | Calculation | PROVEN | proof 3; test | against the long-block minimum |
| ir-06 | A final short fingerprint check and longer blocks (34) | Practice | SOURCE-VERIFIED | Mueller pp. 18, 21 | none |
| ir-07 | Cascade: block parities, halving, many passes and messages; LDPC: a syndrome of parity checks (18, 20, 36) | Methods | SOURCE-VERIFIED | Martinez-Mateo p. 2; Mueller p. 4 | none |
| ir-08 | f = leak / (n h(Q)), 1 the long-block ideal; beta is a different number (38, 58) | Definition | PROVEN; SOURCE-VERIFIED | proof 2; Scarani p. 34 | none |
| ir-09 | The public channel must be authenticated, a separate job (22, 40) | Requirement | SOURCE-VERIFIED | Scarani p. 3 | none |
| ir-10 | For large n the one-message minimum exceeds n h(Q) by a square-root term (56) | Theorem | SOURCE-VERIFIED, reported | Tomamichel p. 2, Theorem 1 | a finite-length theorem, not re-proved; exception: its proof is the work of the paper |
| ir-11 | About 27 h, 65536-bit blocks, error rate about 1.3% to 5.2%, mean f 1.036 and 1.166, 446 and 3.14 messages, failed Cascade blocks, frame error rate below 0.003 in a 1000-sample simulation, no failed LDPC blocks (60) | Experiment | SOURCE-VERIFIED | Mueller pp. 18, 23, 24 | error range read from Figure 10; no frame error rate is given for the live run |
| ir-12 | 1 - f h(Q) - h(Q) > 0 allows 11.0%, 10.7%, 9.8% (62) | Calculation from a published rate | PROVEN from eq. 11; rate SOURCE-VERIFIED | Ma, Fung and Lo p. 8; proof 4 | very long keys |
| ir-13 | Privacy amplification removes what is known afterwards (22, 64) | Pointer | SOURCE-VERIFIED | Scarani p. 22 | not taught here |
| ir-14 | Kid picture and its break (16-24) | Picture | PROVEN | plain form of ir-01, ir-02, ir-07 | none |
| ir-15 | Lab rows, Guess, badge, not-shown list (68-71) | Model output | PROVEN | info-reconciliation.test.ts | none |

## Proofs

**1. r bits.** Let M take at most 2^r values. The best guess of X after seeing M is right with probability sum_m max_x P(x, m). Each P(x, m) <= P(x), so this is at most 2^r max_x P(x). Also I(X;M) = H(M) - H(M|X) <= H(M) <= r.

**2. The least leak with one message.** X is uniform on n bits. E has independent bits, each 1 with probability Q, and is independent of X. Y = X xor E. Alice may use private randomness R independent of (X, Y). **One message:** she sends M = g(X, R), of l bits, and nothing else is said in public. So l is the whole leak; this is where the one-message assumption is used. Bob computes X' = d(M, Y, W), with W his private randomness, and P(X' != X) <= eps <= 1/2.

1. l >= H(M), since M takes at most 2^l values.
2. H(M) >= H(M|Y) >= H(M|Y) - H(M|X,Y) = I(X;M|Y).
3. I(X;M|Y) = H(X|Y) - H(X|Y,M).
4. Y = X xor E is uniform and independent of E, because X is uniform and independent of E. So H(X|Y) = H(E|Y) = H(E) = n h(Q).
5. H(X|Y,M) = H(X|Y,M,W) = H(X|Y,M,W,X') <= H(X|X'). Fano's inequality gives H(X|X') <= h(Pe) + Pe log2(2^n - 1) with Pe = P(X' != X). Since Pe <= eps <= 1/2 and h increases there, this is at most h(eps) + eps n.

Together l >= n h(Q) - h(eps) - eps n. With messages in both directions, M would be the whole talk and one would have to say which bits count as leaked. The lesson claims no bound there.

**3. The toy code.** Let c(x) be the XOR of the positions of x that hold a 1. It is linear over bits: c(x xor e) = c(x) xor c(e). So c(Alice) xor c(Bob) = c(e). One error at j gives j, and flipping j corrects it. Two errors at j and k give l = j xor k, which is not 0 (j != k) and is neither j nor k (both are not 0), so flipping l leaves three differences. c is three bits. With independent errors the chance of two or more is 1 - (1-Q)^7 - 7Q(1-Q)^6, which is 0.00786 at Q = 0.02; 7 h(0.02) = 0.990, and 3 / 0.990 = 3.03.

**4. Largest error rate.** h increases on (0, 1/2), so (1 + f) h(Q) = 1 has one root there: 11.00% at f = 1, 10.71% at f = 1.036, 9.77% at f = 1.166, rounded to 11.0, 10.7 and 9.8.

## What goes out of date

The test figures (ir-11).

## Source errors and errata

None found. Errata search: not run. Brassard and Salvail (Eurocrypt 1993), the curriculum's source for Cascade, was refused by the publisher's site (HTTP 503) and was not read; nothing rests on it. Pirandola 2020, also listed there, is not cited. The registry's earlier picks of Gisin and of Portmann and Renner for this stop were replaced.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| martinez-mateo-2015-cascade | https://arxiv.org/pdf/1407.3257v2 | arXiv v2 | 503229 | `cd7fe8144769d7e3e7d302a408609803d301fac6cc2ca1c00883ed7451fea416` | Same title as Crossref 10.26421/qic15.5-6-6 | PDF pp. 1, 2 |
| mueller-2025-reconciliation | https://arxiv.org/pdf/2408.15758v1 | arXiv v1, not the journal version | 1550400 | `daf61df41427db0a84ba238157faab8305608291e2a22cfcd5cdab13c72455cf` | Authors match Crossref 10.1049/qtc2.70003 | PDF pp. 4, 5, 18, 21-24 (Figure 10 on p. 24) |
| tomamichel-2017-reconciliation | https://arxiv.org/pdf/1401.5194v2 | arXiv v2 | 257973 | `5d5ef16f1628492661db42ecf4ef240d0afb6c0731b8030ac282f1f973957f76` | Same title as Crossref 10.1007/s11128-017-1709-5 | PDF pp. 1, 2 (Theorem 1) |
| scarani-2009-qkd | https://arxiv.org/pdf/0802.4155v3 | arXiv v3 | 1179575 | `dd1e1948a272ee049e1777ee426c84fb001035c9482105c456227d89e2823c5a` | Registry row; authors and title on p. 1 | PDF pp. 3, 21, 22, 34 |
| ma-2007-entangled | https://arxiv.org/pdf/quant-ph/0703122v1 | arXiv v1 | 285555 | `f10a0af7b2dfea197cf4a54eb1f0a24df4614dbe461628c4af3a723187add1e2` | Same title as Crossref 10.1103/PhysRevA.76.012307 | PDF pp. 5, 6, 8 (eq. 11) |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#204](https://github.com/alinademi/quantum-algos/issues/204).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Link only (64): "privacy amplification" now links `/learn/privacy-amplification/`. No claim changed.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
