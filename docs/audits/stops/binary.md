# binary: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Lines refer to `src/content/stops/binary.mdx` at that commit. Earlier audit: [batch 01](../batch-01.md), section 3. It was read after this attack.

**Scope:** Count in base 2, read bit strings, and use XOR and the dot product mod 2.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| bin-01 | Place values double to the left; 101 is 5; v(a) = sum a_j 2^(n-1-j) (3, 16, 24, 32) | Definition; n >= 1, unsigned | PROVEN | Leading zeros, all ones, all zeros, width 1 and 128 | P1; OpenStax 4.3 |
| bin-02 | Count 0, 1, 10, 11, 100; 11 + 1 = 100 (16, 24) | Computation | PROVEN | Carry past the left end | P2; OpenStax 4.3, "Writing Numbers in Base 2" |
| bin-03 | Repeated division by two reads the digits from right to left (32) | Algorithm | PROVEN for the integer; not stated for a fixed width | String 00101: division that stops at quotient 0 gives 101, not 00101 | P1; finding F2 |
| bin-04 | 10 means two, not ten (5-6) | Example | PROVEN | none broke it | P1 |
| bin-05 | Leading zeros keep the value and change the length; 00101 and 101 (24, 32) | Example | PROVEN | none broke it | P1 |
| bin-06 | XOR marks the places that differ; it is addition mod 2 with no carry; 101 XOR 110 = 011 (3, 18, 26, 34) | Definition; equal lengths | PROVEN | All four bit pairs; unequal lengths are excluded in the text | P3 |
| bin-07 | The dot product is the parity of shared ones; 101 . 110 = 1; no shared one or an even count gives 0 (3, 18, 26, 34) | Definition; equal lengths | PROVEN | Zero vector, all-ones vectors of even and odd length | P3; Watrous printed p. 142 (PDF 148) |
| bin-08 | Real (1,1).(1,1) = 2 but 11 . 11 = 0; not a complex inner product (26, 34) | Counterexample | PROVEN | none broke it | P3 |
| bin-09 | Equal-length strings are vectors over F_2 (34) | Definition | PROVEN | none broke it | P3 |
| bin-10 | The leftmost bit is q0 (32) | Site convention | PROVEN (consistent with science-rules) | Watrous labels the right bit x_0; the dot product does not depend on the labels | science-rules, Conventions |
| bin-11 | Parity decides wave signs in Bernstein-Vazirani (38) | Pointer | SOURCE-VERIFIED | none broke it | Watrous printed p. 143 (PDF 149): factor (-1)^(x.y) |
| bin-12 | Lab rows, guess 011 and its reason (40-43) | Computation; 1 to 128 bits | PROVEN | 23,858 inputs, 12 of them invalid | Lab section |
| bin-13 | Scope: counting in base 2 at the engineer level | Scope | FALSE (missing) | The engineer text had no rule for the next number | Finding F1 |

## Proofs

**P1.** v(empty) = 0 and v(sb) = 2 v(s) + b, so by induction v(a) = sum a_j 2^(n-1-j). Dividing v(sb) by two gives remainder b and quotient v(s). So n divisions return the n digits from right to left. An integer 0 <= v < 2^n has quotient 0 after n divisions, so the n digits it gives have value v. Each width-n string thus matches exactly one such integer. A leading zero adds 0.

**P2.** Let a end in exactly t ones. If t < n, the bit before them is 0. Those t+1 bits have value 2^t - 1. Adding 1 gives 2^t, which is a 1 followed by t zeros. No other bit changes. If t = n, v = 2^n - 1, and v + 1 = 2^n needs n+1 bits. For t = 0 the last 0 becomes 1.

**P3.** 0+0, 0+1, 1+0, 1+1 are 0, 1, 1, 0 mod 2: this is 1 exactly when the bits differ. A product of bits is 1 only for 1 and 1. So sum a_j b_j counts the shared ones, and its remainder mod 2 is their parity. For 101 and 110: XOR 011, products 100, parity 1. For 11 and 11: two shared ones, parity 0. The integers mod 2 form a field, because 1 is its own inverse.

## Lab

Expected rows came from separate Python code: place-value sums, a ripple carry, digit sums mod 2. It covered every pair of equal width 1 to 7, 2,000 random pairs up to width 128, and invalid input. All 23,858 cases matched the sim. In the browser, 72 of them matched, Reset worked, and each guess choice gave the right verdict. Empty, non-binary, too long (129) and unequal input give a clear message and no result.

## Findings

- **F1, P2, fixed** (line 32). Scope asks for counting in base 2. The engineer level had only the value formula. The carry rule is now stated. Commit ca0388de8af5f4bb554789dc124107333f5e6b45.
- **F2, P3, fixed in the same sentence** (line 32). Division "reads its digits" is loose for a fixed width: 00101 comes back as 101 if division stops at quotient 0. It now says n divisions, for 0 <= v < 2^n.
- The earlier audit is not contradicted. It did not note F1.

## Sources

Retrieved 2026-12-25, HTTP 200, logged out. Copies are kept outside Git because the licenses differ from this repository's; fetch them again at the URL. OpenStax pages are built on request, so their hash can change.

| Key | URL | Version, license | SHA-256 | Checked |
|---|---|---|---|---|
| kirk-2023-contemporary | https://openstax.org/books/contemporary-mathematics/pages/4-3-converting-with-base-systems | Publication date Mar 22, 2023; CC BY-NC-SA 4.0 | 301159306b2046a9f407dca32d2685d98330bef8b5c592f7f1d91647ae35ef6c | Place values, counting to 100 in base 2, repeated division in reverse order |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=148 | v1, the only version on this date; CC BY-SA 4.0 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Printed pp. 142-143 (PDF 148-149): binary dot product, sign factor |

Corrections: the public OpenStax errata list was read for these sections on 2026-12-25. The entries concern exercises, examples and wording, none a fact used here.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: bin-11 (the page named was the printed one). The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

Screen readers (#587).

## Changed claims, 2026-12-25, revision ca0388de8af5f4bb554789dc124107333f5e6b45

| ID | New text (line 32) | Status | Evidence |
|---|---|---|---|
| bin-03b | For 0 <= v < 2^n, n integer divisions by two give the n digits from right to left as remainders | PROVEN | P1; every v for n = 1 to 12 |
| bin-13b | Counting one higher turns the run of ones at the right end into zeros and the 0 just before it into 1; if all n bits are 1, the value is 2^n - 1 and the next number needs n+1 bits | PROVEN | P2; every v for n = 1 to 12; existing 8-bit and 128-bit tests of the lab |

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, fixed in 6c6556c0fe1d1efa168b1fba0a692816e41cb891 (line 32): the run of ones may be empty. For 100 the last digit is 0, and adding one only turns that 0 into 1.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bin-13c | Counting one higher turns the run of ones at the right end, which may be empty, into zeros and the 0 just before it into 1 | PROVEN | P2, case t = 0 |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number and every changed sentence was checked by hand, and none was wrong. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `binary.test.ts` only. A script changed the lab code in 55 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 19 changes passed, now 9 do. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach. Each change left was also run over 1,500 inputs from a fixed random list, 1,321 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
