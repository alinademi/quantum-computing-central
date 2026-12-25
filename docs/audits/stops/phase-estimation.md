# phase-estimation: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/phase-estimation.mdx`, S = `src/lib/sims/phase-estimation.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| pe-01 | Controlled powers put the phase 2πkφ on \|k⟩; p(y) is the squared mean of the turned arrows (L25, L31) | Theorem; ideal eigenstate and controlled powers | PROVEN | Direct sums, 2 to 5 bits | Proof 1 |
| pe-02 | Exact on the grid (L25) | Theorem | PROVEN | None found | Proof 1 |
| pe-03 | The nearest value has a chance of at least 4/π², either one at a tie (L31) | Theorem, distance on the circle | PROVEN; SOURCE-VERIFIED; no reason was given, and the student did not read the number | Smallest value found, 8 bits at a tie: 0.4052898, above 4/π² ≈ 0.4052847 | Proof 2; Cleve and others, Eq. (5.4); F1 |
| pe-04 | t = n + ⌈log₂(2 + 1/(2ε))⌉ is enough (L31) | Theorem, error at most 2^(−n) on the circle | PROVEN, because it is never smaller than the size in Proof 3; the page gave no source and no reason | The smaller size in Proof 3 was run for n = 1, 2, 3 and nine values of ε: no failure above ε | Proof 3; F1 |
| pe-05 | M − 1 controlled uses of U if powers are not available directly (L31) | Count | PROVEN | 1 + 2 + ... + 2^(t−1) | F1 |
| pe-06 | Superposition: a mixture with weights \|c_j\|² (L6, L31) | Theorem, orthonormal eigenstates | PROVEN | None found | Proof 4 |
| pe-07 | φ is only defined up to full turns (L3) | Definition | PROVEN, but what this does to a reading near 1 was not said | φ = 0.95 with 2 bits: 0 is the most likely reading, not 3 | F1 |
| pe-08 | Not a general speedup for eigenvalues (L31) | Limit of the claim | PROVEN as a statement on the cost model; that U and e^(iα)U differ under a control was missing | None found | Proof 5; F1 |
| pe-09 | Lab numbers, 20 settings (S) | Exact distribution | PROVEN | See Lab | Lab |
| pe-10 | Guess: phase 0.25, two bits (S line 12) | Computed answer | PROVEN, but the page gives the answer in L25 | Read the page first | F2 |

## Proofs

Let M = 2^t and d = Mφ − y, moved by a multiple of M so that |d| ≤ M/2.

1. The controls hold M^(−1/2) Σ_k e^(2πikφ)|k⟩. The inverse transform gives y the amplitude M^(−1) Σ_k e^(2πikd/M). For d = 0 it is 1. Otherwise the geometric sum gives p = sin²(πd)/(M² sin²(πd/M)).
2. For |d| ≤ 1/2: |sin(πd)| ≥ 2|d| because sine is concave on [0, π/2], and |sin(πd/M)| ≤ π|d|/M. So p ≥ 4/π². At a tie both have |d| = 1/2.
3. For every d ≠ 0: |sin(πd/M)| ≥ 2|d|/M, so p ≤ 1/(4d²). On each side the values |d| > K are one apart. 1/d² is convex, so it is below its mean over [d − 1/2, d + 1/2]. The two sides together give less than 2 · (1/4) · 1/(K − 1/2) = 1/(2K − 1). With K = 2^(t−n) this is at most ε when K ≥ 1/2 + 1/(2ε). On the grid the tail is 0.
4. Orthonormal eigenstates in the target stay orthonormal, so the terms of p(y) add without cross terms.
5. The controlled version of e^(iα)U is the controlled U with a phase α on the control value 1. So the phase per use grows by α, and φ moves by α/2π.
6. With t = n + 1, K = 2 and one run fails with chance below 1/3. By Chernoff's bound, more than half of O(log(1/ε)) runs are good with chance at least 1 − ε. If a value v has more than half of the results within 2^(−n), one of them is also good, so v is within 2 · 2^(−n) of φ. Such a v exists: φ is one.
7. For φ in the middle between two grid values, p(d)d² = 1/(M² sin²(πd/M)) · d². The sum over all y grows like M, so the root mean square error is of order M^(−1/2). Own numbers: it is 0.374 to 0.375 times M^(−1/2) for 4 to 10 bits.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure | page of that day | `bad99c60898c4210e669c6ef1ccf8dceab282cf26f890d83886650ba5895a4f8` | General procedure and analysis: 2^m − 1 uses, 4/π², other values below 1/4, repeats |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | same bytes as arXiv:1907.09415v6 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Section 4.6, PDF pp. 45 and 46, printed 33 and 34 |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | v1 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF = printed: section 5 p. 10; Eq. (5.4) p. 11; Appendix C pp. 17 and 18 |

