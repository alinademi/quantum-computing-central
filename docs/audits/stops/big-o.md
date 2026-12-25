# big-o: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/big-o.mdx`, S is `src/lib/sims/big-o.ts`, T is `src/lib/sims/big-o.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. The definition, the examples and the growth proof hold. Two levels did not say what exponential growth is, and the lab tests missed some wrong readouts.

Checks ran in Python 3.12 with integers and exact fractions. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| bo-01 | T in O(f) iff there are C > 0 and n0 with T(n) ≤ C f(n) for all n ≥ n0 (L:3, 22, 26, 34 to 41) | Definition; T, f ≥ 0 on positive integers | PROVEN | Zeros of f: if f(n) = 0 for large n then T must be 0 there, as the definition says | Same as Watrous (PDF page 178) and MCS Definition 13.7.9 |
| bo-02 | Fixed factors and small inputs do not change the class (L:3, 22) | Theorem | PROVEN | Factor that depends on n breaks it; the page says "fixed" | P1 |
| bo-03 | Myth: n² is 100 and 100n is 1000 at n = 10; O is only an upper bound (L:6) | Counterexample | PROVEN | Also true with no small-n effect: a linear count is O(n²) | Direct |
| bo-04 | n cards: n checks, n² ordered pairs, 2^n choices; 4, 16, 16 and 8, 64, 256 (L:18, 20, 28) | Counting | PROVEN | n = 1; pairs with a card itself are needed for n², and the page says so | Listed one by one in T |
| bo-05 | Doubling n doubles n, multiplies n² by 4, squares 2^n (L:28) | Identity | PROVEN | All n to 128 | 2^(2n) = (2^n)² |
| bo-06 | 3n+5 ≤ 8n from n = 1; n in O(n²) (L:30, 43) | Inequality | PROVEN | n to 100,000 | 5 ≤ 5n; n ≤ n² |
| bo-07 | 2^n is not in O(n^k) for fixed k; ratio 2(n/(n+1))^k (L:30, 45) | Theorem; k fixed | PROVEN | k to 39: ratio is at least 3/2 from n = 4k. k = n breaks it, and the page says so | P2; MCS Corollary 13.7.4 |
| bo-08 | n^n ≥ 2^n for n ≥ 2 (L:45) | Inequality | PROVEN | Fails at n = 1 only, which is left out | n ≥ 2 |
| bo-09 | Student and engineer levels tell polynomial from exponential growth (Scope) | Scope fact | FALSE | The student level never named exponential growth; the engineer level used "exponential in n" (L:47) with no definition, so a reader could take "not polynomial" for "exponential" | P3; added |
| bo-10 | N = 2^n strings; a count linear in N is exponential in n (L:47) | Theorem | PROVEN | aN = a·2^n ≥ 1.5^n for large n, any a > 0 | Direct |
| bo-11 | n^(log₂n) is neither polynomially bounded nor at least c^n (added) | Theorem | PROVEN | Compared with n^10 and 1.01^n | P3 |
| bo-12 | Lab, Guess and its reason (L:55; S) | Exact calculation | PROVEN | All 128 settings | Lab comparison |

## Proofs

**P1, class.** If T ≤ C f from n0 on, then aT ≤ (aC) f for a > 0, and dividing by a goes back. Changing T at finitely many n is covered by a larger n0.

**P2, 2^n.** Let r_n = 2^n/n^k. Then r_(n+1)/r_n = 2(n/(n+1))^k. By Bernoulli, (1 − 1/(n+1))^k ≥ 1 − k/(n+1), which is at least 3/4 when n+1 ≥ 4k. So from there r grows by a factor of at least 3/2 each step and passes every constant C.

**P3, between.** n^(log₂n) = 2^((log₂n)²). Divided by n^k it is 2^(log₂n (log₂n − k)), which has no bound. For c > 1, (log₂n)²/n tends to 0, so (log₂n)² < n log₂c for large n, and the count is then below c^n.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv v1 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Asymptotic notation (PDF pages 177, 178), Polynomial versus exponential cost (PDF pages 180, 181) |
| lehman-2015-mcs | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf | 18 May 2015 | a07e73979a55f0be10633fcba12c0195f4475288a9b84331c8eb0de0e0a1571a | Section 13.7 (PDF pages 537 to 541), Definition 13.7.9 |

Watrous calls the cost of the number field sieve exponential although it is below c^n for every c > 1. The page therefore states its own meaning and says that some texts use the word more widely.

No row of this ledger has the status SOURCE-VERIFIED, so the check of cited pages on 2026-12-25 opened none.

## Lab comparison

All 128 settings were rebuilt by repeated adding and doubling and compared as text: 0 differences. In a real browser at 320 and 1280px, 15 inputs, hostile input included (empty, zero, negative, decimal, letters, commas, too long), gave the calculator's text, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all levels. Of 10 wrong results planted in the lab, the old tests missed 3; the final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:30, 45 to 47 | Exponential growth not named at student level and not defined at engineer level (bo-09) | [c818b68f](https://github.com/alinademi/quantum-computing-central/commit/c818b68feb8294415d0448e9b80b1dff4fe2a95c) |
| P2 | T | The tests missed 3 of 10 wrong readouts: both parts of the 100n row, and the linear row | [1e456caa](https://github.com/alinademi/quantum-computing-central/commit/1e456caabf2fa5ed011b0695b8626208cda9f1ee) |
| P3 | S:27 | Counts of up to 78 digits with nothing to show their size; the lab now adds "(39 digits)" | [1e456caa](https://github.com/alinademi/quantum-computing-central/commit/1e456caabf2fa5ed011b0695b8626208cda9f1ee) |

## Changed claims, 2026-12-25, revision 1e456caabf2fa5ed011b0695b8626208cda9f1ee

The student level names exponential growth, the engineer level defines it and gives a count between the two classes (P3). Long counts in the lab show their number of digits.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [9108329b](https://github.com/alinademi/quantum-computing-central/commit/9108329b4737e3b430d3101beabab9c6e73a1d8d).

P3: "oracle queries" had no meaning on the page (line 49). All three levels were read again; nothing else changed.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bo-L1 | A query is one use of a given function (line 49) | PROVEN consistent | Wording of the query model on this site |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [09188e05](https://github.com/alinademi/quantum-computing-central/commit/09188e05eaed52dfbc8472fc3845cfc07d93be54), [7a9d0191](https://github.com/alinademi/quantum-computing-central/commit/7a9d0191ea0d28c51e94ddfa6f250b2fed9777b8).

P3: "gate" had no meaning (line 26).

The final run changed the lab file in 50 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see all 50. The run does not cover faults of other kinds, such as two changes at once.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bo-M1 | A gate is one basic step of a circuit (line 26) | PROVEN consistent | Wording of the site's circuit lessons |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay; no source row or reader link changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 75 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
