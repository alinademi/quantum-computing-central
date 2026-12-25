# hidden-shift: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/hidden-shift.mdx`, S = `src/lib/sims/hidden-shift.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| hs-01 | Few queries for special families (L3); no method for every shift, and a constant f hides the shift completely (L6, L17) | Theorem | PROVEN; the case where the shift is unique but slow to find was missing | A one-point f has a unique shift and needs Ω(√N) queries | Proof 5; F1 |
| hs-02 | One query to g and the known dual signs give s exactly, for bent f (L17, L25, L31, L33) | Theorem; g(x) = f(x ⊕ s), the dual can be applied | PROVEN; SOURCE-VERIFIED | All bent f with 2 and 4 bits (8 and 896) with all shifts: chance 1 each time. No bent f with 1 or 3 bits | Proof 1; Rötteler Theorem 6 |
| hs-03 | "Bent functions have equal-magnitude Walsh spectra" (L23) | Definition | PROVEN; "Walsh" and "bent" were not explained, and the even n stood only in the engineer text | None found | F1 |
| hs-04 | k random classical queries leave a wrong shift with chance 2^(−k); O(n + log(1/δ)) are enough; no run time bound follows (L33) | Theorem; f known and bent | PROVEN; the lower bound and the case where f is a black box too were missing | Two shifts differ on exactly half the inputs, all cases above | Proofs 2 and 3; F1 |
| hs-05 | For shift 10 the signs after the query are +, −, +, + (L25) | Example | PROVEN | g is 1 only at 01 | Lab |
| hs-06 | Shifted Legendre symbol: bounded error, polynomial time in log p (L25, L33) | Theorem; odd prime p, coherent oracle | PROVEN with exact transforms; SOURCE-VERIFIED for the approximate transform; the value 0 and the chance were not given | p = 3, 5, 7, 11, 13, 31 and 101, all shifts: (1 − 1/p)² | Proof 4; van Dam, Hallgren and Ip, Lemma 2 and Theorem 1; F1 |
| hs-07 | Isogenies: ordinary curves, same endomorphism ring, known discriminant, GRH, subexponential, not the bent method (L33) | Reported theorem | SOURCE-VERIFIED; the reduction from a free and transitive group action is elementary, the number theory was not proved again | The two problems are kept apart in the text | Childs, Jao and Soukharev, Theorem 5.4 |
| hs-08 | Lab: 4 shifts, 9 steps (S) | Exact circuit | PROVEN | See Lab | Lab |
| hs-09 | Guess: which string comes out for shift 10 (S) | Computed answer | PROVEN, but the page gives the answer in L25 | Read the page first | F2 |
| hs-10 | "No polynomial-time algorithm for all such groups is known" (new text) | State of knowledge on 2026-12-25 | SOURCE-VERIFIED as far as searched | See Later results | Later results |

## Proofs

Write F(y) = 2^(−n/2) Σ_x (−1)^(f(x) + x·y).

