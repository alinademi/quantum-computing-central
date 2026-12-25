# euler-formula: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/euler-formula.mdx` at that commit. Earlier audit: [batch-01](../batch-01.md), read only after the attack below.

**Verdict of the first pass:** no wrong statement in the lesson text; one P2 in the tests, fixed in ab5bb4dba7b9e4ab1764ddca381f9e4126d25bdb. The review then found F2 below, which this pass had missed.

**Scope (curriculum):** write a complex number as size and angle, r e^(i theta), and see why multiplying adds angles. Every item is present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| eu-01 | e^(i theta) = cos theta + i sin theta for every real theta in radians (3, 18, 28-32, 53-57) | Theorem | PROVEN; SOURCE-VERIFIED | Degrees would break it: the text says radians each time | P1; Aaronson (3.4) | none |
| eu-02 | It follows by splitting even and odd powers of the absolutely convergent series (59) | Derivation | PROVEN | Is the reordering allowed: yes, by absolute convergence. Are the series the circle's coordinates: proved, not assumed | P1 | none |
| eu-03 | Every nonzero z is r e^(i theta) with r = modulus of z > 0, x = r cos theta, y = r sin theta (3, 16-18, 28-32, 53, 62) | Theorem, z not 0 | PROVEN; SOURCE-VERIFIED | z = 0 is excluded each time | P2; OpenStax 8.5 | none |
| eu-04 | The angle is fixed up to whole turns; the principal choice in (-pi, pi] is unique and jumps at the negative real axis (22, 34, 65) | Theorem | PROVEN | End points: pi is in, -pi is out; -1 gives pi | P2 | none |
| eu-05 | Sizes multiply and angles add modulo 2 pi (2-3, 20, 34-41, 67-71) | Theorem, both factors nonzero in the angle part | PROVEN; SOURCE-VERIFIED | Negative angles, sums past pi and below -pi; 9,026 pairs, no failure | P3; OpenStax 8.5 | none |
| eu-06 | The sum need not be the principal angle: -1 times -1 is 1, with pi + pi = 2 pi against 0 (5-6, 47, 71) | Counterexample | PROVEN | Recomputed | P3 | none |
| eu-07 | At zero there is no argument, and 0 times e^(i theta) is 0 for every theta (16, 22, 47, 71) | Theorem | PROVEN | Lab shows "Undefined at zero" | P2 | none |
| eu-08 | Worked numbers: 2i times i = -2, both angles pi/2, sum pi; e is about 2.718 (18-20, 43-47) | Example | PROVEN | 1 + 1 + 1/2 + 1/6 + ... = 2.71828... | P3 | none |
| eu-09 | Phase gives the direction of an amplitude; the Fourier transform uses numbers on the unit circle (77) | Model statement | SOURCE-VERIFIED | none broke | de Wolf notes, Appendix B.1, PDF p. 211 (printed 199): magnitude, and the angle with the positive horizontal axis; the lesson calls this angle the phase; Aaronson 20.1, p. 160: the Fourier transform. Aaronson 3.3.1, p. 23, has only the global phase | none |
| eu-10 | Lab: integer parts from -100 to 100, exact product against polar form, wrapped angles (79-81) | Math calculation | Tested within 1e-8 | See Lab | Lab | F1 |
| eu-11 | Guess: 2i times i is -2 (80) | Example | PROVEN | none broke | P3 | none |

## Proofs

Sine and cosine are the coordinates of the unit circle by arc length. The [trigonometry ledger](trigonometry.md) proves c' = -s, s' = c with start (1, 0), that this system has only one solution (P1), and the addition formulas (P2).

**P1.** The terms |w|^n/n! have a sum by the ratio test, so the series for e^w converges absolutely and may be regrouped. At w = i theta, i^(2k) = (-1)^k and i^(2k+1) = i(-1)^k, so the sum is C + iS with C = sum (-1)^k theta^(2k)/(2k)! and S = sum (-1)^k theta^(2k+1)/(2k+1)!. A power series may be differentiated term by term: C' = -S, S' = C, and C(0) = 1, S(0) = 0. The solution is unique, so C = cos and S = sin.

**P2.** For z not 0, z/|z| lies on the unit circle. Arc length from (1, 0) covers the circle once in 2 pi, so exactly one theta in (-pi, pi] gives this point, and all others differ by whole turns. Just above the negative real axis theta is near pi, just below it is near -pi: a jump. For z = 0, r = 0 and r e^(i theta) = 0 for every theta, so no angle is singled out.

**P3.** By the addition formulas, (cos theta + i sin theta)(cos phi + i sin phi) = cos(theta + phi) + i sin(theta + phi). Multiply by the positive reals r and s: the product has modulus rs > 0 and argument theta + phi, up to whole turns. For 2i and i: modulus 2, angle pi, so -2. For -1 and -1: angle 2 pi, the same direction as 0, product 1. Two principal angles add to a value in (-2 pi, 2 pi], so one full turn is always enough to wrap.

## Lab

