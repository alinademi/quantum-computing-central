# privacy-amplification: lesson build (#248)

[Issue #248](https://github.com/alinademi/quantum-algos/issues/248). Writer evidence for a new lesson. Audited 2026-12-24 at commit 823dbebdb36ed04ca0674e27fe57c53d2a5ce46e. Line numbers refer to `src/content/stops/privacy-amplification.mdx` at that commit.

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
| pa-08 | With a quantum memory: distance at most 2^(-(k-l)/2), so l <= k - 2 log2(1/eps); not every extractor survives; goes back to Renner | Reported theorem | SOURCE-VERIFIED | Tomamichel Prop. 7.7 p.120, note p.119; Renner Cor. 5.5.2 p.89 | reported, not proved, said |
| pa-09 | In key distribution the number for k comes from a security proof and measured errors | Report | SOURCE-VERIFIED | Portmann and Renner p.29, eq. (33) | none |
| pa-10 | Lab rows and guess | Calculation | PROVEN | P3; counting test | `notShown` said |

## Proofs

**Convention for eps.** One distance everywhere: the trace distance (half the 1-norm) between (key, seed, E) and (uniform, seed, E), which is the average over seeds. The page's own lemma, the lab's ceiling and the 435-bit example use the bound with the factor one half (classical E, proved below), so `l = k - 2 log2(1/eps) + 2`. The cited quantum bound (Tomamichel Prop. 7.7, same distance, `exp` meaning base 2) has no factor one half, so `l = k - 2 log2(1/eps)`. The page says both and which is which.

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
| tomamichel-2016-finite | https://arxiv.org/pdf/1504.00233v5 | 1107273 | `4a62d0451f24650fc142c6d80a66064aa6d4d7a55ccb2e082d71498a7e72c59a` | 110-113, 119-121 |
| renner-2005-thesis | https://arxiv.org/pdf/quant-ph/0512258v2 | 1294285 | `8995cf32eabbb5db2b472c02186072821bb6110fc4a8e92bd5599533fdd8397b` | 89-90 |

**Not checked:** journal versions; the proof of Prop. 7.7 line by line; Bennett, Brassard, Crepeau and Maurer (1995), not open, not cited on the page; screen readers (#587).

**Join:** info-reconciliation ends with an outside link for privacy amplification; it could point to `/learn/privacy-amplification/` instead.
