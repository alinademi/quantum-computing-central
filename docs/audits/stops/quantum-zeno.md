# quantum-zeno: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers in the first table refer to `src/content/stops/quantum-zeno.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), Z1 to Z12, read only after the attack below.

**Verdict:** FIX. No wrong number. Five P2, all fixed: the reason why many checks win was missing, "about pi^2/(4n)" had no "large n", the ion test was told without its shorter drive time, "other kinds of checks" was the wrong cause, and the Guess did not ask about the freezing.

**Scope (curriculum):** freeze a slowly turning qubit by measuring it often. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| qz-01 | Frequent projective checks slow a change; a qubit turning from 0 to 1 almost always reads 0 and stays near 0 (2, 3, 15 to 19, 25 to 29) | Theorem for a fixed total turn, n even steps, ideal 0 or 1 checks | PROVEN | Reset plus a small chance per check is not enough: a loss of 1 - e^(-c/n) per check survives with e^(-c) for every n. The result needs the square, which the page did not say | P1, P2 | F1 |
| qz-02 | No observer is needed (6, 21, 50) | Interpretation-free: only the projection is used | PROVEN in the model, SOURCE-VERIFIED | Is a mind or a recorded result used anywhere in P1? No | P1; Itano 2006, section 1, PDF p. 1, section 3, PDF p. 3, and section 5, PDF p. 6 | F5 wording |
| qz-03 | n checks, last at the end: each step turns 180/n degrees (27, 41) | Definition of the schedule | PROVEN | Off by one: with n = 1 the check is at the end and gives 1 | P1; Itano 1990 p. 2297, first pulse at T/n | none |
| qz-04 | At n = 100: step 1.8 degrees, amplitude sin(0.9 degrees), about 0.016, chance about 0.00025 (27) | Worked numbers | PROVEN | Half angle or full angle; values 0.0157073 and 0.00024672 | P1 | none |
| qz-05 | End at 1: all, half, about 20%, about 2.4% for n = 1, 2, 10, 100; 1, 1/2, 3/8, about 0.037 for n = 1, 2, 4, 64 (29, 48) | Worked numbers | PROVEN | Own density matrix, step by step: 1, 0.5, 0.19729, 0.02408; 0.375, 0.03712 | P1 | none |
| qz-06 | The checks never stop the turn fully (29) | Finite n | PROVEN | sin^2(pi/2n) > 0 for every finite n | P1 | none |
| qz-07 | "Other kinds of checks can even speed change up" (29) | Cause of anti-Zeno | FALSE as the cause | The source changes the system and the time between checks, not the kind of check; line 6 and line 52 say "in some systems" | Fischer 2001 pp. 1 to 3 | F4 |
| qz-08 | R_Y(Omega t) on 0; a pi pulse ends in 1; survival cos^2, about 1 - (Omega tau/2)^2 (33 to 39) | Theorem, short time | PROVEN | Factor of 2 in the half angle | P1 | none |
| qz-09 | S = 1 - (Delta H)^2 tau^2 / hbar^2 at short times (39) | Pure start state, finite energy variance, fixed Hamiltonian | PROVEN, SOURCE-VERIFIED | 300 random H and complex states, dimension 2 to 6: relative gap below 5e-6 at tau = 0.001 | P2; Itano 2006 eqs. (1) to (3), PDF p. 3, with hbar = 1 | none |
| qz-10 | Flip chance q = sin^2(pi/2n) from 0 or from 1 (41) | Theorem | PROVEN | Start in 1, a global phase on the kept state | P1 | none |
| qz-11 | P(all 0) = cos^(2n)(pi/2n), P(end at 1) = (1 - cos^n(pi/n))/2 (43 to 46) | Theorem | PROVEN; SOURCE-VERIFIED for the second formula only | n = 1 to 300 against the density matrix: gap below 2e-14 | P1; Itano 2006 eq. (6), PDF p. 4 | none |
| qz-12 | These are about 1 - pi^2/4n and pi^2/4n (45), with no range of n | Approximation | FALSE as written | n = 1 gives 2.47 and -1.47, not chances; n = 2 gives 1.23 against 0.5 | P1 | F2 |
| qz-13 | Averaged over results, a check wipes x and y, and z "shrinks" by cos(pi/n) per step (48) | Theorem | PROVEN | n = 1: the factor is -1, so z turns over and does not shrink | P1 | F5 wording |
| qz-14 | Misra and Sudarshan (1977), with the listed hypotheses; a rank-one projector freezes the state up to a phase (50) | Reported theorem | SOURCE-VERIFIED, last part PROVEN | Compared with Theorem 1 word by word: H self-adjoint and bounded on one side, antiunitary symmetry that keeps E, strong limit for t >= 0, limit E at 0. None dropped. The page takes "bounded below", one of the two cases | Misra p. 759 (PDF p. 4), Theorem 1 and eq. (16); P3 | none |
| qz-15 | Itano et al. (1990): the share that ends at 1 falls with n, close to the formula, closer with pulse length and optical pumping; beryllium ions, rf pi pulse, n = 1, 2, 4 to 64 (50) | Experiment | SOURCE-VERIFIED, but a needed fact was missing | Table I: observed 0.995, 0.500, 0.335, 0.194, 0.103, 0.013, -0.006, error about 0.02; formula 1 to 0.0371. The paper says part of the fall at large n is only less drive time: the pulses fill 60% of it at n = 64 | Itano 1990 pp. 2297 to 2299 (PDF pp. 3 to 5) | F3 |
| qz-16 | No detector counted the light from the pulses (50) | Experiment | SOURCE-VERIFIED | The 1990 paper records only the photons after the rf pulse, and estimates far fewer than one detected photon per ion per pulse. "Not recorded" fits both papers | Itano 1990 pp. 2297, 2298 (PDF pp. 3, 4); Itano 2006 section 5, PDF p. 6 | F5 wording |
| qz-17 | In some decaying systems frequent checks speed decay; it depends on the system (6, 52) | Experiment and theory | SOURCE-VERIFIED | The same system did both, set by the time between checks | Fischer 2001 abstract, p. 1, and p. 3; Itano 2006 section 7, PDF p. 6, 7 | F5 wording |
| qz-18 | Aaronson: "watched pot effect" for this freezing, Zeno for the turning basis (54) | Attribution; theorem for the twin | SOURCE-VERIFIED, PROVEN | True in section 4.3. Section 27.2 of the same notes uses "Zeno" for the freezing too | Notes p. 32 and p. 239; P1 with cos^(2n) | F5 wording |
| qz-19 | Lab text, dots, numbers (57 to 60) | Samples of the ideal model | PROVEN; tested | See Lab | Lab | F6 |
| qz-20 | Guess: "checked only once, at the end, what is the chance of 1?" | Key idea of the lab | FALSE as a question on the key idea | The answer, 100%, holds with no Zeno effect at all, and the "why" named no lab setting | Lab | F6 |

