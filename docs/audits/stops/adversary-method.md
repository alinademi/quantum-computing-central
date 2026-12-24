# Adversary method: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #20](https://github.com/alinademi/quantum-algos/issues/20), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Lower bounds from how hard inputs are to tell apart; the negative-weight version is tight and matches span programs.

Needs: bbbv. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/adversary-method.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/adversary-method.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/adversary-method.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Claim / MDX | Hypotheses | Status |
|---|---|---|
| 2–3,16,22,28: signed adversary bound characterizes bounded-error query complexity, optimal span programs | Nonconstant partial Boolean f, finite input set; bit oracle; fixed error; query cost not circuit time | PROVEN P1–P3. P2 omission: define constant f as Adv=0 (nonzero Γ infeasible), name span-program witness size and explain it in simpler levels (#431). |
| 5–6,28: positive weights limited by √C0C1 for total f | Certificates for opposite answers, full input domain | PROVEN P4. |
| 6,28: element distinctness certificate sizes n and 2, positive bound O(√n), negative bound Ω(n^(2/3)) | n-symbol queries, q≥c n² for the cited construction, total alphabet function | PROVEN P4–P5, note symbol vs bit queries. |
| 22,28: OR star spectral norm 2 at n=4, masking one edge norm 1; uniform ratio √n | Γ star over zero and singleton inputs, nonzero real weights | PROVEN P6; no claim that a restricted star optimizer is general. |
| 31,35–38; sim:6–17 | Exact star model, rounded numeric readouts; not an optimizer or physical runtime | PROVEN P6 and 8 exhaustive settings, Guess 2. |

## P1. Signed lower bound

Write D=D0∪D1, symmetric Γ zero on same-output pairs. Choose its sign and real unit eigenvector v so v^TΓv=||Γ||. Define joint input-label/algorithm state Σ_x v_x|x>|ψ_x^t> and progress W_t=Σ_xy Γ_xy v_x v_y <ψ_x^t|ψ_y^t>. W_0=||Γ||. A query in bit target X eigenbasis changes sign only for target |−> and differing bits at query address i. Thus |W_{t+1}−W_t| ≤ 2 max_i||Γ∘Δ_i|| times Σ_i squared query-subspace norms ≤ the prefactor. Input-independent unitaries preserve W.

For the final binary projective measurement (defer ancillas if needed), decompose the joint state by input-answer group a and measured outcome b. Within each b the Γ cross-block pairing is ≤2||Γ|| times product of norms of correct and wrong components. Sum over b and Cauchy-Schwarz: |W_T|≤2||Γ||√(error*(1−error)) ≤2√(ε(1−ε))||Γ||, since weighted average error ≤ε<1/2. Hence T≥(1−2√(ε(1−ε)))||Γ||/(2 max mask norm). Maximizing proves lower direction. Same proof for symbol XOR query via target Fourier characters, with a constant factor by bounding the two unitary conjugates of masked cross-block; in each index subspace only differing symbols contribute. Constants do not matter for Ω.

## P2. Dual and span-program equivalence

Independent SDP argument. Gram matrices X_j⪰0 indexed by D encode vectors v_xj. Minimize W subject to Σ_j X_j[x,x]≤W and Σ_{j:x_j≠y_j} X_j[x,y]=1 for every opposite answer pair. Its Lagrange dual has nonnegative μ_x summing to 1 and real symmetric cross-output B, with diag μ − B∘Δ_j⪰0 each j; objective Σ_xy B_xy. For μ>0 scale B by diag μ^(-1/2) on both sides. Since normalized masked matrix has off-diagonal cross-output blocks and symmetric spectrum, PSD inequality is equivalent to masked norm ≤1. Objective becomes u^TΓu, u_x=√μ_x. Conversely choose unit eigenvector attaining ||Γ||, absorb its signs into Γ by diagonal conjugation, μ_x=v_x² (zero weights handled by continuity or restriction), B=diag |v| Γ diag |v|. Thus dual optimum equals Adv±. Strong duality: dual strictly feasible with μ uniform and B=0, primal feasible by allocating a separate coordinate to each opposing pair on one differing position (and W large). Constant f has no constraints; set W=Adv=Q=0.

For yes input y let available columns indexed by (j,y_j,k); target t=Σ_{x∈D0}|x>; define A=Σ_{x∈D0,j}|x><j,1−x_j|⊗<v_xj|. Positive witness with blocks v_yj in available columns gives A w=t by cross constraints; squared norm ≤W. For no x, dual witness |x> has <x|t>=1, A*|x> supported entirely on unavailable columns and norm² ≤W. Thus a span program (target in span of available columns iff yes) has max positive/negative witness size W. Conversely, given any span program, positive witness w_y and negative vector z_x satisfy 1=<z_x|A w_y>; terms from columns available to x vanish; collecting by differing coordinates yields Gram constraints with costs bounded by the corresponding witness sizes. Therefore min max witness size equals Adv, not physical gate complexity. Ordinary free columns can be eliminated by quotient projection before the argument.

## P3. Query upper bound

Use canonical A,t above, target rescaled t'=t/(3√W) for W≥1; define B=(t',A) and Λ=projector onto ker B. Π_x projects onto distinguished |0> and available columns. Each reflection 2Π_x−I costs O(1) bit queries; 2Λ−I is input-independent (not necessarily gate-efficient). For yes, vector |0>−w_y/(3√W) lies in both ranges and its normalized overlap squared with |0> ≥9/10. Hence product U=(2Π−I)(2Λ−I) has eigenphase 0 with ≥.9 weight at |0>. For no x, z=B*|x> is orthogonal to ker B, Πz=|0>/(3√W), with ||z||²≤W+1/(9W). Two-projection block decomposition: diagonalize ΠΛΠ on ran Π, each eigenvalue cos²α in (0,1) defines a plane in which the two lines meet at α, product rotations have phases ±2α; commuting blocks α=0,π/2 follow directly. On each plane z perpendicular to Λ and Πz has norm ≤sin α||z||. Therefore projection onto phases |θ|≤Θ of Πz has norm ≤Θ||z||/2. Squared near-zero phase weight of |0> ≤(9W/4)(W+1/(9W)) Θ². Choose Θ=c/W so weight <.1. Distinguish with O(W) controlled reflections: pick time uniformly from 0..M−1 with M≫W, do Hadamard test of U^time. For θ outside Θ, |(Σ exp(itθ))/M|≤2/(M|1−exp(iθ)|)≪1, while phase zero contributes 1; yes expectation ≥.8, no ≤.2 for suitable constants. Repeat constant times, threshold mean. Fixed query complexity O(W). This proves both directions with finite bit queries; fixed reflection may be exponentially costly in gates.

