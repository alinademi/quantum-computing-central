# quantum-sensing: lesson build (#134)

[Issue #134](https://github.com/alinademi/quantum-algos/issues/134). Writer evidence for a new lesson. Audited 2026-12-24 at commit 83c4a0d6354439c701a59b2d524971b2bc76dd96. Line numbers refer to `src/content/stops/quantum-sensing.mdx` at that commit. Sim `src/lib/sims/quantum-sensing.ts`, tests `quantum-sensing.test.ts`.

**Scope:** using fragile quantum states as sensitive probes, up to the limits that chance and noise set; the three types of quantum sensor. **Needs:** superposition, measurement (built). Phase and entanglement are explained or linked on the page.

The old curriculum line said "super-sensitive probes" with no limit, so the line now names the limits.

**Model:** one two-level probe, ideal preparation and readout, a small frequency offset read at the steepest point, pure dephasing e^(−t/T2), no time for preparation or readout.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qs-01 | The name is typically used for three things: a quantum object (I), quantum coherence (II), entanglement to go beyond what is possible classically (III) (3, 18, 28-32, 46) | Definition | SOURCE-VERIFIED | Degen and others, Section II.A, PDF p. 3 | "Typically used" kept |
| qs-02 | The first two are broad and include some things not strictly quantum; the third is strict (34) | Reported | SOURCE-VERIFIED | Degen and others, PDF p. 3 | The types are not separate boxes |
| qs-03 | A sensor has discrete levels, is initialized and read out, usually driven coherently, and couples to the quantity (46) | Criteria | SOURCE-VERIFIED | Degen and others, Section II.B, PDF pp. 3-4 | none |
| qs-04 | A state that is easy to disturb can be a sensitive probe; sensitivity is limited by readout chance, noise and time (2, 3, 16) | Summary | SOURCE-VERIFIED and PROVEN | Degen and others, PDF p. 2 ("strong sensitivity to external disturbances"); P1 to P3 | none |
| qs-05 | A sensor is shielded from unwanted noise, not from the signal (5, 6, 20) | Myth | SOURCE-VERIFIED | Degen and others, PDF p. 4: strong response to wanted signals, least to unwanted noise, "conflicting requirements" | none |
| qs-06 | Kid picture and its break: one readout gives yes or no (16, 22) | Picture | PROVEN | A two-outcome measurement | none |
| qs-07 | P(1) = (1 + e^(−t/T2) sin 2πδf t)/2; 53.1% and 79.4% for 100 Hz after 100 and 1,000 µs (36-38, 48-50) | Calculation | PROVEN | P1; test "chance" against gates | none |
| qs-08 | Standard error of the share of 1s sqrt(p(1−p)/N); 0.05 at 100 tries, 0.005 at 10,000 (38, 52) | Statistics | PROVEN and SOURCE-VERIFIED | P2; Degen and others, Eqs. 23-25, PDF p. 15 | none |
| qs-09 | σ_f = e^(t/T2)/(2π sqrt(tT)), smallest at t = T2/2; with no noise it falls with t (40, 52-56) | Calculation | PROVEN | P2, P3; tests "steepest point", "grid search", "no noise"; Degen and others, Eq. 43, PDF p. 17 | Large N assumed; with one try it is only a rough guide, as the lab says. Past ±1/(4t) it does not hold, and the lab shows no number there |
| qs-10 | The frequency must be known well inside ±1/(4t); preparation and readout time are left out (56) | Condition | PROVEN | P4 | none |
| qs-11 | M separate probes gain sqrt(M); entangled probes can reach 1/M without noise (58) | Limit | SOURCE-VERIFIED | Degen and others, Sections IX.A-B, PDF p. 32 | none |
| qs-12 | With independent dephasing, maximally entangled probes tie with separate ones, and certain partly entangled states do better than both (58) | Reported theorem | PROVEN (tie) and SOURCE-VERIFIED (partly entangled) | P5; Huelga and others, abstract and PDF pp. 3-4 | The better states were found numerically there for small numbers of ions |
| qs-13 | Lab rows for all 80 settings; error above 1/(4t) in exactly 11 settings, shown as no result; Guess answer "No: about 2 times worse" (371 and 832 Hz, both inside the range); badges; not shown list (62-64) | Model output | PROVEN | Tests "the lab", "error larger than the range" and "Guess" | none |

## Proofs

**P1.** The state after the first pulse and a wait is (|0⟩ + e^(iφ)|1⟩)/√2. Setting the last pulse a quarter turn off gives φ = 2πδf t + π/2, and after the Hadamard P(1) = (1 − cos φ)/2 = (1 + sin 2πδf t)/2. Pure dephasing multiplies the off-diagonal terms by V = e^(−t/T2), so the sine is multiplied by V.

**P2.** The number of 1s in N independent tries is binomial, so the share has variance p(1−p)/N. At δf = 0, p = 1/2 and the standard error is 1/(2√N). The slope dp/dδf there is πtV. For large N the error of δf is the error of p divided by the slope: 1/(2πtV√N). With N = T/t it is 1/(2πV√(tT)).

**P3.** The error is smallest where g(t) = √t e^(−t/T2) is largest. g′(t)/g(t) = 1/(2t) − 1/T2, which is positive before T2/2 and negative after it. So the minimum is at t = T2/2 (or at T if T is shorter), with value sqrt(2e/(T2 T))/(2π). With no noise g = √t grows for all t, so the best wait is T itself.

**P4.** P(1) rises with δf only while |2πδf t| < π/2, that is |δf| < 1/(4t). Near the edge the slope is small, so the steepest-point formula needs δf well inside.

**P5.** M probes in a GHZ state turn M times as fast and, with independent dephasing, keep e^(−Mt/T2) of the swing. One register readout per try, N = T/t, gives σ = e^(Mt/T2)/(2πM√(tT)). It is smallest at t = T2/(2M), with value sqrt(2e/(M T2 T))/(2π), the same as M separate probes (M T/t readouts, smallest at t = T2/2).

## Source errors and errata

- Degen and others write that type III sensors are discussed in Section X; entanglement is in Section IX.
- The arXiv title of Huelga and others has a spelling slip ("Stardards").
- Errata search, 2026-12-24: Crossref `filter=updates:` for DOIs 10.1103/RevModPhys.89.035002 and 10.1103/PhysRevLett.79.3865 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; licenses not checked for redistribution, so nothing is copied.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| degen-2017-sensing | https://arxiv.org/pdf/1611.02427v2 | arXiv v2 | 200, 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | Title and authors | PDF pp. 1-4, 13-17, 32-33 |
| huelga-1997-frequency | https://arxiv.org/pdf/quant-ph/9707014 | arXiv v1 | 200, 232982 | `7dafa5e8a69f2703c7d0306c309f0538a83107bfb80100e21bc3d7048cdfe4bd` | Title and authors | PDF pp. 1-4 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#134](https://github.com/alinademi/quantum-algos/issues/134).