## Proofs

**P1.** One step is R_Y(a), a = pi/n. It gives 0 to cos(a/2) 0 + sin(a/2) 1, and 1 to -sin(a/2) 0 + cos(a/2) 1. So a check reads the other result with chance q = sin^2(a/2) from either state, and leaves a basis state up to a phase. All n checks read 0 with chance (1 - q)^n = cos^(2n)(pi/2n). Let p_k be the chance that check k reads 1, z_k = 1 - 2 p_k, z_0 = 1. Then p_(k+1) = p_k (1 - q) + (1 - p_k) q, so z_(k+1) = (1 - 2q) z_k = cos(a) z_k. Hence P(end at 1) = (1 - cos^n(pi/n))/2. For large n, ln cos u = -u^2/2 + O(u^4) gives cos^(2n)(pi/2n) = exp(-pi^2/4n + O(1/n^3)) and cos^n(pi/n) = exp(-pi^2/2n + O(1/n^3)); both chances are then 1 - pi^2/4n and pi^2/4n up to O(1/n^2). For the twin (no drive, basis turned by a/2 in amplitude angle each time) each check follows with chance cos^2(pi/2n), so all n follow with cos^(2n)(pi/2n), which goes to 1.

**P2.** Let m be the energy distribution of the unit state v under H, with mean e and finite variance s^2. The amplitude to stay is the integral of e^(-iE t/hbar) dm(E) = 1 - i e t/hbar - (s^2 + e^2) t^2/(2 hbar^2) + o(t^2); the remainder is o(t^2) by dominated convergence, since E^2 is integrable. Its squared size is 1 - s^2 t^2/hbar^2 + o(t^2). With n checks in a time T that put the state back, survival is (1 - s^2 T^2/(n^2 hbar^2) + o(1/n^2))^n = 1 - s^2 T^2/(n hbar^2) + o(1/n). So the losses add up to about s^2 T^2/(n hbar^2). A loss g t per step instead gives (1 - g T/n)^n, which goes to e^(-g T): the sum of the losses is g T for every n. For H = hbar Omega Y/2 on 0, s = hbar Omega/2, and with Omega T = pi the sum is pi^2/4n, as in P1. Doubling n: sin^2(pi/2n)/sin^2(pi/4n) = 4 cos^2(pi/4n), which goes to 4 (3.85 at n = 4, 3.98 at n = 10), and n q is about halved.

