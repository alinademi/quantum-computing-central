# complex-numbers: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/complex-numbers.mdx` at that commit. Earlier audit: [batch-01](../batch-01.md), read only after the attack below.

**Verdict:** the lesson text is correct as it stands; no lesson sentence changed. One P2 in the tests, fixed in 9ee95da59c9579b2832d35193d2aa3a367c65e55.

**Scope (curriculum):** add, multiply and conjugate complex numbers and find their size (modulus). Every item is present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| cx-01 | A complex number is x + iy with real x, y and i^2 = -1; equal when both parts are equal; these form a field (3, 16, 26, 46) | Definition; field claim is a theorem | PROVEN | Tried to break inverse and associativity; zero has no inverse, as a field allows | P1 | OpenStax names bi, not b, the imaginary part; see Findings |
| cx-02 | Add part by part; zw = (xu - yv) + i(xv + yu) (3, 18, 26-28, 49-51) | Definition; SOURCE-VERIFIED | PROVEN | Sign of yv, swapped cross terms: 26,561 exact pairs, no failure | P1; OpenStax 3.1 | none |
| cx-03 | The conjugate flips the sign of y, a mirror image in the horizontal line (3, 18, 34, 52) | Definition | PROVEN; SOURCE-VERIFIED | Real and purely imaginary numbers | P2; OpenStax 3.1 | none |
| cx-04 | The modulus is the nonnegative root of x^2 + y^2, the straight distance from the center, and is zero only for 0 (3, 18, 34-40, 53, 57) | Definition and theorem | PROVEN; SOURCE-VERIFIED | Negative parts, zero | P2; OpenStax 8.5 | none |
| cx-05 | z times its conjugate is the squared modulus, so the modulus of a product is the product of the moduli (57) | Theorem, all z, w | PROVEN | Zero factors; exact integers up to 12 digits | P2 | none |
| cx-06 | Multiplying is not part by part; i times i is -1, not i (5-6) | Counterexample | PROVEN | Part by part gives (0 x 0, 1 x 1) = i, so "not i" names the right wrong answer | P1 | none |
| cx-07 | Multiplying by i is a quarter turn to the left; in general multiplication turns and scales (20) | Theorem; a nonzero factor for the turn | PROVEN | A zero factor has no turn; the next sentence says a zero arrow has no direction | P3 | none |
| cx-08 | No real number squares to -1; no phase at zero (57, 20, 40) | Theorem | PROVEN | Squares of reals are at least 0 | P1, P3 | none |
| cx-09 | Worked numbers: 4 + 5i, -1 + 7i, 3 - 4i, size 5 (18, 28-38) | Example | PROVEN | Redone by hand | P4 | none |
| cx-10 | Qubit amplitudes are complex; coherent contributions to the same outcome add before the squared modulus (63) | Model statement | SOURCE-VERIFIED | Tried distinguishable paths: there the chances add, but the line says "coherent" and "same outcome" | Aaronson 2.1, p. 14: complex amplitudes, eqs. (2.1) to (2.3), the sum before the squared modulus; 3.3, pp. 22-23: the sum over paths | none |
| cx-11 | Lab: integer parts, exact sums, products, conjugates and sizes (65-67) | Math calculation | PROVEN; tested | See Lab | Lab, P5 | F1 |
| cx-12 | Guess: (3 + 4i)(1 + i) = -1 + 7i (66) | Example | PROVEN | none broke | P4 | none |

## Proofs

**P1.** Send x + iy to the real matrix [[x, -y], [y, x]]. Sums go to sums. The product of the matrices for (x, y) and (u, v) is [[xu - yv, -(xv + yu)], [xv + yu, xu - yv]], the matrix for the stated product. So associativity and the distributive law come from matrices; the product rule is symmetric in the two factors, so it commutes. (0, 1) squares to (-1, 0). If (x, y) is not zero, (x, -y)/(x^2 + y^2) is its inverse. So this is a field. For real x, x^2 >= 0, so x^2 = -1 has no real solution. Expanding (x + iy)(u + iv) with i^2 = -1 gives the same formula, so "distributive law plus i^2 = -1" is enough.

**P2.** z z* = (x + iy)(x - iy) = x^2 + y^2 = |z|^2, which is zero only if x = y = 0. By the product rule (zw)* = (xu - yv) - i(xv + yu) = z* w*. So |zw|^2 = z z* w w* = |z|^2 |w|^2. Both |zw| and |z||w| are nonnegative, so they are equal.

