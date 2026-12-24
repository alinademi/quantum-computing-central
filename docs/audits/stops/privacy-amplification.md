# privacy-amplification: lesson build (#248)

[Issue #248](https://github.com/alinademi/quantum-algos/issues/248). Writer evidence for a new lesson. Audited 2026-12-24 at commit 28ff0b59d17b3c95fc03ebe25a5b3c775de707e9. Line numbers refer to `src/content/stops/privacy-amplification.mdx` at that commit.

**Scope:** how much a partly known key must be shortened, and why hashing does it. **Needs:** info-reconciliation. **Neighbors:** randomness-extraction states the leftover hash lemma without proof; this page proves it and links there. info-reconciliation owns error correction and its leak; qkd is not built.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| pa-01 | A random hash picked in public shortens a partly known key so that she knows almost nothing, on average; myth (2-6) | Theorem and framing | PROVEN | P1; the pick must be independent of what she holds (stated on the page) | "on average over the picks" kept |
| pa-02 | Three flips to two: any one known flip leaves both answers unseen (kid, student) | Calculation | PROVEN | P4, test | break said |
| pa-03 | A spy who knows b1 XOR b2 knows k1 XOR k2 (student) | Calculation | PROVEN | P4, test | why the rule is random |
| pa-04 | The pick is public but must arrive unchanged over an authenticated channel | Requirement | SOURCE-VERIFIED | Portmann and Renner p.28, Section V.D | none |
| pa-05 | k = min-entropy of X given E; two-universal definition; Toeplitz matrices are two-universal | Definition and theorem | PROVEN | P2, exhaustive test for l = 3 | none |
| pa-06 | Lemma: average trace distance at most half of 2^(-(k-l)/2), classical E | Theorem | PROVEN | P1; test over every lab setting | classical spy only, said |
| pa-07 | l <= k - 2 log2(1/eps) + 2; r public bits cost at most r bits; 700, 200, 1e-10 gives 435 | Corollary and calculation | PROVEN | P1; info-reconciliation lesson proof; test | none |
| pa-08 | With a quantum memory the same bound and key length hold, k being the quantum min-entropy; not every extractor survives | Reported theorem | SOURCE-VERIFIED | Renner Def. 3.1.2 p.38, Def. 5.2.1 p.84, Section 2.1.4 p.32, Def. 5.4.1 p.86, Cor. 5.5.2 p.89; Tomamichel note p.119 | reported, not proved, said |
| pa-09 | In key distribution the number for k comes from a security proof and measured errors | Report | SOURCE-VERIFIED | Portmann and Renner p.29, eq. (33) | none |
| pa-10 | Lab rows and guess | Calculation | PROVEN | P3; counting test | `notShown` said |

## Proofs

**Convention for eps.** One distance everywhere: the trace distance (half the 1-norm) between (key, seed, E) and (uniform, seed, E), which is the average over seeds. The lemma (classical E, proved below), the lab's ceiling and the 435-bit example use `Delta <= 1/2 * 2^(-(k-l)/2)`, so `l = k - 2 log2(1/eps) + 2`. Quantum E: Renner Cor. 5.5.2 gives `d <= 2^(-(Hmin - l)/2)` for the full 1-norm d (Def. 5.2.1); half of d is this page's distance, so the bound and the key length are the same. For classical E, Renner's Hmin (Def. 3.1.2, a supremum) equals minus the log of the guessing chance. Tomamichel Prop. 7.7 states the looser `Delta <= 2^(-(k-l)/2)` in the trace distance; it is not used for a formula on the page.

**P1.** Fix E = e, p(x) = P(x|e), q_s(z) = chance of key z under seed s. Delta_s = 1/2 sum_z |q_s(z) - 2^-l| <= 1/2 sqrt(2^l sum_z (q_s(z) - 2^-l)^2) = 1/2 sqrt(2^l sum_z q_s(z)^2 - 1). E_s sum_z q_s(z)^2 = sum_{x,x'} p(x)p(x') Pr[h(x)=h(x')] <= sum p^2 + 2^-l (1 - sum p^2) <= sum p^2 + 2^-l. By Jensen, E_s Delta_s <= 1/2 sqrt(2^l sum p^2) <= 1/2 sqrt(2^l max p). Averaging over e, Jensen again: E Delta <= 1/2 sqrt(2^l sum_e P(e) max_x p(x|e)) = 1/2 sqrt(2^l 2^-k). Setting this to at most eps gives l <= k - 2 log2(1/eps) + 2.

**P2.** (T d)_i = sum_j t_{i-j+n-1} d_j mod 2. Let j* be the first j with d_j = 1. Row i contains t_{i-j*+n-1} with coefficient 1, and rows before i only use diagonals with smaller index. So each row is a fresh fair bit and Pr[T d = 0] = 2^-l.

**P3.** For a linear hash and known positions K with the other bits uniform, the key is uniform on a coset of the span V of the unknown columns. Trace distance from uniform on l bits is 1 - |V|/2^l = 1 - 2^(rank - l). "Cut" keeps the first l bits. Both methods are averaged over the same known sets.

**P4.** k1 = b1 + b3, k2 = b2 + b3. Given b1 (or b2, or b3), the map from the two unknown bits to (k1, k2) is one to one. Given b1 + b2 = k1 + k2, only two keys remain.

## Source errors and errata

None found in the parts read. No erratum was searched for.

## Registry changes

None. The three reading picks were already there, and renner-2005-thesis was already registered.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| portmann-2022-security | https://arxiv.org/pdf/2102.00021v2 | 1673774 | `a6821d1dd84cbffa44a526b29f0840f075e35735710450f6d63822d57402f6b9` | 28-29 |
| tomamichel-2016-finite | https://arxiv.org/pdf/1504.00233v5 | 1107273 | `4a62d0451f24650fc142c6d80a66064aa6d4d7a55ccb2e082d71498a7e72c59a` | 43, 110-113, 119-121 |
| renner-2005-thesis | https://arxiv.org/pdf/quant-ph/0512258v2 | 1294285 | `8995cf32eabbb5db2b472c02186072821bb6110fc4a8e92bd5599533fdd8397b` | 32-33, 37-38, 84, 86, 89-90 |

**Not checked:** journal versions; the proof of Prop. 7.7 line by line; Bennett, Brassard, Crepeau and Maurer (1995), not open, not cited on the page; screen readers (#587).

**Join:** info-reconciliation ends with an outside link for privacy amplification; it could point to `/learn/privacy-amplification/` instead.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#248](https://github.com/alinademi/quantum-algos/issues/248).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Link only (54): "quantum key distribution" now links `/learn/qkd/`. No claim changed.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