**P3.** Theorem 1 gives T*(t)T(t) = E for all real t. If E projects on one unit vector v, T(t) = f(t) E with abs(f(t)) = 1, so v goes to f(t) v: the same state. (For v in the domain of H, P2 gives survival going to 1 directly.)

## Lab

Old page, in Chromium, all values worked out by a separate script that steps a density matrix. All 100 slider settings: slider text, angle, flip chance, share that ends at 1, share that reads 0 at every check. One difference in 100: at 96 checks the step is exactly 1.875 degrees and the page showed 1.87 (fixed, now 1.88). 240 runs of 50 qubits (60 at each of 1, 4, 16 and 64 checks): each total is within 2 standard deviations of theory. The same comparison on the new build: no difference, and again within 2. Values typed past the range (0, -5, 101, a huge number, a word, nothing) are held at 1, 100 or the middle by the slider.

Mutation script: 102 changes, 22 not seen. After the new tests: 103 changes, 10 not seen, none of which can change a text on the page: in the percent text, the changed code prints the same at 0, 1%, 10% and 100%, with no dot to trim, and with the two sides of a minimum swapped (7); a step angle whose rounding error is exactly 1e-9 (1); the closeness test inside the Guess, where only one choice can fit (2).

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `quantum-zeno.mdx:17, 27, 39` | The reason given (small chance, then reset) also fits a steady decay, which checks do not freeze. The square was never tied to the number of checks | 7fb7598e0f41a9f860c2d8a4daf5c987ea545cf1 |
| F2 | P2 | `quantum-zeno.mdx:41 to 46` | The approximations had no "large n". Batch-03 asked for it (Z4), but it was not on the page | 0611c1af623f0968ad4d08cd1b369e501f2514f6 |
| F3 | P2 | `quantum-zeno.mdx:50` | Part of the measured fall is not the Zeno effect; the paper says so and gives 60% and 15% | ac26352fa08708bc97b1c54d8246636a4571f934 |
| F4 | P2 | `quantum-zeno.mdx:29` | Wrong cause for the speed-up, and not what the other two levels say | 8429d014778d996312a5611d3b348a663862175c |
| F5 | P3 | `quantum-zeno.mdx:6, 48, 50, 52, 54` | Hard to read myth, "shrinks", detector, time between checks, section of the notes | 0611c1af623f0968ad4d08cd1b369e501f2514f6, ac26352fa08708bc97b1c54d8246636a4571f934, f5da693f6f88058f6b980b0d2394d6530a94dd03 |
| F6 | P2 | `src/lib/sims/quantum-zeno.ts` | The Guess asked about the drive without the effect. Also a tie rounded down, one readout built in the page where no test saw it, and untested texts and input checks | 4aec142daf47936649ccf4d189e7bd9171de77e5 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. Copies are kept outside git; the same URLs return them. The first two are scans and were read as page images.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| misra-1977-zeno | https://web2.ph.utexas.edu/~gsudama/pub/1977_005.pdf | J. Math. Phys. 18, 756, author's site | `b3777e8294a2c645c52b65f46bb1f856076769c72c16adc477c425fd55d1f2a2` | p. 759 (PDF p. 4), Theorem 1, remarks 1 to 4 |
| itano-1990-zeno | https://tf.nist.gov/general/pdf/858.pdf | Phys. Rev. A 41, 2295, NIST copy | `4285937883b2a3d9d0c5e318b52c59a7c731253f0e3d6d01a96ed04cf59070e5` | pp. 2297 to 2300, Table I |
| itano-2006-zeno | https://arxiv.org/pdf/quant-ph/0612187 | v1, the only version | `2d60ca034f671aac2d90fe9af320c82a7802573141bdb28eb518fbef6951ab74` | sections 1 to 7, eqs. (1) to (6) |
| fischer-2001-zeno | https://arxiv.org/pdf/quant-ph/0104035 | v1 | `52d0fe0cbeb6f4d32cad92e772adef7dbbd79a523e0fea82d99b5148171e2350` | pp. 1 to 3 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 32 (section 4.3), p. 239 (section 27.2) |
| not in the registry | https://arxiv.org/pdf/quant-ph/0102002 | v2, Kofman and Kurizki | `384f9d30961950053f7fc46b55a958df6e8854f7459a035d59c64f6e808ace30` | p. 1, background only |

