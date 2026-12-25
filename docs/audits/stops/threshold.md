# Threshold (#103): Batch 21 proof and audit

Original `9900a05529e32cf134fd66b57f45181ec5eb1f60` (2026-12-04 Pacific); repair #522. Curriculum 501: surface-code, code-distance, error-correction, bqp built. [Shared evidence](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

- **TH1 PROVEN (3–6,16–22,28–32,40–48,56–59).** Physical fault vs residual logical change: fix code family, noise, decoder, ideal syndrome model. Threshold defined as supremum of p with vanishing pL(d,p), for a monotone correctable regime. Not a claim of monotonic distance behavior for arbitrary families. Repetition d=2t+1 independent Bernoulli flips, fails iff sum≥t+1. Group length-d bitstrings by weight to derive binomial tail. At d=3, p=.1: 3(.1)^2(.9)+(.1)^3=.028. For d→d+2, previously wrong only corrected when old count=t+1 and next two zero; previously right only made wrong when old count=t and two both one. Difference = binom(2t+1,t) p^(t+1)(1−p)^(t+1)(2p−1). Sign exactly negative below 1/2, positive above, zero at endpoints and half. Pair complementary patterns at p=1/2 gives half. Chebyshev with variance p(1-p)/d proves convergence to 0 or 1 for p≠1/2. Fixed decoder may invert result for known p>1/2; crossing not channel capacity. Quantum repetition protects only one error type; noise and faulty checks not simulated.
- **TH2 PROVEN conditional recursion (34, 50), original assumption repaired.** Suppose every good extended rectangle simulates correctly under ideal decoding, bad implies at least two *independent bad locations* after level reduction, and joint bad events for any such specified set are bounded by p_j^r. Union over C pairs yields p_(j+1)≤Cp_j². Induct p_j≤(Cp_0)^(2^j)/C; Cp0<1. For N ideal locations union bound gives total error≤Np_j; choose 2^j≥ln[N/(Cε)]/ln[1/(Cp0)] with integer j≥0, trivial if already below target. If max fixed gadget length ℓ and fresh ancillas/parallel ops/reliable classical processing, overhead ≤ℓ^j = (2^j)^(log₂ℓ) = polylog(N/ε) for fixed p0<C^-1. Interacting exRecs share ECs: independence of physical faults alone does not imply independent overlapping exRec failures. AGP removes shared trailing EC before testing the earlier rectangle's badness; level reduction counts disjoint witnesses. One cannot insert marginal probabilities into squared recursion without joint condition. Added joint bad-set premise to lesson.
- **TH3 SOURCE-VERIFIED; remaining independent proof dependency (50).** Gottesman 0904.2557v1 §5, Thm10 p41 with model pp34–40, AGP quant-ph/0504218v3 §§3–4 pp8–14 (exRec-Cor and truncated rectangles), Thm1 p13; Watrous 2507.11536v1 p486 §16.3. This audit proves the conditional recurrence and overhead, not the complete existence of a universal gadget family satisfying each exRec-Cor condition for arbitrary fault model, nor full AGP truncated-rectangle induction for arbitrary circuit. Original Aharonov–Ben-Or quant-ph/9611025 body §§2–5 proof assumptions; KLZ quant-ph/9702058 fault/path analysis and threshold criterion; Kitaev (1997) credited in AGP intro p2 (original MathNet returns 403 even direct English PDF, replaced reader URL with AGP credit; original local body unavailable). Thus user directive prohibits whole-lesson approval.
- **TH4 SOURCE-VERIFIED (22, 34,52).** Fowler 1208.0928 §VII Fig.4 pp12–13 simulated p_th=.0057 per modeled step, not a universal p. Google 2408.13687 §II pp2–3, Fig.1 fitted cycle failure average X,Z up to 250 cycles; 49+48+4=101 qubits d7, 9 d3 and 4 d5 subgrids. Offline NN Λ2.14±.02, ε7=(1.43±.03)×10^-3 (0.143±.003%); ensemble Λ2.04±.02, ε7=(1.71±.03)×10^-3 (0.171±.003%). Suppression ratio per two distance units, not hardware gate error. These data establish the tested memory scaling, not a universal FT algorithm. de Wolf lecture notes §21.6 p200 checked; Watrous IBM link failed 403, replaced Watrous book p486.

