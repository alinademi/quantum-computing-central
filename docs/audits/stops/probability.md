# probability: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Lines refer to `src/content/stops/probability.mdx` at that commit. Earlier audit: [batch 01](../batch-01.md), section 5. It was read after this attack.

**Scope:** Use outcomes, odds that sum to 1, independence, conditional odds, averages and spread.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pr-01 | Outcome chances are in [0,1] and sum to one; an event adds its outcomes; P(whole) = 1, P(empty) = 0 (3, 16, 28, 38) | Definition; finite nonempty set | PROVEN | Zero-weight outcomes, one-point space, empty event | P1; OpenStax 3.1 |
| pr-02 | P(A or B) = P(A) + P(B) - P(A and B); the last term drops for disjoint events (28) | Theorem | PROVEN | All event pairs on random spaces | P1 |
| pr-03 | P(A given B) = P(A and B)/P(B), only for P(B) > 0 (18, 30, 38) | Definition | SOURCE-VERIFIED | P(B) = 0 is stated as undefined at all three levels | OpenStax 3.1 |
| pr-04 | Independent means P(A and B) = P(A)P(B); for P(B) > 0 this is the same as P(A given B) = P(A) (18, 30, 38) | Definition and equivalence | PROVEN | P(A) = 0, P(B) = 0, P(B) = 1 | P2; OpenStax 3.2 |
| pr-05 | An event of zero chance is independent of every event (38) | Theorem | PROVEN | none broke it | P2 |
| pr-06 | Labels 00 and 11: both bits fair, joint 1/2, not independent (5-6, 18, 30, 49) | Counterexample | PROVEN | none broke it | 1/2 is not 1/4 |
| pr-07 | Four equal labels: marginals 1/2, joint 1/4, conditional 1/2, mean 1, E[X^2] = 3/2, variance 1/2, SD sqrt(1/2) (16-20, 30-32, 49) | Computation | PROVEN | none broke it | P3 |
| pr-08 | Mean, variance and SD definitions; variance = E[X^2] - mean^2 (20, 32, 40-47) | Definition and theorem; real X, finite set | PROVEN | Negative and fractional X | P3; OpenStax 4.2 |
| pr-09 | Variance is zero exactly when X is constant on outcomes with positive chance (20, 32, 47) | Equivalence | PROVEN | X differs only on a zero-chance outcome: still zero variance, as stated | P3 |
| pr-10 | Repeated independent draws need replacement and a fresh independent choice (22) | Model | PROVEN by definition | Replacement alone is not enough; the text says so | Definition |
| pr-11 | The mean need not equal the next draw (22, 32) | Example | PROVEN | Labels 00 and 11: mean 1, never drawn | Example |
| pr-12 | The lab gives exact rational values (49) | Computation | PROVEN | See Lab | Lab section |
| pr-13 | Lab rows, guess 1/4 and its reason (55-58) | Computation; counts 0 to 10^6 | PROVEN | 9,104 inputs, 29 of them invalid | Lab section |

## Proofs

**P1.** Split "A or B" into A only, B only and both. P(A) + P(B) counts "both" twice. The empty sum is 0 and the full sum is 1.

**P2.** For P(B) > 0, divide P(A and B) = P(A)P(B) by P(B), or multiply back. If P(B) = 0, then 0 <= P(A and B) <= P(B) = 0, so both sides are 0.

**P3.** Expand: sum (X-m)^2 p = E[X^2] - 2m m + m^2 = E[X^2] - m^2, using sum p = 1. The variance is a sum of terms >= 0. It is 0 exactly when X = m wherever p > 0. For values 0, 1, 1, 2 with weight 1/4: mean 4/4 = 1, E[X^2] = 6/4 = 3/2, variance 1/2.

The search used exact fractions: 1,500 random spaces of up to 5 outcomes, with zero weights, and all pairs of events. No counterexample was found. The proofs, not the search, support the claims.

## Lab

Expected rows came from separate Python code that sums over the four outcomes by definition. It covered all counts 0 to 7 (4,096 settings), 5,000 random or extreme settings up to 10^6, and invalid input. All 9,104 cases matched. In the browser, 90 of them matched, Reset worked, and each guess choice gave the right verdict. An empty bag, empty text, negative, decimal, 1e3 and too large input give a clear message and no result.

## Findings

No P1 or P2. P3, fixed later, see the last section:

- **P3** (line 55). "Four kinds of equally likely tickets" can be read as four equally likely kinds. The tickets are equally likely; the kinds are not once the counts differ.
- **P3** (line 49). "Standard deviation in radical form": the lab shows a plain fraction when the root is rational, for example 24/25. The value is still exact.

The earlier audit is not contradicted.

## Sources

Retrieved 2026-12-25, HTTP 200, logged out. Copies are kept outside Git because the license differs from this repository's; fetch them again at the URL. OpenStax pages are built on request, so their hash can change. The book is Introductory Statistics 2e, publication date Dec 13, 2023, CC BY-NC-SA 4.0, key illowsky-2023-stats.

| URL | SHA-256 | Checked |
|---|---|---|
| https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology | 8e3fe697c58f8bf01a77fb3dbc6be19d39437dfc2337da9044c6c4e883480d57 | Sample space, equally likely, conditional with P(B) greater than zero |
| https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events | e542fa25eb8441e9a63bf0a4e802fd0f6aa9b51889131bb2a2853309661ae3f1 | Independence conditions; draws with replacement |
| https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation | c2ec945da4bd0f46bcda0969ec3d4a6ab12c6587e0c89d67112d272c4c5e8e0c | Mean and standard deviation formulas |

Corrections: the public OpenStax errata list was read for these sections on 2026-12-25. The entries concern exercises, examples and wording, none a fact used here.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Not checked

Screen readers (#587).

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, fixed in 0729f121d5ca845c41e4d2f2da3732d2a30bdfd7 (line 55): every ticket is equally likely; the four labels need not be.
- P3, fixed in the same commit (line 49): the lab shows the standard deviation as a fraction when the root is rational, else as a root.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pr-13b | Each ticket is equally likely, so a label has chance count over total | PROVEN | Uniform choice; the counts add up to the total |
| pr-12b | The standard deviation is shown as an exact fraction or square root | PROVEN | The two branches of the sim: a fraction when both parts of the variance are squares, else the root as is |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number and every changed sentence was checked by hand, and none was wrong. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `probability.test.ts` only. A script changed the lab code in 106 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 38 changes passed, now 14 do. Of those left, 10 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 4 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 564 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
