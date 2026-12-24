# rydberg: lesson build (#144)

[Issue #144](https://github.com/alinademi/quantum-algos/issues/144). Writer evidence for a new lesson. Audited 2026-12-24 at commit abb0e0fbbd56a31de28f0823f039dc63bce8c010. Line numbers refer to `src/content/stops/rydberg.mdx` at that commit. Sim `src/lib/sims/rydberg.ts`, tests `rydberg.test.ts`.

**Scope:** one excited atom blocks its neighbor from exciting, which gives a fast two-qubit gate. **Needs:** neutral-atoms, native-gates (built).

**Model:** two atoms with levels 0, 1 and r. Ideal square pulses drive 1↔r of one atom at a time (π, 2π, π). The interaction V acts on |rr⟩ all the time. No decay, motion or noise.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ry-01 | A Rydberg state is a very high level; a strong interaction between two such atoms stops the second one from being excited (3, 16, 26) | Method | SOURCE-VERIFIED and PROVEN | Jaksch and others, PDF p. 3; Saffman and others, Section III.B, PDF p. 13; P2 | none |
| ry-02 | Three pulses π, 2π, π; signs for the four inputs; CZ after one sign on each atom (28-34) | Theorem | PROVEN | P1; test "at most one atom is driven"; Jaksch and others, PDF p. 3 | Strong-blockade limit |
| ry-03 | A 0.25 µs full turn gives 0.5 µs for the three pulses (36) | Calculation | PROVEN | The pulse areas add to 4π, two full turns | Made-up round numbers, said so on the page |
| ry-04 | V = C6/r^6 far apart, not at short range; blockade radius at V = ħΩ by a common definition (44) | Model | SOURCE-VERIFIED | Saffman and others, Section II, PDF p. 9 (van der Waals form at large distance, another form closer in); the neutral-atoms lesson uses the same definition | Stated as a far-distance form |
| ry-05 | Amplitude −a on input 11, leftover sin²(πs)/s² ≤ 1/s², other inputs exact for every v (46-50) | Theorem | PROVEN | P2, P3; tests "input 11" and "strong interaction" | none |
| ry-06 | The gate angle is about 180° + 90°/v for large v; one-qubit turns cannot change it (50) | Theorem | PROVEN | P4, P5; tests "strong interaction" and "one-qubit phase turns" | A known phase is not removed by one-atom corrections |
| ry-07 | Rydberg decay adds error (38, 50) | Mechanism | SOURCE-VERIFIED | Saffman and others, Section III.B, PDF p. 13 | No size claimed |
| ry-08 | Levine and others 2019: two-pulse CZ, at least 97.4(3)%, five atom pairs, corrected for preparation and measurement errors (54) | Experiment | SOURCE-VERIFIED | Levine and others, abstract and PDF p. 2 | Dated, own method |
| ry-09 | Evered and others 2023: single-pulse CZ, 99.5% with up to 60 atoms in parallel, preparation and readout errors separated by fitting repeated gates (55) | Experiment | SOURCE-VERIFIED | Evered and others 2023, abstract, PDF p. 3 and methods, PDF p. 14 | They also subtract an atom-loss part, which lowers the figure |
| ry-10 | Evered and others 2026 (preprint): rubidium, single-pulse CZ, 17 gate sites, 99.854(4)% and 99.941(3)% loss-postselected; the highest we found on 2026-12-24 (56) | Experiment, priority of a search | SOURCE-VERIFIED | Evered and others 2026, abstract and PDF pp. 1-4; search below | Preprint, and the page says so |
| ry-11 | Kid picture and its break; myth: ideally at most one atom is excited (5, 6, 16-20) | Picture | PROVEN | P1; at finite v there is a small chance of both | "Ideally" kept |
| ry-12 | Lab rows, Guess, badges and not-shown list (60-62) | Model output | PROVEN | P1 to P4; tests "the lab" and "Guess" | none |

## Proofs

**P1.** Take V large, so |rr⟩ is never reached. 00 is not driven. For 01 the target turns by 2π on 1↔r and picks up −1; the control is not driven. For 10 the control turns by π twice, a full turn, −1. For 11 the first pulse takes the control to r (−i), the target is blocked, and the last pulse brings the control back (−i): −1. The signs are (1, −1, −1, −1). A sign on each atom's 1, diag(1, −1) on both, multiplies them by (1, −1, −1, 1) and gives (1, 1, 1, −1), a CZ.

**P2.** Finite V, input 11. The first pulse gives −i|r1⟩. The second drives |r1⟩↔|rr⟩ with H/ħ = [[0, Ω/2], [Ω/2, V]] for T = 2π/Ω. Write it as V/2 plus (Ω/2)(σx − v σz), whose square is (sΩ/2)². Then ⟨r1|U|r1⟩ = e^(−iπv) (cos πs + i (v/s) sin πs) = a. The third pulse takes |r1⟩ to −i|11⟩, so the amplitude on 11 is (−i) a (−i) = −a.

**P3.** The part b|rr⟩ left after the second pulse sits, during the third pulse, in the pair |1r⟩, |rr⟩: the control's drive connects them and V acts on |rr⟩. Both have an atom in r, so the chance that any atom ends in r is |b|² = 1 − |a|². |a|² = cos² πs + (v²/s²) sin² πs, so 1 − |a|² = sin²(πs) (1 − v²/s²) = sin²(πs)/s².

**P4.** For large v, v/s tends to 1 and a tends to e^(−iπv) e^(iπs) = e^(iπ(s − v)). s − v = 1/(2v) minus terms of order 1/v³. So the phase of a is about π/(2v), 90°/v.

**P5.** For a gate that multiplies 00, 01, 10, 11 by d00, d01, d10, d11, the number d00 d11/(d01 d10) is unchanged when each atom's 0 and 1 get phases of their own, before or after: every such phase appears once above and once below. Here it is (1)(−a)/((−1)(−1)) = −a, with angle 180° plus the phase of a. A CZ has 180°. So when a has a nonzero phase, no one-qubit phases make this a CZ. At V = 0, a = −1 and the number is 1: the gate is a product.

## Search for newer results

2026-12-24, two web searches: "highest two-qubit gate fidelity neutral atoms Rydberg CZ 2026" and "arXiv 2026 CZ gate 99.8 fidelity Rydberg neutral atoms demonstrated record strontium ytterbium rubidium". Opened from them: a 2026 review preprint (arXiv:2608.05010v1, which lists 99.84%), a cryogenic cesium preprint (arXiv:2610.40329v1, 99.76(8)% raw, which names 99.85% as the highest raw figure) and arXiv:2604.25987v1. This is not an exhaustive search.

## Source errors and errata

- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/PhysRevLett.85.2208, 10.1103/RevModPhys.82.2313, 10.1103/PhysRevLett.123.170503 and 10.1038/s41586-023-06481-y returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. The published texts were not read, only the arXiv versions (Henriet and others: the journal's own PDF).

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| jaksch-2000-fast | https://arxiv.org/pdf/quant-ph/0004038 | arXiv v2 | 200, 280682 | `5e7e52d03f5c5a4780514dee19ab32214bafb0c026c70f3933068902d43b1165` | Title and authors | PDF p. 3 |
| saffman-2010-rydberg | https://arxiv.org/pdf/0909.4777 | arXiv v3 | 200, 2839979 | `fc506bf193e9d1fcf433c4a5524fbc8a92568db3ce174f56f2c4d57d61fa0500` | Title and authors | PDF pp. 1-2, 9, 12-14 |
| levine-2019-parallel | https://arxiv.org/pdf/1908.06101 | arXiv v2 | 200, 7247536 | `78b3a106fd5dfe10270252598924ff9e9fdaccd56758723ba88498efd957f726` | Title and authors | PDF pp. 1-3 |
| evered-2023-parallel | https://arxiv.org/pdf/2304.05420 | arXiv v1 | 200, 3141016 | `7768023e52ce4627d61cb055d9ea16e55db49d760a95f1cba5d9536e81b41c57` | Title and authors | PDF pp. 1-3, 14 |
| evered-2026-entangling | https://arxiv.org/pdf/2604.25987 | arXiv v1 | 200, 8598619 | `2097247fbf18ed9d9a5b8d30cee0c7c0f42301debc6308aad50187bd8f8ed7dc` | Title and authors | PDF pp. 1-4 |
| henriet-2020-neutral | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/ | Published | 200, 8037218 | `05a6a117dd838acd2d52610770b0dd8beec3125a318fec82b7bd1798b40820ef` | Title and authors | Section 2.2, PDF p. 7 |

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#144](https://github.com/alinademi/quantum-algos/issues/144).
