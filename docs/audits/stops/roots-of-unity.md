# roots-of-unity: adversarial check of the lesson (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/roots-of-unity.mdx`, `S` is `src/lib/sims/roots-of-unity.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 10. The first pass changed no text or code; the P3s were fixed after the review, see the last section.

**Scope:** place the N points e^(2πik/N) on the circle and show they sum to zero for N > 1, the core of Fourier sums. **Needs:** euler-formula (built).

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| ru-01 | The N-th roots of unity are the N complex solutions of z^N = 1, equally spaced on the unit circle (L:2, 3, 16, 20, 26-32) | Theorem, N a positive integer | PROVEN | N = 1 and N = 2; a solution off the circle; a repeated solution. None breaks it | proof 1 |
| ru-02 | The m-th powers sum to N if N divides m, else 0 (L:3, 34, 42-55) | Theorem, N positive integer, m any integer | PROVEN | m = 0, m < 0, N = 1, gcd(m,N) > 1. Exact arithmetic modulo the N-th cyclotomic polynomial, N = 1 to 64, m = -3N to 3N: no failure | proof 2 |
| ru-03 | Myth: the roots do not always sum to 0; N = 1 gives 1; N = 4 with fourth powers gives 4 (L:5, 6, 34) | Counterexamples | PROVEN | direct sums 1 and 1+1+1+1 | proof 2 |
| ru-04 | Kid: four arrows 1, i, -1, -i cancel; four copies multiply to 1 (L:16, 18) | Example | PROVEN | each fourth power computed by hand | i^4 = (-1)^4 = (-i)^4 = 1; 1+i-1-i = 0 |
| ru-05 | Kid: a turn by one gap keeps the set, so the sum is the zero arrow for N > 1 (L:20) | Proof sketch | PROVEN | N = 1: the gap is a full turn, so the argument gives nothing; the text leaves N = 1 out | proof 3 |
| ru-06 | ω = e^(2πi/N) has order N; other roots need not; N = 4, -1 has order 2; N = 1 has order 1 (L:32, 40) | Theorem | PROVEN | looked for a smaller positive power equal to 1 | proof 1 |
| ru-07 | q = ω^m has q^N = 1, and q = 1 exactly when N divides m (L:42) | Equivalence | PROVEN | both directions | proof 2 |
| ru-08 | (1-q)S = 1-q^N; division by 1-q is allowed only for q not 1 (L:48) | Derivation | PROVEN | q = 1 case is treated apart, no hidden division by zero | proof 2 |
| ru-09 | The rule is the orthogonality calculation of Fourier transforms (L:20, 34, 55) | Theorem | PROVEN; SOURCE-VERIFIED | de Wolf prints the same sum with k' - k as the exponent | proof 2 with m = k' - k; de Wolf 4.1 |
| ru-10 | A length-N vector that repeats every p entries, p dividing N, has a transform that is zero except possibly at multiples of N/p (L:61) | Theorem | PROVEN | 10911 exact index checks with random integer vectors, N up to 40: no failure. Dropping "p divides N" fails: N = 3, p = 2, vector (1,4,1), index 1. "Possibly" is needed: 45 allowed indices were zero | proof 4 |
| ru-11 | Truncated repetitions need a separate argument (L:61) | Limit | PROVEN | the N = 3 vector above | proof 4 |
| ru-12 | Reading pointers: de Wolf 4.1, Aaronson 20.1 (L:57) | Source | SOURCE-VERIFIED | opened both pages; both define ω as a root of unity and build the transform from it | source manifest |
| ru-13 | Lab rows: roots, powers, numerical sum, divisibility, exact sum, 10 decimals (L:63, S:25-42) | Numerical | PROVEN on the whole range up to rounding | see Lab | Lab |
| ru-14 | Guess: the four fourth roots sum to 0; opposite roots cancel in pairs (S:44-51) | Example | PROVEN | 1 + (-1) = 0 and i + (-i) = 0 | ru-04 |

## Proofs