1. For g(x) = f(x ⊕ s) put z = x ⊕ s: the transform of g is (−1)^(s·y) F(y). If all F(y) = ±1, the phase F(y) removes the second factor, and n Hadamards turn Σ_y (−1)^(s·y)|y⟩/2^(n/2) into |s⟩. F(0) is an integer divided by 2^(n/2). For odd n this is never ±1, so n is even.
2. For t ≠ 0, Σ_x (−1)^(f(x) + f(x ⊕ t)) = Σ_y F(y)² (−1)^(t·y) = 0. So two shifts differ on half the inputs. For k random queries the union bound gives failure at most 2^(n − k). With k answers of one bit, a deterministic method gives at most 2^k different outputs, so for a uniform s its success is at most 2^(k − n). A random method is a mixture of these.
3. Black box f(u, v) = u·π(v) with random π on n/2 bits: k queries to f and g compare at most k²/4 pairs, so at most k²/4 shifts of v are tested, and the success is at most (k²/4 + 1)/2^(n/2). This needs k = Ω(2^(n/4)).
4. G = Σ χ(z)ω^z. For y ≠ 0, z = xy gives Σ_x χ(x)ω^(xy) = χ(y)G, and both sides are 0 for y = 0. Parseval: (p − 1)|G|²/p = p − 1, so |G|² = p. After the check "not 0" (chance 1 − 1/p) the state is Σ χ(x + s)|x⟩/√(p − 1). The transform gives G/√(p(p − 1)) Σ_y ω^(−sy)χ(y)|y⟩. Multiply by χ(y) for y ≠ 0. The overlap with the transform of |−s⟩ has the size (p − 1)/√(p(p − 1)), and its square is 1 − 1/p. In total (1 − 1/p)². The oracle is used once to compute and once to uncompute.
5. If f is 1 only at 0, g is 1 only at s. Finding s is search for one marked item, with the lower bound Ω(√N) proved for the [search lower bound](bbbv.md) lesson.
6. AND on two bits, exact ordinary method: g is 1 at one of four places. After two answers 0, two places are left, so three queries are needed. Three are enough.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked (PDF page = printed page) |
|---|---|---|---|---|
| vandam-2006-shift | https://arxiv.org/pdf/quant-ph/0211140v1 | v1 | `e1b5c57b8ef8a5175f2e60d429c2dad2965c97468c286a77fbc6b9db155ef21d` | pp. 1 and 2 conjecture; p. 3 Lemma 1, two queries; p. 4 Lemma 2; p. 5 Algorithm 1; p. 6 Theorem 1 |
| roetteler-2008-bent | https://arxiv.org/pdf/0811.3208v2 | v2 | `ea8c24814641e5d647c5bb3c8fb42dcd5f0f3081e9bd65d22077a68b2cc50e6e` | p. 9 Theorem 6; p. 10 Theorem 7; p. 11 Theorem 8; p. 12 Theorem 9 |
| childs-2013-boolean-shift | https://arxiv.org/pdf/1304.4642v1 | v1 | `5775fa0936c6d37b0526fdd8f0f78196f003459230a2be9918811e35affd5298` | p. 6 Theorem 8: exact with one query if and only if bent, n ≥ 2 |
| childs-2010-isogenies | https://arxiv.org/pdf/1012.4019v3 | v3 | `5a3dc1dc9dec1aaa39fb0932325dd380b77e71fd845f8507cd6cab3d624895f0` | p. 9 Lemma 5.1; p. 10 Theorem 5.1; p. 11 Theorem 5.4 |
| kuperberg-2005-dihedral | https://arxiv.org/pdf/quant-ph/0302112v2 | v2 | `6f8e6699ddeba7d00b18ebe4e9aa38f1524e3f043c4d31cef0bef2a8aa63a728` | p. 7 Theorem 7.1, and the case of Simon |

## Later results

Two web searches on 2026-12-25: a polynomial-time method for the abelian hidden shift or the dihedral coset problem, and classical methods for the shifted Legendre symbol.

