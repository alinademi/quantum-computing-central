# powers-and-logs: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Lines refer to `src/content/stops/powers-and-logs.mdx` at that commit. Earlier audit: [batch 01](../batch-01.md), section 4. It was read after this attack.

**Scope:** See why n bits give 2^n patterns, and use log base 2 to undo that.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pl-01 | n free bits have 2^n strings; one empty string at n = 0; 2, 3, 4 bits give 4, 8, 16 (3, 16, 24, 34) | Theorem; integer n >= 0, no restriction | PROVEN | n = 0; restricted strings, which the text excludes | P1; MCS Rule 14.2.1 and 14.2.2 |
| pl-02 | Two bits forced equal leave only 00 and 11 (34) | Counterexample | PROVEN | none broke it | Listing |
| pl-03 | log2 y is the x with 2^x = y, for y > 0; 2^x is strictly increasing and onto the positive reals (3, 18, 26, 36) | Definition and theorem | PROVEN | y = 0, y < 0, y = 1 and y < 1 | P2; OpenStax 4.3 |
| pl-04 | log2 8 = 3, log2(1/2) = -1, log2(2^n) = n, 2^(log2 y) = y (18, 26, 36) | Computation | PROVEN | none broke it | P2 |
| pl-05 | The fewest fixed-length bits for M labels is ceil(log2 M); M = 5 gives 3, M = 1 gives 0 (3, 5-6, 18, 28, 38) | Theorem; integer M >= 1, distinct labels, fixed length | PROVEN | M = 1, exact powers, one above and below each power; variable-length codes are excluded by "fixed-length" | P3 |
| pl-06 | 2 < log2 5 < 3 (18, 28) | Computation | PROVEN | none broke it | P2: 4 < 5 < 8 |
| pl-07 | Each extra qubit doubles the amplitudes; this sets the cost of a full state vector (42) | Theorem for a dense vector | PROVEN | Compressed states: the text says "full state vector" | P1: one entry per n-bit label |
| pl-08 | The lab is exact for powers and bit counts; its decimal log is within 10^-6 (38) | Numerical bound; 1 <= M <= 2^256 | PROVEN | See Lab; 2^256 - 1 shows 256.000000 as approximate, inside the tolerance | P4 |
| pl-09 | Lab rows, guess 3 and its reason (44-47) | Computation | PROVEN | 4,041 inputs, 15 of them invalid | Lab section |

## Proofs

**P1.** Each string of length n+1 is a string of length n with 0 or 1 added at the end, in one way. So C(n+1) = 2 C(n), C(0) = 1, and C(n) = 2^n.

**P2.** 2^x = e^(x ln 2) with ln 2 > 0. It is continuous and strictly increasing, tends to 0 at minus infinity and to infinity at plus infinity. So it maps the reals one to one onto the positive reals. The inverse exists only for y > 0, and both identities are the definition of an inverse.

**P3.** M different labels need M different strings, so 2^n >= M is necessary; choosing M strings shows it is enough. By P2 this is n >= log2 M. The least such integer is ceil(log2 M), which is >= 0 because M >= 1.

**P4.** In `powers-and-logs.ts`, t = (M-p)/(M+p) lies in (0, 1/3). ln((1+t)/(1-t)) = 2 sum t^(2j+1)/(2j+1). After 16 terms the tail is at most 2 (1/3)^33 (9/8)/33 < 1.23e-17. The 16 floors lose less than 1.6e-17. So both approximations are low by less than d = 4e-17. With A <= a, B <= b, a <= b and B > 0.66, A/B - a/b lies between -d/0.66 and d/0.66. The two errors pull in opposite directions, so the total is below 6.1e-17, and the last floor adds 1e-18. The code comment (< 1e-16) holds. Rounding to six places adds at most 0.5e-6.

## Lab

Expected rows came from separate Python code: integer powers by search, and the log to 120 digits, rounded half up. It covered every bit count 0 to 256, every target 2^k - 1, 2^k and 2^k + 1, 3,000 random targets up to 2^256, and invalid input. All 4,041 cases matched every shown digit. In the browser, 76 of them matched, Reset worked, and each guess choice gave the right verdict. Empty, 0, negative, decimal, 1e2 and 5,000-digit input give a clear message and no result.

## Findings

No P1 or P2. No P3. The earlier finding on the log tolerance (B01-06) stays resolved: P4 reaches the same bound in a second way.

## Sources

Retrieved 2026-12-25, HTTP 200, logged out. Copies are kept outside Git because the licenses differ from this repository's; fetch them again at the URL. OpenStax pages are built on request, so their hash can change.

| Key | URL | Version, license | SHA-256 | Checked |
|---|---|---|---|---|
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions | Publication date Dec 21, 2021; CC BY-NC-SA 4.0 | 5afc01f1affc344e2502da99c0048387a60b40b2d96b112bcfafd58d7fb7b912 | Definition, inverse, no log of zero or a negative number |
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties | Same book | c0abb4e6000ad881ddbffde0aa79c96b7fdfc589d239c34ba3e79450cbdff22f | Inverse property |
| lehman-2015-mcs | https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf#page=561 | Revised 18 May 2015; CC BY-NC-SA 3.0 | a07e73979a55f0be10633fcba12c0195f4475288a9b84331c8eb0de0e0a1571a | Printed p. 553 (PDF 562): Rule 14.2.1; 14.2.2 gives 2^n strings |

Corrections: the public OpenStax errata list was read for these sections on 2026-12-25. The entries concern exercises, examples and wording, none a fact used here.

No row of this ledger has the status SOURCE-VERIFIED, so the check of cited pages on 2026-12-25 opened none.

## Not checked

Screen readers (#587). No errata list was looked for on the MCS text.

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number and every changed sentence was checked by hand, and none was wrong. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `powers-and-logs.test.ts` only. A script changed the lab code in 104 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 42 changes passed, now 13 do. Of those left, 10 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 3 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 773 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