## P4. Certificate barrier

For total f, any two opposite-answer certificates must conflict: if no common coordinate had differing values, their assignments could be combined into a total input agreeing with both, impossible. Let u,v be nonnegative left/right unit singular vectors for the positive cross-output Γ block (absolute values do not reduce pairing). For each i set a_i(x)=u_x/√|C_x| if in x's certificate, zero otherwise; b_i(y)=v_y/√|C_y| similarly. Then Σ_i||a_i||²=Σ_i||b_i||²=1. For each opposite pair at least one conflicting common coordinate contributes ≥u_x v_y/√(C0C1). Nonnegativity gives ||Γ||≤√(C0C1) Σ_i a_i^T(Γ∘Δ_i)b_i≤√(C0C1)max_i||Γ∘Δ_i||. Same reasoning applies total symbol functions. Distinctness with large alphabet: all n distinct symbols must be certified (any unqueried one can equal a queried other); collision witnessed by pair of equal symbols. n,2 yield O(√n). Empty/nonconstant details cannot be ignored.

## P5. Reconstruct Belovs' element-distinctness example

Let alphabet size q≥c n²; E0=|uniform><uniform| and E1=I−E0. P_k is tensor-weight-k projector built from E0/E1 on n−2 coordinates. On pair a,b define F0 mapping e0⊗e0 to e0, F1 mapping e_i⊗e0 and e0⊗e_i to e_i for each i>0 (other vectors zero). Form blocks G_ab=(F0+F1)⊗Σ_k α_k P_k, α_k=max(0,n^(2/3)−k)/n, stack over pairs. Output row index identifies one duplicated pair. On uniform input vector, squared output norm is C(n,2)α_0², so untrimmed norm ≥Ω(n^(2/3)). For query i not in pair, off-diagonal-in-i mask acts as E0→E0, E1→−E0 modulo entries where symbols agree. Thus replace α_k by differences α_k−α_{k+1}; each block's norm ≤√2 max difference, stack ≤O(n) times that =O(1). For i in pair, direct entry calculation in computational basis shows F0+F1 may be replaced by Σ_{j>0} e_j(e0⊗e_j)* when masking differs at queried first coordinate. After replacement stack over partners: squared norm on each tensor weight k+1 with query coordinate e0 is (k+1)α_k² (number of partner coordinates nonzero), ≤O(1). Difference mask of any rectangular matrix has norm ≤2 times its norm, since equal-value block projection is a direct sum of disjoint row/column coordinate blocks, each norm ≤ original. So masked norms O(1).

