# twin-field: lesson build (#310)

[Issue #310](https://github.com/alinademi/quantum-computing-central/issues/310). Writer evidence for a new lesson. Audited 2026-12-24 at commit a70c6a40d0e9222980de5ef89b758d3da998f1f7. Line numbers refer to `src/content/stops/twin-field.mdx` at that commit.

**Scope:** Single-photon interference in the middle beats the repeaterless rate limit; shown over 1002 km of low-loss fiber in the long-run limit (952 km with finite data).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tf-01 | Weak pulses interfere at a middle station; a click needs a photon to cross half the line, so the rate falls like the square root (lines 2-3, 16-20) | Method | SOURCE-VERIFIED; PROVEN in the toy | Lucamarini v1 p. 1; P1 | none |
| tf-02 | Square-root fall like a one-station repeater, but the station stores nothing and cannot beat the one-station limit (lines 5-6) | Comparison | SOURCE-VERIFIED | Lucamarini v1 p. 1; Pirandola v4 p. 14 | the myth |
| tf-03 | No protocol without a middle station beats the direct bound (line 28) | Reported theorem | SOURCE-VERIFIED | repeaterless-bound lesson | used, not proved |
| tf-04 | Toy: one photon from each side gives eta, a shared photon sqrt(eta); 100 km and 500 km numbers (lines 30-35) | Theorem in a toy | PROVEN (P1, P2); test | P1, P2 | said to be a toy with one photon used per try |
| tf-05 | Out of step by delta: wrong detector with chance sin^2(delta/2); measured drift 2.4 and 6.0 rad per ms at 100 and 550 km (line 37) | Theorem; experiment | PROVEN (P3); SOURCE-VERIFIED | P3; Lucamarini v1 p. 3 | none |
| tf-06 | Unequal halves give errors even in step (line 43) | Theorem | PROVEN (P3); test | P3 | none |
| tf-07 | One photon part of two weak pulses is the shared photon, chance 2 mu e^(-2 mu) (line 45) | Theorem | PROVEN (P4); test | P4 | real protocols use random phases; said |
| tf-08 | Lucamarini: proof under an explicit assumption, general attacks left open; Ma, Zeng, Zhou: own proof for a related protocol (line 47) | Reported result | SOURCE-VERIFIED | Lucamarini v1 pp. 1, 3; Ma v3 p. 1 | no claim that the second closes the first |
| tf-09 | One-station limit -log2(1 - sqrt(eta)) (line 49) | Reported theorem | SOURCE-VERIFIED | Pirandola v4 p. 14 | used, not proved |
| tf-10 | Pittaluga: 605 km long-run, 555 km finite, 0.171 dB/km spools (line 53) | Experiment | SOURCE-VERIFIED | Pittaluga v2 pp. 1-2 | their record claim not repeated |
| tf-11 | Liu: 1002 km long-run at 0.0034 bit/s, 952 km finite, under 0.157 dB/km spools (line 54) | Experiment | SOURCE-VERIFIED | Liu v1 pp. 2, 5, 9 | none |
| tf-12 | Lab rows, lab text and guess (lines 58-61) | Model output | PROVEN under the toy; tests | test | chances, not key rates; said |

## Proofs

**P1.** The state (|10> + |01>)/sqrt(2) puts the photon on Alice's side or Bob's side with equal weight. Each side lets it through with chance sqrt(eta) (half the loss in dB). So it arrives with chance (1/2) sqrt(eta) + (1/2) sqrt(eta) = sqrt(eta).

**P2.** With one photon from each side, both must arrive: sqrt(eta) sqrt(eta) = eta. A direct photon over the whole line: eta.

**P3.** With sides ta, tb and phase offset d, the amplitudes at the two ports are (sqrt(ta) +- e^(id) sqrt(tb))/2. Their squares are (ta + tb +- 2 sqrt(ta tb) cos d)/4. The wrong port's share is (ta + tb - 2 sqrt(ta tb) cos d)/(2 (ta + tb)). For ta = tb this is (1 - cos d)/2 = sin^2(d/2). For d = 0 it is (1/2)(1 - 2 sqrt(ta tb)/(ta + tb)).

**P4.** A coherent state of mean mu has amplitude sqrt(mu) e^(-mu/2) on one photon and e^(-mu/2) on none. In the product of two of them, the parts with one photon in total are sqrt(mu) e^(-mu) (|10> + e^(id) |01>). Their weight is 2 mu e^(-2 mu), and normalized they are the shared photon.

## Source errors and errata

None found.

## Registry changes

Proposed: add ma-2018-phase-matching, pittaluga-2021-twinfield (journal records checked at Crossref). Picks: same three rows, exact pages. Curriculum line changed as approved.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| lucamarini-2018-twinfield | https://arxiv.org/pdf/1811.06826v1 | 599845 | `ef926364f10b270a32fa5d246154c538e9ddded9280405b325216fae706a21fd` | 1, 3 |
| ma-2018-phase-matching | https://arxiv.org/pdf/1805.05538v3 | 3433603 | `27621999eb3a38454acf44c4601823f384c7304684a2dc3cd40eb8802c51303b` | 1 |
| pittaluga-2021-twinfield | https://arxiv.org/pdf/2012.15099v2 | 4981764 | `40c0500f77af6446d8ee0581314fdb71e6a69d0e6f3f1521cc1e0abe276c1f71` | 1-2 |
| liu-2023-twinfield | https://arxiv.org/pdf/2303.15795v1 | 3168952 | `6399945e5132982925d18e5f604dc764e04ccdd0f3cbb6147a2b066e33e710f7` | 2-3, 5, 9 |
| pirandola-2020-advances | https://arxiv.org/pdf/1906.01645v1 | 3523508 | `ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014` | 24 |

**Not checked:** the journal versions; the security proofs; the Pirandola chain theorem (audited with repeaterless-bound); no real device; screen readers (#587).

**Join:** Needs mdi-qkd, repeaterless-bound and interference (all on main). qkd and repeaterless-bound could link `/learn/twin-field/` (not edited here). Built as the complete candidate: counts, a queued coverage record and the audit log are in this commit.

## Independent review, 2026-12-24, revision ca671cf5264ff6627b45efe38fc461de8eece40e

PASS. The review is the `Review:` line for this revision on [#310](https://github.com/alinademi/quantum-computing-central/issues/310#issuecomment-8051938290).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1932 of 1932. Large-text sweeps: 8 of 8. Not run: screen reader (#587).