- A claim of a polynomial-time quantum method for the dihedral coset problem appeared in 2026. The abstract of [arXiv:2610.36731](https://arxiv.org/abs/2610.36731) (27 October 2026) calls it refuted. The claim and the paper against it are on the IACR archive and were not opened, because this audit sends no requests to that host. The lesson does not name the claim.
- [arXiv:2611.18857](https://arxiv.org/abs/2611.18857) (13 November 2026, abstract read) gives a quasipolynomial method for vectors modulo q when q has only small prime factors. This is a special case. So the lesson says "for all such groups".
- For the shifted Legendre symbol the search showed no efficient classical method. The lesson says "conjecture" and "not proven".

## Lab

A separate script with its own state vectors drove the page in Chromium: 4 settings, all 9 steps, every amplitude, chance and detail row, and 100 fresh shots for each setting. 0 differences, no console error, on the audited page and on the new one.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 34 changes, 2 not seen (× for ÷ by 1 or −1, and the shift used inside the Guess, because every shift has chance 1/4 there). Over the 4 settings and the draws 0, 1/2 and 1 − 2⁻⁵³, neither changed a number, a text, the Guess or a draw.

## Findings

- F1, P2, L17, L23, L25, L33: Scope items without what a reader needs. Missing: what bent and Walsh mean for the student, even n, what a dual is, the lower bound for ordinary queries, the case where f is a black box too, how the value 0 of the Legendre symbol is handled and the chance, why there is no general method, what the isogeny attack costs, and the lab words for the kid. Fixed in 6a29cbf3954e190282f72d0ffa37e62b7c73fe8b. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for: details moved to the engineer text, and the lab words to a paragraph above the lab, in e4899c0e8e69471ae3e19f17ec42478b1a482829.
- F2, P2, S: hs-09. New Guess: the chance of reading 10 just before "Known dual phase". The new test fails on the old lab file. Fixed in 6a29cbf3954e190282f72d0ffa37e62b7c73fe8b.
- F3, P3, S and `docs/references.md`: the last note of the lab now says what a measurement gives, and the reading links open at the theorems. Fixed in 6a29cbf3954e190282f72d0ffa37e62b7c73fe8b and 52f7e0d05eb530c4b1cae1bad0b6b16e86bc9772.
- F4, P3, new text: "no polynomial-time algorithm is known" now says "for all such groups". Fixed in da23fb0f3bb0a626e8f6416b4f11a92d4e75fc90.

The strongest attack that failed: all 896 bent functions of 4 bits with all 16 shifts, to find one where the known dual does not give s with chance 1.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- No own proof of the number theory under hs-07 (class group action, cost of one evaluation under GRH) or of Kuperberg's theorem. Both are deep published theorems. The page reports them with authors, theorem, place and assumptions, so their status is SOURCE-VERIFIED (science rules, Science).
- The papers on the IACR archive named above.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| hs-11 | For known f and n ≥ 2, an exact one-query method exists only if f is bent | SOURCE-VERIFIED | Childs and others 2013, Theorem 8 |
| hs-12 | Known f: k ordinary queries succeed with chance at most 2^(k − n) for uniform s | PROVEN | Proof 2 |
| hs-13 | Both black boxes: O(n) quantum queries, Ω(2^(n/4)) classical ones for the family u·π(v) | SOURCE-VERIFIED for the first, PROVEN for the second | Rötteler Theorems 7 and 9; Proof 3 |
| hs-14 | Legendre: two queries, (1 − 1/p)² | PROVEN; SOURCE-VERIFIED | Proof 4 |
| hs-15 | One-point f needs Ω(2^(n/2)) queries | PROVEN | Proof 5 |
| hs-16 | Student example, s = 01; AND needs three ordinary queries to be sure | PROVEN | Proof 6; Lab |
| hs-17 | Guess: 25% | PROVEN | (1/2)² |

### After the ten lessons were joined

Checked again with another script: the page example and all four shifts of AND, and the four Legendre steps with exact transforms for p = 3, 5, 7, 11, 13, 17 (all shifts) and 31, 61, 101 (four shifts each). The chance is (1 − 1/p)² each time. The cited pages were opened again: van Dam p. 1, 3, 5, 6; Rötteler p. 9, 10, 12; Childs and others 2013 p. 6; Childs, Jao and Soukharev p. 11; Kuperberg p. 7. Each holds its claim. Rötteler counts one query to g and one to the dual, as the page does.

The page now says what an isogeny, the endomorphism ring, its discriminant and the class group are (53593a6ff830250d71655c5936909c0ce2d4e38a); these are definitions, as in section 2 of Childs, Jao and Soukharev. Two long paragraphs were split.

Another script changed each number in the lab file by +1 and by −1, 26 of the 44 changes inside lists, and ran each one over all settings, 36 steps and 36216 draws (0, 1/2 and 1 − 2^−53 among them). 39 changed a text, number, Guess or draw, and the tests saw all 39. The other 5 changed none.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: the bent example with its signs, and the Legendre steps. The query bounds were read again at the source pages.
