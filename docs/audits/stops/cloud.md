# cloud: lesson build (#164)

[Issue #164](https://github.com/alinademi/quantum-algos/issues/164). Writer evidence for a new lesson. Audited 2026-12-24 at commit 84985436f4e76f1c53039e54264bc89b07e18d62. Line numbers refer to `src/content/stops/cloud.mdx` at that commit. Sim `src/lib/sims/cloud.ts`, tests `cloud.test.ts`.

**Scope** (curriculum line changed on this branch, coordinator-approved): Bristol 2013 and IBM 4 May 2016; AWS and Microsoft offer several makers' machines; what you get back and what you cannot see. **Needs:** circuits (built).

**Model:** one Bell circuit printed by three ordinary programs: ideal chances, a made-up bit-flip rule, a coin. No device data.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cl-01 | You send a circuit, it waits, runs many times, returns results (3, 18, 30-36, 52) | Description | SOURCE-VERIFIED | Braket how-it-works, result types, task-when | none |
| cl-02 | The circuit is translated into the chip's gates and wiring (33) | Description | SOURCE-VERIFIED | IBM transpiler stages | none |
| cl-03 | Bristol announced on 6 September 2013, open from 20 September, "the world's first open-access system" (20, 38) | Historical, their claim | SOURCE-VERIFIED | Bristol release | The page says announced; it does not say how long it ran |
| cl-04 | Devitt: the first case was Bristol, two-qubit optical chip (38) | Historical, author's claim | SOURCE-VERIFIED | Devitt, PDF p. 1 | none |
| cl-05 | IBM's words "for the first time ever"; five superconducting qubits; 4 May 2016 (20, 38) | Historical, maker's claim | SOURCE-VERIFIED | IBM release | No verdict between the two claims on the page |
| cl-06 | Amazon Braket and Azure Quantum offer several makers; IBM its own (20, 40) | Service fact, dated | SOURCE-VERIFIED | Braket devices, Azure providers, IBM QPU information | none |
| cl-07 | Results carry the chip's errors (3, 42) | Fact | SOURCE-VERIFIED | IBM QPU information (error rates); nisq audit | none |
| cl-08 | Worked example: about 500/500 ideal; with a 5% flip per bit, 01 or 10 is 9.5% (44) | Calculation | PROVEN | P2; tests | Rule is made up, as the page says |
| cl-09 | Counts alone do not prove a chip ran a circuit that an ordinary computer can simulate (3, 22, 46, 67) | Statement | PROVEN | P1; tests | Bigger circuits left to verification |
| cl-10 | A Braket task holds circuit, measurements, shots; a result type returns counts (52) | Service fact, dated | SOURCE-VERIFIED | Braket how-it-works, result types | none |
| cl-11 | p(x) = abs(<x\|U\|0..0>)^2 for an ideal machine; std of the fraction (54) | Math | PROVEN | P3 | none |
| cl-12 | Braket order and device status; IBM fair share gives no guaranteed time (56) | Service fact, dated | SOURCE-VERIFIED | Braket task-when; IBM fair-share | none |
| cl-13 | Shot caps: Aquila 1,000, Garnet and Emerald 20,000; Aquila is analog (58) | Service fact, dated | SOURCE-VERIFIED | Braket quotas, devices | none |
| cl-14 | The two maker lists (62-63) | Service fact, dated | SOURCE-VERIFIED | Braket devices; Azure providers | Examples, not complete |
| cl-15 | IBM publishes lifetimes and error rates from periodic benchmarking (65) | Service fact, dated | SOURCE-VERIFIED | IBM QPU information | Maker's measurements, as the page says |
| cl-16 | Myth: a rented chip is not faster for a small circuit (5-6) | Statement | PROVEN | P4 | Limited to small circuits |
| cl-17 | Lab rows, badges, not-shown list, Guess (71-73) | Model output | PROVEN | P1, P2; tests | none |
| cl-18 | Kid picture and its break (16, 22, 24) | Picture | PROVEN | P1, P3: outcomes of one state vary by the Born rule | none |

## Proofs

**P1.** Let U be a circuit on n qubits that an ordinary computer can simulate. It computes the 2^n amplitudes by matrix products and draws x with probability p(x) = abs(<x|U|0..0>)^2. Independent draws from p have the same joint distribution as independent ideal runs (up to rounding and the pseudo-random generator). Any test is a function of the counts, so its chance of saying "chip" is the same for both. So counts alone cannot tell them apart. With noise, matching counts do not help either: a program can draw from any distribution it can compute, so agreement with a chip does not show a chip was used.

**P2.** Bell state (|00> + |11>)/sqrt 2, so 00 and 11 with 1/2 each. Flip each read bit with chance e on its own: 01 or 10 results when exactly one of the two bits flips, chance 2e(1-e). At e = 0.05 this is 0.095.

**P3.** The Born rule gives p(x). The number of x among N independent runs is binomial, variance N p (1-p), so the fraction has standard deviation sqrt(p(1-p)/N). At p = 1/2, N = 100 it is 0.05.

**P4.** A circuit on a few qubits needs 2^n complex numbers and one small matrix step per gate, done on a laptop in far less than the time of one network request. There is no queue and no hardware noise; only floating-point rounding. Renting a chip therefore gives no speed there. Nothing is claimed for large n.

## What goes out of date

Every service fact: makers listed, shot caps, queue rules, what is published. All dated 2026-12-24 or by the page's own date.

## Source errors and errata

- IBM's "for the first time ever" and Bristol's earlier "world's first" conflict. The page quotes both and gives no verdict.
- Errata search: not applicable to release notes and vendor pages. Crossref `filter=updates:` not run for Devitt.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied (vendor and publisher copyright).

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bristol-2013-qcloud | https://www.bristol.ac.uk/news/2013/9720.html | release of 6 September 2013 | 77535 | `8fbf233dd6a28c89e7239a51c12019011258c906e15314a4cfdbb6404d5d4bc5` | University news page, title and date | Whole release |
| ibm-2016-cloud | https://uk.newsroom.ibm.com/2016-May-04-IBM-Makes-Quantum-Computing-Available-on-IBM-Cloud-to-Accelerate-Innovation | release of 4 May 2016 | 52439 | `d389f70075c6d41758057fafaa37a477ac747631cea6430f1688d6cfa08d0ecb` | IBM's newsroom, title and date | Opening; five-qubit paragraph |
| devitt-2016-cloud | https://arxiv.org/pdf/1605.05709v4 | arXiv v4 | 10128591 | `33566c24bed59243eb84fe25ae4ba5a5eef004aac830e49cc536624675c48e36` | Title and author in the body; DOI record, Crossref | Section I, PDF p. 1 |
| aws-braket-how | https://docs.aws.amazon.com/braket/latest/developerguide/braket-how-it-works.html | as served | 16582 | `dfb832145e81ffe5ae09ee837c1d996300bae405f790941a948d674307efe4a1` | AWS developer guide | Quantum task paragraph |
| aws-braket-results | https://docs.aws.amazon.com/braket/latest/developerguide/braket-result-types.html | as served | 37453 | `6ecd41243b24535493556e3ba132c121700208a40c8b6059ebb42996324da834` | AWS developer guide | Sample result type |
| aws-braket-queue | https://docs.aws.amazon.com/braket/latest/developerguide/braket-task-when.html | as served | 21907 | `177bb59e05ec65f819ab427aaa7b6e7154a5c4964e100da391f955539ae6db9c` | AWS developer guide | Opening; device status table |
| aws-braket-devices | https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html | as served | 34848 | `a5caf31fe37776431b5ec5b70c27e61fd3f4a15f9a6e0fa052dc52ebb6b8b904` | AWS developer guide | Provider sentence and device table |
| aws-braket-quotas | https://docs.aws.amazon.com/braket/latest/developerguide/braket-quotas.html | as served | 125550 | `128cc99ab3d1a988792730a481e43c9098457ea5551b05231bfa6b9563c82e69` | AWS developer guide | Shots per task, by device |
| azure-quantum-providers | https://learn.microsoft.com/en-us/azure/quantum/qc-target-list | page dated 23 April 2026 | 54437 | `a3aea14ef712ed8a3e192fea7d61b36de737a53e3257ea4c8469212361e112f5` | Microsoft Learn | Provider table |
| ibm-fair-share | https://quantum.cloud.ibm.com/docs/en/guides/fair-share-scheduler | as served | 312367 | `644725dc8ee7fdcefba57776633ef23431039bda348c3aaac7efeb006e978dcd` | IBM Quantum documentation | Opening paragraphs |
| ibm-qpu-information | https://quantum.cloud.ibm.com/docs/en/guides/qpu-information | as served | 733274 | `193f7af952b1ccdd10f091356ab13f575aa2be658b626da7457c8956f084a3cc` | IBM Quantum documentation | Dynamic backend information |
| transpiler stages page (already registered) | https://quantum.cloud.ibm.com/docs/en/guides/transpiler-stages | as served | 520975 | `aac97001bf106baf8a6dde82b4dbe643f1058ce165321e7967914bafb999cf94` | IBM Quantum documentation | Layout and routing stages |

## Independent review, 2026-12-24, revision 15f673f6e864ad74a498df4f5ad09ea82e8c9ec7

PASS. The review is the `Review:` line for this revision on [#164](https://github.com/alinademi/quantum-algos/issues/164).
