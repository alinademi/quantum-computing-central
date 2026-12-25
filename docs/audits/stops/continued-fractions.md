# continued-fractions: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/continued-fractions.mdx`, S is `src/lib/sims/continued-fractions.ts`, T is `src/lib/sims/continued-fractions.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. The formulas, bounds and examples hold. The order-finding step used y, Q, a and N without saying what they are, and the page said when convergents are not the closest fractions but never when they are.

Checks ran in Python 3.12 with integers and exact fractions. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| cf-01 | Floor, subtract, invert ends for every rational and gives [2;3] for 7/3 and [−3;1,2] for −7/3 (L:3, 16, 18, 32, 46) | Theorem; d > 0 | PROVEN | Integers, 0, negatives; n/d for d < 90 | P1 |
| cf-02 | Each rational has one expansion with last term ≥ 2 (when longer than one term) and one other ending; [a0] is also [a0−1;1] (L:46) | Theorem | PROVEN | a0 = 0 and negative a0 | P1 |
| cf-03 | Convergents get closer at every step and end at the input (L:3) | Theorem; canonical expansion | PROVEN | Strict fall of the error for all n/d, d < 90. The other ending breaks it: [0;1,1] has errors 1/2, 1/2, 0. The method on the page always gives the canonical one | P2 |
| cf-04 | Recurrence and starting values; p_k q_(k−1) − p_(k−1) q_k = (−1)^(k−1); reduced (L:48 to 55) | Theorem | PROVEN | k = 0 gives −1 | P2 |
| cf-05 | abs(x − p_k/q_k) < 1/q_k² (L:55) | Theorem; real x, canonical expansion if rational | PROVEN | x = 1 written as [0;1] would fail at k = 0 (error 1); the lesson asks for the canonical expansion | P2; de Wolf 5.4, PDF page 54 |
| cf-06 | Legendre: a reduced p/q with abs(x − p/q) < 1/(2q²) is a convergent; also for negative x; strictness matters, x = 1/2 and 1/1 (L:55) | Theorem; real x, q > 0 | PROVEN | Every reduced p/q, q < 60, for x = n/d, d < 50. The danger is a convergent of the other ending only: never inside the strict bound. At equality 96 of 288 cases are not convergents | P3; Lynn, Bounds |
| cf-07 | Myth: for 2/7 and denominator ≤ 2 the closest is 1/2, not a convergent (L:6, 40) | Counterexample | PROVEN | Candidates 0, 1/2, 1 | Errors 2/7, 3/14, 5/7 |
| cf-08 | When a convergent is a closest fraction (Scope: "the best nearby small fraction") | Scope fact | FALSE | Missing. de Wolf 5.4 and the Lynn page state it for every convergent; that is false for the first one: for 2/3, 1/1 beats 0/1 with the same denominator | P4; added for k ≥ 1 |
| cf-09 | 171/1024 = [0;5,1,84,2], convergents 0/1, 1/5, 1/6, 85/509, 171/1024; 1/6 is off by 1/3072 (L:36 to 40) | Worked numbers | PROVEN | Recomputed | 1024 = 5·171+169, 171 = 169+2, 169 = 84·2+1 |
| cf-10 | The closest p for a given q is floor(qx) or floor(qx)+1 (L:57) | Theorem | PROVEN | Integer qx, negative x | P5 |
| cf-11 | If gcd(s,r) = 1 and abs(y/Q − s/r) < 1/(2r²), s/r is a convergent of y/Q (L:59) | Theorem | PROVEN | r = 1, s = 0 | P3 with q = r |
| cf-12 | y, Q, the base a and the modulus N of the order-finding step (L:59) | Definitions | FALSE | Used but not defined on the page; a already meant the terms and the floor | Defined; the base is now b |
| cf-13 | 171/1024 is within 1/72 of 1/6; 2 has order 6 modulo 21; 341/1024 is near 1/3 and 2³ mod 21 = 8 (L:59) | Worked numbers | PROVEN | The ideal circuit with Q = 1024 gives y = 171 and y = 341 with probability 0.114 each, so both are likely outcomes | 1/3072 < 1/72; 341/1024 − 1/3 = −1/3072 |
| cf-14 | b^q ≡ 1 only means that q is a multiple of the order (L:59) | Theorem | PROVEN | q = 12 passes, the order is 6 | q = kr+t gives b^t ≡ 1, so t = 0 |
| cf-15 | Reducing s/r can hide the order; one sample does not promise it (L:20, 40, 59) | Theorem and limit | PROVEN | 2/6 = 1/3 | Aaronson 21.1, PDF pages 171, 172; de Wolf 5.3 |
| cf-16 | Lab, tie rule, Guess 1/6 and its reason (L:57, 65; S) | Exact calculation | PROVEN | 5,146 settings, see below. The reason said "any other reduced fraction is at least 1/126 away" with the limit only in the sentence before; now it is in the same sentence | abs(p/q − 1/6) ≥ 1/(6q) ≥ 1/126 |

