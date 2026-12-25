# stern-gerlach: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers in the first table refer to `src/content/stops/stern-gerlach.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** the quantum formulas, the numbers and the dates held. Three P2 findings, all fixed: the row of magnets was told like something that was done, without the needed condition on the beams (F1); the force formula had no strong-field condition (F2); the lab readout had no test and gave a share of zero atoms (F3).

**Scope (curriculum):** send atoms through magnets, see two results, see later results depend on earlier ones. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| sg-01 | In 1922 Stern and Gerlach sent silver atoms through an uneven field; the deposit showed two finite-width traces (3, 28, 30) | History, experiment | SOURCE-VERIFIED | Looked for one trace, undeflected atoms or sharp spots: the paper says "two discrete beams", no undeflected atoms, bands wider than the undeflected image. The sketch (Fig. 5) shows two bands apart in the middle that meet at the ends | Gerlach and Stern, PDF pp. 3 to 5 | F4: "separated" was a little too strong |
| sg-02 | Electron spin was proposed in 1925, after the experiment; the spin reading is modern (28) | History | SOURCE-VERIFIED | The 1922 paper speaks of space quantization, not spin. Uhlenbeck and Goudsmit 1925; the link to the electron moment was seen in 1927 | Zwiebach p. 1 | none |
| sg-03 | Classical physics expects a smear; moments pointing every way make a smear (6, 18, 30, 52) | Model: fixed moment, random direction, no change of the angle to the field | PROVEN, SOURCE-VERIFIED | Tried a direction law that is not even: still no two spots. For even directions the spot is spread evenly | P1; Zwiebach pp. 4, 5; OpenStax 8.3 | none |
| sg-04 | Ground-state silver: one unpaired 5s electron, orbital angular momentum 0, mu_z = -g mu_B S_z / hbar, g about 2, hyperfine structure neglected (28, 52) | Atomic model | SOURCE-VERIFIED | Sign checked: the electron moment is opposite to its spin | Zwiebach pp. 3, 5, eqs. 1.13, 1.16. The page does not name the state, but the layout it gives, last electron in 5s with orbital angular momentum 0, is the lowest state of silver: [NIST](https://physics.nist.gov/PhysRefData/Handbook/Tables/silvertable1.htm), "Ag I Ground State", 4d¹⁰5s, SHA-256 `f10408d5b6441ec4bb08838489a9710ce62e48670740d33836745f18c6f0f3b7` | none |
| sg-05 | F = grad(mu . B), about mu_z dB_z/dz along z, "in the ideal on-axis force model" (44 to 50) | Model | FALSE without a strong field | On the axis with B_y and its derivatives 0, div B = 0 gives dB_x/dx = -dB_z/dz. A moment along x then feels a force of full size along x, while the formula gives 0. It holds for the time average in a strong field along z | P2; Zwiebach p. 4, Fig. 2 ("strong magnetic field") | F2 |
| sg-06 | Spin up is pushed toward the weaker field; the arrow in the tool points the way spin up goes (52) | Consequence, field along +z | PROVEN | With the field along -z the word "up" changes its meaning. The page now says +z | P2 | F2 |
| sg-07 | The eigenstates of n . sigma, n = (sin t, 0, cos t); up with probability cos^2(t/2) from 0; 75% at 60 degrees, 0% at 180 (38, 54 to 60) | Theorem, every real t | PROVEN, SOURCE-VERIFIED | Sign and half-angle swaps; 2,000 random angles, gap below 2e-15 | P3; Zwiebach eq. 4.83 | none |
| sg-08 | Up along m goes up along n with probability (1 + m . n)/2 (60) | Theorem, any two directions in space | PROVEN | 2,000 random pairs, not only in the x-z plane | P3 | none |
| sg-09 | In a row of magnets the odds depend only on the last result and the angle (3, 20, 32 to 36, 62) | Ideal measurements | FALSE as told, without the condition | Rejoin both beams of the sideways magnet with no record: the first state comes back and the next Z magnet says up every time | P4 | F1 |
| sg-10 | Z, then sideways, then Z: half come out down (20, 36) | Example, one beam kept | PROVEN, SOURCE-VERIFIED as a thought experiment | both beams of the sideways magnet tried | P3; Zwiebach pp. 5 to 7, "thought experiments" | F1: the page did not say so |
| sg-11 | sigma_z and sigma_x have no common eigenvector, because the commutator 2i sigma_y is invertible; a nonzero commutator alone is not enough in higher dimension (62) | Theorem | PROVEN | Determinant is 4. Blocks (Z, 1) and (X, 1) in dimension 3 do not commute and share e3 | P5 | none |
| sg-12 | Oven atoms are I/2 and split evenly along any axis (64) | Model | PROVEN | tr(P/2) = 1/2 for each rank-one P | P3 | none |
| sg-13 | Myth: spin is not a turning ball (5, 6) | Physics | SOURCE-VERIFIED | Two traces alone do not rule out every turning ball, only one that can tilt any way; the page says just that | Zwiebach p. 2 | none |
| sg-14 | Lab numbers and readout (68 to 71) | Sampled ideal model | PROVEN for theory; tested | See Lab | Lab | F3 |
| sg-15 | Guess: half (69) | Example | PROVEN | none broke | P3 | F4: the "why" named no lab setting and spoke of a "Z screen" |

## Proofs

**P1.** For a direction even over the sphere the part z along a fixed axis is even on [-1, 1]: the area between heights z and z + dz is 2 pi dz (Archimedes). With one fixed speed and field gradient the deflection is proportional to z. So the spots fill a line evenly.

**P2.** On the axis take B = (0, 0, B), B > 0, with dB_z/dx = dB_z/dy = 0. Then F_x = sum over j of mu_j dB_j/dx, which can contain mu_x dB_x/dx and mu_y dB_y/dx. The moment obeys d mu/dt = gamma mu x B, so mu_z is constant and (mu_x, mu_y) turns at rate |gamma| B. Its average over a time T is at most a constant over |gamma| B T, so it goes to 0 when the field is strong. What stays is mu_z grad B_z = mu_z dB_z/dz along z. The size |B| equals B_z on the axis to first order, so this gradient points to the stronger field if dB_z/dz > 0. For spin up mu_z < 0, so the force points to the weaker field. Counterexample without the average: mu = (mu, 0, 0), dB_x/dx = -dB_z/dz gives F_x = -mu dB_z/dz, not 0.

**P3.** For u = (cos t/2, sin t/2): (n . sigma) u = (cos t cos t/2 + sin t sin t/2, sin t cos t/2 - cos t sin t/2) = (cos t/2, sin t/2). The same way (-sin t/2, cos t/2) has eigenvalue -1. The first entry of u gives the amplitude cos t/2 from 0. In general the projector on up along n is (I + n . sigma)/2, and tr[(I + m . sigma)(I + n . sigma)]/4 = (1 + m . n)/2, since the Pauli matrices are traceless and tr(sigma_i sigma_j) = 2 delta_ij. For I/2 the odds are tr(P)/2 = 1/2.

**P4.** If one beam is kept, or the result recorded, the state after the magnet is the eigenstate of that result, whatever came before, so P3 with this state gives the next odds. If both beams go on and are joined with equal phases, the state is |+><+|0> + |-><-|0> = |0>.

**P5.** If sigma_z v = a v and sigma_x v = b v, then [sigma_z, sigma_x] v = 0. But the commutator is 2i sigma_y, its determinant is (2i)^2 det sigma_y = 4, so v = 0.

## Lab

All 13 angles in Two magnets, all 26 cases of angle and beam in Three magnets, One magnet and Classical guess were run in Chromium on the old page and again on the new build. Expected values were computed in the check script from cos^2(t/2), not from the sim. Every theory value agrees, all counts add up, and all sampled shares are within 6 standard deviations. The button stops at 8,000 atoms.

Planted errors: 25 by hand on the old tests, 3 not seen (adding two angles in place of the difference, two in the classical spot). After the fix 39 by hand: none left that changes a result. In the final run of the change-by-change script (now also index, function call, order of two arguments) 22 of 210 changes are not seen. None can change a result: ten swaps where the order cannot matter (a dot product, a minimum, a maximum, the size of an inner product); a draw exactly at 0.5; dividing by a total of 1 (two places); a branch of weight 0 (two places); a classical spot exactly at 0; a theory text for a case that another line answers; three parts of the Guess key that give the same answer; and two error messages never shown on the page. The Guess texts have tests since f5bc3bff07e6314181277ddbf76f6f2ae3c90604.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `stern-gerlach.mdx:3, 20, 32, 62` | The row of magnets read like part of the experiment. The 1922 setup had one magnet; the cited notes call the row a thought experiment. The rule "only the last result matters" needs one beam blocked or a record | 2e588be692839166dbd928146e7d08aaa5499f65 |
| F2 | P2 | `stern-gerlach.mdx:44, 50` | The force formula is wrong for a weak field (sg-05) | 35ec331b5c2c371cc4e4fa475100bb38dd87191c |
| F3 | P2 | `src/components/tools/SternGerlach.astro` | The readout text was built in the page script, where no test saw it. When chance let no atom through a thin beam it said "0 up, 0 down (0% up)". The note said that the Born rule and "really land" also hold for the Classical guess, and the lab had no Classical demo badge | ae179e0b1ffe140fe4c4e9e8c557ede674be2314: readout and landing spot moved to the sim, 6 new tests |
| F4 | P3 | lines 6, 16, 18, 22, 30, Guess | "separated" traces; spin not named and "finite width" used at the kid level; Guess "why" without a lab setting | 62d8b3dadb9453b37616d5f6a5a2f632e93945b8, ae179e0b1ffe140fe4c4e9e8c557ede674be2314 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. Copies are kept outside git; the same URLs return them.

| Key | URL | Version, license | SHA-256 | Places checked |
|---|---|---|---|---|
| gerlach-1922-quantization | https://arxiv.org/abs/2301.11343 (body https://arxiv.org/pdf/2301.11343) | v1, only version, translation by M. Bauer | `ed0de8ab1e2f04a26218fe0fd9bd56bfa4cd637f9b1ceca788877396ac621e02` | pp. 2, 3 (setup, one magnet), pp. 4, 5 (Figs. 4, 5, results a to e) |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf | 17 September 2013, MIT OpenCourseWare terms | `ad1304a7c1aea96a536a723bad9a43db4b87334786e13680df49d2c767a39f40` | pp. 1 to 7, 16 to 18 |
| ling-2016-up3 | https://openstax.org/books/university-physics-volume-3/pages/8-3-electron-spin | CC BY-NC-SA 4.0 | `eb1910d5bf5a61efc2955b7ee55474c5a355363301c7bcaf1c0ba2be3fec8718` | the two paragraphs on the experiment and Fig. 8.15 |

Errata: the arXiv page lists one version. A web search for an erratum of the 1922 paper found none. This is a search, not a proof that none exists.

## Not checked

- The German original of the 1922 paper (only the translation was read). Whether later experiments with several magnets confirm every number of the thought experiment: the page does not claim it.
- Native screen readers (#587).

## Changed claims, 2026-12-25, revision 54da0f107c3528cc60048a1576d184d1d4c9229a

Line numbers refer to this revision.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sg-05b | With a strong field along +z on the axis the moment feels, on average, mu_z dB_z/dz along z; the sideways push averages to about zero (44 to 50) | PROVEN | P2 |
| sg-09b | Pass on one beam each time and only the result just before and the angle count; if both beams rejoin perfectly with no trace, the earlier state comes back (3, 62) | PROVEN | P4 |
| sg-10b | The row is a thought experiment; the 1922 setup had one magnet (20, 32) | SOURCE-VERIFIED | Gerlach and Stern pp. 2 to 5; Zwiebach p. 5 |
| sg-01b | Two traces, each with some width, apart in the middle (30); two blurry marks (18) | SOURCE-VERIFIED | Gerlach and Stern, Figs. 4, 5, results a, b, d |
| sg-14b | If no atom arrives, the readout says so and claims no share; Classical guess gives each atom a random direction | PROVEN; tested | `report` and `shoot` tests; run in the browser with fixed draws, old and new page |

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 4324144bd0e9b3576297227b5539f4c99202df0c.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Student level: "ground-state", "unpaired", "spin magnetic moment", "hyperfine structure" and "field gradient" in one sentence, with no meaning. Engineer level: σ, S_z, μ_B, ħ and the commutator had none, and the measured matrix was not shown. |
| P3 | Kid: "one at a time" is not how the 1922 beam was made. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sg-04b | A silver atom in its lowest energy state has one electron without a partner, whose spin makes the atom a tiny magnet, if we leave out the small effect of the nucleus (student) | SOURCE-VERIFIED | Zwiebach p. 3: 46 electrons fill levels, the last one is a 5s electron, and the nucleus "can be ignored"; the layout is the lowest state of silver, see sg-04; same claim as sg-04 in plain words |
| sg-07b | n·σ = sin t σ_x + cos t σ_z = [[cos t, sin t],[sin t, -cos t]], with +1 for up and -1 for down (engineer) | PROVEN | times (cos t/2, sin t/2): cos t cos t/2 + sin t sin t/2 = cos t/2, and sin t cos t/2 - cos t sin t/2 = sin t/2; the trace is 0, so the other value is -1 |
| sg-11b | The commutator σ_z σ_x - σ_x σ_z = 2iσ_y would send a common eigenvector to zero, but σ_y is invertible (engineer) | PROVEN | for σ_z v = av and σ_x v = bv the commutator gives (ab - ba)v = 0; σ_y² = I |
| sg-09c | Each result sets the odds at the next magnet (student) | PROVEN | P4 |

Read once more. Fixed in e499855e9058761a26dc92743f93480095d311cf.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P3 | "Turning a magnet is measuring in another basis" | FALSE at 180° | A turn by 180° gives the same two states, with up and down in each other's place. |
| P3 | Readout: "Real silver atoms never do this." | Unclear | The plain sentence is "Real silver atoms do not do this." |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sg-12b | Turning a magnet by less than 180° is measuring in another basis (engineer) | PROVEN | for 0° < t < 180°, cos²(t/2) is not 0 or 1, so the up state of the turned magnet is neither up nor down |

The cited page of every source row above was opened again on 2026-12-25. Corrected: sg-04b. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The lab output for all 4 setups, 13 angles and both beams was computed again with separate formulas, with no mismatch, and the page was compared with its source pages. Errors were planted in the lab code to see if its tests fail.
