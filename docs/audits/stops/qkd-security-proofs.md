# qkd-security-proofs: lesson build (#283)

[Issue #283](https://github.com/alinademi/quantum-computing-central/issues/283). Writer evidence for a new lesson. Audited 2026-12-24 at commit c58690d79172497cae5c77fb03e59d78b691fe49. Line numbers refer to `src/content/stops/qkd-security-proofs.mdx` at that commit.

**Scope:** How "secure" is proven: Shor-Preskill, GLLP for real sources, composable and finite-key security. **Needs:** privacy-amplification, one-shot-entropies, entropic-uncertainty.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sp-01 | A proof states a model, then shows that errors limit what the spy knows, up to a failure chance; finite runs give shorter keys, very short ones none (description, answer, kid) | Definition | SOURCE-VERIFIED; P1, P3 | Portmann-Renner p. 17; Tomamichel and others pp. 3-5 | none |
| sp-02 | Myth: a proof is about a model; bright light took control of detectors in two commercial systems in 2010 | Report | SOURCE-VERIFIED | Lydersen p. 1 | no maker named |
| sp-03 | Secret and correct as defined; the two give composable security eps_cor + eps_sec | Definition and theorem | PROVEN (P2); definition SOURCE-VERIFIED | Portmann-Renner p. 17, Theorem 2 | none |
| sp-04 | Shor-Preskill: unlimited runs, any attack, perfect single-photon sources and devices, key below about 11% errors, through entanglement purification | Published theorem | SOURCE-VERIFIED, reported | Shor-Preskill pp. 1, 4 | model in the same sentence |
| sp-05 | GLLP: unlimited runs, sources that give the basis on a fraction Delta, rate (1 - Delta) - h(Q) - (1 - Delta) h(Q/(1 - Delta)); multi-photon pulses are such signals | Published theorem | SOURCE-VERIFIED, reported | GLLP pp. 2, 16, 17, eq. 50 | the paper says arbitrary collective attacks, meaning joint attacks; model in the same sentence |
| sp-06 | Long-run rate 1 - h(Qx) - h(Qz) for collective attacks with ideal devices, five steps; zero at Q about 11.0% for equal errors | Theorem | PROVEN (P1) from two cited theorems (uncertainty relation, Devetak-Winter) | P1; tests of the threshold and of Bell-diagonal states | the two theorems are cited, not re-proved |
| sp-07 | Post-selection: collective to any attack, key shorter by 30 log2(n+1) bits, failure number times (n+1)^15 for qubit pairs; other routes de Finetti and entropy accumulation | Published theorem | SOURCE-VERIFIED, reported | Christandl and others p. 3, eqs. 4, 5; Portmann-Renner pp. 26-27 | permutation symmetry said |
| sp-08 | Finite key: eq. 2 with mu, stop above the tolerated error, conditions on source, detector and memory; composable, any attack | Published theorem | SOURCE-VERIFIED, reported | Tomamichel and others pp. 3-5 | the table of that paper does not follow from the printed formulas, see Source errors; no number from it is used |
| sp-09 | Worked: 1 - 2h(0.02) about 0.72; 3,966 bits from 10,000 and 10,000 at 2% with 1e-10 and 1e-15; none from 1,000 and 1,000 | Arithmetic | PROVEN (computed twice) | tests hold lengths computed apart from the sim | error correction 1.1 n h(Q_tol), the assumption of the paper |
| sp-10 | Lab (a key length this proof allows), guess (first key at 960 raw bits at 1%), badge Math calculation, picks | Model output | PROVEN | tests | notShown said |

## Proofs

**P1.** Source replacement: for a real unit vector v, (<v| x I)|Phi+> = sum_i <v|i> |i> / sqrt2 = |v>/sqrt2, so each BB84 state comes with chance 1/2 per basis and the spy acts on Bob's half. Errors: given Z', Z and Z xor Z' determine each other, so H(Z|Z') = H(Z xor Z'|Z') <= H(Z xor Z') = h(Q). Bob's bit Z' is made from B, so S(Z|B) <= H(Z|Z') (data processing); the same for X. Uncertainty relation for conjugate bases (lesson entropic-uncertainty, Berta and others): S(Z|E) + S(X|B) >= 1. Devetak-Winter with Bob's variable Z': rate >= I(Z;Z') - I(Z;E) = [H(Z) - H(Z|Z')] - [H(Z) - S(Z|E)] = S(Z|E) - H(Z|Z') >= 1 - h(Q_X) - h(Q_Z).

**P2.** On the runs that do not abort let rho be the real state of K_A, K_B, E, sigma the same with K_B replaced by a copy of K_A, and tau the ideal state. D(rho, sigma) <= Pr[K_A != K_B]: they are equal on the part where the keys agree. D(sigma, tau) = D(rho_{K_A E}, uniform x rho_E): copying K_A into K_B can be undone by dropping the copy, so neither direction changes the distance. Triangle inequality, times 1 - p_abort: at most eps_cor + eps_sec. Aborted runs end the same way in both.

**P3.** h is increasing below 1/2, so a larger measured or tolerated error leaves fewer bits; mu falls like 1/sqrt(n) when k grows with n, so the length per bit tends to 1 - h(Q_tol) - 1.1 h(Q_tol).

## Source errors and errata

Tomamichel, Lim, Gisin and Renner, arXiv:1103.4130v2, Table II (p. 7) does not follow from their Eq. (2) (p. 5) with their leak 1.1 n h(Q_tol) (p. 7). With the row values and security rate eps/l = 1e-14: at n = 1e4, Q = 1% (p_z 38.2%, Q_tol 2.48%, eps_rob 2.3%) the formula gives l = 2,722 and a rate of 10.2% against 11.7% printed; at n = 1e6, Q = 1% (p_z 12.5%, Q_tol 1.73%, eps_rob 0.6%) it gives l = 578,581 and 44.0% against 47.8%. The sharper form in their supplement (S3, S4) was also tried at n = 1e4 and gave about 10.3%. The split of eps into eps_sec and eps_cor was searched. Crossref shows no published correction or update for 10.1038/ncomms1631 (looked up 2026-12-24). The lab uses the printed formula and quotes no number from the table.

## Registry changes

Added gottesman-2004-gllp (the same row as on branch issue-285-qkd), tomamichel-2012-finitekey, devetak-2005-distillation and christandl-2009-postselection; DOIs checked at Crossref. The three reading picks are now exact pages; the Xu pick is replaced by Tomamichel and others.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| shor-2000-simple | https://arxiv.org/pdf/quant-ph/0003004v2 | 119920 | `58ea7973aafdd4090ef69370d46a6fd0c9a110890fed76f59b99f74e4add7b5c` | 1, 4 |
| gottesman-2004-gllp | https://arxiv.org/pdf/quant-ph/0212066v3 | 366367 | `bb6e4102e94f65fe2ad2c2619392ef3f5035f3dd5a65a056111685bac8882953` | 2, 16, 17 |
| tomamichel-2012-finitekey | https://arxiv.org/pdf/1103.4130v2 | 484662 | `dd90a1124d082cea355d419da7dbccdd17f7733ed581db07d0fff6991c1d8b3b` | 3-7, 11, 12 |
| portmann-2022-security | https://arxiv.org/pdf/2102.00021v2 | 1673774 | `a6821d1dd84cbffa44a526b29f0840f075e35735710450f6d63822d57402f6b9` | 4, 17, 23, 26, 27 |
| devetak-2005-distillation | https://arxiv.org/pdf/quant-ph/0306078v1 | 349527 | `884fd7e0a80e3e0e30897579332b25d6ef6000260781992eb9ad84fb5b2a6961` | 1, 2 |
| christandl-2009-postselection | https://arxiv.org/pdf/0809.3019v1 | 140286 | `3dfb069d67a67cf96bee06bc2125870796055ded7420acac5d73c4578b8a9fcd` | 1-3 |
| lydersen-2010-blinding | https://arxiv.org/pdf/1008.4593v2 | 166962 | `f96600953cbfe130ae5dd9524da19fdfe906a9653e4ab5974829b637dfad2fe3` | 1 |

**Not checked:** journal versions; the proofs of Shor-Preskill, GLLP, Tomamichel and others, Devetak-Winter and Christandl and others; the uncertainty relation beyond the built lesson; screen readers (#587).

**Join:** after both branches are on main, this page could link `/learn/qkd/` for weak laser pulses; privacy-amplification and entropic-uncertainty could link `/learn/qkd-security-proofs/`.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#283](https://github.com/alinademi/quantum-computing-central/issues/283).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision 6f8fbec7838e4b43432b2ee82b2ef97205d46959

The review is the `Review:` line for this revision on [#642](https://github.com/alinademi/quantum-computing-central/issues/642).

Link only (line 43): "outside what the proofs assume" now links `/learn/qkd-hacking/`. No claim changed. Status of the claims is as above.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: browser suite, screen reader (#587).
