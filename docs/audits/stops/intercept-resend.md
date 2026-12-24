# intercept-resend: lesson build (#174)

[Issue #174](https://github.com/alinademi/quantum-algos/issues/174). Writer evidence for a new lesson. Audited 2026-12-24 at commit 21f0fd69f9f0a262a7cc282db0b1f7c690918bdb. Line numbers refer to `src/content/stops/intercept-resend.mdx` at that commit. Sim `src/lib/sims/intercept-resend.ts`, tests `intercept-resend.test.ts`.

**Scope:** a naive measure-and-resend spy causes about 25% errors in the sifted key; error rate is the alarm. **Needs:** bb84 (built).

**Model:** ideal BB84 states; a spy who measures a share f of the signals in the 0/1 or +/− basis, picked at random, and resends what she saw; an independent flip of each kept bit with chance e. Closed-form chances, no shots.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ir-01 | A measure-and-resend spy makes a quarter of the kept bits wrong (3, 20, 32-39) | Calculation | PROVEN | P1; tests | none |
| ir-02 | She knows the bit for sure when her basis matched, half the time (39) | Calculation | PROVEN | P1 | none |
| ir-03 | A share f: errors f/4, known f/2; one in ten: 2.5% and 5% (6, 41, 53) | Calculation | PROVEN | P2; tests. Gisin II.C.3 gives the same | none |
| ir-04 | 20 bits, one in ten: 40% chance of an error; a full spy: 17 bits for 99%; one in ten: 182 (41, 67) | Calculation | PROVEN | P3; tests | none |
| ir-05 | Noise can also give errors; a limit on a sample can miss or fire falsely (6, 22, 43, 69) | Statement | PROVEN | P4; tests | none |
| ir-06 | Any one-signal measure-and-resend spy makes at least 25% errors on average over the two bases; one basis can be lower (55-61) | Theorem | PROVEN | P5; random-effect test | Not a bound for spies who keep a probe |
| ir-07 | The floor stays when she may send nothing (63) | Theorem | PROVEN | P6; test (both bases equally often) | Needs a click chance that does not depend on the state |
| ir-08 | Middle basis: 25% errors, guess right cos² 22.5° (65) | Calculation | PROVEN | P5 with m = s; test | none |
| ir-09 | 1984 paper: half and quarter for the 0/1 basis; Gisin treats a random basis (53) | History | SOURCE-VERIFIED | 1984, PDF p. 4; Gisin, PDF p. 6 | none |
| ir-10 | Errors do not mean the key is lost, few errors do not mean no spy; under a proof's conditions the rate limits what she knows and privacy amplification removes it (22, 71) | Reported | SOURCE-VERIFIED | Shor and Preskill; the built bb84 lesson | Conditional, and said so |
| ir-11 | Shor and Preskill's conditions and the 11% (76) | Theorem, reported | SOURCE-VERIFIED | Shor and Preskill, PDF pp. 1-4 | Same words as the bb84 lesson |
| ir-12 | The bb84 lab's weak probe: about 1.9% errors (75) | Link | SOURCE-VERIFIED | The built bb84 lesson and its ledger | none |
| ir-13 | 2010: detectors of Clavis2 and QPN 5505 controlled with bright light; an attack with no trace proposed (77) | Experiment, proposal | SOURCE-VERIFIED | Lydersen and others, PDF p. 1 | Nothing about current products |
| ir-14 | Kid picture and its break (16-24) | Picture | PROVEN | P1; a measurement in the other basis changes the state | none |
| ir-15 | Lab rows, Guess, badges, not-shown list (81-83) | Model output | PROVEN | P2-P4; tests | none |

## Proofs

**P1.** Alice sends one of |0>, |1>, |+>, |->. If the spy's basis is Alice's, she sees Alice's bit and resends the same state: no error. If not, each of her outcomes has chance 1/2, and Bob, in Alice's basis, reads either bit of her new state with chance 1/2. Her basis matches half the time, so the error chance is 1/2 · 1/2 = 1/4.

**P2.** A share f of signals is attacked at random, so errors are f · 1/4 and the bits she knows for sure are f · 1/2.

**P3.** Each checked bit is wrong on its own with chance Q, so all n agree with chance (1 − Q)^n. 0.975^20 = 0.603; 0.75^16 = 0.01002 > 0.01 and 0.75^17 < 0.01; 0.975^181 > 0.01 and 0.975^182 < 0.01.

**P4.** A kept bit is wrong when exactly one of the spy and the line flips it: Q = q(1 − e) + (1 − q)e. With 0 < Q < 1 every count of wrong bits from 0 to n has positive chance.

**P5.** For an effect M = w(I + m·σ), |m| ≤ 1, and Alice's state with Bloch vector ±a, tr(M ρ) = w(1 ± a·m). For a resent state with Bloch vector s, |s| ≤ 1, Bob's wrong outcome has chance (1 ∓ a·s)/2. Summing over the four states: all = 4w, wrong = w Σ over a in (x, z) of (1 − (a·m)(a·s)) = w(2 − m_x s_x − m_z s_z). Since m_x s_x + m_z s_z ≤ |m||s| ≤ 1, wrong/all ≥ 1/4. A mix of outcomes is a weighted mean of such ratios. For one basis, Z: m = s = z gives 0 there and 1/2 in X.

**P6.** For each basis, the sum over its two states of tr(M ρ) is 2w, whatever m is. So conditioning on the outcomes on which she sends something leaves the two bases equally often, and each such outcome has error at least 1/4 by P5. This takes Bob's click chance to be the same for every state.

## What goes out of date

Nothing dated beyond the 2010 experiment, which is stated as of then.

## Source errors and errata

- None found in the parts read.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1038/nphoton.2010.214, 10.1103/PhysRevLett.85.441 and 10.1103/RevModPhys.74.145 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bennett-1984-bb84 | https://arxiv.org/pdf/2003.06557v1 | arXiv v1 | 1229111 | `6c936dc191cbd5c54a69170a57ed46dbc2a5df9b7acea00cf819644284950f27` | Title, arXiv API | PDF p. 4, the 0/1-basis attack: half known, a quarter wrong |
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | arXiv v2 | 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | Title, arXiv API | Section II.C.3, PDF p. 6 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Author's own site | Section 8.2, PDF pp. 63-64 |
| shor-2000-simple | https://arxiv.org/pdf/quant-ph/0003004v2 | arXiv v2 | 119920 | `58ea7973aafdd4090ef69370d46a6fd0c9a110890fed76f59b99f74e4add7b5c` | Title, arXiv API | PDF p. 4, the 11% point |
| lydersen-2010-blinding | https://arxiv.org/pdf/1008.4593v2 | arXiv v2 | 166962 | `f96600953cbfe130ae5dd9524da19fdfe906a9653e4ab5974829b637dfad2fe3` | Title, journal reference and DOI, arXiv API | PDF p. 1 |

## Independent review, 2026-12-24, revision b72aaa56c8871ee5db0aa61daab27b643a3d36ed

PASS. The review is the `Review:` line for this revision on [#174](https://github.com/alinademi/quantum-algos/issues/174).
