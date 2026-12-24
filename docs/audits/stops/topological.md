# topological: lesson build (#197)

[Issue #197](https://github.com/alinademi/quantum-algos/issues/197). Writer evidence for a new lesson. Audited 2026-12-24 at commit b0d96941a4caf5d3536875e499dc53d705379ed6. Line numbers refer to `src/content/stops/topological.mdx` at that commit. Model `src/lib/sims/topological.ts`, tests `topological.test.ts`, lab entry `src/lib/labs/topological.ts`.

**Scope:** the Majorana route: company claims, what the papers measured, and the objections and replies. **Needs:** anyons, superconducting, topological-model (all built).

**Model:** a two-level signal that flips at random, same mean time in both directions. No read errors, no gates.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tp-01 | A topological qubit would keep its bit in a property shared by two wire ends, so a local disturbance cannot easily read or change it (3, 16-18) | Theory, said with "would", "tries" | SOURCE-VERIFIED | 2401.09549v4 p. 1 (shared parity of Majorana zero modes); 2507.08795v2 p. 1 (predicted suppression) | Picture, with its limit on line 20 |
| tp-02 | Predicted end states, parity as the bit, errors can be pushed down exponentially; braiding alone is not universal (26) | Prediction | SOURCE-VERIFIED | 2507.08795v2 p. 1; topological-model lesson | Said "Theory predicts" |
| tp-03 | Tetron: two wires and a backbone, four end states, Z and X loops (28) | Design | SOURCE-VERIFIED | 2507.08795v2 p. 1 | none |
| tp-04 | Disputed as read on 24 December 2026 (3, 30) | Status | SOURCE-VERIFIED | The comments, replies and preprint of tp-10 to tp-13 | No count of opinions |
| tp-05 | Company, 19 February 2025: first processor with a topological core; "peer-reviewed confirmation" (34) | Company statement | SOURCE-VERIFIED | Azure Quantum blog and Microsoft Source, pages read directly | Exact quotes, labelled |
| tp-06 | Company, 2 June 2026: mean qubit lifetime 20 s, up to a minute (35) | Company statement | SOURCE-VERIFIED | Microsoft Source, page read directly | Exact quote, labelled |
| tp-07 | 1% assignment error, dwell over 1 ms in both states; "does not unequivocally distinguish" (39) | Experiment | SOURCE-VERIFIED | 2401.09549v4 p. 1 | Preprint read, not the journal text |
| tp-08 | τZ about 12.4 ms, τX 14.5 µs; non-topological explanations not ruled out, argued to need fine-tuning; assignment errors 16% and 0.5% (40, 68-70) | Experiment | SOURCE-VERIFIED | 2507.08795v2, the 2025 preprint: p. 1 (times and assignment errors), p. 7 (non-topological explanations) | none |
| tp-09 | Pb device Z about 22 s; "directly translate into qubit lifetimes"; no X time in version 2; expected benefit to X (6, 41) | Experiment | SOURCE-VERIFIED | 2606.03884v2 pp. 2, 8, 9. No X time: text search of the whole preprint | Scoped "in the preprint read" |
| tp-10 | Comment on the 2025 parity paper and the reply (45) | Dispute | SOURCE-VERIFIED | 2503.08944v1 p. 1; 2504.13240v1 pp. 1-2 | Both sides, no verdict |
| tp-11 | Comment on the 2023 protocol paper (version 2) and the reply to version 1 (46) | Dispute | SOURCE-VERIFIED | 2502.19560v2 p. 1; 2504.13240v1 pp. 1-2 | The reply predates version 2, said so |
| tp-12 | Nature comment and reply, 24 June 2026; 2023 paper correction 29 March 2024; 2018 paper retracted March 2021 (47, 50) | Record | SOURCE-VERIFIED for fact and date | Crossref records of 10.1038/s41586-026-10567-8, -10568-7, 10.1103/PhysRevB.107.245423, 10.1038/nature26142 | Texts not read, said so. No motive given |
| tp-13 | October 2026 preprint: implied fast dynamics "not exactly consistent with a topologically protected quantum memory" (48) | Dispute | SOURCE-VERIFIED | 2610.07169v1 p. 11 | No reply read |
| tp-14 | τ = 2/(1/τ↑ + 1/τ↓), autocorrelation exp(−2\|Δt\|/τ) (56) | Definition | SOURCE-VERIFIED | 2507.08795v2 p. 4 | none |
| tp-15 | P(no flip) = e^(−t/τ), P(same value) = (1 + e^(−2t/τ))/2 (58-66) | Theorem | PROVEN | P1; test against the sum over flip counts | Under the stated assumption |
| tp-16 | Worked example: 92.3% for Z, about 69 mean times for X (68) | Derivation | PROVEN | e^(−1/12.4) = 0.9225; 1000/14.5 = 69.0; test | none |
| tp-17 | Splitting falls exponentially with length (70) | Theory | SOURCE-VERIFIED | 2606.03884v2 p. 9 | Scoped "deep in the topological state" |
| tp-18 | False discovery rate below 8% from simulations; false positives may occur (72) | Company claim | SOURCE-VERIFIED | 2504.13240v1 p. 2 | Attributed to the reply |
| tp-19 | Roadmap steps; a plan, not a result (74) | Plan | SOURCE-VERIFIED | 2502.12252v3 p. 1 | none |
| tp-20 | Myth, lab, guess, "Math calculation" (5-6, 78-81) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

**P1.** Let flips be a Poisson process with rate 1/τ. The count in a wait t has mean m = t/τ and P(k) = e^(−m) m^k/k!. No flip is k = 0: e^(−m). The value equals the start when k is even: e^(−m) Σ m^(2j)/(2j)! = e^(−m) cosh m = (1 + e^(−2m))/2.

## Reported results

The measured times are one company's preprints on its own devices and are quoted as theirs. Disputes are reported with each side's words. No verdict is given.

## Source errors and errata

The records of tp-12. No other search for errata.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out, HTTP 200. Bodies are kept outside Git; re-fetch from the URL. The company pages change over time; the hash is of the page as served that day.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| mq-2025-parity | https://arxiv.org/pdf/2401.09549v4 | v4 | 34682745 | `35e246c7e84f0c96f63faaa3395b563b05186e5501e3c110d1bdd29963c9ebb1` | 1 |
| mq-2025-roadmap | https://arxiv.org/pdf/2502.12252v3 | v3 | 2163226 | `da268fb145ba4883ce8f9b286a627222279061424026299e982c7269cc11bcc0` | 1 |
| legg-2025-tgp-comment | https://arxiv.org/pdf/2502.19560v2 | v2 | 864091 | `21e38ca5244475569d3fb4b563a5b7fab4e139fc86dd63fbe454a49c1269453b` | 1 |
| legg-2025-parity-comment | https://arxiv.org/pdf/2503.08944v1 | v1 | 1131994 | `ce68ae5ba05ffddff40aaa00aaa4f3649c9a80329ddfe5b58c46ceaa6ec33fce` | 1 |
| mq-2025-response | https://arxiv.org/pdf/2504.13240v1 | v1 | 2611727 | `7cf5644a9f81f162a16b0057edd80f37da6ee4a681414d40abd76d0bc76677a2` | 1-3 |
| mq-2025-xz | https://arxiv.org/pdf/2507.08795v2 | v2 | 5754472 | `4416889324dae533acae7e7d1a1ddcf0bf41b1c64d135bca62d36426403b50cc` | 1, 4, 7 |
| mq-2026-lead | https://arxiv.org/pdf/2606.03884v2 | v2 | 20973582 | `6fd9ebba3ef7ff8e502e7278034344c8a738954fb5b655b16e53d45bb1e4fbf5` | 1, 2, 8, 9 |
| stanescu-2026-tetron | https://arxiv.org/pdf/2610.07169v1 | v1 | 1541537 | `b8e8d796d04322005f6eb35731938088c2603e0ebbb17b07e1b7d8589f2bdb4f` | 1, 11 |
| mq-2025-announcement | https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/ | HTML | 315433 | `1ee2352725062a5bf0a31551da2619c5b819cca47f7e71170fd4355e427e6c20` | whole page |
| ms-2025-majorana1 | https://news.microsoft.com/source/features/innovation/microsofts-majorana-1-chip-carves-new-path-for-quantum-computing/ | HTML | 164028 | `250020548af008f97ff73a07014f41607230ccf551de2294f6923bf237bbd7ff` | whole page |
| ms-2026-majorana2 | https://news.microsoft.com/source/features/innovation/majorana-2-microsoft-discovery-agentic-ai | HTML | 173654 | `44fc492e70e65e564c9c94db45105d86cd0e35e43323776feb0649fe0f2ce576` | whole page |

Not read: the Nature texts of 2025 and 2026, the 2023 journal paper and its correction, the 2018 paper and its retraction note.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#197](https://github.com/alinademi/quantum-algos/issues/197).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
