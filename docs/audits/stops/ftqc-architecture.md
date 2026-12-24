# ftqc-architecture: lesson build (#292)

[Issue #292](https://github.com/alinademi/quantum-computing-central/issues/292). Writer evidence for a new lesson. Audited 2026-12-24 at commit bc7474d40946c228ca863a0105f8f863e950c6b7. Line numbers refer to `src/content/stops/ftqc-architecture.mdx` at that commit.

**Scope:** How the whole machine fits: logical layout, magic state factories, decoders and the control loop.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fa-01 | A surface-code design such as Litinski's has a data block, factories and a decoder; the slowest part sets the pace (lines 2, 3, 16-25, 35-40) | Model | SOURCE-VERIFIED | Litinski v3 pp. 3, 7, 19 | one design; said |
| fa-02 | A tile is d by d data qubits, a time step about d rounds; a logical qubit is a patch (line 33) | Definition | SOURCE-VERIFIED | Litinski v3 p. 3 | none |
| fa-03 | 15-to-1 factory: 11 tiles, one state per 11 steps, 99.9% success (lines 38, 54) | Reported result | SOURCE-VERIFIED | Litinski v3 p. 17 | failures are left out of the lab; said |
| fa-04 | After a T gate the next measurement depends on an earlier result; reaction time (line 40) | Definition | SOURCE-VERIFIED | Litinski v3 p. 19 | none |
| fa-05 | Blocks for 100 qubits: 153 tiles up to 9 steps, 204 up to 5, 231 in 1 (lines 44-46) | Reported result | SOURCE-VERIFIED | Litinski v3 pp. 3, 7-8, 17-18 | formula 2n+sqrt(8n)+1 gives 229.3; the drawn block has 231; said in the lab |
| fa-06 | p = 0.0001 and 1 µs per round are assumptions; three setups: 164 tiles, about 4 h, about 55,400 qubits; 226, about 2 h, 76,400; 363, about 22 min, 123,000 (lines 48-52) | Reported estimate | SOURCE-VERIFIED; test | Litinski v3 pp. 16-19; test recomputes all nine numbers | estimates, not a machine; said |
| fa-07 | T = N max(b, 11/k) d t_c; 11N/k is a floor; b is a slowest case, so the sum can be beaten when the block is the limit (lines 60-64) | Theorem | PROVEN (P1); test | P1; test plays the states one by one | none |
| fa-08 | L layers that wait in turn take at least L t_r; independent of distance and factories (line 66) | Theorem | PROVEN (P2) | P2 | condition stated |
| fa-09 | In the T-count-limited schemes, classical processing faster than one time step on average does not slow the run; layers run at once until only reaction time is left, 1 million layers at 1 µs about a second (line 66) | Reported result | SOURCE-VERIFIED | Litinski v3 pp. 19-21 | one sentence only on the parallel scheme |
| fa-10 | 2d^2 physical qubits per tile; fit p_L = 0.1(100p)^((d+1)/2); 19.8% at d = 11, about 0.2% at d = 13; aim below 1% (line 68) | Model and fit | SOURCE-VERIFIED; test | Litinski v3 pp. 16-18 | a fit, not a theorem; said |
| fa-11 | Adding the fit over every tile and round bounds the chance of any error (line 68) | Theorem | PROVEN (P3) | P3 | counting rounds spent waiting is our choice; said |
| fa-12 | 164 tiles at d = 13 and 1 µs: about 28 billion check results a second (line 70) | Estimate | PROVEN under its model (P4) | P4: 164 × 168 × 10^6 | labelled our estimate on the page and in the lab |
| fa-13 | June 2025 preprint by IBM authors: code modules, a processing unit on each, factory modules, links; authors estimate about ten times larger logical circuits for the same physical qubits under simulated circuit noise (line 72) | Reported estimate | SOURCE-VERIFIED | Yoder v1 pp. 1, 5 | preprint, attributed; no verdict added |
| fa-14 | Myth truth: more factories help only while they are the slowest part; smallest machine 4 h to 3.25 h with a second factory, in this count (lines 5-6) | Model output | PROVEN under the count (P1); SOURCE-VERIFIED | P1; test; Litinski v3 p. 18 | 9 steps is a slowest case; the text says can take up to 9 |
| fa-15 | Lab rows: tiles, qubits, steps per state, times, pace, error bound, check rate, whose mix (lines 76-79) | Model output | PROVEN under the count; tests | tests run every setting | mixes other than the three in the paper are our own count; said |

## Proofs

**P1.** k factories start empty and each needs 11 steps a state, so by step t they have made at most kt/11 states. N states therefore need t at least 11N/k. Now let the block use one state at a time, each in at most b steps, with s = max(b, 11/k). State n is ready by step 11n/k + 11. Claim: it is used by step ns + 11 + b. It starts when it is ready or when state n-1 is done. In the first case it ends by 11n/k + 11 + b, which is at most ns + 11 + b. In the second it ends by (n-1)s + 11 + b + b, which is at most ns + 11 + b since b is at most s. So N states are done by Ns + 11 + b steps. If each state really takes b steps, they also need at least Nb. For N = 10^8 the extra 11 + b steps do not show. Factory failures are left out.

**P2.** If layer i cannot start its measurement choices until the answer for layer i-1 arrives, t_r after that layer, then L layers need at least L t_r (up to one t_r at the ends).

**P3.** The chance that at least one of M events happens is at most the sum of their chances. Here the events are a logical error on one tile in one round, each with chance p_L by the fit.

**P4.** A rotated surface-code patch of distance d has d^2 data qubits and d^2 - 1 checks. One patch per tile and one bit per check per round give tiles × (d^2 - 1) bits per round. Joined and empty tiles make the true number differ, so it is only an estimate.

## Source errors and errata

Litinski v3: the caption of figure 13 gives 2.5n + 4 tiles for the intermediate block; the text of p. 3, the drawing and p. 17 give 2n + 4, which is used.

## Registry changes

No new sources. The picks for this lesson are now Litinski section 4 (version-pinned arXiv copy), Yoder section 1.2 (replaces the Beverland pick) and the IBM course section 5.3. The curriculum line is unchanged; the IBM Research blog and Beverland entry in its source column are not used by a claim on this page.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| litinski-2019-game | https://arxiv.org/pdf/1808.02892v3 | 2392300 | `070462c00e77585e477ce7277ef0d29b3aed37e9d36323888082fed7803f1a61` | 1, 3-4, 7-9, 16-22 |
| yoder-2025-gross | https://arxiv.org/pdf/2506.03094v1 | 3441479 | `94ce10a943b1352a9c453f9d87a336103000330a0598627d7af465617f5f7aaf` | 1, 5 |
| ibm-course-toolsadvantage | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-correction-ii | 2020008 | `69f29aff67f319d7ac435fe30498c23bdaef21e5358cf6dc46684a16d89a0abc` | section 5.3 (a web page) |

**Not checked:** the journal version of Litinski; the proofs and simulations behind the Yoder estimates; the fit for the logical error; whether any mix fits on a chip; screen readers (#587).

**Join:** resource-estimation and magic-states could link `/learn/ftqc-architecture/`.

## Independent review, 2026-12-24, revision 903df3c12d89bd63ee82127ca327087b9f380179

PASS. The review is the `Review:` line for this revision on [#292](https://github.com/alinademi/quantum-computing-central/issues/292).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1914 of 1914. Large-text sweeps run at once: seven of eight passed; the 320px dark one timed out on /learn/adiabatic/ and passed when run alone. Not run: screen reader (#587).
