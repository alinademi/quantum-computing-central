# distributed-sensing: lesson build (#256)

[Issue #256](https://github.com/alinademi/quantum-algos/issues/256). Writer evidence for a new lesson. Audited 2026-12-24 at commit ba9cdf29cc009045b48f36b948324f250b399597. Line numbers refer to `src/content/stops/distributed-sensing.mdx` at that commit. Sim `src/lib/sims/distributed-sensing.ts`, tests `distributed-sensing.test.ts`.

**Scope:** sensors at many sites measuring one global number, the average; what entanglement between sites adds beyond averaging; noise; what was tested. Shot noise, the 1/N limit, noise thresholds, GHZ states and squeezing belong to their own lessons and are linked. No clocks.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ds-01 | Description and answer: averaging helps; entanglement across sites can add a gain for a combined number, not for each site's own, and noise can erase it (2, 3) | Summary | covered by ds-02 to ds-08 | those rows | none |
| ds-02 | Myth: correlations between sites do not improve per-site numbers; they can help a linear function (5, 6, 65) | Theorem, reported | SOURCE-VERIFIED | Proctor and others pp. 1, 9, 10 | one parameter per sensor; with several per sensor the paper allows a small constant gain, not stated here |
| ds-03 | Kid picture: averaging helps; a shared link helps the average only; a disturbed link can do worse (16-22) | Picture | covered by ds-05 to ds-08 | those rows | breaks stated |
| ds-04 | Same number of probes and one round in all three strategies (30, 43, 77) | Model choice | stated | proof 1 | without it the comparison means nothing |
| ds-05 | Four lone probes give variance 1/4, error 1 to 0.5 rad; one GHZ state over four gives 1/16, 0.25 rad (32, 33) | Derived | PROVEN | proofs 1; tests | ideal, best point of the fringe |
| ds-06 | At share 0.9: 0.38 against 0.56 rad; at 0.7: 1.04 against 0.71 (35) | Derived | PROVEN | proof 1; tests | phase noise only |
| ds-07 | Three variances; without noise the factors 1/N, 1/M, 1/N come from averaging, entanglement inside a site, between sites (47-63) | Derived | PROVEN | proof 1; test against a density matrix up to six qubits | best point of a fringe, phases roughly known |
| ds-08 | With noise and M = 1, across sites beats none only above N^(-1/(2(N-1))) (63) | Derived | PROVEN | proof 2; also on the heisenberg-limit lesson | not derived again in the text |
| ds-09 | A lost probe of a shared GHZ state leaves that run without a phase (67) | Derived | PROVEN | proof 3 | GHZ only |
| ds-10 | Continuous-variable version: ideal error 1/M against 1/sqrt M; with loss the scaling breaks at many sites (67) | Survey | SOURCE-VERIFIED | Zhang and Zhuang pp. 4, 8 | their resource counting, linked |
| ds-11 | 2019: four nodes, smallest shift of the average resolvable in one shot (signal equal to noise) 0.099 +/- 0.003 against 0.118 +/- 0.002 rad at the same photons per sample; coherent light worse (71) | Experiment, reported | SOURCE-VERIFIED | Guo and others pp. 1, 2, 4 | small changes around a known phase; journal text not read |
| ds-12 | 2020: three sites, 2.7, 1.56, 1.43 dB below the no-entanglement limit; post-selected (72) | Experiment, reported | SOURCE-VERIFIED | Liu and others pp. 3, 4 | lost photons not counted, said so |
| ds-13 | 2021: 240 m of fiber, weighted difference of two phases, 0.916 dB below the limit for the same photons, no post-selection (73) | Experiment, reported | SOURCE-VERIFIED | Zhao and others pp. 1, 2, 4, 6 | journal text not read |
| ds-14 | Lab rows, Guess, badge, not-shown list (77-79) | Model output | PROVEN (numerical) | proof 1; tests | standard errors at the best point of the fringe |

## Proofs

**1. Three variances.** A qubit with phase phi that keeps a share eta of its off-diagonal term has X reading +/-1 with mean eta cos(phi). Error propagation gives variance (1 - eta^2 cos^2 phi) / (eta^2 sin^2 phi), smallest, 1/eta^2, at phi = pi/2. None: NM such probes, M at each site. Each site's phase is known to variance 1/(M eta^2), and the average of N independent estimates has variance 1/(N M eta^2). Per site: a GHZ state of M qubits has phase M phi and keeps eta^M (each qubit multiplies the one off-diagonal term by eta), so the product of its X readings has mean eta^M cos(M phi) and phi has variance 1/(M^2 eta^(2M)); averaging N sites gives 1/(N M^2 eta^(2M)). Across: one GHZ state of NM qubits has phase M sum(phi_k) = NM times the average and keeps eta^(NM), so the average has variance 1/((NM)^2 eta^(2NM)). The test builds the whole density matrix for unequal site phases and agrees.

**2. Threshold, M = 1.** 1/(N^2 eta^(2N)) < 1/(N eta^2) exactly when eta^(2(N-1)) > 1/N.

**3. Loss.** Tracing out one qubit of (|0...0> + e^(i phase)|1...1>)/sqrt 2 leaves a mixture of |0...0> and |1...1> with weight 1/2 each, which does not depend on the phase.

## Not used

- Malia and others, a mode-entangled network of spin-squeezed atomic states (arXiv:2205.06382v1, Nature 2022): left out because its claimed gain is disputed. McGuinness, "Matters Arising" (arXiv:2302.00733v2), argues against the claim. The authors' reply was not looked for or read, so the dispute is not settled here.
- Eldredge and others (arXiv:1607.04646v3) and Ge and others (arXiv:1707.06655v1): theory of optimal protocols for linear functions; no claim rests on them.

## What goes out of date

The experiment list.

## Source errors and errata

None noticed. No errata search was run. Journal texts were not read; arXiv versions were.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| proctor-2018-networked | https://arxiv.org/pdf/1702.04271v1 | arXiv v1 | 1259555 | `e43f4bfefb629e8af34daf90e24fa5533f87a18fa7eb6a0a817c383253daabd0` | title and authors on p. 1 | PDF pp. 1, 2, 9, 10 |
| zhang-2021-distributed | https://arxiv.org/pdf/2010.14744v2 | arXiv v2 | 15836576 | `0d60a8bc697ba5aa916acceeb8b614098459e7b22ae89934eed8ecd3ba3eb4d5` | title and authors on p. 1 | PDF pp. 4, 8 |
| guo-2019-distributed | https://arxiv.org/pdf/1905.09408v2 | arXiv v2 | 8867091 | `f0845ed18fb5cb7e66502ceed88e6f81155d8091b81a14f061470d2afdf62df9` | title and authors on p. 1 | PDF pp. 1, 2, 4 |
| liu-2020-distributed | https://arxiv.org/pdf/2102.11679v1 | arXiv v1 | 4489645 | `32933778f5c55a4fcf98f7527083f4c503c21dbc705eff76930fb39e4386484c` | title and authors on p. 1 | PDF pp. 1, 3, 4, 11 |
| zhao-2021-field | https://arxiv.org/pdf/2011.02807v1 | arXiv v1 | 5801669 | `5a4c7bb9e40ed10f33957090e977fa9963df1eb090e55a53591468c915b1ac05` | title and authors on p. 1 | PDF pp. 1-4, 6 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#256](https://github.com/alinademi/quantum-algos/issues/256).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