## Proofs

**P1, expansion.** With s = n − d·floor(n/d), 0 ≤ s < d. If s > 0 then n/d = a + 1/(d/s), and the denominators d > s > ... fall, so the steps end. A step after the first inverts a number in (0,1), so later terms are ≥ 1 and a last later term is an integer above 1. The floor choice is forced at each step when the tail is above 1; the only freedom is a last term c ≥ 2 written as c−1 then 1. For one term, a0 = (a0−1) + 1/1.

**P2, convergents.** Let t > 1 be the tail after a_k. Induction on the recurrence gives x = (t p_k + p_(k−1))/(t q_k + q_(k−1)). The determinant D_k = p_k q_(k−1) − p_(k−1) q_k satisfies D_k = −D_(k−1) and D_0 = −1, so D_k = (−1)^(k−1) and p_k/q_k is reduced. Then abs(x − p_k/q_k) = 1/(q_k (t q_k + q_(k−1))), below 1/q_k² because t > 1. Let e_k = q_k x − p_k. The formula for x gives e_(k−1) = −t e_k, so abs(e_k) falls strictly while e_k is not 0, signs alternate, and q_k never falls. So abs(e_k)/q_k falls strictly.

**P3, Legendre.** Let p/q be reduced and x not equal to p/q. Of the two expansions of p/q take the one, with last index n, for which (−1)^n has the sign of x − p/q. Let u/v be the convergent before the last. Solve x = (t p + u)/(t q + v) for t. The determinant gives x − p/q = (−1)^n/(q(tq + v)), so t q + v = 1/(q·abs(x − p/q)) > 2q, and v ≤ q, so t > 1. A tail above 1 keeps all floor choices, so p/q is a convergent of the canonical expansion of x. If x = p/q it is the last convergent.

**P4, closest fraction.** Let k ≥ 1 and suppose P/Q with 1 ≤ Q ≤ q_k is strictly closer to x than p_k/q_k. Then x is not p_k/q_k and k+1 exists, with q_(k+1) ≥ q_k + q_(k−1) > q_k. The determinant is ±1, so (P,Q) = u(p_k,q_k) + v(p_(k+1),q_(k+1)) with integers u, v. If v = 0, then P/Q = p_k/q_k. If v is not 0, then 0 < Q < q_(k+1) forces u and v to be nonzero with opposite signs. The numbers e_k and e_(k+1) have opposite signs or the second is 0, so abs(Qx − P) = abs(u e_k) + abs(v e_(k+1)) ≥ abs(e_k). Divide by Q ≤ q_k: P/Q is not closer. For k = 0 the step q_1 > q_0 fails when a_1 = 1, as for 2/3.

**P5, one denominator.** abs(x − p/q) = abs(qx − p)/q, and the integers closest to qx are floor(qx) or floor(qx)+1. Trying every q up to D finds a closest fraction, because its reduced form has a denominator at most D.

## Source manifest

All fetched on 2026-12-25, logged out, free to read. The copies stay outside git because no licence to redistribute was checked; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | HTTP | Places read |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | author copy, as served on 2026-12-25 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | 200 | Sections 5.3 and 5.4 (PDF pages 52 to 54) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | author copy, as served on 2026-12-25 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | 200 | Section 21.1 (PDF pages 170 to 172) |
| lynn-continued-fractions | https://crypto.stanford.edu/pbc/notes/contfrac/converge.html | undated page | 77028fc81b3e48483f35d293e8dee86be2ee817bf0fafb3453933e9954048ffb | 200 | Convergence, Intermediate Convergents, Bounds (both theorems and their proofs) |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab comparison

