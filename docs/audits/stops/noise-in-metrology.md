# noise-in-metrology: lesson build (#291)

[Issue #291](https://github.com/alinademi/quantum-computing-central/issues/291). Writer evidence for a new lesson. Audited 2026-12-24 at commit 8caed53ff0b271234741308fd97524401affcfd4. Line numbers refer to `src/content/stops/noise-in-metrology.mdx` at that commit. Sim `src/lib/sims/noise-in-metrology.ts`, tests `noise-in-metrology.test.ts`.

**Scope:** with independent noise such as dephasing along the signal or photon loss, entanglement gives at most a constant factor over separate probes, not 1/N; other noise and error correction can do better. **Needs:** fisher-information, noise-channels (both built). The curriculum line was narrowed in this change (it said this of all realistic noise).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| nm-01 | Description and answer (2, 3) | Summary | covered by nm-05, nm-09, nm-10 to nm-12 | those rows | none |
| nm-02 | Myth: with 90% contrast GHZ wins for 2 to 13 probes, loses from 14 (5, 6) | Arithmetic | PROVEN | proof 2 | one run, stated |
| nm-03 | Kid: dancers; fixed bonus; where the picture breaks (16-20) | Picture | covered by nm-05 | that row | break stated |
| nm-04 | Without noise 1/sqrt(N) against 1/N (26) | Known result | covered by the linked lesson | heisenberg-limit | none |
| nm-05 | No state beats separate probes by more than 1/sqrt(1-eta^2) (28, 51-77) | Theorem | PROVEN; SOURCE-VERIFIED | proof 1; Demkowicz Table I; Escher p. 5 | none |
| nm-06 | Worked numbers 0.111, 376, 0.048, 0.01, 2.3, 10 (30-37) | Arithmetic | PROVEN | proofs 1-3; test | none |
| nm-07 | Never more than sqrt(N) (77) | Theorem | PROVEN; SOURCE-VERIFIED | proof 3; Escher Eq. 14 | none |
| nm-08 | GHZ error 1/(N eta^N); wins only if N eta^(2N-2) > 1 (81) | Theorem | PROVEN | proof 2 | none |
| nm-09 | Free wait, fixed total time: separate and GHZ tie; any state gains at most sqrt(e) (85-93) | Theorem | PROVEN; SOURCE-VERIFIED | proof 4; Huelga pp. 2-3; Escher p. 5 | conditions stated |
| nm-10 | Photon loss floor, gain at most 1/sqrt(1-eta); depolarizing and spontaneous emission fall as 1/sqrt(N) (97) | Research theorem, reported | SOURCE-VERIFIED | Demkowicz pp. 4-6, Table I | fixed photon number, equal loss in both paths, stated |
| nm-11 | Noise at right angles: N^(-5/6); noise along the signal brings back 1/sqrt(N) (103) | Numerical result and argument, reported | SOURCE-VERIFIED | Chaves pp. 1, 3, 4 | numerical and theory, said so |
| nm-12 | Noise with memory: GHZ error N^(-3/4) (104) | Model calculation, reported | SOURCE-VERIFIED | Chin pp. 2-4 | short waits and slow start stated |
| nm-13 | Error correction: 1/time exactly when the signal is outside the noise span (105) | Research theorem, reported | SOURCE-VERIFIED | Zhou p. 4 Theorem 1 | assumptions stated; scaling in time, as written |
| nm-14 | Lab rows, Guess, badge, not-shown list (109-112) | Model output | PROVEN | proofs 1-3; noise-in-metrology.test.ts | the best gain is an upper limit, labelled at most |

## Proofs

**1. Phase-noise ceiling.** The page's proof. One dephased probe turned by phi has off-diagonals eta e^(+-i phi). Turning by phi0+eps (chance q) or phi0-eps (chance 1-q), cos eps = eta, gives e^(i phi0)(cos eps + i(2q-1) sin eps) and its conjugate. With q = 1/2 + eta(phi-phi0)/(2 sin eps) both match in value and first derivative at phi0. A product over N probes, with the identity on helpers, then matches too (product rule). F_Q depends only on the state and its derivative. The matched state is a fixed map of N independent coins, and a fixed map cannot add Fisher information. Each coin carries q'^2/(q(1-q)) = eta^2/sin^2(eps) = eta^2/(1-eta^2) at phi0. So F_Q <= N eta^2/(1-eta^2). Separate probes have F = N eta^2.

**2. GHZ.** A GHZ state has one off-diagonal pair; dephasing multiplies it by eta^N and the phase turns it by N phi. F = N^2 eta^(2N). Error 1/(N eta^N); gain over separate sqrt(N) eta^(N-1). At eta = 0.9, N eta^(2N-2) is above 1 from 2 to 13 (1.037 at 13) and below from 14 (0.905); it has one maximum, near N = 4.7.

**3. Finite N.** Give each probe an environment qubit in e_b, with e_0 = (cos t, sin t), e_1 = (cos t, -sin t), cos 2t = eta, S = sin 2t. Tracing it out is the dephasing. Turning the environment by exp(-i phi g X_j), any fixed g, leaves the state of probes and helpers unchanged, so their F_Q is at most that of the pure whole, which is at most 4 ||dPsi||^2. With s_j = +-1 the Z value of probe j in a branch and M their sum, that branch gives ||dPsi||^2 = M^2 (1/2 + gS)^2 + N g^2 eta^2, since <X> = s_j S. Use M^2 <= N^2 and choose g = -NS/(2(eta^2 + N S^2)). Result: F_Q <= N^2 eta^2/(eta^2 + N(1-eta^2)). It implies both F_Q <= N eta^2/(1-eta^2) and F_Q <= N^2 eta^2, so the gain is at most min(sqrt(N), 1/sqrt(1-eta^2)). Same as Escher Eq. 14 with eta = e^(-gamma t).

**4. Free wait.** eta = e^(-gamma t), F_omega = t^2 F_phi, total time T in T/t unentangled rounds. Separate: N T t e^(-2 gamma t), largest at t = 1/(2 gamma): NT/(2 gamma e). GHZ: N^2 T t e^(-2N gamma t), largest at t = 1/(2N gamma): the same. Any state: per round at most N t^2/(e^(2 gamma t)-1) <= N t/(2 gamma), total NT/(2 gamma). The ratio of the errors is at most sqrt(e).

The tests build 1 to 3 probes from gates and check the two error formulas, the two-turn model, and the ceiling of proof 3 against the quantum Fisher information of random states.

## Not used

- Derivations for photon loss and depolarizing noise; spin squeezing; the LIGO example (ligo has it); shared noise (heisenberg-limit has it); several parameters.
- The page quotes the tighter finite-N formula once; the lab uses the simpler upper limit min(sqrt(N), 1/sqrt(1-eta^2)) and says at most.

## Source errors and errata

Huelga's arXiv title has a typo (Stardards), already noted in the registry. No errata search was run.

## Source manifest

Fetched on 2026-12-24 from arXiv at the pinned version, generic client name, no cookies, logged out. Bodies kept outside Git; nothing is copied. The preprints were read, not the journal texts.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| demkowicz-2012-elusive | https://arxiv.org/pdf/1201.3940v2 | 939314 | `9f47df8ddc66e6616d9c3f2209ac7bbacf642131aabc3ecf74f32db622214980` | title, three authors, arXiv 1201.3940v2 | PDF pp. 4-6 (channels, Table I, fixed and mean photon number) |
| escher-2011-noisy | https://arxiv.org/pdf/1201.1693v1 | 202773 | `b20be5c83688db98f5a0c62ff5a2c58e8445f5b361c5660fa40c448cbf40bf4b` | title, authors, arXiv 1201.1693v1 | PDF pp. 4-5 (Eq. 12, atomic dephasing, Eq. 14) |
| huelga-1997-frequency | https://arxiv.org/pdf/quant-ph/9707014v1 | 232982 | `7dafa5e8a69f2703c7d0306c309f0538a83107bfb80100e21bc3d7048cdfe4bd` | title, authors, quant-ph/9707014v1 | PDF pp. 1-4 |
| chaves-2013-transverse | https://arxiv.org/pdf/1212.3286v2 | 4681560 | `a46f324fdb70f34a39812e53de6ae5705f9790da8cb76dc56ddf88ec4950d744` | title, five authors, arXiv 1212.3286v2 | PDF pp. 1-4 |
| chin-2012-nonmarkovian | https://arxiv.org/pdf/1103.1219v1 | 305235 | `78b71b07985285219dc123db9ed504fdc86e949be72595ca14583a7ee5c9ab39` | title, three authors, arXiv 1103.1219v1 | PDF pp. 1-4 |
| zhou-2018-qec-metrology | https://arxiv.org/pdf/1706.02445v2 | 2302598 | `6f8c528029a5608d83ae117462c9eb3533c4fa3117daed8bff3283e1c314f8eb` | title, authors, arXiv 1706.02445v2 | PDF pp. 1-4 (setting, Theorem 1) |
| pezze-2018-metrology | https://arxiv.org/pdf/1609.01609v3 | 10565699 | `1952288bfbf89813c794feccfe21882db7a24df84144007ea5b51f0baa4ce93c` | title, authors, arXiv 1609.01609v3 | Section VII.A, the reading pick |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#291](https://github.com/alinademi/quantum-computing-central/issues/291).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
