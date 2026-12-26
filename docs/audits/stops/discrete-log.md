# discrete-log: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-algos/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md) (DL1 to DL8), was read only after the attack, the source reads and the lab runs.

L = `src/content/stops/discrete-log.mdx`, S = `src/lib/sims/discrete-log.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dl-01 | F(a,b) = gᵃh⁻ᵇ gives the same output for pairs with the same a − sb mod r; moving by (s,1) leaves F unchanged (L23, L25, L31) | Theorem; g of order r, h = gˢ | PROVEN | Both signs gᵃh^{±b}, r = 1 to 12, all s | Proof 1 |
| dl-02 | Fourier samples obey su + v ≡ 0 (mod r) (L25, L31) | Theorem; transform modulo r, either sign | PROVEN | Exact double sums, r = 1 to 12, all s, all cosets, both function signs and both transform signs: 0 differences | Proof 1 |
| dl-03 | For prime r, u ≠ 0 gives s = −v/u (L25, L31) | Theorem | PROVEN | All r ≤ 7 in the new test | Proof 1 |
| dl-04 | "The lab enumerates one coset and applies the character sum" (L31) | Lab | FALSE | S uses the closed rule (u·s + v) mod r = 0; it sums nothing | F2 |
| dl-05 | Why su + v ≡ 0 holds (student and engineer) | Learner can follow | FALSE as missing | No level showed the sum over the coset; abelian-hsp is not a Need of this page | F1 |
| dl-06 | Composite r: combine relations by extended Euclid (L33) | Theorem | PROVEN | r ≤ 30, all s, all pairs of samples: 177150 combinations recover s | Proof 2 |
| dl-07 | Polynomial time with unique encodings, reversible group operations; r from order finding if unknown (L3, L33) | Theorem, reported | SOURCE-VERIFIED | Shor p. 23 to 24: "All we need is that we know the order of the generator, and that we can multiply and take inverses"; order from §5 | Shor 1997 |
| dl-08 | Classical generic Θ(√r) for constant success, random secret, prime order (L33) | Theorem | PROVEN | Upper: baby-step giant-step. Lower: Boneh and Shoup Thm 16.3, proof rebuilt | Proof 3 |
| dl-09 | Index calculus can be faster for finite fields (L33) | Fact, heuristic | SOURCE-VERIFIED | Boneh and Shoup §16.2: GNFS in "conjectured time" exp((1.92 + o(1))(ln p)^{1/3}(ln ln p)^{2/3}) | B&S PDF p. 707 |
| dl-10 | No unconditional separation for explicit groups (L33) | Open problem | SOURCE-VERIFIED | B&S p. 709: the generic bound "says nothing about the difficulty of discrete log in any specific group" | B&S PDF p. 711 |
| dl-11 | Roetteler et al. 2017: 2,330 logical qubits, 1.26 × 10¹¹ Toffoli, P-256 (L33) | Resource estimate | SOURCE-VERIFIED | Same numbers p. 4 and Table 2 (PDF p. 21) | Roetteler |
| dl-12 | Häner et al. 2026 preprint: 1,457 logical qubits, about 39 million Toffoli, secp256k1; 19,397 physical qubits; about 25.7 days per attempt; 40.7% and 63.3% (L33) | Resource estimate, preprint | SOURCE-VERIFIED | p. 4 item 2 (1457, 39 million), p. 10 (28(1.196·10⁶ + 3·2¹⁶) ≈ 39.0·10⁶), p. 1 and Table I p. 8 (19,397; 616.555 h = 25.690 days), p. 7 and p. 10 (40.7%, 63.3%). The hardware assumption, two-qubit noise 10⁻⁴ (p. 5), was missing | F4 |
| dl-13 | "Newer" estimate; nothing newer contradicts the numbers (L33) | State of the art | SOURCE-VERIFIED | arXiv search below: Babbush et al. (PRX Quantum, August 2026) ≤ 1200 logical qubits and ≤ 90 million Toffoli or ≤ 1450 and ≤ 70 million; record-and-replay (September 2026) covers single additions only. The page does not call Häner the lowest, so no change | Search |
| dl-14 | DH and ECC broken given a large fault-tolerant computer (L3, L17, L25, L33) | Consequence | PROVEN | Knowing s from h = gˢ gives g^{st} = (gᵗ)ˢ, so CDH follows. The converse is not claimed on the page (open in general, B&S §16.1.5, PDF p. 706) | Proof 1 end |
| dl-15 | Myth: elliptic-curve keys keep exponential protection against Shor (L5, L6) | Myth | PROVEN | Shor's cost is polynomial in log r under the access of dl-07; generic classical needs Θ(√r) | dl-07, dl-08 |
| dl-16 | Kid picture, where it breaks; "pairs of frequencies" (L17) | Kid text | P3 | "frequencies" is not defined at kid level | F6 |
| dl-17 | Lab rows, odds, shots (S) | Lab | PROVEN, label P3 | All 9 settings on the page: 249 chances, 0 differences; no impossible shot. Row "Nonzero relation probability" with "≈ 0.666667" did not say what it is | F5 |
| dl-18 | Guess: order 3, secret 0, second coordinate (S) | Guess | FALSE as a test | The default lab readout, shown at the same time, lists the answer; the student text also says s = 0 forces v = 0 in one step | F3 |
| dl-19 | Hostile input (S) | Lab | FALSE, P3 | s = '' or r = '3', s = '' ran as 0 | F5 |
| dl-20 | Answer uses x, the rest of the page uses s (L3) | Notation | P3 | | F6 |
| dl-21 | Exact odds need the transform modulo r; Shor used powers of 2 (not on the page) | Scope fact | added | Shor §6, p. 22: chance of a good state at least p/(240q) ≥ 1/480 | F1 |

## Proofs

1. g has order r, so gᵃh⁻ᵇ = g^{a−sb} equals g^{a′−sb′} exactly when a − sb ≡ a′ − sb′ (mod r). The level sets are the r lines {(k + sb, b)}. Seeing or ignoring the output leaves the uniform state on one line, or a uniform mixture of them. The transform modulo r on both registers sends (a,b) to r⁻¹ Σ e^{2πi(ua+vb)/r}|u,v⟩, so the amplitude of (u,v) is r^{−3/2} e^{2πiuk/r} Σ_b ω^{b(su+v)}, ω = e^{2πi/r}. The geometric sum is r if su + v ≡ 0 and 0 otherwise (multiply by ω^{su+v} ≠ 1: the sum is unchanged, so it is 0). Each of the r solutions has chance r⁻³ · r² = 1/r. The other sign of the transform conjugates the sum and gives the same set. For gᵃhᵇ the rule is v ≡ su. For prime r and u ≠ 0, u has an inverse and s = −v u⁻¹. From s, anyone gets the shared key g^{st} of a Diffie-Hellman exchange.
2. Samples u₁, u₂ are independent and uniform modulo r. By the Chinese remainder theorem, "p divides both" has chance 1/p² for each prime p | r, and these events are independent, so gcd(u₁, u₂, r) = 1 has chance ∏(1 − 1/p²) > ∏ over all primes = 6/π². With c u₁ + d u₂ + e r = 1 from Euclid, s ≡ −(c v₁ + d v₂). One sample alone works when gcd(u, r) = 1, chance φ(r)/r. Checked exactly for r = 2, 4, 6, 12, 30, 7 (3/4, 3/4, 2/3, 2/3, 16/25, 48/49).
3. Upper bound: with m = ⌈√r⌉, store gʲ for j < m, then compare h·g^{−im} for i < m; s = im + j. That is O(√r) group operations and always succeeds. Lower bound (Boneh and Shoup, Theorem 16.3, proof rebuilt): replace the labels of the challenger by labels of linear polynomials γX + δ. Each query adds at most 3 polynomials, so at most 3T + 2 exist. Two distinct ones agree at a uniform α with chance at most 1/r. Unless such a collision happens, the view does not depend on α, so the success is at most (3T + 2)²/(2r) + 1/r. For chance 1/2 this needs T of order √r.

## Source manifest

All fetched logged out on 2026-12-25 with User-Agent "quantum-lesson-check", HTTP 200. Copies in `papers-663/discrete-log/` outside Git (no license to redistribute checked). Re-fetch from the URLs.

| Key | URL | Version | SHA-256 | Places checked (PDF page = printed page unless both given) |
|---|---|---|---|---|
| shor-1997-algorithms | https://arxiv.org/pdf/quant-ph/9508027v2 | arXiv v2 | `96ba03bbfa27ea6a9ab5f1795cb62166948a6de4d8da84f9f43044bb5ab58838` | p. 19 §6 begins; p. 20 q a power of 2 with p < q < 2p; p. 22 the bound 1/480; p. 22 to 23 prime powers and constant t; p. 23 to 24 needs only the order and group operations |
| roetteler-2017-ecc | https://arxiv.org/pdf/1706.06752v3 | arXiv v3 | `9d761d0a72c0fd395778487c29b667aecaa3505a898de98bf5a114a70328c941` | p. 4 Results: 2330 logical qubits, 1.26 · 10¹¹ Toffoli for P-256; p. 21 table row 256 |
| haner-2026-ecdlog | https://arxiv.org/pdf/2609.05625v1 | arXiv v1, 4 September 2026 | `ba68b87dae0dfb645e7e74b9042191e6140a30f1ca20c0a561ad74565117984b` | p. 1 abstract; p. 4 item 2; p. 5 noise 10⁻⁴; p. 6 §II.B, §II.C; p. 7 40.7% and 63.3%; p. 8 Table I; p. 10 §IV.B; p. 21 Tables II and III |
| boneh-2023-course | https://toc.cryptobook.us/book.pdf | Version 0.6, January 2023 | `67bc4507f7558c99f0ecc331651da224f0a73b2453fdd8ff5e67c8d4e56cc7dd` | PDF p. 706 (printed 690) §16.1.5 DL and CDH; PDF p. 707 (691) GNFS conjectured time; PDF p. 709 (693) Theorem 16.3; PDF p. 711 (695) the bound says nothing about specific groups |
| babbush-2026-ecc | https://arxiv.org/pdf/2603.28846v1 | arXiv v1; PRX Quantum 7, 031001 (21 August 2026) per the APS page | `f37d2e62a1e752136f58d8c5a9431cdc9b6ff75e56aab6e7d9291d4f541d7544` | p. 1 abstract, p. 4 and p. 7: 1200 and 90 million, 1450 and 70 million. Not cited by this page |

Search on 2026-12-25: arXiv API query `abs:"elliptic curve discrete" AND abs:quantum`, newest first (newest: 2609.28882, 24 September 2026, single point additions only), and one web search for late-2026 ECDLP estimates. No newer full estimate was found.

## Lab

A browser script read all 9 settings of the lab on the main build at http://127.0.0.1:4650 (390 px): 249 chances against my own double sums (cmp.py, script below in words), 0 differences, no impossible shot in 100 shots per setting, no console error. The controls are two menus, so text input cannot be typed; the code was given empty, decimal and out-of-range strings directly.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `discrete-log.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `discrete-log.test.ts`, `hsp-factoring-audit.test.ts`, `notation-guesses.test.ts`, `algorithms-round3-b2.test.ts`. 53 changes and 82 changes of numbers: 0 were seen by no test.

