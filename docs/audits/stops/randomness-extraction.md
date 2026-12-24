# randomness-extraction: lesson build (#138)

[Issue #138](https://github.com/alinademi/quantum-algos/issues/138). Writer evidence for a new lesson. Audited 2026-12-24 at commit 7547396cca8a12b2e7c128277e2d213f1679b50f. Line numbers refer to `src/content/stops/randomness-extraction.mdx` at that commit. Sim `src/lib/sims/randomness-extraction.ts`, tests `randomness-extraction.test.ts`.

**Scope:** raw bits can be biased and linked; extractors squeeze them into fewer good bits, and entropy estimates and health tests (NIST SP 800-90B) check the source, without proving it. **Needs:** quantum-random, shannon-entropy (built).

The old curriculum line said the tests "make and check good output". SP 800-90B assesses the entropy source and proves nothing about an output, so the line is corrected.

**Model:** von Neumann's trick on two sources: independent flips with constant bias p, and a two-state Markov chain that repeats the last bit with chance r ≥ 1/2, started with equal odds. Exact long-run odds; nothing is sampled.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| re-01 | Raw bits can be biased and dependent; an extractor gives fewer bits close to fair (2, 3, 16-20, 26) | Summary | PROVEN and SOURCE-VERIFIED | P1, P4; Herrero-Collantes and Garcia-Escartin, PDF pp. 34-37 | none |
| re-02 | Von Neumann: with independent flips of constant bias the output is fair; 10 gives 1, 01 gives 0; p(1 − p) bits per raw bit (16, 20, 28) | Theorem | PROVEN | P1; tests "share of bits" and "every output string" | Condition stated where the trick first appears |
| re-03 | Min-entropy is −log2 of the best single guess, never more than Shannon entropy (26, 38) | Definition and bound | PROVEN and SOURCE-VERIFIED | P2; NIST SP 800-90B Section 2.1, PDF p. 12 | none |
| re-04 | At 70% ones: 0.515 bits of min-entropy and 0.21 kept bits per raw bit (30) | Calculation | PROVEN | P1, P2; test "the lab" | none |
| re-05 | With memory the output is half 1s but guessable (32, lab result line) | Result | PROVEN | P3; tests "older outputs" and "1/(1+2r)" | none |
| re-06 | No fixed one-bit function extracts from every source with min-entropy n − 1; fixed functions work for special families (40) | Theorem | PROVEN and SOURCE-VERIFIED | P5; Herrero-Collantes and Garcia-Escartin, PDF p. 35 | none |
| re-07 | Leftover hash lemma: distance at most (1/2) 2^(−(k−m)/2) with a uniform independent seed; the seed is not free (6, 42) | Theorem | PROVEN | P4; test "leftover hash bound"; Herrero-Collantes and Garcia-Escartin, PDF p. 37 (statement without this bound) | Bound proved here |
| re-08 | Toeplitz matrices are a common choice (42) | Practice | SOURCE-VERIFIED | Ma and others, PDF p. 22 | none |
| re-09 | SP 800-90B (January 2018): noise source, optional conditioning, health tests; IID and non-IID tracks; the lowest estimate on the non-IID track; health tests watch for failures (44) | Standard | SOURCE-VERIFIED | NIST SP 800-90B PDF pp. 13-14, 19-20, 33-34, 49 | none |
| re-10 | Testing output can never rule out a fixed string made to pass (3, 44) | Limit | PROVEN and SOURCE-VERIFIED | P6; Ma and others, PDF p. 2 | none |
| re-11 | On 2026-12-24 NIST's page listed the January 2018 version as final, with two number errata noted in May 2025; SP 800-90C is dated September 2025 and covers generators fed by such sources (44) | Current status | SOURCE-VERIFIED | The two CSRC pages and the errata file, fetched 2026-12-24; a guessed address for a revision draft returned 404 | Dated on the page. The errata (sections 5.2.4 and 6.3.1) touch no claim here |
| re-12 | A fixed procedure never makes its whole output harder to guess than its whole input; a single output bit can be harder to guess than a single raw bit (6) | Theorem | PROVEN | P7; test "the lab" (70% raw, 50% output) | The first half is about the whole strings |
| re-13 | Lab rows, Guess, badges and not-shown list (48-50) | Model output | PROVEN | P1 to P3; tests "the lab" and "Guess" | No product or quantum generator is modelled |

## Proofs

**P1.** For independent bits with constant chance p of a 1, each pair is 10 or 01 with chance p(1 − p) each and is dropped otherwise, independently of the other pairs. So kept pairs give independent fair bits. A pair uses two raw bits and keeps one with chance 2p(1 − p): p(1 − p) bits per raw bit. For the chain with repeat chance r, a pair is kept exactly when its second bit differs from its first, chance 1 − r whatever came before: (1 − r)/2 bits per raw bit.

**P2.** −log2 p_x ≥ −log2 max p for every x. Averaging over x with weights p_x gives H ≥ H_min. For p = 0.7, −log2 0.7 = 0.5146, and 0.7 × 0.3 = 0.21. In a long chain the likeliest strings keep or flip in the likelier way at every step, so each new bit adds −log2 r.

**P3.** An output bit o is the first bit of a kept pair, and that pair is (o, 1 − o). So the last raw bit of the pair is 1 − o. The chain is Markov and the end of the k-th kept pair is decided by the bits up to it, so what follows depends only on that raw bit, that is, only on o. Older outputs add nothing. Now let f be the chance that the first bit x of the next kept pair equals the state b = 1 − o. Over the first pair: x = b and a kept pair has chance r(1 − r); x = b and a dropped pair has chance r² and leaves the state at b; x = 1 − b and a dropped pair has chance (1 − r)r and moves the state to 1 − b, after which the chance of b is 1 − f. So f = r(1 − r) + r² f + r(1 − r)(1 − f), which gives f = 2r/(1 + 2r). The next output repeats o when x = 1 − b: chance 1/(1 + 2r). The best guess is the opposite of o, right with chance 2r/(1 + 2r): 58.3% at r = 0.7 and 64.3% at r = 0.9.

**P4.** Let S be the seed and Y = h_S(X), with m bits. Let X′ be an independent copy of X. The collision chance of (S, Y) is Pr[S = S′, h_S(X) = h_S(X′)] ≤ (1/|S|)(Pr[X = X′] + 2^(−m)) ≤ (1/|S|)(2^(−k) + 2^(−m)). With U uniform on the |S| 2^m pairs, the squared 2-norm of the difference from U is the collision chance minus 1/(|S| 2^m), so at most 2^(−k)/|S|. The 1-norm is at most sqrt(|S| 2^m) times the 2-norm, so at most 2^((m − k)/2). The statistical distance is half of that.

**P5.** For f from n bits to one bit, one value has at least 2^(n−1) preimages. The uniform distribution on them has min-entropy at least n − 1, and f is constant on it.

**P6.** A device that replays a fixed string passes every test that the same string would pass from a fair source. The test sees only the string.

**P7.** If x* is a likeliest input, Pr[f(X) = f(x*)] ≥ Pr[X = x*]. So H_min(f(X)) ≤ H_min(X), for the whole output against the whole input. It says nothing bit by bit: at 70% ones a raw bit is guessed 70% of the time and a von Neumann output bit 50%.

## Source errors and errata

- NIST lists two numerical errata for SP 800-90B (May 29, 2025): a chi-squared critical value on page 39 and a worked estimate on page 42.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1038/npjqi.2016.21 and 10.1103/RevModPhys.89.015004 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git, so nothing is copied.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| turan-2018-sp80090b | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90B.pdf | January 2018 | 200, 1043696 | `9b0dd77131ade3617a91cd8457fa09e0dc354c273bb2220a6afeaca16e5defe7` | Title and authors | PDF pp. 12-14, 19-20, 33-34, 49 |
| barker-2025-sp80090c | https://csrc.nist.gov/pubs/sp/800/90/c/final | September 2025 | 200 (page) | page only | Title and authors | Date and abstract |
| ma-2016-qrng | https://arxiv.org/pdf/1510.08957v2 | arXiv v2 | 200, 601826 | `9a30e9621d463512b139302928cdd163ae6759ebac181046eb571b2a4dee6963` | Title and authors | PDF pp. 2, 20, 22 |
| herrero-2017-qrng | https://arxiv.org/pdf/1604.03304v2 | arXiv v2 | 200, 761992 | `003837ec1ea7c5f4981df75d0ee5736213aa05259bd4932a151fef1abdb9778a` | Title and authors | PDF pp. 34-37 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#138](https://github.com/alinademi/quantum-algos/issues/138).