Trim illegal columns with collisions and illegal rows with extra collisions. Fractions of legal rows/columns constant: sample n or n−1 independent q-symbol choices, collision chance ≤n(n−1)/(2q), or use product distinct-count probability for q=Ω(n²). Pairing the trimmed matrix with uniform row and column vectors: α0 F0⊗E0... term retains constant fraction of its positive contribution. Each other tensor term replaces some constant factors by E1, including F1 terms with one retained paired coordinate. Under uniform legal rows or columns the tuple on those retained coordinates is an independent uniform injective tuple in the corresponding marginal. The sum is a positive scalar times u^T E1^⊗k u≥0, since E1 PSD; hence no cancellation of leading positive term. This yields trimmed norm ≥Ω(n^(2/3)); trimming cannot increase mask norms. Symmetrize rectangular block via [[0,Γ],[Γ^T,0]], preserving ratios. This independently establishes a legal negative-weight construction under q≥c n², not arbitrary tiny alphabets.

## P6. Star and finite check

Block star [[0,w^T],[w,0]]²=diag(||w||²,ww^T), eigenvalues ±||w|| and zero. Each coordinate mask keeps one edge, norm |w_i|. Ratio ≤√n by sum of squares; equality iff all absolute weights equal. Increasing weights norm²=n(n+1)(2n+1)/6 and masked norm n; uniform norm √n, denominator 1. n ∈{2,4,9,16}; all options independently checked at absolute tolerance 5.1e−10 for nine decimals. No claim of exact symbolic optimization of arbitrary Γ.

## Source bodies