With the lab file of `55a30b23`, these tests fail: 3 of 3 in `discrete-log.test.ts`, 1 of 4 in `hsp-factoring-audit.test.ts`, 1 of 1 in `notation-guesses.test.ts`.

Check script (in words): for each setting, the coset {(sb mod r, b)}, the sum Σ e^{2πi(ua+vb)/r}, squared, divided by r³, compared with each shown percentage to ±0.5 points, and a shown 0% only where the chance is 0.

## Findings

- F1, P2, L23 to L31: the reason for su + v ≡ 0 was on no level, and the page did not say that the exact odds need the transform modulo r (Shor used powers of 2 and rounding). Student now shows the turn uk/r + b(su + v)/r along the line; engineer shows the sum and Shor's 1/480.
- F2, P2, L31: "The lab enumerates one coset and applies the character sum". Now: "The lab lists these exact odds for a small prime r; it builds no circuit".
- F3, P2, S: the Guess was answered by the start readout and by one step of the text. New Guess: order 7, secret 2, u = 3, so v = 1; the wrong choice 6 is the sign error.
- F4, P3: the hardware assumption of Häner et al. (two-qubit noise 10⁻⁴) added. Composite r: the chance φ(r)/r for one sample and ∏(1 − 1/p²) > 6/π² for two added. The generic lower bound is now stated, not only named.
- F5, P3, S: row "Nonzero relation probability ≈ 0.666667" is now "Chance that u is not 0", exact "2/3". Empty strings are refused.
- F6, P3: "find x" in the answer is now "find s"; kid "pairs of frequencies" is now "pairs of numbers".
- F7, P2, student: nothing on what the algorithm breaks. Added. Fixed in 097a1e8cf9f485f1ea33e707988a4e723daf8227.
- F8, P3, engineer: "T group operations" was not what Theorem 16.3 counts, and 40.7% read like a proven bound. Fixed in 097a1e8cf9f485f1ea33e707988a4e723daf8227.

