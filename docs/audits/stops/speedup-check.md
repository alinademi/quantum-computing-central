# speedup-check: lesson build (#239)

[Issue #239](https://github.com/alinademi/quantum-algos/issues/239). Writer evidence for a new lesson. Audited 2026-12-24 at commit 029798bda5afe1ef405fa205a7f2dd779f87c1e8. Line numbers refer to `src/content/stops/speedup-check.mdx` at that commit. Model `src/lib/sims/speedup-check.ts`, tests beside it.

**Scope:** the break-even size and run time when the quantum step is slow. **Needs:** use-cases, grover, shor. It links to them and to speedup-types and fine-print; loading and reading belong to fine-print.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sc-01 | Fewer steps need not mean less time (2-3, 16-18, 26) | Consequence | PROVEN | P1 | none |
| sc-02 | Error-corrected steps are slow; a quadratic speedup pays off only after a long run, in one 2021 study from hours to far longer than a lifetime (3) | Published estimate | SOURCE-VERIFIED | Babbush p.3, p.6 Table I | "in one 2021 study" is said |
| sc-03 | Larger speedups cross over much sooner (3, 18) | Consequence | PROVEN | P2 | holds when the quantum step, times S, is the slower one, as in every lab setting |
| sc-04 | The size of the computer is absent because the model runs the calls one after another; a bigger machine helps only by cutting the total time, with faster steps or split work; splitting a blind search into K parts cuts the calls in a row by about √K (5-6) | Consequence of the model, and an algorithm | PROVEN | P1, P6; Babbush p.5, p.6 Table II (several factories or computers) | said of the simple model and of blind search |
| sc-05 | Each try is slow because of error correction; not every problem has a trick (18, 20) | Principle | PROVEN | Babbush p.3; P4 | picture, with its break said |
| sc-06 | A quantum computer does not peek into drawers one by one (20) | Model | PROVEN | a query may be a superposition of inputs, which defines the query model of the grover lesson | picture |
| sc-07 | Made-up example: 17 minutes, 12 days, a tenth of a second (28-32) | Calculation | PROVEN | P3, tests | times said to be made up |
| sc-08 | Loading and reading are left out; for data-heavy jobs they can wipe out the gain (34) | Published analysis | SOURCE-VERIFIED | Hoefler p.2 | none |
| sc-09 | The model, its assumptions, M* and T* (40-44) | Formula | PROVEN | P1 | all assumptions stand beside it |
| sc-10 | Grover's quadratic saving is proven against every classical method, in queries (46) | Theorem | PROVEN | P5; upper bound in the grover lesson | the time break-even is said to be a model |
| sc-11 | For factoring no one has proved that classical methods must be slow (46) | Open problem | SOURCE-VERIFIED | Dalzell p.115 ("no tight lower bounds") | none |
| sc-12 | 1 µs cycle, distance about 30, error around 0.1%, Toffoli 5.5 d cycles, about 170 µs (48) | Published assumptions | SOURCE-VERIFIED | Babbush p.3, Eq. (6) | 5.5 x 30 x 1 µs = 165 µs, printed as about 170 |
| sc-13 | 17 ms against 33 ns: 2.4 hours, 100 days with S = 1,000; 440 ms against 7 ns: 320 days; quartic: about 3 minutes, which the authors do not expect for that example (50) | Published estimate | SOURCE-VERIFIED | Babbush p.4, p.5, p.6 Table I; tests reproduce the table | the authors' caveat is in the text |
| sc-14 | 10,000 logical qubits, 10 µs gate, one classical chip, 10^6 s; less than one 16-bit or 32-bit operation per call; quadratic not enough; data rates counted (52) | Published estimate | SOURCE-VERIFIED | Hoefler p.2, p.3 Table 2, p.4 | the binary row is left out, see errata |
| sc-15 | At least cubic or quartic is needed; small-data exponential problems most promising, chemistry and materials first; promising is not proven (54) | Published judgement | SOURCE-VERIFIED | Hoefler p.4; use-cases lesson for unproven gaps | attributed |
| sc-16 | Lab rows, preset values and the guess (58-60) | Calculation | PROVEN | P1, P2, tests; 17 ms, 440 ms, 7 ns, 33 ns from Babbush p.4; 170 µs from p.3 | 1 µs classical step is a free setting, from no source |

## Proofs

**P1.** M quantum calls take M tQ. M^d classical calls on S processors, split perfectly, take M^d tC / S. For M > 0, M tQ < M^d tC / S exactly when M^(d−1) > tQ S / tC. For d > 1 the function x^(1/(d−1)) increases, so this is M > (tQ S / tC)^(1/(d−1)) = M*. The quantum time at the tie is tQ M*. The model has one quantum computer running the calls one after another, so the number of qubits is not in the expression.

**P2.** Let r = tQ S / tC. Then M* = r^(1/(d−1)). For r > 1 this falls as d grows, and so does T* = tQ M*. T* is proportional to S^(1/(d−1)): for d = 2 it grows 1,000 times when S does, for d = 4 it grows 1,000^(1/3) = 10 times.

**P3.** r = 1 ms / 1 ns = 10^6. d = 2, S = 1: M* = 10^6, T* = 1,000 s = 16.7 minutes. S = 1,000: M* = 10^9, T* = 10^6 s = 11.6 days. d = 4, S = 1: M* = (10^6)^(1/3) = 100, T* = 0.1 s.

**P4.** If the answer is the content of one known drawer, an ordinary computer needs one look. No method can use no look, since its output would then not depend on the drawers. So no method uses fewer looks than the ordinary one.

**P5.** One marked item, uniformly random among N. A classical method picks up to k < N items to look at, adaptively and maybe at random. Until it finds the mark, the mark is uniform among the unseen items, so the chance that some look hits it is at most k/N. If none hits, a guess among the N − k unseen items is right with chance 1/(N − k). The total is at most k/N + (1 − k/N)/(N − k) = (k + 1)/N. A success chance fixed above zero needs k proportional to N. Grover's algorithm needs O(√N) queries (grover lesson).

**P6.** Split N items, one of them marked, into K blocks of N/K items (K divides N). Give each block its own quantum computer and run Grover's search on all blocks side by side. Each block needs of order √(N/K) calls, one after another, whether or not it holds the mark, and every found item can be checked with one more call. So the calls in a row fall from order √N to order √(N/K): a factor of about √K, while the calls of all machines together grow to order √(KN). This is what splitting gives; no claim is made here that no other parallel method does better.

## Source errors and errata

- Babbush and others, Table I, quartic speedup, simulated annealing, S = 10^6: the step count is printed as 4.0 x 10^5. With tQ = 440 ms and tC = 7 ns, (tQ S / tC)^(1/3) = 4.0 x 10^4, and 440 ms x 4.0 x 10^4 = 4.9 hours, which is the run time printed beside it. The count is a factor 10 too large. The page uses neither.
- Hoefler and others, arXiv v1, Table 2, binary row. With M = 10^6 (tQ^d / tC)^(1/(d−1)), t the time of one operation, the Table 1 rates give the fp16 row (0.20, 45,900, 2,810,000) and the int32 row (0.0032, 1,630, 130,000). The binary rates (77,000 Top/s and 235 kop/s) give 0.72, 411,000 and 34,100,000, not 68, 12,500,000 and 712,000,000. A rate of 2.35 Mop/s gives 71.7, 13,000,000 and 734,000,000, close to the printed row. The page leaves the binary row out.
- The same paper, Methods: the quantum totals in 10^6 s are given as 7, 4 and 2,350 Gop; the Table 1 rates give 10.5, 0.83 and 235 Gop.
- No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | Pages read |
|---|---|---|---|---|---|
| babbush-2021-focus | https://arxiv.org/pdf/2011.04149v2 | 639745 | `41459329be11c551d308e3de30ee335a690e9e334a0fcf6af49b2a4196a8058b` | title and authors on p.1 | 1, 3-6 |
| hoefler-2023-disentangling | https://arxiv.org/pdf/2307.00523v1 | 529057 | `9abd1adbd4cd1dffd0b45111c8e33ab1504b1281126e84ac27dfb7d63bc979b2` | title and authors on p.1 | 1-6 |
| sanders-2020-heuristics | https://arxiv.org/pdf/2007.07391v2 | 1457509 | `862ecac40b19f858e493f9679368920fbf30f603ff63474d8f3ae99dd55d8cba` | title and authors on p.1; Crossref 10.1103/PRXQuantum.1.020312 | 1, 5, 53-55 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | title on p.1; same bytes as the use-cases record | p.115 |

**Not checked:** the journal version of the Hoefler paper (cacm.acm.org answered 403 and was not retried); errata; newer estimates of Toffoli time, which would change the examples; screen readers (#587).

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#239](https://github.com/alinademi/quantum-algos/issues/239).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