Ambainis, *Quantum lower bounds by quantum arguments*, 2002, [v1](https://arxiv.org/abs/quant-ph/0002066), adversary method; Høyer, Lee, Špalek, *Negative weights make adversaries stronger*, STOC 2007, [v1](https://arxiv.org/abs/quant-ph/0611054), lower bound; Špalek–Szegedy, *All quantum adversary methods are equivalent*, 2006, [v3](https://arxiv.org/abs/quant-ph/0409116v3), §1.2 and Corollary 3.3; Reichardt, *Reflections for quantum query algorithms*, 2011, [v1](https://arxiv.org/abs/1005.1601v1), Thm 1.3, Lemma 2.1, §§2–3 (P2–P3 independently reconstruct the upper bound); Belovs, *Adversary lower bound for element distinctness*, 2012, [v1](https://arxiv.org/abs/1204.5074v1), Thm 2 pp.2–5 (P5).

## Disposition

Proofs and all finite values checked. FIX for constant case and explicit span-program Scope/notation, not a defect in the star lab. Linked #431. 

## Checks and handoffs (pinned revision)

- Independently compared all 8 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#431](https://github.com/alinademi/quantum-algos/issues/431).

## Full read for #631 (Claude Sonnet writer)

Date: 2026-12-24. Read at `0ad3dd3d` (main). Fix commit: `8dea7f11`. Curriculum Scope: lower bounds from how hard inputs are to tell apart; the negative-weight version is tight and matches span programs. This section is the writer's work, not a review.

### Claims, with the lines of the fixed lesson

| Claim | Lines | Status | Evidence |
|---|---|---|---|
| The signed adversary bound gives bounded-error query complexity up to constants and matches span programs | 2, 3, 28 | SOURCE-VERIFIED (reported theorem) | Reichardt 2011 Theorem 1.3 and §1; de Wolf §§12.1-12.3; the earlier full reconstruction stays above |
| Positive weights cannot pass √(C₀C₁) for total functions | 5, 6, 28 | SOURCE-VERIFIED | Špalek-Szegedy §1.2; HLS §1 |
| Element distinctness: positive weights order √n; negative weights give n^(2/3) for large alphabets (Belovs) | 6, 28 | SOURCE-VERIFIED | Belovs Theorem 2, q = Ω(n²) |
| Kid: compare the empty row with one-coin rows; the score bounds the checks from below; with signed weights it is the right order; span programs as arrows | 16 | PROVEN | Plain form of the rows below |
| OR on four bits: star norm 2, one bit 1, ratio 2, in general √n | 22 | PROVEN | Star matrix eigenvalues |
| Span program; two-bit OR example; yes and no witnesses (no witness is 1 on the target, 0 on available vectors); witness size; same order as queries; not runtime | 22 | PROVEN, SOURCE-VERIFIED | Definition and example by hand; Reichardt |
| Definition of Adv±, constant functions 0 | 28 | PROVEN | Well defined: Γ≠0 has a nonzero mask |
| Ambainis 2002 introduced the method; HLS introduced negative weights | 28 | SOURCE-VERIFIED | quant-ph/0002066 has no weights; §1.2 of Špalek-Szegedy lists the later weighted forms |
| OR star: eigenvalues ±‖w‖ and 0, mask norm \|wᵢ\|, ratio ≤ √n, restricted star is only a lower bound | 28 | PROVEN | Direct |
| Rounding note, lab rows, notShown, Guess 2 | 31-37 | PROVEN | All 8 settings recomputed |

### Findings

- **P2, fixed.** The engineer level said the linked 2002 paper developed the positive-weight method. That paper is the unweighted method.
- **P2, fixed.** The student level defined a no witness without "1 on the target". Without it the witness size can be made as small as wanted.
- **P2, fixed.** The kid level did not say that the score is a lower bound, which the Scope asks for. The first fix (`8dea7f11`) said the score is the fewest checks, which is too strong (review of `19e0b7b0`). It is now a floor, up to a constant, `6a0315f7`.

### Sources read

All opened logged out on 2026-12-24, HTTP 200. Working copies stay outside Git (licenses not checked); re-fetch from the URL.

| Key | URL | Version | SHA-256 | Read at |
|---|---|---|---|---|
| ambainis-2002-lower | https://arxiv.org/pdf/quant-ph/0002066 | v1 | `4a681579f6b72397ff49fcd4f690f9511ea33800fb1ca7923856edc01c8d75c6` | whole text searched for weights; Theorems 2 and 6 |
| hoyer-2006-weights | https://arxiv.org/pdf/quant-ph/0611054 | v2 | `8c705081dc3243baa1c83a64ed92870c7cd42fa91dd872c469621158af2c37bb` | abstract, §1 |
| spalek-2006-adversary | https://arxiv.org/pdf/quant-ph/0409116 | v3 | `24006189a0397c2517ecff25b33d499ea955dc19ef7c6429e96f50bd5de3270b` | §§1.2-1.3 |
| belovs-2012-distinct | https://arxiv.org/pdf/1204.5074 | v1 | `74264070d2d7d5bd1b8ac2346773b74e38372b75504ee782baa8ffc2146adc2b` | §1, Theorems 1-2 |
| reichardt-2011-reflections | https://arxiv.org/pdf/1005.1601 | v1 | `4ff75413f3adfac24093f5a12a58cf20184174b798de338d0b5b26249ac5b99b` | §1, Theorem 1.3 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=111 | copy of this date | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | §§12.1-12.2 from PDF page 111 |

### Own computation

Operator norms by my own power iteration (not the sim's formula) for n = 2, 4, 9, 16 with both weight choices: all four rows match within 1e-7.

### Newer work

The arXiv API shows no newer version of the five arXiv papers. A web search shows 2026 adversary work on k-distinctness (arXiv 2604.05133) and triangle finding (arXiv 2611.06751), not read; the lesson claims nothing about either.

### Checks

`npm test` 3482 pass; audit log 0 differences; claim records 0 problems; build 372 pages. Real browser (Chromium, own preview port, fresh build) at 320, 390, 768 and 1280px, light and dark, reduced motion: every lab option, Guess, every level open, no console errors, no overflow, no axe WCAG A or AA violations.

Not checked: screen reader (#587); keyboard order by hand; the full link replay; arXiv abstract pages were not opened (the PDFs and the arXiv API record were).

## Independent review, 2026-12-24, revision 37e0c7f5e0c7d2f37a3c41775042dd29aa473102

PASS. The review is the `Review:` line for this revision on [#631](https://github.com/alinademi/quantum-algos/issues/631).