The Itano 2006 paper (sections 5 and 6) lists the objections to the 1990 test: they concern names and interpretation, not the data. The page makes no "first" claim.

## Not checked

- The proof of the Misra and Sudarshan theorem: reported as that paper's result. Papers later than 2006 that dispute the word "Zeno". Native screen readers (#587).

## Changed claims, 2026-12-25, revision 4f9821142aa5fba73aca094abfe092962612ad6d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qz-01b | For small turns, twice as many checks make 1 about four times less likely at each check, so about half as big in all; if it only halved, the total would stay about the same (kid, student) | PROVEN | P2, last lines |
| qz-01c | With n checks in a time T that put the state back, the losses add up to about (Delta H)^2 T^2/(n hbar^2); a linear loss adds up to the same total for every n (engineer) | PROVEN | P2 |
| qz-12b | The two approximations hold for large n | PROVEN | P1 |
| qz-13b | Each step multiplies z by cos(pi/n) | PROVEN | P1 |
| qz-15b | At n = 64 the pulses filled 60% of the drive time, so part of the fall is only less drive time; at n = 16 they filled 15% and the chance still fell by about 90%; the light was not recorded | SOURCE-VERIFIED | Itano 1990 p. 2299, left column, p. 2297, and Table I, p. 2298 (PDF pp. 5, 3, 4); not recorded: Itano 2006, PDF p. 6; 64 x 2.4 / 256 = 0.60, 16 x 2.4 / 256 = 0.15, observed 0.103 |
| qz-07b | In some other systems frequent checks speed change up; it depends on the system and the time between checks | SOURCE-VERIFIED | Fischer 2001 p. 1, and Figs. 3 and 4, p. 3; "depends on the details of the system": Itano 2006 section 7, PDF p. 6 |
| qz-18b | Section 4.3 of the notes uses the two names this way | SOURCE-VERIFIED | Notes p. 32 |
| qz-20b | Guess: after 64 even checks about 4% end at 1 (3.7%); with one check at the end, all | PROVEN | P1: (1 - 0.92577)/2 = 0.03712 |

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the answer said "projective", explained only for engineers (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| qz-21 | The effect is the slowing of a quantum change by frequent measurement; checked often with ideal 0 or 1 measurements, the qubit almost always reads 0 (answer) | PROVEN for this turn | P1 |
| qz-22 | These ideal checks, with no errors, leave the qubit in the state it just answered (kid) | PROVEN | The projection rule |

Lab unchanged. Script: 103 changes, 10 not seen, the same as above, with and without `batch-03-regressions.test.ts`. A second script put a mark at the end of every text piece of the sim, one at a time. 38 pieces, all seen.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| qz-23 | What turns the arrow is called the drive (kid) | Definition | The lab uses the word |

Lab unchanged. `mutall.mjs`, with `batch-03-regressions.test.ts`: 103 changes, 10 not seen. A new script then ran each unseen change for n = 1 to 100, with every possible count of qubits that end at 1, and compared all chances, texts, draws and dot places with those of the real lab. None differed. So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: qz-11 (the paper holds only the second formula; cos^(2n) is ours), qz-15b (Table I is on p. 2298; "not recorded" is in Itano 2006), qz-07b ("depends on the system" is in Itano 2006, not in Fischer), and the pages of qz-02, qz-09, qz-14, qz-15, qz-16 and qz-17. Itano 2006 prints no page numbers. In the notes of Aaronson and in Fischer the printed page is the PDF page. The papers of 1977 and 1990 are scans; their pages were read as pictures.

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The cited pages whose rows had been corrected were opened again. Small errors were planted in the lab code, one at a time, to see if its tests fail.
