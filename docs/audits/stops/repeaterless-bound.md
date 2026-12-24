# repeaterless-bound: lesson build (#214)

[Issue #214](https://github.com/alinademi/quantum-algos/issues/214). Writer evidence for a new lesson. Audited 2026-12-24 at commit c75197769dc3a7b073643407f13114d4c047b357. Line numbers refer to `src/content/stops/repeaterless-bound.mdx` at that commit. Sim `src/lib/sims/repeaterless-bound.ts`, tests `repeaterless-bound.test.ts`.

**Scope:** without repeaters, secret key rate falls with fiber transmission (about 1.44 bits times transmissivity at high loss). **Needs:** fiber-loss (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rb-01 | Pure-loss link, no station, free two-way messages: at most -log2(1-eta) secret bits per use (3, 40-48) | Theorem, cited | SOURCE-VERIFIED | Pirandola and others p. 7, eq. 19; Theorem 1 p. 3 | cited, not proved, and the page says so |
| rb-02 | The limit is for a bare link; twin-field has a station with its own higher limit, and the cited run is far under it (6) | Theorem and calculation | PROVEN | proofs 2, 3 | none |
| rb-03 | Kid picture and its break (14-24) | Picture | PROVEN | plain form of rb-01, rb-07 | high loss |
| rb-04 | 0.0144 at 100 km, 0.000144 at 200 km; with a station about 0.0144 at 200 km (30-32) | Calculation | PROVEN | proof 1 | rounded, "about" |
| rb-05 | A ceiling, per use; more pulses give more bits per second (34) | Model statement | PROVEN | the limit is per channel use | none |
| rb-06 | The rate was reached before; the upper bound is new; strong converse (48) | Theorem, cited | SOURCE-VERIFIED | Pirandola and others p. 2; Wilde, Tomamichel and Berta p. 34, eq. 8.46 | none |
| rb-07 | Series form, 1.4427 eta, 5% above at 0.1 and 0.5% at 0.01 (50-56) | Calculation | PROVEN | proof 1; test | none |
| rb-08 | Earlier bound log2((1+eta)/(1-eta)), about twice as large (56) | Theorem, cited | SOURCE-VERIFIED; PROVEN | Takeoka and others p. 2, eq. 1; proof 1 | none |
| rb-09 | N equal stations: -log2(1-eta^(1/(N+1))) (58) | Theorem, cited | SOURCE-VERIFIED | Pirandola chains p. 14, eqs. 78, 79 | preprint read, and the page says so |
| rb-10 | Twin-field rate like sqrt eta; 1002 km asymptotic 9.53e-12, 156.5 dB; 952 km finite (60) | Experiment | SOURCE-VERIFIED | Lucamarini p. 1; Liu pp. 9, 10 | preprint versions read |
| rb-11 | About 30,000 times the direct bound and 2000 times under the station bound (60) | Calculation | PROVEN | proof 3; test | our arithmetic |
| rb-12 | Lab rows, Guess, badge, not-shown list (64-67) | Model output | PROVEN | proofs 1-3; test | none |

## Proofs

**1. The 1.44.** -ln(1-x) = x + x^2/2 + x^3/3 + ... for 0 <= x < 1, so -log2(1-eta) >= eta/ln 2 = 1.442695 eta. At eta = 0.1: 0.152003 against 0.144270, 5.4% more. At 0.01: 0.014500 against 0.014427, 0.5% more. log2((1+eta)/(1-eta)) = (2/ln 2)(eta + eta^3/3 + ...), about twice. At 0.2 dB/km, 100 km is 20 dB, eta = 0.01; 200 km is eta = 0.0001.

**2. One station.** A station at the middle splits eta into two links of sqrt eta. The chain capacity is that of the worse link, -log2(1-sqrt eta), which is larger than -log2(1-eta) for 0 < eta < 1. It allows the station any quantum operation, so it also caps a station nobody trusts.

**3. The record.** eta = 10^-15.65 = 2.239e-16. Direct: 1.4427 eta = 3.230e-16; 9.53e-12 / 3.230e-16 = 29,500. Station: sqrt eta = 1.496e-8, limit 2.159e-8; 2.159e-8 / 9.53e-12 = 2265.

## What goes out of date

The cited run (rb-10, rb-11).

## Source errors and errata

None found in what was read. Errata search: not run. The copies read are the arXiv versions above; journal bodies were not compared. The chain paper has a journal version under another title, "End-to-end capacities of a quantum communication network", Communications Physics 2, 51 (2019), DOI 10.1038/s42005-019-0147-3: record only, text not read. Matched by the Crossref record (same single author; its abstract covers the same ground, from one repeater chain to any network, single or multiple paths, bosonic loss included) against the arXiv v4 abstract. Equations were not compared, so the registry row stays the preprint that was read.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| pirandola-2017-limits | https://arxiv.org/pdf/1510.08863v9 | arXiv v9 | 1045410 | `0e88bff4c1ad6e2360512ba2a1f25dd9e47ab83c4a5a4ae93e2b1af90f852de2` | Registry row; title on p. 1 | PDF pp. 1-3, 7 |
| takeoka-2014-tradeoff | https://arxiv.org/pdf/1504.06390v1 | arXiv v1 | 1344099 | `12a58130ee5f59512c64dcbcd393ad1b7be844f0dc7faad86bb066e7de2232bf` | Same title as Crossref 10.1038/ncomms6235 | PDF p. 2 |
| wilde-2017-private-converse | https://arxiv.org/pdf/1602.08898v3 | arXiv v3 | 828499 | `08cabe195b5fc6f6e6682286db5fb267b87dd83004d7bca5e016c7dd1d2aa204` | Same title as Crossref 10.1109/TIT.2017.2648825 | PDF pp. 1, 30, 31, 34 |
| pirandola-2017-repeater-chains | https://arxiv.org/pdf/1601.00966v4 | arXiv v4 | 1205867 | `21b1906ae0334bdf6b671dd6bbb84a505077ed6595a1398b01d033f5f5b7524d` | arXiv record and p. 1; no journal reference there | PDF pp. 2, 3, 14 |
| lucamarini-2018-twinfield | https://arxiv.org/pdf/1811.06826v1 | arXiv v1 | 599845 | `ef926364f10b270a32fa5d246154c538e9ddded9280405b325216fae706a21fd` | Registry row; title on p. 1 | PDF pp. 1, 2 |
| liu-2023-twinfield | https://arxiv.org/pdf/2303.15795v1 | arXiv v1 | 3168952 | `6399945e5132982925d18e5f604dc764e04ccdd0f3cbb6147a2b066e33e710f7` | Registry row; title on p. 1 | PDF pp. 2, 9, 10 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#214](https://github.com/alinademi/quantum-algos/issues/214).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).

## Changed claims, 2026-12-24, revision f27bfa5aaf11f5bdb269e373ee222b7eae90a3f6

PASS. The review is the `Review:` line for this revision on [#640](https://github.com/alinademi/quantum-computing-central/issues/640).

Link only (28): "quantum key distribution" links `/learn/qkd/` in place of `/learn/bb84/`. No claim changed.

Each changed line read in full, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. The browser suite passed on e19a3a91548905689b08f4c3c053c24c7bf82edd, which differs only in review records. Not run: screen reader (#587).
