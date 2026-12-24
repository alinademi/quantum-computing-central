# Forrelation: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #24](https://github.com/alinademi/quantum-algos/issues/24), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Is one function correlated with the Fourier transform of another? 1 quantum query versus about sqrt(N) classical.

Needs: oracle-separations, bernstein-vazirani. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/forrelation.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/forrelation.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/forrelation.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Original claim / MDX | Type | Status |
|---|---|---|
| 2–3, 16,22,28: constant quantum vs classical Ω(√N/log N), N is entries per table | Combined sign oracle, fixed promised gap, fixed error | PROVEN P1–P3. |
| 5–6,28: any single quantum bit query simulated in O(√N); general t cost O_t(N^(1−1/(2t))) | Estimate fixed algorithm acceptance probability, not reproduce quantum state or arbitrary output distribution | PROVEN P3. P2 wording #435: state exact acceptance-probability simulation meaning. |
| 22,28: match range [−1,1], promise |Φ|≤.01 or Φ≥.6; one combined-query accept (1+Φ)/2; two queries Φ² | Normalized H, real signs, phase oracles | PROVEN P1. Distinguish one query per run vs repeated bounded-error decision. |
| 22,28: f=(1,1,1,−1) self dual; flipping half of g gives zero | n even bent signs | PROVEN P4. |
| 28: Bravyi et al. repaired original general simulation proof | Historical | SOURCE-VERIFIED v2 intro footnote and Thm 3/6 (not a claim lower bound invalid). |
| 28: Raz–Tal PH extension | Relativized decision class | SOURCE-VERIFIED STOC 2019; independent Tal Fourier-growth proof dependency in #430 and #23. |
| 34,38–41; sim 6–18 | Ideal correlation and probabilities, not a general algorithm or runtime | PROVEN P4, 6 settings, Guess 1. |

## P1. Quantum algorithm

Let u=f/√N, v=g/√N. H_n unitary and symmetric, Φ=<v|H_n u>, real with magnitude ≤1 by Cauchy-Schwarz. The sequence H D_g H D_f H on zero state has zero amplitude Φ because first H prepares uniform and final zero bra is uniform. For the one-query scheme start equal control branches with uniform address; query a combined oracle diag(D_f,D_g), apply H on branch f, and interfere the resulting H u and v with control Hadamard. Plus probability ||H u+v||²/4=(1+Φ)/2. On low side plus ≤.505, on high ≥.8; constant independent repetitions and threshold .65 give error ≤1/3 by Hoeffding. This is one call per run to a single oracle indexed by (branch,address), not one query to each separate function; repeated runs cost a constant number.

## P2. Independent adaptive classical lower bound

Real Gaussian experiment: U has independent standard normals, F is inner products of one N-dimensional standard Gaussian with the 2N unit vectors given by computational basis and Hadamard basis; distinct pair coherence ε=1/√N (same basis zero). Repeated queries unnecessary. Fix a deterministic adaptive algorithm, t≤c/(ε log(2N/ε)), and under U each new a_j is fresh normal. Let w_j be Gram-Schmidt orthonormalized queried vector v_j, σ_j the length before normalization. For each unqueried candidate v, |<v,w_j>|≤2ε: express projection onto the j−1 earlier columns using their Gram G; ||G−I||_∞≤tε≤1/10, so ||G^{-1}||_∞≤1/(1−tε). Each overlap correction ≤tε²/(1−tε); σ²≥1−tε²/(1−tε). Thus conditional distribution of F's next response at v is N(μ_j(v),σ_j²) with μ_j(v)=Σ_{l<j}<v,w_l>b_l, b_l=(a_l−μ_l(v_l))/σ_l; σ_j²∈[1−4tε²,1].

Under U, for each fixed candidate v consider S_j(v)=Σ_{l<j}<v,w_l>a_l/σ_l, stopping terms when v is queried (before its new response). The coefficients are predictable, bounded by 3ε; hence Gaussian conditional mgf product gives P(|S_j(v)|>r)≤2exp(−r²/(18tε²)). Union over ≤2Nt candidates/times yields E max |S|²≤C tε² log(2Nt), integrating tail. Let M be max |μ_j(v)| over v unqueried at j. The recursion gives M≤max|S|+3tε M; hence E M²≤C' tε² log(2Nt). Conditional KL from N(0,1) to N(μ,σ²) equals (log σ²+(1+μ²)/σ²−1)/2 ≤C''(μ²+(1−σ²)²) since σ² near 1. Chain rule over adaptive observations (chosen address is deterministic given past) therefore KL(U||F)≤C'''[t²ε² log(2Nt)+t³ε^4]. For t≤c/(ε log(2N/ε)) with sufficiently small c, this is arbitrarily small; Pinsker yields small TV, so constant-bias distinguishing requires Ω(√N/log N). Randomized strategies are mixtures with same bound.

