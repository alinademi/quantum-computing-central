# fiber-loss: lesson build (#182)

[Issue #182](https://github.com/alinademi/quantum-algos/issues/182). Writer evidence for a new lesson. Audited 2026-12-24 at commit 59e99b354472b90a855e464aaf8a6dc9ead71eb3. Line numbers refer to `src/content/stops/fiber-loss.mdx` at that commit. Sim `src/lib/sims/fiber-loss.ts`, tests `fiber-loss.test.ts`.

**Scope:** fiber loses photons with every kilometer, and an unknown quantum signal cannot be amplified without adding noise or sometimes failing. **Needs:** flying-qubits, no-cloning (built).

**Model:** loss only, share = 10^(-loss x length / 10); the pure-loss two-way key bound -log2(1 - share). No detectors, noise or splices.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fl-01 | Equal lengths pass equal shares, so the share is exponential in length; 10 dB leaves one tenth (3, 28-30, 48) | Definition, calculation | PROVEN | P1; tests | none |
| fl-02 | About 2, 0.35, 0.2 dB/km at 800, 1310, 1550 nm (28, 50) | Measurement, reported | SOURCE-VERIFIED | Gisin and others, PDF p. 15 (also p. 12) | 2002 figures, "common" |
| fl-03 | Worked numbers at 0.2 dB/km (34-38) | Calculation | PROVEN | P2; tests | none |
| fl-04 | Best solid glass about 0.14 dB/km, as cited (50) | Measurement, reported second hand | SOURCE-VERIFIED | Petrovich and others v1, PDF p. 3 | The original record paper was not read; said "as cited by" |
| fl-05 | Hollow-core fiber: 0.091 dB/km at 1550 nm, measured over 15 km (50) | Measurement, reported | SOURCE-VERIFIED | Petrovich and others v1, PDF pp. 1, 6, 12 | See the correction note below |
| fl-06 | No deterministic noise-free amplifier of unknown coherent states (5-6, 20, 52) | Theorem | PROVEN | P3; Xiang and others, PDF p. 1 states the same | none |
| fl-07 | Copies of one unknown qubit have fidelity at most 5/6 (40) | Theorem, reported | SOURCE-VERIFIED | Gisin and others, section II.F, PDF p. 11; the built no-cloning lesson | none |
| fl-08 | Noisy or probabilistic amplifiers exist; the second was built (54) | Reported | SOURCE-VERIFIED | Ralph and Lund, PDF p. 1; Xiang and others, PDF p. 1 (experiment) | none |
| fl-09 | Pure-loss link, unlimited two-way talk, no station: at most -log2(1 - eta) secret bits per use, about 1.44 eta (56) | Theorem, reported | SOURCE-VERIFIED | Pirandola and others v9, PDF pp. 1, 7 | Not derived here, said so |
| fl-10 | Twin-field: untrusted middle station, rate like the square root of eta; no conflict with fl-09 (58) | Reported and argument | SOURCE-VERIFIED | Lucamarini and others, PDF pp. 1-2; fl-09's setting has no station | That paper gives no full security proof (p. 2); the lesson claims none from it |
| fl-11 | 2023: 1002 km, 156.5 dB, 9.53e-12 per pulse (0.0034 bit/s), asymptotic; finite size 952 km, 0.0031 bit/s; about 30,000 times the bound (60) | Experiment, reported; calculation | SOURCE-VERIFIED | Liu and others, PDF pp. 2, 5, 9, 10, 45; P4; test | No claim that nothing is longer |
| fl-12 | Kid picture and its break (16-22) | Picture | PROVEN | P1, P3 | none |
| fl-13 | Lab rows, Guess, badge, not-shown list | Model output | PROVEN | P1, P2; tests | The 0.091 option warns past 15 km |

## Proofs

**P1.** If a length passes a share s of the photons, two such lengths pass s times s. So the share over L km is s1^L with s1 the share per km, which is 10^(-alpha L / 10) for alpha dB per km.

**P2.** 0.2 x 15 = 3 dB (share 0.501); 50 km 10 dB; 100 km 20 dB; 500 km 100 dB (1e-10); 1000 km 200 dB (1e-20). At 1e9 per second: 1e-10 gives one per 10 s; 1e-20 one per 1e11 s, about 3,170 years.

**P3.** |a> = exp(-|a|^2/2) sum of a^n / sqrt(n!) |n>, so |<a|b>| = exp(-|a - b|^2/2). For g > 1 and a different from b, exp(-g^2 |a - b|^2/2) is smaller. A quantum channel cannot lower the fidelity of two states (monotonicity), so none maps |a> to |ga> for every a.

**P4.** At 156.5 dB, eta = 10^(-15.65) = 2.24e-16; -log2(1 - eta) = 3.23e-16; 9.53e-12 / 3.23e-16 = 29,500.

## What goes out of date

The loss figures and the distance record. No full search for newer records was made.

## Source errors and errata

- Petrovich and others, Nature Photonics 2025, has an Author Correction (10.1038/s41566-025-01803-0). Its text was not read: the publisher answered 503 twice and Europe PMC has no copy. The lesson cites the figures of arXiv v1, which was read. Open until the correction is read.
- Pirandola and others v9 (17 October 2026) says it corrects typos and imprecisions. The pure-loss result used here was compared with v8 and is the same.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/RevModPhys.74.145, 10.1038/ncomms15043, 10.1038/s41586-018-0066-6, 10.1103/PhysRevLett.130.210801 and 10.1038/nphoton.2010.35 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | arXiv v2 | 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | PDF pp. 10-12, 15 |
| petrovich-2025-hollow | https://arxiv.org/pdf/2503.21467 | arXiv v1 | 1282524 | `082cbe06182320cbdc465f783768904c6ca1a56914954f53da3dd2d4421abb3b` | PDF pp. 1, 3, 6, 10, 12 |
| pirandola-2017-limits | https://arxiv.org/pdf/1510.08863v9 | arXiv v9 | 1045410 | `0e88bff4c1ad6e2360512ba2a1f25dd9e47ab83c4a5a4ae93e2b1af90f852de2` | PDF pp. 1, 7; compared with v8 (`3515e4538c6dde0ca7e2cf441a063f8be3e0aab0b815c2726cef4747276c2951`) |
| lucamarini-2018-twinfield | https://arxiv.org/pdf/1811.06826v1 | arXiv v1 | 599845 | `ef926364f10b270a32fa5d246154c538e9ddded9280405b325216fae706a21fd` | PDF pp. 1-2 |
| liu-2023-twinfield | https://arxiv.org/pdf/2303.15795v1 | arXiv v1 | 3168952 | `6399945e5132982925d18e5f604dc764e04ccdd0f3cbb6147a2b066e33e710f7` | PDF pp. 2, 5, 9, 10, 45 |
| ralph-2008-noiseless | https://arxiv.org/pdf/0809.0326 | arXiv | 187932 | `e78622d4a98f78148a879d461735ae977c0084568ba9a319778cdb9bfb84ca33` | PDF p. 1 |
| xiang-2010-noiseless | https://arxiv.org/pdf/0907.3638 | arXiv v1 | 808527 | `2fc5edf5b82a8b7e8c59d00b4110ecd7cc082ae5b9c45c8d0a30755e0d7a6842` | PDF pp. 1-2 |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#182](https://github.com/alinademi/quantum-algos/issues/182).