The script `check.py` recomputed every row of the lab from its own formulas and compared the text exactly. 5,146 settings: all n/d with abs(n) ≤ 60 and d ≤ 40 with varied limits, 300 outcomes y/1024, 40-digit inputs, ties and zero. 0 differences. In a real browser at 320px, 14 settings, hostile input included (empty, zero, negative, too large, letters, commas, decimals), gave the same text as the calculation, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all three levels. Wrong results were planted in the lab one at a time: 3 of 7 at the audited commit went unnoticed by the tests; after the first repair 1 did, and it changes no result: when the closest fraction has the same denominator as a convergent, it is a convergent (P4 for k ≥ 1, where no tie is possible; for k = 0, if the integer above is closer then a_1 = 1 and it is the next convergent; a tie goes to the smaller).

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:59 | y, Q, the base and N undefined, and the letter a used for two things | [62cf326f](https://github.com/alinademi/quantum-computing-central/commit/62cf326faf1c5356f0dadd9494d8b13973838736) |
| P2 | L:40, 55 | The page never said when a convergent is a best fraction, half of the Scope sentence | [3748c8ea](https://github.com/alinademi/quantum-computing-central/commit/3748c8eacae0654455b022f3288148206c0d4dd9) |
| P2 | T | The tests missed 2 real wrong readouts of 7 planted: an unreduced input and a zero error | [066b7c09](https://github.com/alinademi/quantum-computing-central/commit/066b7c09fd454f81f2fcfd8c66a53e8a57ab652d) |
| P3 | S:69, 89 | Letters or "10,000" gave "at most 40 digits", while the limit is 1 to 10000; the bound in the Guess reason read as if it held for all fractions | [88a83f91](https://github.com/alinademi/quantum-computing-central/commit/88a83f912246b45614853aaaeb2c86a208d71610) |

## Changed claims, 2026-12-25, revision 3e75645501f6a5b7c8d3897d399c1467bb8e9566

For k ≥ 1 no fraction with denominator at most q_k is closer to x than p_k/q_k (P4). The new test tries every fraction for all n/d with abs(n) ≤ 40 and d ≤ 40, and holds the counterexample 2/3 for k = 0. The student level says the same in words. The order-finding step defines y, Q, the base b and N.

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [0d8a193f](https://github.com/alinademi/quantum-computing-central/commit/0d8a193f6d06fa3c78b8349ce7454007f39c8b92).

P2: the student level said that a close convergent proposes the order, but not close to what (line 40). P3: the linked page states its theorem for x ≥ 0 only, now said next to the shift argument (line 55).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cf-L1 | In order finding the measured fraction is likely to be close to s/r with r the unknown order (line 40) | SOURCE-VERIFIED | de Wolf 5.3: the measured b/q is not exactly c/r but within 1/(2q) of it with probability at least 4/π²; c is not known |
| cf-L2 | Adding an integer to x and p/q keeps the error and the denominator (line 55) | PROVEN | (x + m) − (p + mq)/q = x − p/q, and gcd(p + mq, q) = gcd(p, q) |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [21fd6cf3](https://github.com/alinademi/quantum-computing-central/commit/21fd6cf3aa90d5e3a2aec76e51c41f8917e8ca74), [7a9d0191](https://github.com/alinademi/quantum-computing-central/commit/7a9d0191ea0d28c51e94ddfa6f250b2fed9777b8).

P2: "floor" and its brackets had no meaning at student level (lines 3, 32). P3: the error bound stood before the condition that the expansion is the canonical one (line 55). P2: no test read a list with one term.

The final run changed the lab file in 114 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 109. The 5 that no test sees change nothing a reader can get: four in the rule for ties, which never acts because denominators are tried from small to large and the smaller numerator first; and one that compares only denominators, which is harmless by P4 as said above. The run does not cover faults of other kinds, such as two changes at once.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cf-M1 | The floor of x is the largest whole number not above x (lines 3, 32) | PROVEN consistent | Definition; −7/3 gives −3 as on the page |
| cf-M2 | For the ending [a₀−1; 1] the first convergent has error exactly 1, so the strict bound 1/q² fails (line 55) | PROVEN | x = a₀ and q = 1: a₀ − (a₀ − 1) = 1 |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay were not run; no source row or reader link in the registry changed.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 225 settings: no accepted input changed its result. The error bound was tried on every convergent of 19,039 fractions with denominators up to 79, negative ones included. Errors were planted in the lab code to see if its tests fail.
