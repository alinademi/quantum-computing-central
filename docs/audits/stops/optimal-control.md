# optimal-control: lesson build (#234)

[Issue #234](https://github.com/alinademi/quantum-computing-central/issues/234). Writer evidence for a new lesson. Audited 2026-12-24 at commit d1214120de8e23bbc729c7e62b3cf776573ff062. Line numbers refer to `src/content/stops/optimal-control.mdx` at that commit.

**Scope:** numerically designing pulses for faster, cleaner gates (GRAPE, CRAB). **Needs:** pulse-control. Pulse samples, the third level and DRAG stay with pulse-control, the drive with qubit-control, tuning known settings with calibration, timed flips with dynamical-decoupling.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| oc-01 | A computer searches for a pulse under limits on strength and length, step by step; the result is the best found, tied to the model (description, answer, kid) | Definition | SOURCE-VERIFIED | Machnes pp.1-2; Glaser p.4 | none |
| oc-02 | Throwing a ball, with where it breaks (kid) | Picture | PEDAGOGICAL | - | break said |
| oc-03 | GRAPE changes all slices at once from the slope of the error; Machnes and others cite Khaneja and others (2005) for it | Report | SOURCE-VERIFIED | Machnes p.2 and reference 11 | Khaneja 2005 was not read; it is named only as cited |
| oc-04 | CRAB describes the change to a first guess with a few numbers on chosen functions, such as waves with randomized frequencies, and searches without slopes | Report | SOURCE-VERIFIED | Caneva pp.1-3 | none |
| oc-05 | Speed limit: with drive strength at most Omega and any fixed offset, angle from |0> changes at most at rate Omega; E >= cos^2(Omega T / 2) for Omega T <= pi; a constant drive reaches it at offset 0 | Theorem | PROVEN | P1; test with 2000 random pulses | two levels only, said under notShown |
| oc-06 | Slice formula, product, error 1 - |tr(XU)|^2/4, exact slope | Theorem | PROVEN | P2; tests against a power series and finite differences | none |
| oc-07 | Worked values: fit to one qubit at 3x: under 0.000001 at offset 0, 0.41 at 0.2, plain 0.039; five offsets: worst 0.002; half time: at least 0.5 | Calculation | PROVEN as arithmetic of the stated search | tests | best found from the fixed start |
| oc-08 | Another fixed start at 3x ends at mean error 0.00115 against 0.00138 (myth, engineer) | Calculation | PROVEN | test | this is why nothing is called best |
| oc-09 | At the shortest flip time the search for five offsets gains almost nothing over the plain pulse | Calculation | PROVEN | test (within 5%) | none |
| oc-10 | 2020 experiment, one superconducting qubit, 4.16 ns: fidelity per Clifford gate 99.76 +- 0.08% against 99.11 +- 0.08% for DRAG; leakage 0.044 +- 0.025% against 0.29 +- 0.03%; tuning the longest pulse up to 25 hours | Experiment report | SOURCE-VERIFIED | Werninghaus pp.1, 3, 4 | the factor is not quoted: the abstract says seven, the body five; no error correction, said |
| oc-11 | For larger systems there is an exact slope and an approximation for short slices | Report | SOURCE-VERIFIED | Machnes p.8 | none |
| oc-12 | Real pulses pass lines and electronics and a model can miss something, so one can search on the device | Report | SOURCE-VERIFIED | Glaser p.6; Werninghaus p.1 | none |
| oc-13 | Lab, guess, badge Exact simulation | Model output | PROVEN | P2; tests | `notShown` said |

## Proofs

**P1.** H = h.sigma/2 with h = (Omega_x, Omega_y, Delta) and |(Omega_x, Omega_y)| <= Omega. The Bloch vector obeys dr/dt = h x r. With r_z = cos theta: dr_z/dt = Omega_x r_y - Omega_y r_x, so |dr_z/dt| <= Omega sin theta, and dr_z/dt = -sin theta dtheta/dt. Hence |dtheta/dt| <= Omega where sin theta is not 0. theta is the distance on the sphere from the north pole to r, and r moves with bounded speed, so theta is Lipschitz and has a derivative almost everywhere; where theta = 0 or pi it is at an extremum, so the derivative is 0. So theta(T) <= Omega T. For U = q0 - i q.sigma, <1|U|0> = -i (q_x + i q_y), so the flip chance is q_x^2 + q_y^2 = sin^2(theta/2), and 1 - E = |tr(XU)|^2/4 = q_x^2 is no more than it. For Omega T <= pi: E >= 1 - sin^2(Omega T/2) = cos^2(Omega T/2). A constant drive about X at offset 0 has q_x = sin(Omega T/2).

**P2.** exp(-i h.sigma tau/2) = cos(w tau/2) - i sin(w tau/2) (h/w).sigma with w = |h|, since (h.sigma)^2 = w^2. The derivative in h_k is -sin(w tau/2)(tau/2)(h_k/w) for the first number and s delta_jk + h_j (ds/dw)(h_k/w) for the others, with s = sin(w tau/2)/w. The product is linear in each slice, so the slope of U replaces one slice by its derivative.

## Source errors and errata

Werninghaus v1: the abstract gives a seven-fold lower leakage rate, the body says five times; 0.29/0.044 is about 6.6. The lesson quotes the two rates only. No erratum was searched for.

## Registry changes

Added caneva-2011-crab, machnes-2011-control and werninghaus-2021-control; DOIs checked at Crossref. The one reading pick (Glaser, abstract page) is now three picks at exact pages.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| machnes-2011-control | https://arxiv.org/pdf/1011.4874v2 | 2713015 | `e8d6f25bc6fdd13d346c999f4f8c505fa9c59f0db2088b55de02f7120608711d` | 1, 2, 8 |
| caneva-2011-crab | https://arxiv.org/pdf/1103.0855v2 | 275891 | `4a6d0a62c4bca352a6799cd637fca80f03b150d559c1106c652c216e851738e6` | 1, 2, 3 |
| glaser-2015-control | https://arxiv.org/pdf/1508.00442v1 | 558615 | `5646ada83af3f48218262a1c9a6b3e8f1ca59bb054c058de7e3986231b68c996` | 4, 6 |
| werninghaus-2021-control | https://arxiv.org/pdf/2003.05952v1 | 4189650 | `9dc320005383292aa104f62e82a4fcc46abc7e72684a7d62c4de4eff95ade412` | 1, 2, 3, 4 |

**Not checked:** journal versions; Khaneja 2005; any device; a third level or noise in the model; screen readers (#587).

**Join:** pulse-control or calibration could link `/learn/optimal-control/` in a later link batch.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#234](https://github.com/alinademi/quantum-computing-central/issues/234).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
