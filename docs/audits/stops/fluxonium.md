# fluxonium: lesson build (#263)

[Issue #263](https://github.com/alinademi/quantum-computing-central/issues/263). Writer evidence for a new lesson. Audited 2026-12-24 at commit 774f47cf8ce94abf7cc03ea2499ab7dfb728c6f0. Line numbers refer to `src/content/stops/fluxonium.mdx` at that commit. Sim `src/lib/sims/fluxonium.ts`, tests `fluxonium.test.ts`.

**Scope:** a low-frequency circuit qubit with very long coherence, traded for harder control. **Needs:** transmon (built). Charge levels of the transmon belong to transmon, lifetimes in general to t1-t2, pulses to qubit-control. No result is called a record.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fx-01 | Description and answer (2, 3) | Summary | covered by fx-03 to fx-12 | those rows | none |
| fx-02 | Myth: millisecond figures belong to single devices; both eight-qubit medians are under 250 us (5, 6) | Reported; computed | SOURCE-VERIFIED; medians PROVEN | Azar Table I p. 3; Wang Table I p. 5; proof 4 | the belief wording is a judgment |
| fx-03 | Kid picture (16-20) | Picture | covered by fx-05, fx-09 | those rows | break stated |
| fx-04 | Circuit: junction, capacitor, inductor of about a hundred junctions; transmon has none (26) | Definition | SOURCE-VERIFIED | Somoroff p. 1; Manucharyan p. 2 | none |
| fx-05 | Half-flux working point is flat to first order (28, 62) | Theorem | PROVEN | proof 2 | none |
| fx-06 | Steps 0.161 and 4.87 GHz, about 30 times; anharmonicity +4.71 and -2.23 GHz (30, 65) | Computed | PROVEN (numerical) | tests against an oscillator-basis calculation | energies from Somoroff p. 8 |
| fx-07 | Excited share formula; 0.42 at 25 mK and 0.161 GHz (32-38) | Theorem for a two-level thermal state; computed | PROVEN | proof 5; tests | 25 mK is an assumption, stated |
| fx-08 | Harmonic limit; constant offset charge removable; constant only (57-63) | Theorem | PROVEN | proofs 1, 3 | none |
| fx-09 | Agreement with 163 MHz is a check of code, not a prediction (65) | Reported; limit | SOURCE-VERIFIED | Somoroff pp. 1, 8 | energies fitted by the authors |
| fx-10 | Protection from energy loss tied to small charge matrix element (67) | Reported | SOURCE-VERIFIED | Somoroff p. 1 | attributed to the paper |
| fx-11 | Price: optical pumping; counter-rotating errors near one period; two-qubit gates use higher levels (71-73) | Reported; computed period 6.2 ns | SOURCE-VERIFIED | Somoroff p. 2; Rower p. 1 | none |
| fx-12 | Measured: one device; eight plus eight; gates; 2018 devices (40-45, 77-83) | Experiment, reported | SOURCE-VERIFIED; medians PROVEN | Somoroff pp. 1, 2; Azar p. 3; Wang pp. 2, 5; Rower p. 1; Ding p. 1; Nguyen p. 2; proof 4 | dated, not ranked |
| fx-13 | Lab rows, Guess, badge, not-shown list (87-89) | Model output | PROVEN (numerical) | tests | grid of 2001 points on -10 pi to 10 pi |

## Proofs

**1. No junction.** H = 4E_C n^2 + E_L phi^2/2 with [phi, n] = i is an oscillator of angular frequency sqrt(8 E_C E_L) (in units of E/hbar), so all steps are equal.

**2. Flat at half flux.** The map phi -> -phi turns n into -n and cos(phi - phi_e) into cos(phi + phi_e), so levels satisfy E(f) = E(-f) in flux quanta f. cos has period 2 pi, so E(f + 1) = E(f). Hence E(1/2 + x) = E(-1/2 - x) = E(1/2 - x): even about 1/2. A non-degenerate level is differentiable in f, so its slope at 1/2 is zero.

**3. Constant offset charge.** n = -i d/dphi on functions on the whole line. (n - n_g)(e^{i n_g phi} psi) = e^{i n_g phi} n psi, and multiplication by e^{i n_g phi} is unitary and commutes with phi^2 and cos. So H with n - n_g has the same levels. It needs phi not to be periodic; a time-dependent n_g adds a term and is not covered.

**4. Medians of the eight.** Azar mean T1 sorted: 85, 101, 124, 129, 138, 157, 325, 404 us; median (129+138)/2 = 133.5. Echo T2: 66, 86, 97, 103, 112, 137, 144, 154; median 107.5. Wang T1 in ms sorted: .059, .072, .076, .129, .204, .413, .873, 1.070; median (.129+.204)/2 = .1665.

**5. Two-level thermal share.** Boltzmann weights 1 and e^{-hf/kT}: upper share 1/(1 + e^{hf/kT}). h f / k T = 0.309 at 161.4 MHz and 25 mK, share 0.423.

## Figures computed first

Steps at flux 1/2, 1/4 and 0 for both energy sets were computed in Python in a 60-state oscillator basis before the grid model was written, and are repeated in the test.

## Not used

- Any record claim, and a web search summary of 2026 papers.
- Wang's process and yield figures.

## What goes out of date

All measured lifetimes and gate fidelities, each dated on the page.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| manucharyan-2009-fluxonium | https://arxiv.org/pdf/0906.0831v2 | 896311 | `b5753e461edece7555da92d2b7c24a25dfd4287cf17db236725b3e958c4b2d3a` | title and authors on p. 1 | PDF pp. 1, 2, 5 |
| somoroff-2023-coherence | https://arxiv.org/pdf/2103.08578v1 | 7589989 | `076059ec66f229a11d3fc02a991f0605c795125df8ecbe70a4c0d245934a0d04` | title and authors on p. 1 | PDF pp. 1-4, 8, 12 |
| nguyen-2019-fluxonium | https://arxiv.org/pdf/1810.11006v1 | 2892798 | `5264f44aa5e98e85c452f8d251fa3a318d8634747b6bb47c7789d687cc5487e2` | title and authors on p. 1 | PDF pp. 1, 2 |
| ding-2023-ftf | https://arxiv.org/pdf/2304.06087v1 | 10501611 | `2984ff09cd75a91413b1ce471ed94b7fe7be08aac07d2f2bdb060a91de37c3d8` | title and authors on p. 1 | PDF pp. 1, 2 |
| rower-2024-fluxonium | https://arxiv.org/pdf/2406.08295v1 | 10464810 | `e8967d0a880f02135b29b5fd27c1c54ed23fdc8a07261a462466c63043fe2c39` | title and authors on p. 1 | PDF pp. 1, 2 |
| wang-2025-fluxonium | https://arxiv.org/pdf/2405.05481v2 | 3046198 | `b35f2a3c6a39493385987117aa5f98861b68d620154f9433577799644cae9c56` | title and authors on p. 1 | PDF pp. 1, 2, 5 |
| azar-2026-fluxonium | https://arxiv.org/pdf/2603.23636v2 | 14617482 | `2ec2e4bb3448624f3dbb23aab0639a850cefdb100c102d356184284ee21df1ed` | title and authors on p. 1 | PDF pp. 1, 3, 5 |

Versions are the stamps on p. 1. Journal versions identified through api.crossref.org (none found for Azar), not compared.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#263](https://github.com/alinademi/quantum-computing-central/issues/263).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
