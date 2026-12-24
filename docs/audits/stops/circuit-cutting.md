# circuit-cutting: lesson build (#235)

[Issue #235](https://github.com/alinademi/quantum-computing-central/issues/235). Writer evidence for a new lesson. Audited 2026-12-24 at commit bb4869c7994ed0d767582ed668d5ebd7490edd63. Line numbers refer to `src/content/stops/circuit-cutting.mdx` at that commit.

**Scope:** split a big circuit into small pieces, run them apart, then stitch results at a sampling cost. **Needs:** transpilation, simulators. The same weighted sampling used against noise stays with pec and error-mitigation.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cc-01 | A gate or wire joining two parts is replaced by several circuits run apart; weighted averages give the same average; more runs, growing exponentially with cuts under this method (description, answer, kid) | Definition and theorem | PROVEN for gates and wires by P1, P3; cost P2 | Mitarai p.1; Peng p.1 | exponential is said of this method only |
| cc-02 | Two friends in separate rooms, with where it breaks (kid) | Picture | PEDAGOGICAL | - | break said |
| cc-03 | exp(i theta ZZ) is six local choices with weights cos^2, sin^2 and four of size |cos sin|; theta = pi/4 is a controlled-Z up to single-qubit gates | Theorem | PROVEN | P1; test on every Pauli pair; Mitarai Lemma 1 p.3 | none |
| cc-04 | Sampling: draw by weight, record plus or minus kappa; N >= 2 kappa^2 ln(2/delta) / eps^2 suffices; kappa = 1 + 2 |sin 2theta|; kappa^k for k gates cut one by one | Theorem | PROVEN | P2; tests | sufficient, not necessary, said |
| cc-05 | Worked: 2,952 shots uncut, 26,560 with one cut, about 2.2 million with three; myth: 9^10, about 3.5 billion | Arithmetic on the bound | PROVEN | P2; tests | said as the guaranteed count |
| cc-06 | Wire cut identity, eight terms of size 1/2, kappa = 4 | Theorem | PROVEN | P3; test | none |
| cc-07 | Peng and others simulate clustered circuits with time growing as 2^(4K) | Report | SOURCE-VERIFIED | Peng Theorem 1, p.3 | none |
| cc-08 | Lowest kappa within the weighted-sampling method: one gate CNOT 3, exp(-i phi ZZ/2) 1 + 2|sin phi|, messages do not help; n CNOTs together with messages and helper qubits 2^(n+1) - 1; n parallel wires 4^n without and 2^(n+1) - 1 with messages | Report | SOURCE-VERIFIED | Piveteau and Sutter Cor. 4.4 p.10, p.3, Theorem 5.1 p.12; Brenner and others Prop. 4.1 p.11, Prop. 4.2 p.12 | the method and the gate count are said |
| cc-09 | Experiment: 127-qubit processor, 103-node graph state, four cut CZ gates; summed stabilizer error 44.3, 13.1, 8.9, 7.0; cost factors 49 and 81, gates cut two at a time; readout correction in all runs, more for the delay with messages | Experiment report | SOURCE-VERIFIED | Carrera Vazquez and others p.3 (Table I, page image), p.10 | no device error rate was found in the paper; no comparison word is used |
| cc-10 | Lab, guess, badge Sampled from ideal model | Model output | PROVEN | P1, P2; tests compare with the two-qubit state vector | `notShown` said; one shot draws the product of the outcomes of the two sides, which has the same distribution as drawing each |

## Proofs

**P1.** On |s1 s2><t1 t2|, with s and t the Z values, every operation in the identity only multiplies by a number: identity 1; S(Z x Z) s1 s2 t1 t2; the signed measurement (s + t)/2; sum over b of b S(R_b) equals sum of b exp(i b pi (s - t)/4) = 2i sin(pi (s - t)/4) = i (s - t), since s - t is 0 or +-2. The bracket is (i/2)[(s1+t1)(s2-t2) + (s1-t1)(s2+t2)] = i (s1 s2 - t1 t2) = i (p - q). So the right side is cos^2 + pq sin^2 + i (p - q) cos sin = (cos + i p sin)(cos - i q sin), which is exp(i theta p) exp(-i theta q), the left side.

**P2.** X = kappa sign(a_i) o with i drawn with chance |a_i|/kappa: E[X] = sum_i |a_i|/kappa kappa sign(a_i) E_i = sum a_i E_i, and |X| <= kappa. Hoeffding: P(|mean - E| >= eps) <= 2 exp(-N eps^2 / (2 kappa^2)), at most delta when N >= 2 kappa^2 ln(2/delta)/eps^2. For cuts made one by one the weights of a circuit multiply, so the sum of sizes is the product.

**P3.** The Paulis are an orthogonal basis with tr(PQ) = 2 delta, so rho = (1/2) sum_P tr(P rho) P. Each P other than I is |+><+| - |-><-| in its eigenbasis, and I = |0><0| + |1><1|. Measuring on one side gives tr(P rho) and preparing on the other gives P: eight terms, each of size 1/2.

## Source errors and errata

None found in the parts read. No erratum was searched for.

## Registry changes

Added brenner-2025-wire, piveteau-2024-knitting and vazquez-2024-cutting; DOIs checked at Crossref. The three reading picks are now exact pages; the course page and the abstract-page link to Peng and others are no longer picks.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| mitarai-2021-cutting | https://arxiv.org/pdf/1909.07534v2 | 570668 | `2b1ef3abd5d60ea1838b96653378bb7d35856912cdf7e8b7ed6e218181472d9c` | 1, 3 |
| peng-2020-cutting | https://arxiv.org/pdf/1904.00102v2 | 728962 | `a8aafb35e8bbe3ea8bd3ad969204ee817a1e14114f30e1aed31e1723ee822466` | 1, 3 |
| piveteau-2024-knitting | https://arxiv.org/pdf/2205.00016v2 | 344293 | `0c50ff4da5dbf9b0340f1947c2d8241964a9a116aa1d4be2a03a7d0f7d356e8c` | 3, 10, 12 |
| brenner-2025-wire | https://arxiv.org/pdf/2302.03366v1 | 285366 | `9193ad42241bde82b76c4629977792cb5ddaa187f40a939594541ba55372c729` | 11, 12 |
| vazquez-2024-cutting | https://arxiv.org/pdf/2402.17833v2 | 2665926 | `e2abf6a758c2e20c6140404d01a54c5c1e060fda7b6f9e2aad266e0a2706b20b` | 1, 2, 3, 10 |

**Not checked:** journal versions; the appendices of the three theory papers beyond the pages named; any device; screen readers (#587).

**Join:** simulators or transpilation could link `/learn/circuit-cutting/` in a later link batch.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#235](https://github.com/alinademi/quantum-computing-central/issues/235).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