All fixed in 4be773b18507e9e23615e697bf02e48ce8a6d968.

The strongest attack that failed: both sign conventions of F and of the transform over all cosets for r up to 12. Only the rule v ≡ −su survives for gᵃh⁻ᵇ, as the page says.

Earlier audit: batch 08 accepted "The lab enumerates one coset and applies the character sum"; refuted here (dl-04). Nothing else is reopened.

## Changed claims, 2026-12-25, revision de750cc6ed95c9ab1c8696a65bd186678a86f7ea

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| dl-22 | Student: the line (k + sb, b), the turn uk/r + b(su + v)/r, add up or cancel; example r = 5, s = 2, u = 1 gives v = 3 | PROVEN | Proof 1; −3 ≡ 2 (mod 5) |
| dl-23 | Engineer: the amplitude formula, chance exactly 1/r for every k, same rule for the other sign | PROVEN | Proof 1 |
| dl-24 | Shor §6 used power-of-2 transforms with p < q < 2p and rounding; a run is good with chance at least 1/480; constantly many good runs | SOURCE-VERIFIED | Shor pp. 20, 22, 23 |
| dl-25 | One sample works with chance φ(r)/r; two with ∏(1 − 1/p²) > 6/π² ≈ 0.61 | PROVEN | Proof 2 |
| dl-26 | Baby-step giant-step O(√r); bound ((3T + 2)²/2 + 1)/r on random labels. T counts all questions: labels of a chosen power of g, and products of chosen powers of two named elements | PROVEN and SOURCE-VERIFIED | Proof 3; B&S PDF p. 709 |
| dl-27 | Index calculus faster "heuristically" | SOURCE-VERIFIED | B&S PDF p. 707 |
| dl-28 | Häner et al. assume two-qubit gate noise 10⁻⁴ | SOURCE-VERIFIED | Häner p. 5 |
| dl-29 | Lab: row "Chance that u is not 0" = (r − 1)/r; Guess answer 1 | PROVEN | 3 is invertible mod 7, v ≡ −2·3 ≡ 1 |
| dl-30 | Engineer: with gcd(u₁, u₂, r) = 1 and cu₁ + du₂ ≡ 1 (mod r), s ≡ −(cv₁ + dv₂) | PROVEN | Proof 2. Second check with own sums: 6352 amplitudes for r = 2, 3, 5, 6, 7, 9, 12, and the chance ∏(1 − 1/p²) for all r below 400 (least value 0.6269) |
| dl-31 | Engineer: baby-step giant-step written out, s = im + j | PROVEN | Proof 3 |
| dl-32 | Engineer: for well-chosen elliptic curves no better way than about √r steps is known | SOURCE-VERIFIED | B&S PDF p. 631 and p. 636, with the exceptions named there |
| dl-33 | Lab texts say "line" as the page does, not "kernel coset" | Wording | The page never defined the old words |
| dl-34 | Summary lines: time polynomial in the length of r; "a few runs are enough" | PROVEN | Proof 2; dl-07 |
| dl-35 | Student: a large fault-tolerant quantum computer breaks Diffie-Hellman and elliptic-curve cryptography | PROVEN | dl-14; Scope line of the curriculum against each level |
| dl-36 | T counts labeling queries and group operation queries. One group operation query takes two labels and two exponents | SOURCE-VERIFIED | B&S PDF p. 709, the two query types above the theorem and "at most T queries to the group oracle" |
| dl-37 | 40.7% is an estimate that starts from Mosca's proven lower bound, 63.3% one that starts from Ekerå's heuristic | SOURCE-VERIFIED | Häner p. 7: "the single-run success probability estimate is 40.7%" |

## Not checked

- Screen reader (#587). Browsers other than Chromium. The new page in a browser: see the ticket's final checks.
- Shoup's 1997 paper itself; the textbook form of his theorem was read and its proof rebuilt.
- Pollard rho is heuristic; the page names only baby-step giant-step for the upper bound.

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: both signs of the transform, and the chances for one and two samples for every order up to 40. The generic lower bound and all numbers of the two estimates were read again at the source. All 9 settings of the lab were computed again.
