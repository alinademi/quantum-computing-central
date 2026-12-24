# josephson-junction: lesson build (#195)

[Issue #195](https://github.com/alinademi/quantum-algos/issues/195). Writer evidence for a new lesson. Audited 2026-12-24 at commit 1ffa2e295437009059344d426860e3323897fa01. Line numbers refer to `src/content/stops/josephson-junction.mdx` at that commit. Sim `src/lib/sims/josephson-junction.ts`, tests `josephson-junction.test.ts`.

**Scope:** the lossless nonlinear part that makes circuit energy levels uneven; basis of the 2025 Nobel Prize. **Needs:** superconducting (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| jj-01 | Two superconductors with a thin barrier; ideal I = I0 sin delta, d(delta)/dt = 2 e V / hbar (3, 30) | Relations | PROVEN in the stated model; SOURCE-VERIFIED | proof 1; Martinis p. 4, eq. 2.1 | a model, said on the page |
| jj-02 | Zero voltage carries any steady current up to I0; above I0 no steady current without voltage in the model (5, 6, 42) | Consequence | PROVEN | proof 1: at V = 0 delta is constant and I = I0 sin delta | no other current path assumed |
| jj-03 | L_J = hbar / (2 e I0 cos delta) = L_J0 / sqrt(1 - (I/I0)^2) (32, 60-66) | Formula | PROVEN; SOURCE-VERIFIED | proof 2; Martinis p. 5, eq. 2.3a | branch cos delta > 0 |
| jj-04 | 30 nA: about 11 nH; 90%: about 25 nH (34) | Calculation | PROVEN | tests from exact h and e | made-up junction |
| jj-05 | Stored energy -E_J cos delta; all energy returned in the ideal junction (36, 60) | Formula | PROVEN | proof 2; test integrates the power | ideal only |
| jj-06 | A coil gives equal quantum gaps; a junction does not (38, 74) | Theorem | PROVEN | proof 3 | first order for the junction |
| jj-07 | E(m+1) - E(m) about sqrt(8 E_J E_C) - (m+1) E_C (68-72) | Approximation | PROVEN to first order | proof 3 | E_J >> E_C, low m |
| jj-08 | Mid-1980s experiments on a circuit with a junction: tunneling and separate levels; 2025 Nobel Prize to Clarke, Devoret, Martinis (22, 40) | History | SOURCE-VERIFIED | Schirber pp. 1, 2 | the Nobel site is blocked, see the registry's access limits |
| jj-09 | Willsch: second harmonic of a few percent, about -2.4% for the most uniform barrier, also with wire inductance (78) | Experiment | SOURCE-VERIFIED | Willsch p. 6 | their fit, their devices |
| jj-10 | Kim: in their devices the second harmonic is almost all wire inductance (79) | Experiment | SOURCE-VERIFIED | Kim p. 1 | arXiv version read, not the journal one |
| jj-11 | Kid picture and its break (16-24) | Picture | PROVEN | plain form of jj-01, jj-03, jj-06, jj-08 | the swing is the pendulum's cosine energy |
| jj-12 | Lab rows, Guess, badge, not-shown list (83-86) | Model output | PROVEN | josephson-junction.test.ts | bias of 100% and above is refused |

## Proofs

**1. The two relations in the model.** Put psi_k = sqrt(n_k) e^(i theta_k) into i hbar psi_L' = U_L psi_L - K psi_R and i hbar psi_R' = U_R psi_R - K psi_L, and delta = theta_R - theta_L. Dividing the first by psi_L and taking the imaginary part of i hbar (n_L'/2 n_L + i theta_L') gives hbar n_L'/(2 n_L) = -K sqrt(n_R/n_L) sin delta, so pairs leave L for R at a rate proportional to sin delta. The real part gives -hbar theta_L' = U_L - K sqrt(n_R/n_L) cos delta, and likewise for R. With n_L = n_R held by the circuit the cos terms cancel in the difference: hbar delta' = U_L - U_R = 2 e V. The pair current from L to R times 2e is I0 sin delta with I0 proportional to K n. Holding the densities equal while pairs move is the assumption that the outside circuit supplies and removes them.

**2. Energy and inductance.** V I = (hbar/2e) delta' I0 sin delta = d/dt [-(hbar I0/2e) cos delta]. So the work done is a change of a function of delta alone. I' = I0 cos(delta) delta' = I0 cos(delta) 2 e V / hbar, so V = [hbar/(2 e I0 cos delta)] I'. At a steady current I < I0 on the branch cos delta > 0, cos delta = sqrt(1 - (I/I0)^2).

**3. Gaps.** A coil with a capacitor has H = q^2/2C + Phi^2/2L, a harmonic oscillator: equal gaps. For the junction with a capacitor, H = 4 E_C n^2 - E_J cos delta with [delta, n] = i near delta = 0. Keeping terms to delta^4: the quadratic part is an oscillator with hbar w = sqrt(8 E_J E_C) and delta = z (a + a^dag), z^4 = 2 E_C/E_J. First-order perturbation in -E_J delta^4/24 shifts level m by -(E_J/24) z^4 <m|(a+a^dag)^4|m> = -(E_C/12)(6 m^2 + 6 m + 3). The difference of neighbors is hbar w - (E_C/12)(12 m + 12) = hbar w - (m+1) E_C.

## What goes out of date

Newer work on junction harmonics (jj-09, jj-10).

## Source errors and errata

None found. Errata search: not run. The curriculum's sources, nobelprize.org and Krantz, are not cited: the first refuses automated fetches and the second was used only for the transmon, which is not this lesson. The registry's earlier picks for this stop (an IBM course page, Krantz Section II.A) were replaced.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| martinis-2004-junctions | https://arxiv.org/pdf/cond-mat/0402415v1 | arXiv v1 | 345079 | `400b7cab2780fc9dd1a99b973c21cd596b0e4c074451b2580419a9588dfc6284` | Authors in the body; arXiv stamp on p. 1 | PDF pp. 1, 3-5 |
| willsch-2024-harmonics | https://arxiv.org/pdf/2302.09192v3 | arXiv v3 | 14339532 | `26cb4891db5f79508b691f666aa9f531135e4b582cfdd90851559b51f5b43a18` | Authors in the body; Crossref 10.1038/s41567-024-02400-8 | PDF pp. 1, 3, 6 |
| kim-2025-harmonics | https://arxiv.org/pdf/2507.08171v1 | arXiv v1 | 1506557 | `c289799274838c7de23dc0a938547877aa619c3f67cfef965683fff5d3d5c342` | Authors in the body; Crossref 10.1038/s41567-026-03285-5 (journal title differs) | PDF pp. 1, 2 |
| schirber-2025-nobel | https://physics.aps.org/articles/pdf/10.1103/Physics.18.170 | Physics 18, 170, updated 9 October 2025 | 1003373 | `453e4327a2fbb43fef8d115fdde9e63b13efed2605591257b4010322fe161822` | American Physical Society site; Crossref title matches | PDF pp. 1, 2 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 0fde38eddd7a29f574c842ece8c954dd8893c6cf

PASS. The review is the `Review:` line for this revision on [#195](https://github.com/alinademi/quantum-algos/issues/195).
