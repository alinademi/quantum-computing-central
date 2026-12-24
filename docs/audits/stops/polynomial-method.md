# Polynomial method: independent scientific audit
Audit by GPT, 2026-12-04. [Issue #22](https://github.com/alinademi/quantum-algos/issues/22), batch [#409](https://github.com/alinademi/quantum-algos/issues/409). Pinned main commit [53617f0e5751bc717311773f355cad38493e850a](https://github.com/alinademi/quantum-algos/commit/53617f0e5751bc717311773f355cad38493e850a). This is evidence for independent review, not a closure or release certificate.

Curriculum Scope: Lower bounds from the degree of polynomials that match acceptance odds; parity needs n/2 queries.

Needs: bbbv. All listed Needs exist as built MDX.

Pinned files: [lesson](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/content/stops/polynomial-method.mdx), [sim](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/polynomial-method.ts), [tests](https://github.com/alinademi/quantum-algos/blob/53617f0e5751bc717311773f355cad38493e850a/src/lib/sims/polynomial-method.test.ts); common MathLab.astro, math-lab.ts, Guess.astro and guess.ts inspected. Historical broad audit entry HOLD, not a prior independently certified result.


## Claim ledger

| Claim / original MDX lines | Type and scope | Disposition |
|---|---|---|
| 2–6, 16, 22, 28: T bit queries yield acceptance degree ≤2T; a query can determine two-bit parity but not arbitrary length | Standard bit-query model, fixed input-independent unitaries, bounded error ε<1/2 | PROVEN P1–P2. |
| 16, 22: parity exact degree n, two-bit x1+x2−2x1x2, four-bit degree four even with error | Total Boolean input, multilinear form | PROVEN P2. Kid and Guess omit the crucial equality of approximate degree for parity (P2 wording). |
| 22, 28: ceil(n/2) queries necessary and sufficient, including odd n | Exact and bounded-error parity | PROVEN P2. |
| 28: Q(f)=tilde Ω(approx-degree(f)^4), outer tilde suppresses logarithms | ABK claim about an asymptotic family | UNRESOLVED as stated and confirmed P2 source overstatement: current cited paper proves a nearly quartic exponent 4−o(1), not merely polylog loss. No counterexample to the stronger existential statement alleged. Correct to v2 theorem and prove its construction or explicitly hand off. |
| 28, 35–38; sim 6–19 | Computes Mobius coefficients, not circuit or runtime | PROVEN P3, 5 settings and Guess key 2. |
| 28: exact degree differs from approximate degree in general | Degree of polynomial matching versus uniformly approximating function | PROVEN by e.g. OR on 4 bits: degree 4 exact, Grover approximate degree O(√n) asymptotically or explicit polynomial of degree 1 for OR on 2 bits at error 1/3: q=(x1+x2)/3+1/3. |

## Independent proof

P1. Write amplitude a_i,b,w(x) before query. After, a'_i,b,w=(1−x_i)a_i,b,w+x_i a_i,b⊕1,w. Degree increases at most one, and fixed linear maps preserve degree. Induct from constant initial amplitudes. Acceptance sums a* a over accepting basis vectors after final unitary, degree ≤2T. Replace powers x_i^r by x_i on the cube. Same for deferred measurement with a polynomial number of coherent work registers; query count is preserved by padding bit queries. No claim holds for an unrestricted oracle giving many bits per call.

P2. On signs z_i=1−2x_i, parity bit p=(1−Π_i z_i)/2. Product expansion gives coefficient (-1)^(k+1)2^(k−1) for every nonempty k-subset, zero constant. Uniqueness follows by evaluating multilinear form on 1_S and recursively subtracting proper-subset coefficients. Exact degree n. If |q−p|≤ε<1/2, pointwise (1−2q)Πz_i≥1−2ε>0, so expectation over uniform independent signs is positive. Every monomial short of full degree misses at least one sign and has zero expectation after multiplication by Πz_i. Thus approximate degree n and 2T≥n, not merely exact-degree reasoning. For two indices i,j query a bit oracle with target |−> in the uniform superposition of addresses i,j. Measuring in the corresponding plus/minus basis returns their XOR exactly. Pair and XOR results; one final bit query for odd n. Cost ceil(n/2), not time. On four bits exact polynomial degree 4, lower bound two. The Guess should invoke P2 rather than saying exact degree alone forces bounded-error complexity.

P3. Full truth-table expansion gives 2^n−1 nonzero coefficients; n=2,3,4,5,6 yield full coefficients −2,4,−8,16,−32 and lower bounds 1,2,2,3,3. Independent check enumerated all truth-table inputs and compared every displayed row; the production Mobius transform subtracts values along one cube dimension at a time. No floating tolerance needed for integral rows.

## Actual primary-source body

- Beals, Buhrman, Cleve, Mosca, de Wolf, *Quantum lower bounds by polynomials* (2001), [arXiv v3](https://arxiv.org/abs/quant-ph/9802049v3), Lemmas 4.1–4.2, §6 parity. Source agrees with P1–P2.
- Farhi, Goldstone, Gutmann, Sipser, *A limit on the speed of quantum computation in determining parity* (1998), [arXiv v2](https://arxiv.org/abs/quant-ph/9802045v2), parity lower bound derivation.
- Aaronson, Ben-David, Kothari, *Separations in query complexity using cheat sheets*, STOC 2016, [arXiv v2, 9 July 2019](https://arxiv.org/abs/1511.01937v2), Theorem 2, §5.2 Theorem 13 and final proof on printed pp. 19–20. Their recursively composed RecBKK has Q=n^(1−o(1)) and certificate verification degree n^(1/4+o(1)); cheat-sheet transformation retains query hardness and summed amplified location indicators upper bound approximate degree. This is not a derivation of the missing RecBKK composition and cheat-sheet hardness lemmas. Proof gap explicitly remains; no conversion of n^o(1) into polylog is justified. In general n^o(1) can grow as exp(sqrt(log n)), faster than every fixed log power.
- de Wolf notes §11.2 and Childs notes §21.3 were downloaded; reader link de Wolf #page=102 returned HTTP 503 separately (base PDF succeeded). Access gap #9.

## Disposition

FIX P2 for source-strength inflation and bounded-error rationale; all central parity math and lab pass independently. Keep original evidence, correct through linked repair, no stronger theorem PASS without proof.

## Checks and handoffs (pinned revision)

- Independently compared all 5 legal menu settings with separate mathematics (absolute tolerance 5.1e−10 for rounded nine-decimal rows), all displayed rows, Guess key and invalid/missing/unknown input cases. Source code and reproducible independent scripts/results in the [batch evidence branch](https://github.com/alinademi/quantum-algos/tree/issue-409-batch-13-evidence/docs/audits). Total: 108 settings, 82 invalid inputs, 10 Guess keys.
- npm test: 3268 passed, 0 failed; npm run build: 345 pages; npm run typecheck: 801 files, 0 errors, 0 warnings, 181 hints. Browser: Chromium 158.0.8127.0 with axe 4.14.1; eight visits per stop (320/390/768/1280 widths in light and dark), 24 depth renders, correct/incorrect Guess and live DOM verdict, Calculate/Reset, every control changed, no overflow/console/axe automated violations; color-contrast flagged for manual check. Reduced-motion media preference set, not full native screen-reader certification. Native AT unavailable; #432.
- Canonical full reference check invoked; no completed result as of this report. 45 scoped reader links tested by logged-out HTTP GET, 41 returned HTTP 200, 4 returned 406/503. Alternative bodies obtained for affected claims where noted; #7 metadata and #9 direct logged-out accessibility remain open. No blanket reference PASS.
- Observer pre-work challenge covered precise query models, independent expected values, source bodies vs theorem proofs and separate review gates. The owner or independent observer must verify these arguments and checks before merging; no self-review.
- Focused handoff(s): [#426](https://github.com/alinademi/quantum-algos/issues/426).

## Full read for #631 (Claude Sonnet writer)

Date: 2026-12-24. Read at `0ad3dd3d` (main). Fix commit: `d581945b`. Curriculum Scope: lower bounds from the degree of polynomials that match acceptance odds; parity needs n/2 queries. This section is the writer's work, not a review.

### Claims, with the lines of the fixed lesson

| Claim | Lines | Status | Evidence |
|---|---|---|---|
| T bit queries give acceptance degree at most 2T | 2, 3, 22, 28 | PROVEN | Induction on amplitudes; de Wolf §11.2; Beals Lemmas 4.1-4.2 |
| Parity has approximate degree n and needs at least ⌈n/2⌉ queries | 3, 22, 28 | PROVEN | Correlation with the parity character; Beals; childs-notes 21.5 |
| Myth: one query gives two-bit parity, not three or more | 5, 6 | PROVEN | ⌈3/2⌉ = 2 |
| Kid: weighted sum of products; a check adds at most two switches; one product must hold all; half n checks; two at once, not three | 16 | PROVEN | Same facts in plain words |
| Two-bit parity x₁+x₂−2x₁x₂; four bits need degree 4 even with error below half | 22 | PROVEN | Expansion; same correlation argument |
| Pairing with Deutsch achieves ⌈n/2⌉; calls, not time | 22 | PROVEN | XOR of a pair in one query |
| Parity = (1−∏(1−2xᵢ))/2; a final unpaired bit costs one query | 28 | PROVEN | Product expansion |
| Farhi et al. proved the parity lower bound | 28 | SOURCE-VERIFIED | N/2 even for success just above 1/2 |
| Bounded error needs approximate degree, not exact; for parity they are equal | 28 | PROVEN | OR on two bits: (x₁+x₂+1)/3 has error 1/3 at degree 1 |
| Lab rows, notShown, Guess 2 | 35-37 | PROVEN | All 5 settings recomputed |

### Findings

- **P2, fixed.** The kid level said a check raises "the degree of its answer odds" and never said what that is.
- P3, fixed in `329dcc5d`: `truth` said "not a long row" where "not for three or more" is exact.
- P3, not fixed: the engineer level says "a final unpaired bit costs one query" without first saying that pairs are queried together; the lab intro says it computes all coefficients but shows the top one and a count.

### Sources read

All opened logged out on 2026-12-24, HTTP 200. Working copies stay outside Git (licenses not checked); re-fetch from the URL.

| Key | URL | Version | SHA-256 | Read at |
|---|---|---|---|---|
| beals-2001-polynomials | https://arxiv.org/pdf/quant-ph/9802049 | v3 | `afec116657493976b70df7dcb8b174c8c0be55a9337d9e035afd5f1fc4d9cd4c` | Lemmas 4.1-4.2, Theorem 4.8, Table 1 |
| farhi-1998-parity | https://arxiv.org/pdf/quant-ph/9802045 | v2 | `b3b8edaf09a105b089ddfe8af9204f775642e15683e9fe78c1fbf6887c5e4946` | abstract and the final N/2 argument |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=102 | copy of this date | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | §11.2 starts on PDF page 102 |
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=106 | copy of this date | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | §21.3 starts on PDF page 106 |

### Own computation

Coefficients by inclusion-exclusion over subsets (not the sim's transform) for n = 2 to 6: degree n, top coefficient, term count and bound match the lab rows.

### Newer work

The arXiv API shows no newer version of the two papers. The parity bound is tight, so it cannot improve.

### Checks

`npm test` 3482 pass; audit log 0 differences; claim records 0 problems; build 372 pages. Real browser (Chromium, own preview port, fresh build) at 320, 390, 768 and 1280px, light and dark, reduced motion: every lab option, Guess, every level open, no console errors, no overflow, no axe WCAG A or AA violations.

Not checked: screen reader (#587); keyboard order by hand; the full link replay; arXiv abstract pages were not opened (the PDFs and the arXiv API record were).

## Independent review, 2026-12-24, revision 37e0c7f5e0c7d2f37a3c41775042dd29aa473102

PASS. The review is the `Review:` line for this revision on [#631](https://github.com/alinademi/quantum-algos/issues/631).