A slip in the last source, p. 18: the bound (C 9) with m = n + ⌈log₂(1/(2ε) + 1/2)⌉ bits proves an error of at most 1/2^n. The text there says 1/2^(n+1). The lesson uses 1/2^n, as in Proof 3. No counterexample to the stronger sentence was found by numbers, and none is claimed.

## Lab

A separate script drove the page in Chromium: all 20 settings, every value, label, bar height and the status text, and one fresh measurement each. 0 differences above 1e-6 (the page shows six digits), no reading with chance 0, no console error, on the audited page and on the new one.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file and `fourier-audit.test.ts`: 44 changes, all seen.

## Findings

- F1, P2, L17, L23, L25, L31: Scope items without what a reader needs: a worked example with numbers, what a phase near 1 does, the reason for 4/π² and for the register size with its source, the need for a control, for powers and for an eigenstate, the phase of U itself, repeats and rare large errors, and the lab words for the kid. Fixed in 58cbc08c228cbede1fd16445b4ec11f90ffbeb31. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for: details moved to the engineer text, and the lab words to a paragraph above the lab, in 8a2ffc86d185da8f0ee3c297c33beca3ff0b4b5f.
- F2, P2, S: pe-10. New Guess: two control bits and phase 0.95. Fixed in 58cbc08c228cbede1fd16445b4ec11f90ffbeb31.
- F3, P3, `docs/references.md`: the link to Cleve and others opens at the section. Fixed in 17978b3e86fb24974642b615986c2e20746403dc.
- P2, `src/components/tools/PhaseGrid.astro` (shared by six lessons): rounded chances had no "≈", and line 16 spoke of Monte Carlo means and option values on this page too. Fixed after the join in 9335d76e3a836e3a51c6643394c55157d46c2d43.

The strongest attack that failed: phases between two grid values on 1 to 8 bits, to find a nearest value with a chance below 4/π².

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- Kitaev 1995 and Nielsen and Chuang, named in the curriculum row, were not read for this audit. No claim rests on them.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| pe-11 | t = n + ⌈log₂(1/2 + 1/(2ε))⌉; 6 extra qubits for ε = 0.01 | PROVEN; SOURCE-VERIFIED | Proof 3; Appendix C, (C 9) |
| pe-12 | φ = 0.7 with 2 bits: about 88% for 3 | PROVEN | Test |
| pe-13 | O(2^n log(1/ε)) uses with repeats | PROVEN | Proof 6 |
| pe-14 | Root mean square error of order 2^(−t/2) in the middle between two values | PROVEN | Proof 7 |
| pe-15 | e^(iα)U moves the estimate by α/2π | PROVEN | Proof 5 |
| pe-16 | Guess: 0 | PROVEN | 4 · 0.95 = 3.8, so d = −0.2 for y = 0 |

### After the ten lessons were joined

Checked again with another script: 1010 phases with 1 to 10 control qubits. The nearest value never falls below 4/π² (smallest 0.4052851), and P(|d| > K)(2K − 1) stays below 0.398 for K = 1 to 64. The register size holds for nine values of ε, with 6 extra qubits for 0.01. The root mean square error at a tie is 0.375 times 2^(−t/2). Cleve and others pp. 10, 11, 17 and 18 were opened again. The page now says "the same tail bound", because the register size in that appendix is stated for another error (see the slip above).

`PhaseGrid.astro` is used by phase-estimation, quantum-counting, amplitude-estimation, qpca, mc-speedup and option-pricing. All six have a historical record in coverage.json; no reviewed lesson tracks the file. Rounded chances now carry "≈", and the note on decoded values stands only where a lab decodes them, with the right number of decimals. Before, 120 of the 300 chances on this page were rounded with no mark. `chance-text.test.ts` runs all settings of the six labs; with the old component 1 of its 4 tests fails. In Chromium all 20 settings of this page agree with the closed form, 300 chances, and the other five labs ran in all 382 settings with no console error. Fixed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 24 of the 34 changes inside lists, and ran each one over all settings, 220 steps and 221320 draws (0, 1/2 and 1 − 2^−53 among them). 25 changed a text, number, Guess or draw, and the tests saw all 25. The other 9 changed none.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: 3,000 random phases against the bound 4/π², the tail bound, ties and the wrap-around. The shared phase chart was checked in all six labs that use it: 402 settings, 13,624 bars.