Round real answers to their signs; query count unchanged. For independent signs E Φ²=1/N by orthogonality/cancellation. Under F, a pair with correlation r has sign-product expectation 2 asin(r)/π (represent two standard normals as projections of isotropic 2D Gaussian, sign disagreement angle arccos(r)/π). Here r=±1/√N, so E Φ=(2√N/π)asin(1/√N)≥2/π. Since Φ≤1, P(Φ≥.6)≥(2/π−.6)/.4>0.09. Under U, P(|Φ|>.01)≤10000/N. Amplify any proposed promised Boolean solver to error .01; it distinguishes U and F with fixed bias (arbitrary answers outside promise cannot eliminate high-side acceptance, and uniform false positives bounded). Contradiction to real lower bound for too few queries. This proves the stated log-weakened lower bound, not a fixed hardware runtime lower bound.

## P3. Classical acceptance probability estimation

A t-query algorithm's acceptance probability is a matrix element of its circuit times accepting projector times inverse circuit, containing k=2t sign queries (standard bit query converted with target X eigenbasis; optional inactive branch accounted as fixed sign 1). Consider general amplitude with k diagonal sign-query factors and norm≤1 fixed matrices M_j. Iterate random vectors φ_0=initial state. Given a=M_j*φ_{j−1}, split into orthogonal query-address components a_z. If a=0 use zero. Otherwise p_z=||a_z||²/||a||², draw L independent z, φ_j average of f_j(z)a_z/p_z. Expectation equals D_f a. For one draw covariance second moment Σ_z ||a||² a_z a_z*/||a_z||²≤||a||²I, since normalized a_z orthogonal. Trace bound dimension of their span ≤N, so E||φ_j||² ≤(1+N/L) E||φ_{j−1}||². Test each step against the exact norm≤1 remaining suffix vector: conditional variance increase ≤E||φ_{j−1}||²/L. Total variance ≤[(1+N/L)^k−1]/N≤2^k N^(k−1)/L^k when L≤N. Take L=C N^(1−1/k)η^(−2/k), use exact input reading if L>N; Chebyshev gives fixed confidence and additive error η. Query budget kL, and k=2t yields O(t η^(−1/t)N^(1−1/(2t))). Computation may be enormous; only query cost proven. This independently reconstructs the corrected Bravyi et al. proof, avoiding the earlier bounded block-multilinear assumption/proof error. t=1 implies O(√N) fixed precision. Source identifies one oracle query with a fixed algorithm's probability, not entire state reproduction.

## P4. Finite menu

On two bits h=(1,1,1,−1), H⊗H h=h by direct four-entry sum. n=2,4,6 give tensor powers h^⊗(n/2); H_n h^⊗=h^⊗. Then Φ=(1/N)Σ f_y g_y; aligned gives 1, half flip gives 0. Lab uses g=f or negates upper half. Independent Walsh butterfly check for all 6 pairs; exact ideal support (Φ²∈{0,1}), correct promise labels and Guess 1. A generic out-of-promise case cannot be supplied via legal menus.

## Sources