**P3.** i(x + iy) = -y + ix is the counterclockwise quarter turn of (x, y). For w not zero, w = |w|(a + ib) with a^2 + b^2 = 1, and multiplying by a + ib is the matrix [[a, -b], [b, a]], a rotation; |w| scales. The zero arrow has no direction to turn.

**P4.** (3 + 4i) + (1 + i) = 4 + 5i. (3 + 4i)(1 + i) = 3 + 3i + 4i - 4 = -1 + 7i. sqrt(9 + 16) = 5.

**P5.** The lab's integer root starts at x = n >= 2 and steps to floor((x + floor(n/x))/2). By the mean inequality each step stays at or above r = floor(sqrt n), and it falls strictly while x > r. So it stops at r. Then r^2 = n decides between a whole number and a root left as is.

## Lab

26,561 pairs were run through the sim: all pairs with parts from -4 to 4, and 20,000 random pairs with up to 12 digits per part. Expected text came from a separate Python program with exact integers. All six rows agree as exact strings.

In the browser 17 pairs were typed, among them zero, -0-0i, 12-digit parts, 13 digits, 1.5, 3+4j, 4i+3, i3, 3+-4i, empty and markup. Bad input gives a plain message and clears the old rows. Reset and the Guess work. No console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `src/lib/sims/complex-numbers.test.ts` | No test looked at the text of a purely imaginary result. A lab that shows 3i for -3i passed all tests. (The other rows were already pinned for the starting pair.) | 9ee95da59c9579b2832d35193d2aa3a367c65e55: one pair with a purely imaginary number, every label and value worked out by hand. The wrong version now fails. |

P3 (fixed later, see the last section): the lab also takes a pair such as 1,5 as 1 + 5i. A reader who writes a decimal comma gets 1 + 5i for 1.5 without a message, and the hint does not mention pairs. The rows show 1 - 5i as the conjugate, so the reading is visible. An older test relies on the pair form.

Source difference (P3, not fixed): OpenStax 3.1 calls bi the imaginary part of a + bi. The lesson calls the real number y the imaginary part (line 26), which is the usual convention and is stated openly. Errata entries 23816 and 23805 asked OpenStax to change this; the page still says bi. A reader who follows the link sees two names, not two formulas.

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers | `9e94714d3ba596f1bb4f316c057c52bb244c61234c7315e2e93af24c40fc9236` | "Multiplying Complex Numbers Together": (ac - bd) + (ad + bc)i; box "The Complex Conjugate" |
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers | `1f347b61b472c6562946a9d6d8df0888aeaf34320fdc6abd3da470d3bf95b8d7` | box "Absolute Value of a Complex Number"; r is the modulus and theta the argument; box "Products of Complex Numbers in Polar Form" |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=22 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` (file made 2020-09-21, 260 pages; no license stated, kept outside git) | PDF page 14, equations (2.1) to (2.3); section 3.3, PDF pages 22-23: amplitudes of paths to the same output are summed |

OpenStax pages: Precalculus 2e, content version 789b540, archive 20260604.144757, revised 2026-06-12, CC BY-NC-SA 4.0 by the notice on the page. Copies are kept outside git; the same URLs return them. The bytes can change when the page is rebuilt.

Errata: all 273 entries of the OpenStax errata list for Precalculus 2e (58 current, 215 archived; read 2026-12-25 through https://openstax.org/apps/cms/api/errata/) were filtered for sections 3.1, 5.1, 5.2, 7.3 and 8.5. They concern exercises, figure labels, answer keys and wording ("subtend", the name "imaginary part"). None changes a definition or formula used here.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: cx-10. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- Native screen readers (#587). The page itself did not change, so the four-width layout sweep was not repeated; the lab was driven by keyboard at 390 px in Chromium.
- JavaScript engines other than V8. The stated tolerance is "tested" and "runtime-dependent", which is what was tested.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, fixed in ca2ccd500595c53283788a81f128759a1c3e2e45: the hint now says that a comma splits the parts, so 1,5 means 1+5i.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| cx-11b | In both fields 1,5 means 1+5i (hint) | PROVEN | Typed in the browser: conjugate 1 - 5i, modulus √(26); older test of the pair form |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number and every changed sentence was checked by hand, and none was wrong. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `complex-numbers.test.ts` and, because they use the same code, `euler-formula.test.ts`. A script changed the lab code in 96 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 22 changes passed (that count ran only `complex-numbers.test.ts`), now 15 do. 1 more makes the lab run without end (a square root loop), so the test run hangs. Of those left, 8 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 5 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 965 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
