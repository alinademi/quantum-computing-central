# modularity: lesson build (#294)

[Issue #294](https://github.com/alinademi/quantum-computing-central/issues/294). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2507808b439a0ac23bef2a30b4cb72d0cc439274. Line numbers refer to `src/content/stops/modularity.mdx` at that commit.

**Scope:** Linking chips or traps with couplers or photons; Oxford ran a two-module distributed algorithm in 2025.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| mo-01 | Modules are smaller chips or traps joined by short couplers, cold cables or light; why split: wires, fridge room, yield (lines 2-3, 16-20, 30-36) | Definition and report | SOURCE-VERIFIED | Bravyi v2 pp. 9-10; wiring and heat are in the scaling lesson; rows mo-07 to mo-11 | none |
| mo-02 | A link must fail rarely enough and make pairs fast enough; links can be slower or noisier and take space and qubits (lines 5-6, 22-24, 38, 44) | Framing | REPORTED | Bravyi v2 p. 10; rows mo-03 to mo-05 | how much is enough is said to depend on the program |
| mo-03 | Chip cost: N/p^(N/k) against N/p^N; 1,000 qubits at 99.9%: 2,720 against 1,105, factor 2.46; flawless 37% and 90% (lines 42, 50-58) | Theorem in a model; arithmetic | PROVEN (P1); tests | P1; test | assumptions listed on the page, and that the last one favors splitting |
| mo-04 | All m uses succeed with chance (1-e)^m; e <= 1-(1-d)^(1/m), near d/m; m=1,000, d=0.1: about 0.0105% (lines 60-66) | Theorem in a model | PROVEN (P2); tests | P2; test | said to be too strict with error correction |
| mo-05 | Ramette: simulation, noise model, threshold with about 10% seam error and about 1% elsewhere; a seam qubit uses a single Bell pair per code cycle (line 66) | Simulation, reported | SOURCE-VERIFIED | Ramette v1 pp. 1, 4 | said to be a simulation in their noise model |
| mo-06 | Average rate s/tau; example 25 pairs per microsecond; average not enough when pairs are random and gates wait (line 68) | Arithmetic | PROVEN (P3) | P3 | numbers said to be an example |
| mo-07 | February 2021, four separate chips: iSWAP up to 99.1%, CZ up to 98.3%, randomized benchmarking; August 2023: CZ 99.13% across chips (lines 72-73) | Experiment | SOURCE-VERIFIED | Gold v2 pp. 1, 4; Field v2 pp. 1, 6; separate chips: Gold p. 1, Field p. 1; dates from the v1 stamps, numbers also in v1 | none |
| mo-08 | August 2020: two fridges 5 m apart, superconducting waveguide, process fidelity 75.3% without and 79.5% with readout correction (line 74) | Experiment | SOURCE-VERIFIED | Magnard v1 pp. 1, 4; two dilution refrigerators: p. 1 | none |
| mo-09 | February 2023: five modules, 0.25 m aluminum cables, Bell 98.9% and state transfer process fidelity 99.1%, readout corrected (line 75) | Experiment | SOURCE-VERIFIED | Niu v1 pp. 2, 4, 24; five modules: pp. 1, 2 | none |
| mo-10 | November 2019 Stephenson: 2 m, 0.94, 182 a second, nothing taken out; August 2022 Krutyanskiy: 230 m, 520 m fiber, up to 88.2%, about 3 a minute, no readout correction reported (lines 76-77) | Experiment | SOURCE-VERIFIED | Stephenson v2 pp. 4, 9 (same wording as distributed-qc); Krutyanskiy v1 pp. 1, 3; separate traps in two vacuum systems 2 m apart: Stephenson pp. 1, 2; separate buildings: Krutyanskiy p. 2; the whole text searched for readout correction | none |
| mo-11 | April 2024 O Reilly: both ions in one trap, joined through their light, so not a link between modules; 250 a second with a helper ion; fidelity at least 93.7% (preparation and measurement corrected) measured without it at 79 a second. June 2024 Saha: separate vacuum chambers a few meters apart, 97.0%, 0.35 a second, not corrected (lines 78-79) | Experiment | SOURCE-VERIFIED | O Reilly v3 pp. 1-4 (same trap: p. 1 abstract and setup, p. 2 caption of Figure 1); Saha v1 pp. 1, 3, 7 (separate chambers: p. 1) | the fidelity and the fast rate come from different runs, said on the page; an earlier draft wrongly said two chambers, corrected after review |
| mo-12 | June 2024 (published 2025) Oxford: small algorithm across two ion modules joined by light (lines 22, 40) | Experiment | SOURCE-VERIFIED | Main and others v1 p. 1 (two modules) | details left to distributed-qc |
| mo-13 | August 2012 Monroe design; September 2022 review with IBM authors: plan for superconducting modules (line 81) | Design and plan | SOURCE-VERIFIED, reported | Monroe v2 p. 1; Bravyi v2 p. 10; dates from v1 stamps | called a plan; nothing said about whether it came true |
| mo-14 | Lab, guess (about 2.5 times), badge Resource model (lines 87-90) | Model output | PROVEN; tests | tests | none |

## Proofs

**P1.** Each qubit is good with chance p, on its own; one bad qubit spoils its chip. A chip of n qubits is good with chance p^n. The number made until one is good is geometric with mean 1/p^n. k good chips of n = N/k qubits need k/p^n chips on average, with area k n / p^n = N / p^(N/k) in qubits. For N = 1,000, p = 0.999: 1000/0.999^1000 = 2719.6 and 1000/0.999^100 = 1105.2; the ratio is 0.999^-900 = 2.461.

**P2.** m independent uses, each failing with chance e: all succeed with chance (1-e)^m. (1-e)^m >= 1-d holds exactly when 1-e >= (1-d)^(1/m), that is e <= 1-(1-d)^(1/m). As d goes to 0 this is d/m to first order. For m = 1,000, d = 0.1: 1.0536e-4.

**P3.** A round of length tau that needs s pairs, repeated R times, needs R s pairs in time R tau, so the average rate is at least s/tau.

## Source errors and errata

None found.

## Registry changes

Added gold-2021-separate-dies, magnard-2020-cryo-link, niu-2023-interconnects, krutyanskiy-2023-230m, oreilly-2024-cooled, saha-2025-time-bin, ramette-2024-noisy-links (DOIs checked at Crossref). The three modularity picks now point at exact PDF pages; the Main pick is replaced by Ramette.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| gold-2021-separate-dies | https://arxiv.org/pdf/2102.13293v2 | 2978416 | `a5b6cb4e92452a95d5632580c6f25eb028b99b9b4eb340e703882e43afa9a3cb` | 1, 4 |
| field-2024-modular | https://arxiv.org/pdf/2308.09240v2 | 7779723 | `162cc557070603ff420245413e6f275a3badd438a6e504e2d26bc4046c0b342a` | 1, 6 |
| magnard-2020-cryo-link | https://arxiv.org/pdf/2008.01642v1 | 6115162 | `d426f5066a2d8de1d2c8cd5d777866bf879dd0a1fbe29e31cd23631220f538bb` | 1-4 |
| niu-2023-interconnects | https://arxiv.org/pdf/2302.02751v1 | 18204069 | `d4d6dfffabdb7bc08619b2d8915e4438348f224483b8261a0a7f960c0e8dd839` | 2, 4, 24 |
| stephenson-2020-network | https://arxiv.org/pdf/1911.10841v2 | 1090469 | `9d1b3e8f79a4442c02aa7eb143a9cd64f131c8ef7df90e507b103ad81ae6ec03` | 4, 9 |
| krutyanskiy-2023-230m | https://arxiv.org/pdf/2208.14907v1 | 3080323 | `26983516fdaa3dec780417200c61fdbc71b57368ffbfe55a7255a57c54139bcf` | 1-5 |
| oreilly-2024-cooled | https://arxiv.org/pdf/2404.16167v3 | 998841 | `7044c0b4180c2c5f6b05b7ffa94ed5fa726876c7b8831b1f57b4e2b5fc8405cb` | 1-5 |
| saha-2025-time-bin | https://arxiv.org/pdf/2406.01761v1 | 1049630 | `c681163b64e12fbed83255a05d14552388e08d9e46ffce7cba862e4c8a78e4da` | 1, 3, 7 |
| main-2025-distributed | https://arxiv.org/pdf/2407.00835v1 | 12744972 | `46ca59d87927a5dd344f9930fde9ec8c74f8d4e5a3544684cbc8fc5df3eb2123` | 1 |
| ramette-2024-noisy-links | https://arxiv.org/pdf/2302.01296v1 | 3017735 | `c77780beb8d2a297ccb13ae730ef590bffe959a5ed58f80e7da949da8bd21650` | 1, 4 |
| monroe-2014-modular | https://arxiv.org/pdf/1208.0391v2 | 1794359 | `150a25acbf7e643fceea7287eba2e1aee6800b814606992d7159a11aaec10c8d` | 1 |
| bravyi-2022-future | https://arxiv.org/pdf/2209.06841v2 | 28094915 | `81d0594675b40693de5f33cdb832d52185a6279e10ea685b8d1cd3c001ca7a55` | 9, 10 |

**Not checked:** journal versions; no experiment was repeated; company plans other than the 2022 review; screen readers (#587).

**Join:** distributed-qc (#286) is not on this base, so the page links the Oxford paper and gate-teleportation; link `/learn/distributed-qc/` once it is on main. scaling could link `/learn/modularity/` at its plan paragraph.

## Independent review, 2026-12-24, revision d7efe3dad51b04f0feb0dff99a6b66e7d5f3e10b

PASS. The review is the `Review:` line for this revision on [#294](https://github.com/alinademi/quantum-computing-central/issues/294).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
