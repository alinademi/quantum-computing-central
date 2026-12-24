# resource-estimators: lesson build (#233)

[Issue #233](https://github.com/alinademi/quantum-computing-central/issues/233). Writer evidence for a new lesson. Audited 2026-12-24 at commit 7a35937ed95eba8c1f14dffbc64cefc7635de092. Line numbers refer to `src/content/stops/resource-estimators.mdx` at that commit.

**Scope:** tools that turn an algorithm into qubit and time counts. **Needs:** resource-estimation. The whole bill for a task stays with resource-estimation, physical qubits per logical qubit with physical-vs-logical, factories with magic-states.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| re-01 | An estimator turns a description of a program and a machine into counts; the answer follows from counts, error rate, code, budget and design choices (description, answer, kid, myth) | Definition | SOURCE-VERIFIED | Microsoft Learn page; Harrigan pp.1, 31 | none |
| re-02 | A house estimate program, with where it breaks (kid) | Picture | PEDAGOGICAL | - | break said |
| re-03 | Microsoft Quantum resource estimator, per its page dated 17 June 2026: open source in the Quantum Development Kit; four inputs; returns designs no other beats on both qubits and time | Report | SOURCE-VERIFIED | Microsoft Learn page | named as its page names it; not run |
| re-04 | Qualtran: building blocks, gate counts by type, surface code cost models | Report | SOURCE-VERIFIED | Harrigan pp.1, 6, 31 | not run |
| re-05 | Studies differ in which gates they count (myth) | Report | SOURCE-VERIFIED | Harrigan p.6 | none |
| re-06 | Counting formulas D1, D3, D4 | Method of a preprint | SOURCE-VERIFIED | Beverland pp.29, 30; tests | called estimates of the method, not laws |
| re-07 | A third of the budget for each error part; then the total stays within the budget | Report and theorem | PROVEN (union bound, P1); the split SOURCE-VERIFIED | Beverland p.31; P1 | none |
| re-08 | Distance rule with A = 0.03; Qualtran offers that preset and A = 0.1 | Report | SOURCE-VERIFIED | Beverland p.31; Harrigan p.32; tests give Table IV distances | none |
| re-09 | Chemistry worked example: 2,740 logical qubits, 25 T gates per rotation, about 545 billion T states against the printed 544 billion; distance 33 and 17 | Calculation | PROVEN as arithmetic of the formulas | P2; tests; Beverland pp.33, 34 | none |
| re-10 | The other two examples of the preprint do not follow from its printed counts | Calculation | PROVEN | P3; Beverland pp.33, 34 | linked to resource-estimation, where the spin case is noted (#638) |
| re-11 | One data block layout adds 50% for routing, others trade space for time | Report | SOURCE-VERIFIED | Harrigan p.31 | none |
| re-12 | Lab, guess, badge Resource model | Model output | PROVEN | P2; tests | `notShown` said; mixing the Qualtran constant into this counting is our comparison, said as a preset |

## Proofs

**P1.** For events E1, E2, E3 each of chance at most eps/3, the chance of E1 or E2 or E3 is at most the sum, at most eps.

**P2.** Chemistry: 2 x 1318 + ceil(sqrt(8 x 1318)) + 1 = 2636 + 103 + 1 = 2740. k = ceil(0.53 lg(2.06e8 / (0.01/3)) + 5.3) = 25. T states = 25 x 2.06e8 + 4 x 1.35e11 + 5.53e7 = 5.452e11. Steps = 1.37e9 + 2.06e8 + 5.53e7 + 25 x 2.05e8 + 3 x 1.35e11 = 4.118e11.

**P3.** Spin (p.33): 30,100 rotations give 602,000 T states by D4, printed 2.4e6; 1,400,000 measurements give 1,440,120 steps by D3, printed 1.5e5. Factoring (p.34): 3.73e10 Toffolis give 4 x 3.73e10 = 1.49e11 T states, printed 1.49e10.

## Source errors and errata

Beverland v1: the two mismatches of P3 (spin T states and measurements, factoring Toffoli count). No second version was found on arXiv.

## Registry changes

Added microsoft-resource-estimator with the title of the page (the older row azure-estimator-docs is left for qsharp, which also uses it). The three reading picks now point at exact pages.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| beverland-2022-estimation | https://arxiv.org/pdf/2211.07629v1 | 4047190 | `61e443fac514aa7a1073b381e70da8795c7a3fb1a823b8f45bcd7186389ad5c8` | 29, 30, 31, 33, 34 |
| harrigan-2024-qualtran | https://arxiv.org/pdf/2409.04643v1 | 1391417 | `08717392bc3e41cfd256043cc4889b59ed6a2e6864f05abc3a422262f9252f21` | 1, 6, 31, 32 |
| microsoft-resource-estimator | https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation | 54878 | `e2b9591c221e5f8750f9ca6864138648e18672513da65c3321fd514d5514f179` | whole page |

**Not checked:** the two tools were not run; the Qualtran documentation site was not read; screen readers (#587).

**Join:** resource-estimation could link `/learn/resource-estimators/` in a later link batch.

## Independent review, 2026-12-24, revision f9b478944933e506c3166d766a0e23bc0fadaacc

PASS. The review is the `Review:` line for this revision on [#233](https://github.com/alinademi/quantum-computing-central/issues/233).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
