# transmon: lesson build (#221)

[Issue #221](https://github.com/alinademi/quantum-algos/issues/221). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0eadac9fca2c30781f7011175b6280334c557c61. Line numbers refer to `src/content/stops/transmon.mdx` at that commit. Sim `src/lib/sims/transmon.ts`, tests `transmon.test.ts`.

**Scope:** the workhorse superconducting qubit, made less sensitive to charge noise. **Needs:** josephson-junction (built). The charge-basis model and recent lifetimes are on `superconducting`; this page owns the added capacitor, the spread of each level and the price in level spacing.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tm-01 | A junction shunted by a large capacitor; far less sensitive to charge; steps more nearly equal (2, 3) | Model statement | PROVEN and SOURCE-VERIFIED | Koch pp. 3, 4, 6; proofs 1-3 | exponential and polynomial rates are large-ratio statements |
| tm-02 | Level 3 moves about 7 MHz at ratio 50 and E_C/h = 332 MHz (4-6) | Calculation | PROVEN (numerical) | 0.02244 E_C; test "level 3 moves 0.022 E_C" | exact diagonalisation |
| tm-03 | Kid picture: weight on a stick, felt only on a full turn, heavier for a larger capacitor; passes through the barrier (14-24) | Picture | SOURCE-VERIFIED | Koch p. 4, rotor picture: capacitance plays the mass, E_J the pull | picture and its break |
| tm-04 | Most widely used superconducting qubit, as of 2020 (16, 32) | Survey statement | SOURCE-VERIFIED | Kjaergaard p. 7 | dated on the page |
| tm-05 | H, n, n_g, E_C = e^2/2C with total capacitance; charges -30 to 30 (30, 46) | Definition | PROVEN; SOURCE-VERIFIED | proof 1; Koch p. 3, eq. 2.1 | cut checked, proof 5 |
| tm-06 | At large ratios the spread falls exponentially, the step difference only slowly; about 50 or more is usual (32) | Asymptotic | derived (semiclassical), see proof 2; SOURCE-VERIFIED | Koch p. 4; Kjaergaard p. 5 | none |
| tm-07 | 298 MHz, ratio 50.3, 5.665 GHz, 342 MHz, 11.1 kHz; 8.5 and 681 MHz (34) | Calculation | PROVEN (numerical) | lab; tests; proof 5 | ideal model, said so |
| tm-08 | 74 MHz to 0.8 MHz as ratio 10.4 to 28.6, measured (38) | Experiment | SOURCE-VERIFIED | Schreier p. 3 and Fig. 3 | spectroscopy, one qubit, E_C/h 332 MHz; preprint read |
| tm-09 | No loss, time noise or parity jumps in the model (40, 73) | Limit | PROVEN | the Hamiltonian has none | none |
| tm-10 | Leading-order spread formula; Mathieu band width; next correction exists (48-58) | Asymptotic formula | derived (semiclassical), not rigorous; SOURCE-VERIFIED | proof 2; DLMF 28.8.2 mapped term by term below; Koch p. 4, eq. 2.5 | page calls it leading order |
| tm-11 | Formula over exact at ratios 10, 20, 50, 100 (60-67) | Calculation | PROVEN (numerical) | proof 5; tests | none |
| tm-12 | alpha about -E_C, relative -(8E_J/E_C)^(-1/2); -1.149 E_C at 50 at n_g = 0; changes sign near 9 at n_g = 1/2 (69) | Asymptotic and calculation | derived (first-order perturbation); SOURCE-VERIFIED | proof 3; Koch pp. 5, 6, eq. 2.12 | none |
| tm-13 | 20 to 5x10^4 workable range for 10 ns pulses (69) | Estimate | SOURCE-VERIFIED | Koch p. 6 | page calls it rough |
| tm-14 | Charge matrix element grows as sqrt((j+1)/2) (E_J/8E_C)^(1/4) (71) | Asymptotic | derived (leading order); SOURCE-VERIFIED | proof 4; Koch p. 8 | none |
| tm-15 | A quasiparticle shifts n_g by 1/2; both curves seen (73) | Experiment | SOURCE-VERIFIED | Schreier p. 3 | none |
| tm-16 | T1 1.87 +/- 0.02 us, T2* 2.22 +/- 0.03 us, ratio about 50, E_C/h about 380 MHz (75) | Experiment | SOURCE-VERIFIED | Schreier p. 4 | 2007, preprint |
| tm-17 | Lab rows, Guess, badge, not-shown list (79-82) | Model output | PROVEN (numerical) | proof 5; tests | none |

## Proofs

**1. Charging energy.** A capacitor C with charge Q stores Q^2/2C. n pairs give Q = 2en, so the energy is 4(e^2/2C)n^2 = 4 E_C n^2.

**2. Spread of level m, semiclassical derivation.** This is a derivation, not a rigorous proof: the error terms of step D are not bounded uniformly. Units: hbar = 1.

*Set-up.* H = 4E_C(-i d/dphi - n_g)^2 - E_J cos phi on 2pi-periodic functions. chi = e^(-i n_g phi) psi obeys H with n_g = 0 and chi(phi + 2pi) = e^(ik) chi(phi), k = -2 pi n_g. Add E_J, so V = E_J(1 - cos phi), and write the kinetic term -(1/2M) d^2/dphi^2 with M = 1/(8E_C). Let omega = sqrt(8 E_J E_C) and lambda = sqrt(E_J/2E_C), the large parameter.

*A. Well states.* Near phi = 0 the m-th state u of one well is the oscillator state N H_m(phi/l) e^(-phi^2/2l^2), with l^2 = sqrt(8E_C/E_J) = 2/lambda and N^2 = 1/(sqrt(pi) 2^m m! l). Its parity is s = (-1)^m: u(-phi) = s u(phi).

*B. Tunnelling.* For large lambda, chi = sum_j e^(ikj) u(phi - 2 pi j) up to exponentially small terms. Multiply H chi = E chi by u and H u = E0 u by chi, subtract, and integrate over (-pi, pi). The left side is (E - E0) times the integral of u chi, which is 1 up to exponentially small terms. The right side is -(1/2M)[u chi' - chi u'] from -pi to pi. Only two neighbouring terms reach each end: chi(pi) = u(pi)(1 + s e^(ik)), chi'(pi) = u'(pi)(1 - s e^(ik)), and the mirror values at -pi. The bracket difference is -4 s cos k u(pi) u'(pi). Since u falls towards pi, u u' < 0 there, so E - E0 = -(2s/M) |u(pi) u'(pi)| cos k. Between n_g = 0 and 1/2:

eps_m = E_m(1/2) - E_m(0) = (-1)^m (4/M) |u(pi) u'(pi)| = (-1)^m 32 E_C |u(pi) u'(pi)|.

*C. Under the barrier.* With E0 = omega(m + 1/2) + O(E_C), kappa^2 = 2M(V - E0) = lambda^2 sin^2(phi/2) - lambda(m + 1/2) + O(1). Where lambda sin^2(phi/2) is much larger than m + 1/2, kappa = lambda sin(phi/2) - (m + 1/2)/(2 sin(phi/2)) plus smaller terms. The decaying WKB solution u = (B/sqrt(kappa)) exp(-integral of kappa) is then

u = (B/sqrt(kappa)) e^(2 lambda cos(phi/2)) tan^(m+1/2)(phi/4).

*D. Matching at the turning point.* The turning point, lambda sin^2(phi/2) = m + 1/2, is at phi about l sqrt(2m + 1). It lies where the quadratic approximation of V holds, so the oscillator solution of step A passes through it exactly and no connection formula is needed. Match just beyond it, where l sqrt(2m+1) << phi << 1. There cos(phi/2) = 1 - phi^2/8, tan(phi/4) = phi/4 and kappa = lambda phi/2, so u = B sqrt(2/(lambda phi)) e^(2 lambda) (phi/4)^(m+1/2) e^(-phi^2/2l^2). The oscillator state there is N (2 phi/l)^m e^(-phi^2/2l^2). The two have the same dependence on phi, and equating them gives

B^2 = 2^(4m+1/2) lambda^(m+3/2) e^(-4 lambda) / (sqrt(pi) m!).

*E. At phi = pi.* u' = -kappa u to this order (the derivative of 1/sqrt(kappa) is zero at pi), so |u u'| = kappa u^2 = B^2 (cos(pi/2) = 0 and tan(pi/4) = 1). Therefore

|eps_m| = E_C 2^(4m+11/2) lambda^(m+3/2) e^(-4 lambda) / (sqrt(pi) m!).

*Order of the error.* Dropped: farther wells (exponentially small); quartic terms of V in the overlap, of relative size lambda phi^4; the large-argument form of H_m, l^2/phi^2; further WKB terms, 1/(lambda phi^2). At phi = lambda^(-1/3) all three power terms vanish as lambda grows, so the leading term follows. This bound is slower than the true rate; the next term, -(6m^2+14m+7)/(32 lambda), is taken from DLMF, not derived here.

**Mapping to DLMF 28.8.2.** Put phi = 2z + pi. Then H psi = E psi becomes w'' + (a - 2q cos 2z) w = 0 with a = E/E_C and q = E_J/2E_C, so h^2 = q and h = lambda. n_g = 0 gives the solutions of period pi (a_0, b_2, a_2, ...), n_g = 1/2 those that change sign after pi (b_1, a_1, b_3, a_3, ...). So level m runs between a_m and b_(m+1), and eps_m = (-1)^m E_C (b_(m+1) - a_m). DLMF: b_(m+1) - a_m = (2^(4m+5)/m!) (2/pi)^(1/2) h^(m+3/2) e^(-4h) (1 - (6m^2+14m+7)/(32h) + O(h^-2)). Term by term: 2^(4m+5) sqrt(2/pi) = 2^(4m+11/2)/sqrt(pi); h^(m+3/2) = (E_J/2E_C)^(m/2+3/4), as in Koch eq. 2.5; e^(-4h) = e^(-sqrt(8E_J/E_C)). The leading term equals step E.

**3. Anharmonicity.** phi = l (a + a*)/sqrt 2. -E_J cos phi = -E_J + E_J phi^2/2 - E_J phi^4/24 + ... The first-order shift from the quartic term is -(E_J/24)(l^4/4)<m|(a+a*)^4|m> = -(E_C/12)(6m^2 + 6m + 3), with l^4 = 8E_C/E_J. So E_(m+1) - E_m = omega - E_C(m+1), alpha = (E_2 - E_1) - (E_1 - E_0) = -E_C, and alpha/E_01 is about -(8E_J/E_C)^(-1/2). Asymptotic perturbation theory, checked numerically (-1.149 E_C at 50 and -1.095 at 100, both at n_g = 0).

**4. Matrix element.** n = -i d/dphi = i(a* - a)/(sqrt 2 l), so |<j+1|n|j>| = sqrt((j+1)/2)/l = sqrt((j+1)/2) (E_J/8E_C)^(1/4).

**5. Numbers.** The lab counts eigenvalues of the tridiagonal charge matrix below a value (Sturm sequence) and bisects. Checks: a separate Jacobi diagonalisation in the test agrees to 1e-9 at ratios 1 to 100; doubling the cut from 30 to 60 changes no level by 1e-10; at the hardest setting (129 fF, level 0, spread 0.037 Hz) the lab's arithmetic agrees with a 45-digit calculation to 1e-5 of the value (run once by hand, not in the test suite). Published check: at E_C/h = 332 MHz the model gives 74.3 MHz, 0.803 MHz, 13.2 kHz and 8.3 Hz at ratios 10.4, 28.6, 50 and 100, against 74 MHz and 0.8 MHz measured and 13 kHz and 8 Hz expected by Schreier and others.

## What goes out of date

"Most widely used" (tm-04). Recent coherence figures are kept on `superconducting`.

## Source errors and errata

None found that affects the page. Errata search: not run. Schreier and others were read as the arXiv preprint; the journal text was not read. Koch was read as arXiv v2, not the journal text.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| koch-2007-transmon | https://arxiv.org/pdf/cond-mat/0703002 | arXiv v2 (26 Sep 2007) | 1239657 | `d46c9a6a9e5a1c09d2026c1a8f7e289223d71882ac7e5203702dde4846bc2b77` | Registry row; title and arXiv stamp on p. 1 | PDF pp. 1, 3-6, 8 |
| schreier-2008-transmon-experiment | https://arxiv.org/pdf/0712.3581 | arXiv v1 (20 Dec 2007) | 438818 | `9efd5b8ec0c4281b7e5912e86f9cd8d5fdf863b3f3e754f50c743a52bc840047` | Title and authors on p. 1; Crossref 10.1103/PhysRevB.77.180502 has the same title | PDF pp. 1-4 |
| dlmf-28-8-mathieu | https://dlmf.nist.gov/28.8 | page as served | 164242 | `a940cde96ea6967c63d54df83bb2328cc3ba829919b1d767f95070d79304f96b` | NIST handbook page, section 28.8 | equation 28.8.2 |
| kjaergaard-2020-superconducting | https://arxiv.org/pdf/1905.13641 | arXiv v3 | 4327899 | `26ab3c0bf7e27105e30b4b34547ff01b4a0ff6f5654272981607539b528d99f3` | Registry row; arXiv stamp on p. 1 | PDF pp. 5, 7 |
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560 | arXiv v5 | 5205132 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | Registry row; arXiv stamp on p. 1 | PDF p. 3, section II.A (reading pick) |
| blais-2021-cqed | https://arxiv.org/pdf/2005.12667 | arXiv v1 | 5609006 | `abb05ed2a9b721fd62273833d2a7bea638ddfbbbced78c082455c5263ddb6f95` | Registry row; arXiv stamp on p. 1 | PDF p. 9, section II.D (reading pick) |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#221](https://github.com/alinademi/quantum-algos/issues/221).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