Independently enumerated all flip masks d=1,3,5,7,9 and 7 rates, 35 rational values compared exactly via cross multiplication (including p=0,.5,1); monotonic proof separate. Guess "Falls" proved. All levels and lab distinguish finite, classical majority model and real threshold. No approval: TH3 and common release gates.

**Error metric:** the union bound controls the probability of at least one bad logical location. For an output distribution, the total variation distance is at most that probability and the L1 distance is at most twice that probability. For an L1 target delta use 2N p_k ≤ delta; this changes no asymptotic scaling.

## 2026-12-05 proof and source follow-up

[Independent proof reconstruction and remaining obligations](https://github.com/alinademi/quantum-algos/blob/e70dda085fdb34d2232638e2ae961e865c890ace/docs/audits/batch-21-proof-followup.md). Exact repaired candidate [82f5e83](https://github.com/alinademi/quantum-algos/commit/82f5e839171e778e3b55075a9a00212376bca694). H1 restores and checks both full official Kitaev editions, and P1 supplies a constructive universal distance-three threshold, recursive truncation and joint local-stochastic witness bound under the stated assumptions. Exact optimized counts and applicable common gates remain separate. The original ledger remains as historical evidence. No approval while any required gate is unresolved.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

By Claude Sonnet writer for [#417](https://github.com/alinademi/quantum-computing-central/issues/417). The text above is the old ledger, copied unchanged from `1e966889`; its "no approval" notes describe that date. This section is a full claim table on the current lesson, sim and tests. Review pending.

**Changed since the audit pin `9900a055`.** One line of the MDX (#522): line 50 (joint bad-set premise in the recursion; Watrous and Kitaev links). Sim and tests unchanged.

### Claim ledger

Line numbers are `src/content/stops/threshold.mdx` unless stated. Old bullet names (for example "old TH1") point to the derivations above. "Recomputed" means the script described under Method.

| Claim ID | Claim / location | Status | Proof or source | Finding |
|---|---|---|---|---|
| threshold-01 | Description and answer: threshold belongs to a code family, noise model and decoder; theorem gives conditions for reliable computation (2–3) | PROVEN | Old TH1; theorem rows below | - |
| threshold-02 | Myth and truth: more qubits can raise errors; finite code still fails (5–6) | PROVEN | Old TH1 | - |
| threshold-03 | Kid: three versus seven friends at one wrong in ten (16) | PROVEN | Recomputed: 0.028 and 0.002728 | - |
| threshold-04 | Kid: above one half bigger groups are worse; common-cause mistakes; cutoff depends on noise and repair (18) | PROVEN | Old TH1 | - |
| threshold-05 | Kid: quantum: read clues not the secret; larger protection can help; no copying; two error kinds (20) | PROVEN | Old TH1 and the stabilizer formalism of the Needs lessons | - |
| threshold-06 | Kid: 2024 Willow experiment: larger memory, fewer mistakes per cycle (22) | SOURCE-VERIFIED | Google v1 pp. 1–3; the name Willow with the same Λ = 2.14 ± 0.02 is in the Willow spec sheet p. 1 | - |
| threshold-07 | Student: physical versus logical error; distance (28) | PROVEN | Old TH1 | - |
| threshold-08 | Student: 3p²(1−p)+p³; 0.028 at p = 0.1; half at 0.5; worse at 0.75; bit flips only, perfect recovery (30) | PROVEN | Old TH1; recomputed | - |
| threshold-09 | Student: quantum threshold depends on noise, circuits, decoder; no universal gate rate (32) | SOURCE-VERIFIED | Fowler p. 11; de Wolf p. 201 | - |
| threshold-10 | Student: theorem in principle, finite experiment proves no universal computer (34) | SOURCE-VERIFIED | Gottesman §5 Theorem 10, p. 41 | - |
| threshold-11 | Student: d = 7, 101 qubits: neural decoder 0.143 ± 0.003%, Λ 2.14 ± 0.02; matching synthesis 0.171 ± 0.003%, 2.04 ± 0.02 (34) | SOURCE-VERIFIED | Google v1 pp. 2–3 | - |
| threshold-12 | Engineer: definition of p_th for a monotone regime; crossings are estimates (40) | PROVEN | Definition (old TH1) | - |
| threshold-13 | Engineer: binomial tail; falls below 1/2, equal at 1/2, rises above; endpoints; decoder inversion; quantum repetition protects one error type (42–48) | PROVEN | Old TH1; 35 values recomputed | - |
| threshold-14 | Theorem: local stochastic noise below threshold, any ideal size N and ε, overhead polylog(N/ε) (50) | SOURCE-VERIFIED | Gottesman Theorem 10 p. 41 and Definition 12 p. 40; Watrous §16.3 pp. 486–487. Deep published theorem, reported not re-proved; same model and assumptions | - |
| threshold-15 | Recursion p_{j+1} ≤ C p_j² with bounded joint bad sets; solution (C p0)^(2^j)/C (50) | PROVEN | Old TH2, conditional on the stated premise (changed line) | - |
| threshold-16 | Early proofs: Aharonov–Ben-Or, Knill–Laflamme–Zurek, Kitaev Theorem 11.1; AGP for concatenated distance-3 codes (50) | SOURCE-VERIFIED | ABO p. 1; KLZ p. 1; Kitaev p. 52 Theorem 11.1; AGP p. 1 | - |
| threshold-17 | Model assumptions: parallel operation, fresh qubits, no unrecoverable loss (§5), perfect classical computation (§4.1), bounded correlations (50) | SOURCE-VERIFIED | Gottesman p. 43 and p. 17 | - |
| threshold-18 | Fowler Fig. 4 about 0.57% per circuit step, model-specific (52) | SOURCE-VERIFIED | Fowler pp. 11–12 | - |
| threshold-19 | Google §II numbers for both decoders; memory scaling only (52) | SOURCE-VERIFIED | Google v1 pp. 2–3 | - |
| threshold-20 | Lab intro, badge "Ideal probabilities", notShown (56) | PROVEN | Exact fractions for independent flips | - |
| threshold-21 | Lab readouts (threshold.ts, mathLab) | PROVEN | 7 rates × 5 lengths equal the recomputed fractions and percentages; tests 2/2 | - |
| threshold-22 | Guess: at 10% the error falls; why also says 75% is worse (threshold.ts, guess) | PROVEN | Recomputed | - |
| threshold-23 | Scope: below the rate bigger is better, above it worse, at all levels; Needs surface-code, code-distance, error-correction, bqp | PROVEN | curriculum.md:501; lines 16–18, 30–32, 48 | - |
| threshold-24 | Reading rows: Watrous threshold theorem p. 486; de Wolf §21.6 p. 200; Gottesman §5 (references.md:2169–2171) | SOURCE-VERIFIED | Bodies read at those places | - |

### Method and recomputed numbers

Own Python script with Fractions: binomial tail for d = 1,3,5,7,9 at p = 0, 10, 25, 50, 75, 90, 100 percent, percentages rounded half up to six places; all 35 lab values equal. Three friends 7/250 = 0.028, seven friends 0.002728.

`node --test src/lib/sims/threshold.test.ts` (Node v24.18.0) on 68a25e54: 2/2 pass.

### Sources (scoped)

Downloaded once, logged out, on 2026-12-22 into scratch; bodies are not committed. Re-fetch from the URL and compare the SHA-256. For arXiv ids the reader link may be the abstract page; the body read is the PDF of that version. Text read with `pdftotext -layout`; page numbers are PDF pages.

| Key | Body URL | Version | Date | SHA-256 | Licence | HTTP | Places checked |
|---|---|---|---|---|---|---|---|
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | v1 | 2026-12-22 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | http://creativecommons.org/licenses/by/4.0/ | 200 | pp. 1–3 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | - | 2026-12-22 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | not established | 200 | pp. 200–201 §21.6 |
| gottesman-2009-intro | https://arxiv.org/pdf/0904.2557v1 | v1 | 2026-12-22 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | p. 17 (§4.1), pp. 40–41 (Def. 12, Theorem 10), p. 43 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | 2026-12-22 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | http://creativecommons.org/licenses/by-sa/4.0/ | 200 | pp. 486–487 §16.3 |
| fowler-2012-surface | https://arxiv.org/pdf/1208.0928v2 | v2 | 2026-12-22 | `eaeb6b9d1283fc0fe1040aebb8248a6ea2e7f514ed3981cd8bbfa9e1fb4d4000` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | pp. 11–12 |
| aharonov-1996-threshold | https://arxiv.org/pdf/quant-ph/9611025v2 | v2 | 2026-12-22 | `3588fba3cd955931381eca0b7b5c5917a8065a767039462f8214fb2a71db7761` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1 |
| knill-1997-resilient | https://arxiv.org/pdf/quant-ph/9702058v1 | v1 | 2026-12-22 | `11c02385c58137fbb0fca1700b4fa9506f4a2bc55695fb175a00e098ed5e7e65` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1 |
| kitaev-1997-computation | https://m.mathnet.ru/php/getFT.phtml?jrnid=rm&option_lang=eng&paperid=892&what=fullteng | - | 2026-12-22 | `365acb8192e2516d0eceafbaf0ea97814c276a74e3efb79848c77406f88c1657` | not established | 200 | pp. 52–53, Theorem 11.1 |
| aliferis-2005-threshold | https://arxiv.org/pdf/quant-ph/0504218v3 | v3 | 2026-12-22 | `2df9a42e5094dac7bfc8356ceacd6e1ca9b777d7458efa75cc5120c0031fedea` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1 |
| google-2024-willow-spec | https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf | Dec 9, 2024 | 2026-12-22 | `53f451a593cb70106920223e82cc24171991c454178fcf2eba8c7c88a0aab2e4` | not established | 200 | p. 1: chip name, Λ3,5,7 = 2.14 ± 0.02 (not a link of this lesson) |

Reader links of this lesson (inline and reading rows) resolve to these bodies or their abstract pages: all HTTP 200; every `#page=` is inside the page count and no other anchor is used except as listed.

**Disposition.** No finding. No open claim. Not run here: build, browser check of the page, full `npm test`, full registry `--links` replay (#9). Screen-reader and manual contrast: not run, see #587.

## Current revision, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611 changed no finding here. The section above was written on `68a25e542b2ee9f94699f630f20fa1272588b980`; the lesson, its sim and its tests are the same at this revision. This page was opened in a real browser at 320, 390, 768 and 1280px. Review pending.

## Scoped refresh for #648, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

- **Changed input:** only `src/lib/sims/modular-arithmetic.ts`, between `13468fd7a683ea730e5ab41566de914a954c2ab4` (main) and this revision (checker inputs compared, this report apart). Commits `88a83f912246b45614853aaaeb2c86a208d71610` and `4dd1a0fe6d480f936a097d51aaa88efd93722fb5` add `parseWithin` and change the modulus check and its hint in the modular arithmetic lab.
- **What this lesson uses:** `gcd`, through `fraction` in `matrices.ts` and `vectors.ts`. Its code is the same.
- **Before and after:** [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) gives the same output on both revisions, and on the last recorded revision `9c540cc6b63d38e152c7361d39e58190f5e5ea63`, for all 7 settings, 3 invalid inputs and the Guess. SHA-256 `3f0f0ab5a30352f67b57d9d2451d1bb9d84e48d20abded6644d59ffe1f9d24cb` on all three.
- **Tests:** 2 of 2 pass in `threshold.test.ts`. The page loads with no problem at 320, 390, 768 and 1280 px.
- **Layout:** the only layout change since the last record is commit `1b11dce55e54ba242d6e7b7cc0901bbe2534316c`: in `Lab.astro` the link label "Experimental source" became "Data source". It shows only when a lab has a `source`, and this lab has none.
- **Claims:** none changed. The lesson was not read again.