9,026 pairs were run through the sim: all pairs with parts from -3 to 3, all pairs with parts in {-100, -1, 0, 1, 100}, and 6,000 random pairs. A separate Python program (60 digits) checked each row without an arctangent: the cosine and sine of the shown angle must equal x/r and y/r, and the angle must be on the right side of the axis and in (-pi, pi]. The largest difference in any row is 1.0e-10 (sum of two rounded angles). The page states 1e-8. Exact rows agree as exact strings.

In the browser 13 pairs were typed, among them -1 and -1 (sum 6.2831853072, principal angle 0), -100-100i and 100-100i (sum -pi, principal angle +pi), zero with and without a partner, 101, 1.5 and empty. All rows are right and bad input gives a plain message. Reset and the Guess work. No console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `src/lib/sims/euler-formula.test.ts` | The test named "Lab controls, exact and approximate outputs, and domain restrictions" checked one full row and one prefix. Six wrong versions of the lab (the unwrapped sum shown as the principal angle, the size of z shown as the product of sizes, a plus for a minus in the polar product, and so on) passed all tests. | ab5bb4dba7b9e4ab1764ddca381f9e4126d25bdb: one pair with a wrapped sum and a negative imaginary part, (-1 + 2i)(-3 + i) = 1 - 7i, with every label and value fixed. All six wrong versions now fail. |

OpenStax 8.5 gives the polar form and the product rule but does not write e^(i theta). The lesson cites Aaronson (3.4) next to it for that, so the pair of sources covers the claim.

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers | `1f347b61b472c6562946a9d6d8df0888aeaf34320fdc6abd3da470d3bf95b8d7` | box "Absolute Value of a Complex Number"; r is the modulus and theta the argument; box "Products of Complex Numbers in Polar Form" |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=22 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` (file made 2020-09-21, 260 pages; no license stated, kept outside git) | section 3.2, equation (3.4); section 3.3.1 on PDF page 23; section 20.1 on PDF page 160 |

OpenStax pages: Precalculus 2e, content version 789b540, archive 20260604.144757, revised 2026-06-12, CC BY-NC-SA 4.0 by the notice on the page. Copies are kept outside git; the same URLs return them. The bytes can change when the page is rebuilt.

Errata: all 273 entries of the OpenStax errata list for Precalculus 2e (58 current, 215 archived; read 2026-12-25 through https://openstax.org/apps/cms/api/errata/) were filtered for sections 3.1, 5.1, 5.2, 7.3 and 8.5. They concern exercises, figure labels, answer keys and wording ("subtend", the name "imaginary part"). None changes a definition or formula used here.

The text of the Aaronson notes has no correction list; the site was not searched for one.

For eu-09, not cited in the lesson: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, PDF p. 211, SHA-256 `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1`.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: eu-09. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

- Native screen readers (#587). The page itself did not change, so the four-width layout sweep was not repeated; the lab was driven by keyboard at 390 px in Chromium.
- JavaScript engines other than V8. The stated tolerance is "tested" and "runtime-dependent", which is what was tested.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- F2, P2, fixed in 88401916d14f031b64e9de9cfd72e34dfa7e1d4e (lines 34-44, 70-76): the Scope asks why angles add. The page gave the addition formulas as the reason, but they were neither on the page nor in a lesson it needs. The student level now multiplies out the product and names the two brackets. The engineer level states both formulas. OpenStax 7.2 is a new reading link.
- P3, fixed in 272806b0b6659511068e273d6eeaa58d4938c8e6 (`src/lib/sims/euler-formula.ts:36`): the tenth decimal of "Multiply the moduli" could be off by one, for example for 57+94i and 14-39i. It is now rounded in exact integers. Over all 3,955,520 possible products a plain square root still missed the last digit 11,231 times, so that shorter fix was not enough. The test failed before the fix.
- P3, fixed in the same commit: the hint says that 1,5 means 1+5i.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| eu-05b | (cos a + i sin a)(cos b + i sin b) = (cos a cos b - sin a sin b) + i(sin a cos b + cos a sin b) | PROVEN | Expand; the only sign change is i² = -1 on sin a sin b |
| eu-05c | cos(a + b) = cos a cos b - sin a sin b and sin(a + b) = sin a cos b + cos a sin b, for all real a, b | PROVEN; SOURCE-VERIFIED | [trigonometry ledger](trigonometry.md), P2; OpenStax 7.2, sum formulas for cosine and sine |
| eu-10b | The product of the moduli is rounded right at the tenth decimal | PROVEN | floor(sqrt(4n·10^20)) = f; floor((f + 1)/2) is sqrt(n)·10^10 rounded to the nearest integer; a tie would need 4n·10^20 to be an odd square, which it is not. The result is below 2^53, and its division by 10^10 prints back as the same 10 decimals (checked for all products) |

New source, fetched 2026-12-25, logged out, HTTP 200: abramson-2021-precalc, https://openstax.org/books/precalculus-2e/pages/7-2-sum-and-difference-identities, SHA-256 `8449b4639d1fbef2ae0e7fd333378d645f274a18dbc54aff69cb5fdef2791cbc`, CC BY-NC-SA 4.0. Checked: the sum formulas for cosine and for sine.

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, the addition formulas were expanded by hand, and 60,135 products of moduli were checked with an exact bracket. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `euler-formula.test.ts` only. A script changed the lab code in 98 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 32 changes passed, now 19 do. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 8 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,294 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
