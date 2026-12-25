# order-finding: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the first run of the lab.

L = `src/content/stops/order-finding.mdx`, S = `src/lib/sims/order-finding.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| of-01 | Order: least r > 0 with a^r ≡ 1, exists for gcd(a, N) = 1 (L3, L23) | Definition | PROVEN | None found | Proof 1 |
| of-02 | Multiplication is a permutation; unused labels stay unchanged (L25) | Theorem | PROVEN | Without the rule for unused labels it is not reversible: for N = 15 and a = 2 the labels 0 and 15 both go to 0 | Proof 1 |
| of-03 | Eigenphases s/r, start state 1 holds them equally (L25, L31) | Theorem | PROVEN; the page did not show why | None found | Proof 2 |
| of-04 | Error below 1/(2r²) puts s/r among the convergents (L31) | Legendre, strict inequality | PROVEN | x = 1/2 shows that equality is not enough | Proof 3 |
| of-05 | t = 2n: the nearest y gives an error of at most 1/(2Q) < 1/(2N²) (L33) | Theorem | PROVEN | All 22452 cases with N < 70 work. With Q about N, 1020 cases fail, for example N = 39, a = 37, s/r = 7/12, Q = 64 | Proof 3 |
| of-06 | s with a common factor gives only a divisor of r (L25, L31) | Theorem | PROVEN | r = 4, s = 2 | Arithmetic |
| of-07 | "many runs", "high probability" with no chance or number of runs (L31, L33) | Bound | PROVEN true; the Scope item was missing | Looked for any number | Proofs 4 and 5; F3 |
| of-08 | O(n³) gates per run, schoolbook, rotations supplied (L33) | Count | PROVEN | 2n multiplications of O(n²) each | Arithmetic; quantum-arithmetic |
| of-09 | "Direct classical orbit enumeration can require order r" (L33) | Wording | PROVEN but unclear | r = N − 1 for N = 3, 5, 11, 13 | F6 |
| of-10 | Lab: "the six highest-probability outcomes" (L39, S) | Lab text | FALSE in 18 of 36 settings: outcomes with chance 0 were listed | Own exact sum | F2 |
| of-11 | Lab values shown without a mark for rounding (tool) | Display | FALSE as exact values, for example 0.166687 | Own exact sum | F4 |
| of-12 | Lab registers against the 2n bits of the proof (L39) | Hypothesis | Missing: only N = 15 with 8 bits has them | N = 35, a = 2 with 4 bits has chance 0 for the right denominator | F5 |
| of-13 | Guess: order of 2 mod 15 (S) | Exact value | PROVEN, but kid text, student text and the start readout give the answer | Read L17, L23 | F1 |

## Proofs

1. a has an inverse mod N, so x → ax mod N is a bijection on 0 to N − 1. With the identity on the other labels it is a permutation, so U is unitary. The r powers of a are different and share no factor with N, so r ≤ φ(N) ≤ N − 1.
2. U sends |a^k⟩ to |a^(k+1)⟩. Shifting k in |u_s⟩ gives the factor e^(2πis/r). In Σ_s |u_s⟩/√r the amplitude of |a^k⟩ is (1/r) Σ_s e^(−2πisk/r), which is 1 for k = 0 and 0 for the other k. The |u_s⟩ are orthonormal, so the counting register has the mean of the r phase estimation laws.
3. N < 2^n, so Q = 2^(2n) > N² > r². The nearest y has |y/Q − s/r| ≤ 1/(2Q) < 1/(2r²). Legendre makes the reduced s/r a convergent. Two different fractions with denominators below N differ by more than 1/N² > 1/Q, so at most one is within 1/(2Q) of y/Q. Every later convergent is at least as close to y/Q as s/r, so none has another denominator below N. Checked in 2288 further cases with N < 70 and each order: the last convergent with denominator below N is s/r.
4. For each s the nearest y has chance at least 4/π² (phase estimation, for every Q). φ(r) of the r values of s share no factor with r. So one run gives r with chance at least (4/π²)φ(r)/r. No assumption that r is much smaller than Q is used.
5. Two independent s, s' with right fractions: the least common multiple of r/gcd(s, r) and r/gcd(s', r) misses the full power of p exactly when p divides both s and s'. This has chance 1/p², independent for different p (Chinese remainder theorem). So the chance is Π(1 − 1/p²) over p | r, a finite part of the product 6/π² with all other factors below 1. Checked by count for r < 400.
6. a^d ≡ 1 exactly when r divides d.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2 | v2 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | PDF = printed pages. Pages 16 to 19, Section 5: the state, the chance per run, continued fractions, φ(r)/r > δ/log log r and O(log log r) runs on p. 19. Shor's constant 1/3 needs a large n; the page uses 4/π² from phase estimation |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of that day | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 51: Section 5.3 |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/shor-algorithm | page of that day | `f063a6bfb0529a59969521d87df9d94e117d2dca85fd78ce65fe379f47923133` | Section Order finding through phase estimation |

## Lab

A separate Python script with an exact sum drove the comparison with the built page in Chromium: all 36 settings, every row, 0 differences, no console error. Chance of a convergent with the right denominator for N = 35, a = 2: 0, 0.114756 and 0.292343 with 4, 6 and 8 bits.

The old lab file fails 2 of the 5 new tests, and the old tool had no "≈". One script made 56 single changes; 3 are not seen by the tests: `<` to `<=` in the line of the Guess, and two notes that no page shows. The first was run over all 36 settings with 53 draws each and changed no text, number, zero or draw. The notes are not on the page. Another script changed each number in the lab file by +1 and by −1, 4 of the 22 changes inside lists, and ran each one over all settings, 72 steps and 36216 draws (0, 1/2 and 1 − 2^−53 among them). 16 changed a text, number, Guess or draw, and the tests saw all 16. The other 6 changed none.

## Findings

- F1, P2, S: of-13. First new Guess: 64/256 for order 12, in dc23a06c520e30e7cbe9fca768be8dd7206d8da1. That is the same fraction as 4/16 in the start readout, so it was changed again to 85/256 in 9335d76e3a836e3a51c6643394c55157d46c2d43.
- F2, P2, S: of-10. Only outcomes with a chance above 0 are listed. Fixed in dc23a06c520e30e7cbe9fca768be8dd7206d8da1.
- F3, P2, L31, L33: of-07. Fixed in dc23a06c520e30e7cbe9fca768be8dd7206d8da1.
- F4, P2, `src/components/tools/ModularOrbit.astro`: of-11. Fixed in dc23a06c520e30e7cbe9fca768be8dd7206d8da1.
- F5, P2, L39: of-12. Fixed in dc23a06c520e30e7cbe9fca768be8dd7206d8da1.
- F6, P3, L33: of-09. Fixed in dc23a06c520e30e7cbe9fca768be8dd7206d8da1.
- F7, P3, `docs/references.md`: the link to Shor's paper opened the abstract. Now PDF p. 16. Fixed in 6cd0733c1af1b0a8938a4565dc7d3c2eb6b415bf.

The strongest attack that failed: every N < 70, every order and every s, to find a nearest y whose convergents miss s/r with Q = 2^(2n). None in 22452 cases.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Hardy and Wright, Theorem 328, cited by Shor for φ(r)/r, is a paid book and was not opened. Batch 08 proves the weaker φ(r)/r ≥ 1/(1 + log₂ r).

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| of-14 | \|u_s⟩, their equal sum is \|1⟩, s acts as a random draw | PROVEN | Proof 2 |
| of-15 | The last convergent with a denominator below N is s/r | PROVEN | Proof 3 |
| of-16 | One run: at least (4/π²)φ(r)/r | PROVEN | Proof 4 |
| of-17 | φ(r)/r at least a constant over ln ln r for r ≥ 3; about log log r runs | SOURCE-VERIFIED | Shor p. 19 |
| of-18 | Two runs: Π(1 − 1/p²) > 6/π² ≈ 0.61 if both fractions are right | PROVEN | Proof 5 |
| of-19 | A kept candidate is a multiple of r | PROVEN | Proof 6 |
| of-20 | U^(2^j) is one multiplication by a constant found by repeated squaring | PROVEN | U^m multiplies by a^m |
| of-21 | A polynomial-time classical method would also factor N | PROVEN for a randomized method | The reduction in shor |

### After the ten lessons were joined

The page now sets its register rule beside the one of phase-estimation. t = 2n asks only for the nearest value, and a miss is repeated. For 2n + 1 correct bits the error is at most 2^(−2n−1) < 1/(2N²) because N < 2^n, so Legendre applies, and two fractions with denominators below N cannot both be that close, because 2·2^(−2n−1) < 1/N². Checked with 5817 cases, N below 24, every r and s, at both ends of the allowed error: the last convergent with a denominator below N is s/r each time.

The cost line now has its reason: a product mod N is O(n) additions mod N of O(n) gates each. A paragraph explains each lab label. The mark for rounded chances moved to `chance-text.ts`. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: all 36 settings of the lab, the last fraction with a denominator below N, and the chance for two runs.
