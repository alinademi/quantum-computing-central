# circuit-qed: lesson build (#264)

[Issue #264](https://github.com/alinademi/quantum-computing-central/issues/264). Writer evidence for a new lesson. Audited 2026-12-24 at commit b9eeea5fa42ac0b66d7c0f92ea610dddbeb309f5. Line numbers refer to `src/content/stops/circuit-qed.mdx` at that commit. Sim `src/lib/sims/circuit-qed.ts`, tests `circuit-qed.test.ts`.

**Scope:** qubits coupled to microwave resonators: readout, couplers and bosonic qubits. **Needs:** transmon, readout (built). Signal, errors, device numbers and the photon limit belong to readout, transmon levels to transmon. Cat and bosonic qubits are only named.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cq-01 | Description and answer (2, 3) | Summary | covered by cq-04 to cq-12 | those rows | none |
| cq-02 | Myth: strong coupling is measured against losses; ultrastrong is the other regime (5, 6) | Definition | SOURCE-VERIFIED | Blais pp. 36, 41 | the belief wording is a judgment |
| cq-03 | Kid picture (16-22) | Picture | covered by cq-05, cq-07 | those rows | break stated |
| cq-04 | Parts, detuning, the two regimes, sign convention, middle frequency (28-33) | Definition; derived | PROVEN; convention matches readout | proofs 1, 2; Blais pp. 16, 36 | readout does not say which state gets +chi |
| cq-05 | Three uses: readout, link, memory (37-39) | Reported | SOURCE-VERIFIED | Blais pp. 46, 51 | 'often live longer' |
| cq-06 | Worked example -1.11 MHz against -6.67 MHz (41); limit on photons (43) | Computed | PROVEN (numerical) | proof 2; tests; Blais p. 16 | second-order value |
| cq-07 | Model Hamiltonian; doublet splitting; second-order shift, limits, middle frequency (49-67) | Theorem in this model | PROVEN | proofs 1, 2; tests | excitation-conserving coupling |
| cq-08 | Validity and straddling regime (69) | Conditions | SOURCE-VERIFIED | Blais pp. 16, 17 | none |
| cq-09 | Strong coupling, strong dispersive, photon-number resolution inequalities (71-74) | Definitions | SOURCE-VERIFIED | Blais pp. 17, 36, 40 | factors as printed |
| cq-10 | Purcell rate (g/Delta)^2 kappa with its conditions (76) | Approximate theorem | PROVEN to leading order | proof 3; Blais pp. 23, 35 | single mode |
| cq-11 | Exchange rate J between two qubits (78) | Second-order theorem | PROVEN to second order | proof 4; Blais p. 46 eq. 138 | resonator empty |
| cq-12 | Wallraff 2004: about 11.6 MHz, 0.8 and 0.7 MHz, width rule (80) | Experiment, reported | SOURCE-VERIFIED | Wallraff pp. 1, 6 | the review's ratio of about 10 uses another width; not quoted |
| cq-13 | Lab rows, Guess, badge, not-shown list (84-86) | Model output | PROVEN (numerical) | tests | states picked by largest weight |

## Proofs

**1. Doublets.** On resonance the states |1, n-1> and |0, n> (qubit, photons), in a two-level qubit, have equal bare energy and matrix element g sqrt(n). Eigenvalues of [[0, g sqrt n], [g sqrt n, 0]] are +-g sqrt n.

**2. Shift.** Bare energies E(j, n) = j w_q + alpha j(j-1)/2 + n w_r. The coupling joins (j, n) with (j+1, n-1) with strength g sqrt((j+1) n). Second order: (0, n) shifts by -g^2 n / Delta. (1, n) shifts by -2 g^2 n/(Delta + alpha) from (2, n-1) and +g^2 (n+1)/Delta from (0, n+1). Resonator frequency is E(j, n+1) - E(j, n): w_r - g^2/Delta for j = 0, and w_r - 2 g^2/(Delta+alpha) + g^2/Delta for j = 1. Half the difference: g^2/Delta - g^2/(Delta+alpha) = g^2 alpha/(Delta (Delta+alpha)). Their mean: w_r - g^2/(Delta+alpha).

**3. Purcell.** To first order the dressed state is |1, 0> + (g/Delta)|0, 1>. Its photon weight (g/Delta)^2 leaks at rate kappa.

**4. Exchange.** Two qubits at detunings Delta1, Delta2 and an empty resonator: |1 0, 0> and |0 1, 0> both couple to |0 0, 1>. The second-order matrix element is (1/2) g1 g2 (1/Delta1 + 1/Delta2).

**5. Exact value.** The coupling keeps the excitation number, so chi = (E11 - E10 - E01)/2 needs only a 2x2 and a 3x3 block.

## Figures computed first

Exact shifts for four settings were computed in Python with six levels on each side before the model was written, and are repeated in the test.

## Not used

- Walter 2017 device numbers, already on the readout page.
- The review's ratio 2g/(kappa/2 + gamma2) of about 10 for the 2004 experiment.

## What goes out of date

Nothing dated beyond the 2004 experiment.

## Source errors and errata

None noticed. No errata search was run. The Wallraff PDF prints a later compile date on p. 1; the stamp says v1, July 2004.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| blais-2021-cqed | https://arxiv.org/pdf/2005.12667v1 | 5609006 | `abb05ed2a9b721fd62273833d2a7bea638ddfbbbced78c082455c5263ddb6f95` | title and authors on p. 1 | PDF pp. 15-17, 23, 24, 35, 36, 40, 41, 46, 51 |
| koch-2007-transmon | https://arxiv.org/pdf/cond-mat/0703002v2 | 1239657 | `d46c9a6a9e5a1c09d2026c1a8f7e289223d71882ac7e5203702dde4846bc2b77` | title and authors on p. 1 | PDF pp. 9, 10 |
| wallraff-2004-cqed | https://arxiv.org/pdf/cond-mat/0407325v1 | 655175 | `0ec28195e5ddb1cd46e6982f6a0f35a4eac2efe2bd2e06aecd257f3cffa82aa4` | title and authors on p. 1 | PDF pp. 1, 6 |

Versions are the stamps on p. 1. Journal versions identified through api.crossref.org, not compared.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#264](https://github.com/alinademi/quantum-computing-central/issues/264).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