Aaronson–Ambainis, *Forrelation: A Problem that Optimally Separates Quantum from Classical Computing*, 2018, [v1 2014](https://arxiv.org/abs/1411.5729v1), §3, Thm 1, Thm 9/Cor.10 and Thm 11 §4. P2 substitutes a predictable-martingale/conditional-KL derivation. Bravyi, Gosset, Grier, Schaeffer, *Classical algorithms for Forrelation*, 2021, [v2](https://arxiv.org/abs/2102.06963v2), Theorems 3 and 6 (§3), corrected bound; P3. Raz–Tal, *Oracle Separation of BQP and PH*, STOC 2019, [NSF deposited paper](https://par.nsf.gov/servlets/purl/10121211#page=1), Theorems 1.1–1.3, 7.4 and §8; ECCC link returned HTTP 503, #9; PH proof dependency #430.

## Disposition

Core Forrelation promise, lower/upper bound and all numerical settings independently checked. Wording repair #435, PH dependency #430. Not a proof of unrelativized class separation.

## Checks and handoffs (pinned revision)

- Independently compared all 6 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#430](https://github.com/alinademi/quantum-algos/issues/430), [#435](https://github.com/alinademi/quantum-algos/issues/435).

## Dated source follow-up, 2026-12-06 (#543)

Raz–Tal's original STOC 2019 body and the Tal 2017 Fourier bound it imports are now SOURCE-VERIFIED at the precise theorem locations in the [source manifest and scoped claim ledger](../batch-13-sources-543-2026-12-06.md). **FIX P2:** `src/content/stops/forrelation.mdx:28` names Theorem 1.1 and Corollary 1.5 and distinguishes its distribution of signs from this lesson's fixed-gap problem. The Learn more link now opens the NSF-hosted conference PDF at p. 2. Existing P1–P4, lab and Guess are unchanged. The prior #430 primary-body gap is resolved for these two papers only; no completed lesson verdict.

## Full read for #631 (Claude Sonnet writer)

Date: 2026-12-24. Read at `0ad3dd3d` (main). Fix commit: `c504574e`. Curriculum Scope: is one function correlated with the Fourier transform of another? 1 quantum query versus about sqrt(N) classical. This section is the writer's work, not a review.

### Claims, with the lines of the fixed lesson

| Claim | Lines | Status | Evidence |
|---|---|---|---|
| Compares a sign function with the Fourier transform of another | 2 | PROVEN | Definition of Φ |
| Constant quantum queries against Ω(√N/log N) randomized classical | 3, 28 | PROVEN, SOURCE-VERIFIED | Circuit below; Aaronson-Ambainis Theorem 1 |
| Myth and truth: any one-query acceptance probability is estimated with O(√N) classical queries; not the state, not time; Forrelation nearly attains the gap | 5, 6 | SOURCE-VERIFIED | Bravyi et al. Theorem 3, t = 1 |
| Kid: told strong or almost none; one call per try, repeated; about √N calls or a little fewer | 16 | PROVEN, SOURCE-VERIFIED | Same facts in plain words |
| (1,1,1,−1) is its own transform; g=f gives 1; flipping any two entries of g gives 0; promise 0.6 or ±0.01; combined oracle test; two-query circuit measures the square | 22 | PROVEN | Direct sum; Φ = (agree − differ)/4 |
| Definition of Φ, range, promise | 28 | PROVEN | Cauchy-Schwarz; AA §1 |
| One-query test accepts with (1+Φ)/2; two-query amplitude Φ | 28 | PROVEN | Also run on 200 random tables |
| Bravyi et al. repaired an error in the old general simulation proof; O(M^(1−1/2t)) queries; M = 2N | 28 | SOURCE-VERIFIED | Abstract, §1.2, Theorem 3 |
| Raz-Tal use another distribution of signs for an oracle separation from PH | 28 | SOURCE-VERIFIED | Theorem 1.1, Corollary 1.5 |
| Lab rows with bent signs, flipping half gives 0, rounding note, notShown, Guess 1 | 28-41 | PROVEN | All 6 settings recomputed |

### Findings

- **P2, fixed.** The student level gave a test with "a constant acceptance gap" and never stated the promise, so the task was not defined.
- **P2, fixed.** The kid level used "up to log factors" and "change of basis".
- Fixed in the same sentence: the student example was not a sentence ("For four values f=... has the same...").
- P3, fixed in `f5ee71cc`: the `answer` used N without saying it is the table length.
- P3, not fixed: the engineer level says the lab flips half of g, which is only the second setting; the Guess `why` does not name the setting.

### Sources read

All opened logged out on 2026-12-24, HTTP 200. Working copies stay outside Git (licenses not checked); re-fetch from the URL.

| Key | URL | Version | SHA-256 | Read at |
|---|---|---|---|---|
| aaronson-2018-forrelation | https://arxiv.org/pdf/1411.5729 | v1 | `a2d0846f19168f4936559d3d1f55876a83015fcf414672ccbb71ecfefc4b08a3` | abstract, §1, Theorem 1 |
| bravyi-2021-forrelation | https://arxiv.org/pdf/2102.06963 | v2 | `3fb9842cb50add8499e23a503d69a90f248b457144917d51799d095e23af961f` | abstract, §1.2, Theorems 3-4 |
| raz-2018-oracle | https://par.nsf.gov/servlets/purl/10121211#page=2 | STOC 2019 | `d3398aa8e65adaf909b4848072baafd2111fb286422e8e9d87dad03ee450fa69` | Theorem 1.1, Corollary 1.5 on PDF page 2 |

### Own computation

Full state-vector run of the two-query circuit (not the sim's double sum) for all 6 settings matches the lab rows. The one-query test gave (1+Φ)/2 on 200 random table pairs, n = 1 to 4.

### Newer work

The arXiv API shows no newer version of the two arXiv papers. A web search found no 2025 or 2026 paper that removes the log factor from the lower bound.

### Checks

`npm test` 3482 pass; audit log 0 differences; claim records 0 problems; build 372 pages. Real browser (Chromium, own preview port, fresh build) at 320, 390, 768 and 1280px, light and dark, reduced motion: every lab option, Guess, every level open, no console errors, no overflow, no axe WCAG A or AA violations.

Not checked: screen reader (#587); keyboard order by hand; the full link replay; arXiv abstract pages were not opened (the PDFs and the arXiv API record were).

## Independent review, 2026-12-24, revision 37e0c7f5e0c7d2f37a3c41775042dd29aa473102

PASS. The review is the `Review:` line for this revision on [#631](https://github.com/alinademi/quantum-algos/issues/631).
