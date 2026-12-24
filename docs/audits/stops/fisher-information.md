# fisher-information: lesson build (#257)

[Issue #257](https://github.com/alinademi/quantum-algos/issues/257). Writer evidence for a new lesson. Audited 2026-12-24 at commit b7057f7e6c238e5ca344a9e7907f638854502719. Line numbers refer to `src/content/stops/fisher-information.mdx` at that commit. Sim `src/lib/sims/fisher-information.ts`, tests `fisher-information.test.ts`.

**Scope:** the number that sets the best possible precision (quantum Cramer-Rao bound). **Needs:** heisenberg-limit, distance-measures (built). The 1/N proof and noise thresholds belong to heisenberg-limit, 1/sqrt(N) to shot-noise-limit, fidelity to distance-measures.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fi-01 | Description and answer: what it counts; it limits the error of a fair estimate; the quantum value is the largest over measurements (2, 3) | Summary | covered by fi-03 to fi-07 | those rows | none |
| fi-02 | Myth: the quantum value is a ceiling, not what a given readout gets (5, 6) | Definition | PROVEN | proofs 2, 4 | myth wording is a judgment about what readers believe |
| fi-03 | Kid picture: two thermometers; the quantum value is the best way of looking (16-22) | Picture | covered by fi-05 to fi-07 | those rows | breaks stated |
| fi-04 | Worked example: 1 per try and 0.1 rad at 100 tries; 0.64 and 0.125 rad at contrast 0.8 (30) | Derived | PROVEN | proofs 1, 4; tests | floor for unbiased estimates |
| fi-05 | The bound is for unbiased estimates and in general reached only with many repeats (34, 46) | Theorem | PROVEN; SOURCE-VERIFIED | proof 1; Pezze and others p. 7 | said once in plain words |
| fi-06 | F definition and Cramer-Rao bound (40-46) | Theorem | PROVEN | proof 1; Pezze p. 7 | textbook |
| fi-07 | F_Q is the largest F; pure state F <= 4 Var H, reached near a roughly known phase; fidelity form; mixed formula exists (48-54) | Theorem | PROVEN for the bound and fidelity limit; SOURCE-VERIFIED for reaching and the mixed formula | proofs 2, 5; Pezze p. 8 | Braunstein and Caves not read |
| fi-08 | Noisy qubit formula, F_Q = r^2, reached at 90 degrees; r = 1 gives 1 at every angle where both results can happen (56-62) | Derived | PROVEN | proofs 3, 4; tests | equatorial readouts in the formula |
| fi-09 | H = half the sum of Z; separable F_Q <= N; F_Q > N proves entanglement; GHZ N^2 (64) | Theorem | PROVEN | proof 6; tests; Pezze p. 11 | the number depends on this H, named beside it |
| fi-10 | Groups of at most k qubits: F_Q <= s k^2 + r^2 (64) | Theorem, reported | SOURCE-VERIFIED | Pezze p. 13; Hyllus and others p. 3 | not proved here |
| fi-11 | 2014: information of their measurement 2.2 +/- 0.2 times the atom number (about 380), a floor for the quantum one; above 1 shows entanglement; 0.91 +/- 0.04 before (66) | Experiment, reported | SOURCE-VERIFIED | Strobel and others pp. 2, 3 | journal text not read |
| fi-12 | Lab rows, Guess, badge, not-shown list (70-72) | Model output | PROVEN (numerical) | proofs 1, 4; tests | none |

## Proofs

**1. Cramer-Rao.** For an unbiased estimator t(x), sum_x p_x (t_x - theta) = 0. Differentiating gives sum_x (dp_x)(t_x - theta) = 1. Write dp_x (t_x - theta) as (dp_x / sqrt(p_x)) (sqrt(p_x) (t_x - theta)) and use Cauchy and Schwarz: 1 <= F Var(t). F adds over independent repeats because the logarithm of the joint chance is a sum with zero-mean derivative terms.

**2. Pure states.** With psi(theta) = exp(-i H theta) psi0 and p_x = <psi|E_x|psi>: dp_x = i <psi|[H, E_x]|psi> = 2 Im <psi|E_x dH|psi>, dH = H - <H>. By Cauchy and Schwarz on sqrt(E_x) psi and sqrt(E_x) dH psi, (dp_x)^2 <= 4 p_x <psi|dH E_x dH|psi>. Divide by p_x and sum with sum E_x = 1: F <= 4 <dH^2>.

**3. Noisy qubit, any measurement.** Write an effect as a (I + m.sigma) with |m| <= 1, sum a = 1, sum a m = 0. The Bloch vector is r n(theta) on the equator. p = a (1 + r c), c = m.n; dp = a r m.n'. Since c^2 + (m.n')^2 <= 1, (dp)^2/p <= a r^2 (1 - c^2)/(1 + r c) <= a r^2 (1 - r c), the last step because 1 - c^2 <= 1 - r^2 c^2. Summing over effects, sum a (1 - r c) = 1. So F <= r^2.

**4. Equatorial readout.** p = (1 +/- r cos d)/2, dp = -/+ (r/2) sin d. F = (r^2 sin^2 d / 4)(2/(1 + r cos d) + 2/(1 - r cos d)) = r^2 sin^2 d / (1 - r^2 cos^2 d). At d = 90 degrees F = r^2, which with proof 3 gives F_Q = r^2.

**5. Fidelity.** |<psi|exp(-i H delta)|psi>|^2 = |1 - i delta <H> - delta^2 <H^2>/2|^2 + O(delta^3) = 1 - delta^2 Var H + O(delta^3).

**6. Separable qubits.** For a product state and H = sum Z_k/2, Var H is the sum of the single variances, each at most 1/4, so 4 Var H <= N. A mixture: F of each outcome distribution is jointly convex ((dp)^2/p is convex in (p, dp)), so the largest F over measurements is convex too. For GHZ, H is +N/2 or -N/2 with equal chance, so 4 Var H = N^2.

## Not used

- Braunstein and Caves, PRL 72, 3439 (1994), the curriculum's starting source: not on arXiv and not read; no claim rests on it beyond its name in Pezze and others.
- Toth and Apellaniz (arXiv:1405.4878v4), Toth (arXiv:1006.4368) and Giovannetti, Lloyd and Maccone: background only; no claim rests on them.
- Several unknowns at once (the Fisher matrix) are outside the Scope.

## What goes out of date

The experiment sentence, if larger values are reported.

## Source errors and errata

None noticed. No errata search was run. Journal texts were not read; arXiv versions were.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| pezze-2018-metrology | https://arxiv.org/pdf/1609.01609v3 | arXiv v3 | 10565699 | `1952288bfbf89813c794feccfe21882db7a24df84144007ea5b51f0baa4ce93c` | title and authors on p. 1 | PDF pp. 7, 8, 11, 13 |
| hyllus-2012-fisher | https://arxiv.org/pdf/1006.4366v3 | arXiv v3 | 2216451 | `098a8cbf73763dcfd03a5a5e0e640f0303c27a7cc44a067f8647c043b2a7ce7d` | title and authors on p. 1 | PDF pp. 1, 3, 4 |
| strobel-2014-fisher | https://arxiv.org/pdf/1507.03782v1 | arXiv v1 | 6759148 | `cbada5a99edfa5005c8903e80c22243b5e023e006133a5f04a36abc23cf44c31` | title and authors on p. 1 | PDF pp. 1-4 |

The bodies were fetched at the unversioned address for Hyllus and Strobel; the version is the stamp printed on p. 1.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#257](https://github.com/alinademi/quantum-algos/issues/257).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
