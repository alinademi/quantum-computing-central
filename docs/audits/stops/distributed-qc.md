# distributed-qc: lesson build (#286)

[Issue #286](https://github.com/alinademi/quantum-computing-central/issues/286). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5f648d047f81c6985507548260cb958fea02330e. Line numbers refer to `src/content/stops/distributed-qc.mdx` at that commit.

**Scope:** Link small quantum processors into one bigger machine with teleported gates.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dq-01 | Small processors are joined by shared pairs and ordinary messages; a teleported gate works while the data qubits stay where they are (description, answer, kid, student) | Definition | PROVEN (P1); SOURCE-VERIFIED | P1; Eisert and others pp. 1-2; Main and others p. 1 | none |
| dq-02 | Myth: a gate across the link needs a pair and messages both ways; pairs come slowly and with errors; a waiting qubit loses coherence | Definition and report | SOURCE-VERIFIED; PROVEN (P1, P2) | Eisert p. 2; Main pp. 6-7 | none |
| dq-03 | A CNOT across the link needs one shared pair and one bit each way, and an exact gate that always works needs no less | Published theorem | SOURCE-VERIFIED, reported | Eisert and others, Theorem 1, p. 2 | the proof that less will not do is theirs |
| dq-04 | The three step circuit gives the CNOT for every pair of outcomes and every input | Theorem | PROVEN (P1) | P1 | none |
| dq-05 | With exponential waits and coherence exp(-t/T): one wait leaves eta/(1+eta), a purified pair leaves p s^2/(1-(1-p) s^2) | Theorem under two stated assumptions | PROVEN (P2) | P2; test by sampled waits | both assumptions said; the decay of the first pair while the second is made is left out and said |
| dq-06 | Two pairs of fidelity F with equal noise: pass chance and kept fidelity as printed | Formula | PROVEN (test on state vectors) | test from 16 Bell state pairs | same as the built distillation lesson |
| dq-07 | Worked: 10 pairs a second and 0.1 s leave 50%; one round at F = 0.9 gives 0.93, passes 88 in 100, wait more than doubles, 23% left; at 100 pairs a second 91% and 81% | Arithmetic | PROVEN (computed) | 0.9264, 0.8756, 0.2284 s, 0.2259, 0.9091, 0.8066 | none |
| dq-08 | Cirac and others: phase estimation over processors with noisy links; shared entanglement gives a smaller total cost only for a range of processor numbers, set by purification and decay | Report of theory | SOURCE-VERIFIED | p. 1 (abstract) | none |
| dq-09 | Nickerson and others: in a simulation, a topological code memory works with 10% noisy pairs if errors inside cells are below about 0.75% | Report of simulation | SOURCE-VERIFIED, reported | pp. 1-4 | called a simulation; noise model in a few words |
| dq-10 | Humphreys and others, December 2017: 6 a second at 0.81 or 39 at 0.60, 2 m; with storage a pair at every set time, about 0.1 s, above 0.5, no runs thrown away; readout correction not stated in the main text | Experiment | SOURCE-VERIFIED | pp. 1, 2, 4 | the supplement is not in the arXiv file and was not read |
| dq-11 | Chou and others, January 2018: teleported CNOT, process fidelity 79% with encoding and decoding taken out, 68% without | Experiment | SOURCE-VERIFIED | p. 5 | none |
| dq-12 | Stephenson and others, November 2019: 94%, 182 a second, 2 m, nothing taken out for control and readout errors | Experiment | SOURCE-VERIFIED | pp. 3 (figure 3, the 2 m), 4, 9 | none |
| dq-13 | Daiss and others, March 2021: CNOT over 60 m of fiber between two laboratories, truth table 85.1%, states 76.6%, counted on detection, about 6 in 1,000; no correction stated | Experiment | SOURCE-VERIFIED | pp. 1, 3 | none |
| dq-14 | Main and others, 30 June 2024 (stamp on v1): about 2 m, teleported CZ 86.1% with preparation and readout errors taken out of the reconstruction, pairs 97.15% with imperfect tomographic measurements accounted for, at 9.7 a second, two qubit search 71% with no correction stated | Experiment | SOURCE-VERIFIED | pp. 1, 3-7 | experiments not ranked, said on the page |
| dq-15 | Lab, guess (one pair per memory time leaves half), badge Math calculation, three picks | Model output | PROVEN | tests | notShown said |

## Proofs

**P1.** Control alpha|0> + beta|1>, target |t>, pair (|00> + |11>)/sqrt2 on a and b. CNOT from the control to a gives alpha|0>(|00> + |11>) + beta|1>(|10> + |01>) over sqrt2. Reading a = m leaves alpha|0>|m> + beta|1>|1 - m> on the control and b, each m with chance 1/2; X^m on b gives alpha|00> + beta|11>. CNOT from b to the target: alpha|00>|t> + beta|11>X|t>. H on b, then reading n (chance 1/2 each) leaves alpha|0>|t> + (-1)^n beta|1>X|t>. Z^n on the control gives alpha|0>|t> + beta|1>X|t>, the CNOT. Linear in |t>, and unchanged by a further system entangled with control and target.

**P2.** W exponential with rate r: E exp(-W/T) = integral of r exp(-(r + 1/T) t) = r T / (r T + 1). Pairs from a process with independent exponential gaps: a try needs two gaps, factor s^2. The number of tries N is geometric with success p and independent of the gaps, so E exp(-total/T) = sum over N of p (1-p)^(N-1) s^(2N) = p s^2 / (1 - (1-p) s^2). Mean wait 2/(p r). Since s < 1, this is below s^2, which is below s: a purified pair always leaves less coherence in this model.

## Source errors and errata

None found.

## Registry changes

Added eisert-2000-nonlocal, chou-2018-teleported-gate, daiss-2021-nonlocal-gate and nickerson-2013-noisy-network; DOIs checked at Crossref. The two abstract page picks are now exact PDF pages; the RFC 9583 pick that is on main is kept, so there are three.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| cirac-1999-distributed | https://arxiv.org/pdf/quant-ph/9803017v2 | 149643 | `5b00414fc07540688de443348e4b30bdd78d3097928e370038a6118b9d2a9e15` | 1 |
| eisert-2000-nonlocal | https://arxiv.org/pdf/quant-ph/0005101v2 | 131683 | `7b4f9d5449c74d5fed37f451b786680de6d33bbeb2d12a0bb52f2ddcf8aea07d` | 1-2 |
| main-2025-distributed | https://arxiv.org/pdf/2407.00835v1 | 12744972 | `46ca59d87927a5dd344f9930fde9ec8c74f8d4e5a3544684cbc8fc5df3eb2123` | 1, 3-7 |
| daiss-2021-nonlocal-gate | https://arxiv.org/pdf/2103.13095v1 | 1266732 | `6a1936c267c48291e8d9cdc3e3440c578700aa3642069883e7b028004b72300e` | 1, 3 |
| stephenson-2020-network | https://arxiv.org/pdf/1911.10841v2 | 1090469 | `9d1b3e8f79a4442c02aa7eb143a9cd64f131c8ef7df90e507b103ad81ae6ec03` | 3, 4, 9 |
| nickerson-2013-noisy-network | https://arxiv.org/pdf/1211.2217v1 | 1701918 | `50fb54a8a8fbf7a19b43076abaf696475ee0a2c10ef1057a48414310e91e1b11` | 1-4 |
| humphreys-2018-deterministic | https://arxiv.org/pdf/1712.07567v2 | 5270517 | `fa07e0e3579ca2eed32df9c069cdfac5c705ce15635b844f84f3f6b96769d16e` | 1, 2, 4 |
| chou-2018-teleported-gate | https://arxiv.org/pdf/1801.05283v1 | 4800695 | `2eb733e13510d8a80d97325aecada0299ac574b110e474251e11d34e207c9f99` | 5 |

**Not checked:** dates are the stamps on the first arXiv versions, read for all five experiments; journal versions; supplements of the experiments; the simulations of Cirac and Nickerson were not rerun; screen readers (#587).

**Join:** gate-teleportation and heralded-entanglement could link `/learn/distributed-qc/`.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#286](https://github.com/alinademi/quantum-computing-central/issues/286).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