1. If z^N = 1 then |z|^N = 1, so |z| = 1 and z = e^(iθ) with Nθ = 2πk for an integer k. Hence z = e^(2πik/N), which depends only on k mod N. For 0 ≤ k < l < N, (l-k)/N is not an integer, so the values differ. So there are exactly N, at gaps of 2π/N. ω^j = 1 means j/N is an integer, so the least positive j is N.
2. q = ω^m, so q^N = (ω^N)^m = 1, and q = 1 means m/N is an integer. With S = 1 + q + ... + q^(N-1), (1-q)S = 1 - q^N = 0. If q is not 1, S = 0. If q = 1, S = N. Nothing uses m > 0. N = 1 divides every m, so S = 1.
3. Multiplying by ω permutes the N roots, so ωS = S for S their sum. For N > 1, ω is not 1, so S = 0.
4. Let N = pn and f(r + lp) = f(r). The coefficient at k is proportional to the sum over r < p of f(r)ω^(kr) times the sum over l < n of e^(2πikl/n). By proof 2 the inner sum is 0 unless n = N/p divides k. The other sign of the exponent gives the same support. For N = 3, f = (1,4,1), index 1: 1 + 4ω + ω² = 3ω, not zero.

## Lab

The output of the sim was compared with a separate Python program. It gets cosines from a 50-digit Taylor series and exact sums from polynomial remainders modulo the cyclotomic polynomial. It imports nothing from the site.

- 2976 settings: every N from 1 to 32; every m from -2N-1 to 2N+1, so every residue; the ends ±1000000; and 20 random m for each N. The powers depend only on m mod N (S:12, 15), so every residue is every case.
- Every printed root and power is the right 10-decimal rounding. Every numerical sum prints the exact integer. Every divisibility and exact-sum row is right.
- Browser, 157 of these settings typed into the served page: rows equal the checked rows. Editing a field clears the old result.
- Refused with a message: empty, 0, -1, 33, 1.5, 1e1, 4.0, 0x4, NaN, a tag, 12 digits, m = 1000001. Accepted and right: -0, +3, spaces, the printed minus sign.
- No console errors.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=41 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 41, section 4.1: ω_N, F_N, column orthogonality; PDF p. 211, Appendix B.1 is cited there for the geometric sum |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=159 | copy served on 2026-12-25 | 200 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | PDF pp. 159-160, section 20.1, eq. 20.1 |

Retrieved 2026-12-25 without login. Title and author pages match the registry. Working copies are outside Git; the URLs above re-fetch them.

Licenses: dewolf-notes, arXiv non-exclusive distribution license 1.0 (arXiv:1907.09415), not free to redistribute; aaronson-2018-qclec, no license stated, not free to redistribute.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

No P1 or P2. P3, fixed later:

- L:32 uses the word "order" at student level; it is defined only at engineer level (L:40).
- S:31: for 1.5 or empty input the message speaks of 7 digits, while the limit is 1 to 32. The hint under the field states the right range.
- L:2 and L:63 say "see"; the lab lists coordinates and draws no circle.

## Not checked

Other browsers than Chromium, screen readers (#587), other JavaScript engines (the lab says its tolerance depends on the runtime), and the full online link replay.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, all fixed in 9664cbc8a191726707c160d46daeaf3b6aa13093: "order" is defined where it is first used (line 32); the lab says it lists the roots, not that you see them (line 63), and line 2 says "find"; a bad N or m now gets the range of its own field (`src/lib/sims/roots-of-unity.ts:24`). The new test failed before the fix. 2,912 settings give the same rows before and after.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ru-06b | The first positive power of ω equal to 1 is the N-th; its order is N (line 32) | PROVEN | proof 1 |
| ru-13b | Empty, 1.5, 0, 33 or 400 digits in N: "N must be a whole number from 1 to 32." The same for m with its range | PROVEN | test; typed in the browser |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, and 1,312 lab settings were compared with separately computed rows. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `roots-of-unity.test.ts` only. A script changed the lab code in 75 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 38 changes passed, now 9 do. Of those left, 8 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 1 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 802 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
