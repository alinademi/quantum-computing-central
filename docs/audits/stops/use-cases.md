# use-cases: lesson build (#172)

[Issue #172](https://github.com/alinademi/quantum-computing-central/issues/172). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3a470a4270455c2510d1bf6650ad17f789f7acba. Line numbers refer to `src/content/stops/use-cases.mdx`.

**Scope:** a map of candidate application areas with a status for each: proven, plausible or unclear. **Needs:** advantage (built). The curriculum line now states the rule and adds two sources, as approved for this ticket round.

**Rule.** A claim is proven when a published theorem separates the quantum method from every classical method in a stated model; plausible when there is none but a named reason to expect more than a quadratic gap; unclear otherwise. The rule is applied per claim, not per industry. It is this lesson's own sorting, not a standard from the sources.

**Model (lab):** classical demo. The two facts per claim were entered from the sources; only the status is computed. "None found" means none found in the sources below on 2026-12-24.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| uc-01 | The rule and the status of each claim (3, 18-22, 30-32, 44; lab) | Definition | PROVEN | Stated above; test | The sorting is this lesson's own |
| uc-02 | Classical search needs order N queries; Grover order √N; "within a small constant factor" of the best quantum method (48; lab) | Theorem | PROVEN (classical), SOURCE-VERIFIED (quantum) | P1; Grover 1996 p. 1 | Query model |
| uc-03 | No end-to-end gain found for search; quadratic too small under stated hardware assumptions (48; lab) | Reported | SOURCE-VERIFIED | Hoefler p. 4; Dalzell p. 81 | A forecast under assumptions, not a theorem |
| uc-04 | Averaging: order 1/ε² samples against order 1/ε calls with the inverse (49; lab) | Theorem | PROVEN | P3, P4; Brassard et al. Theorem 12, p. 19 | Both at success 2/3, worst case |
| uc-05 | Autocallable on 3 assets, 5 payment dates; 54 million sequential T layers, so about 54 million layers a second for a 1 s target; the paper prints 10 MHz, which does not follow; a clock of about 50 MHz is already orders of magnitude beyond what the survey foresees (49; lab) | Estimate, reported; rate is arithmetic | SOURCE-VERIFIED; rate PROVEN (P6) | Chakrabarti pp. 1, 3, 20; Dalzell p. 156 | One benchmark, 2021 methods |
| uc-06 | Constant-depth quantum circuits solve 2D Hidden Linear Function; bounded fan-in classical circuits need depth growing with n (50; lab) | Theorem, reported | SOURCE-VERIFIED | Bravyi, Gosset, König p. 1 | Depth, not time |
| uc-07 | Factoring: no tight classical lower bound; number field sieve superpolynomial; not ruled out that better exists (6, 55; lab; guess) | Reported | SOURCE-VERIFIED | Dalzell pp. 115, 116 | Status plausible, not proven |
| uc-08 | Order finding with a sealed permutation: exponential query gap (55) | Theorem, reported | SOURCE-VERIFIED | Cleve p. 2, Theorem 2 | Not a bound for factoring |
| uc-09 | Worked example: 785 checks, 7.85 ms against 0.5 ms (34) | Arithmetic | PROVEN | P2, P5; test | Step times are made up, said so |
| uc-10 | Shor's method would factor quickly on a large enough error-corrected machine; no machine can yet at key sizes (36, 55) | Reported | SOURCE-VERIFIED | Dalzell pp. 115, 116 | none |
| uc-11 | Fermi-Hubbard dynamics on a planar graph is BQP-complete; classical methods appear to scale exponentially (56; lab) | Theorem, reported | SOURCE-VERIFIED | Bao p. 1 abstract; Dalzell p. 18 | Worst case; no proof of a classical gap |
| uc-12 | Direct industrial impact of dynamics unclear (lab) | Reported | SOURCE-VERIFIED | Dalzell p. 26 | none |
| uc-13 | Chemistry, two readings: most promising with exponential speedup; no evidence yet for exponential advantage in ground-state energies (36, 60; lab) | Reported | SOURCE-VERIFIED | Hoefler p. 4; Lee p. 2, quoted; Dalzell p. 48 | Different questions; neither says useless |
| uc-14 | Optimisation: broad gains about quadratic; more is open (61; lab) | Reported | SOURCE-VERIFIED | Dalzell pp. 81, 87 | none |
| uc-15 | Machine learning: dequantization seems to prohibit exponential speedup for many proposals; no end-to-end estimate known to the survey (62; lab) | Reported | SOURCE-VERIFIED | Dalzell pp. 167, 168 | Linear-algebra methods |
| uc-16 | Differential equations: modest polynomial gains for real problems (63; lab) | Reported | SOURCE-VERIFIED | Dalzell p. 136 | none |
| uc-17 | "None found" items and the limit: loading, error correction and readout cost time (38, 44; lab) | Scope of the search | SOURCE-VERIFIED | Hoefler pp. 3, 4; Dalzell p. 48 | Limited to the sources listed |
| uc-18 | The proven claims listed are examples; Simon's problem has an exponential, unconditional query separation, which alone is no end-to-end advantage (3, 32, 46, 51) | Theorem, reported | SOURCE-VERIFIED | Dalzell p. 361 | Query model; no claim about practical use |

## Proofs

**P1. Classical search needs order N queries.** Put the one marked item at a uniformly random position among N. Until a deterministic method sees it, every answer is "no", so its first q queries are fixed positions. After them it can name one more. It succeeds with probability at most (q + 1)/N. A randomised method is an average of deterministic ones, so the same bound holds. Success 2/3 needs q ≥ 2N/3 − 1. Checking in random order finds the item after (N + 1)/2 queries on average: 500,000.5 for N = 10⁶.

**P2. The count 785.** With θ = arcsin(1/√N), k Grover iterations succeed with probability sin²((2k + 1)θ). For N = 10⁶ and k = 785, (2k + 1)θ = 1571 × 0.00100000017 = 1.571000, which is 0.000204 past π/2, so the probability is above 0.9999999.

**P3. Averaging, classical lower bound.** Samples are bits with chance p of being 1, so the average is p. Take p = 1/2 + 2ε or 1/2 − 2ε with ε ≤ 1/8. A method that returns p within ε with probability at least 2/3 tells the two apart (above or below 1/2) with that success, so the total variation distance between the two sets of n samples is at least 2/3 − 1/3 = 1/3. The relative entropy of one sample is D = 4ε ln((1 + 4ε)/(1 − 4ε)) = 8ε artanh(4ε). For 4ε ≤ 1/2, artanh(x) ≤ x/(1 − x²) ≤ 4x/3, so D ≤ 128ε²/3. Pinsker's inequality gives a distance of at most √(nD/2) ≤ √(64nε²/3). For n < 1/(192ε²) this is below √(64/576) = 1/3. So n ≥ 1/(192ε²): order 1/ε². Choosing the number of samples adaptively, up to n, does not help, because the samples are independent of the method.

**P4. Averaging, quantum upper bound.** Let A prepare the average a as the probability of a marked outcome. By Brassard, Høyer, Mosca and Tapp (2000), Theorem 12, M applications of the Grover-like operator built from A and A⁻¹ give an estimate within 2π√(a(1 − a))/M + π²/M² with probability at least 8/π² > 2/3. Since a(1 − a) ≤ 1/4, taking M ≥ 2π/ε makes the two terms at most ε/2 and ε²/4, so the error is at most ε for ε ≤ 2. Order 1/ε calls.

**P5. Worked example.** 785 × 10 µs = 7.85 ms. 500,000 × 1 ns = 0.5 ms. With these step times the quantum search wins only when (N/2) × 10⁻⁹ > (π/4)√N × 10⁻⁵, that is √N > 5000π, N above about 2.5 × 10⁸. The step times are made up for the example.

**P6. The rate.** A T-depth of D means D layers of T gates that run one after another. Finishing them in s seconds needs D/s layers a second. D = 5.4 × 10⁷ and s = 1 give 5.4 × 10⁷, that is 54 million. A printed rate of 10 MHz would take 5.4 s. Running more T gates side by side inside a layer does not shorten the chain of layers.

Reported, not proved here (published theorems): constant-depth separation (Bravyi, Gosset and König 2017, abstract); BQP-completeness of Fermi-Hubbard dynamics on planar graphs (Bao, Hayden, Salton and Thomas 2015); classical query lower bound for order finding (Cleve 1999, Theorem 2: Ω(2^(n/3)/√m) queries for m ≥ n).

## Test checks

`src/lib/sims/use-cases.test.ts`: the status of each of the nine claims; every proven claim names a model and no claim has both a theorem and a reason; every lab choice runs and shows its status, and an unknown choice fails; the worked example's numbers; and P3's conclusion by exact totals for three values of ε (the distance stays below 1/3 for the largest n under the bound).

## Source errors and errata

- Dalzell et al. v2, page 26, says spin-model dynamics is BQP-complete and cites Lloyd (1996), which shows how to simulate, not that it is hard. The lesson uses the page 18 statement on the Fermi-Hubbard model, whose cited paper proves the hardness.
- Chakrabarti et al. v3, page 20 (published version, Quantum 5, 463, same text): "execute T-gates at a rate of 10MHz" for a 1 second target. Their own T-depth is 5.4 × 10⁷ (p. 1; Table 1, p. 3), which needs 54 million layers a second (P6). The first arXiv versions printed a T-depth of 4.6 × 10⁷ beside the same 10 MHz. Stamatopoulos and Zeng (arXiv 2307.14310v2, p. 1) give 45 MHz for a T-depth of 4.5 × 10⁷ in their own circuit, which agrees with P6. The lesson now gives 54 million and says that the paper prints 10 MHz.
- Dalzell et al. v2, page 156, repeats about 10⁷ layers of T gates a second and speaks of a logical clock of about 50 MHz. The lesson uses only the survey's judgment that such a clock is far beyond what is foreseeable.
- Erratum search, 2026-12-24, one look each: the Crossref record for 10.22331/q-2021-06-01-463 lists no update, the journal page shows no correction, and the arXiv history ends at v3. None found.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | pp. 18, 26, 27, 48, 81, 87, 115, 116, 136, 149, 153, 156, 157, 167, 168, 361 |
| hoefler-2023-disentangling | https://arxiv.org/pdf/2307.00523v1 | v1 | 529057 | `9abd1adbd4cd1dffd0b45111c8e33ab1504b1281126e84ac27dfb7d63bc979b2` | pp. 3-6 |
| lee-2023-evidence | https://arxiv.org/pdf/2208.02199v3 | v3 | 8385154 | `90e3216ba6bb518723d09e8a6aa92259fa4d8e21f3cacdd046c34e5e5b975fa1` | pp. 1-4, 10, 11 |
| bravyi-2018-shallow | https://arxiv.org/pdf/1704.00690v1 | v1 | 277229 | `7b7c633117d82f3901541ffaae4fc7812f4421c4e8513885ff8d0d5f5d22c97c` | p. 1; abstract page for the journal reference |
| chakrabarti-2021-threshold | https://arxiv.org/pdf/2012.03819 | v3 | 1621048 | `c3db8707a45e9c659ff0d738e60d82388ee1792ae7814e0002bdd80cd82703ae` | pp. 1, 3, 20 |
| cleve-1999-order | https://arxiv.org/pdf/quant-ph/9911124 | v1 | 140415 | `c496023704ffd1cf874dc1dbe3b69aca3aed958935383ddd79ef42d1be7ace8d` | pp. 1, 2 |
| bao-2015-scattering | https://arxiv.org/pdf/1409.3585 | v2 | 531111 | `50e846ae2bd3b6ef83f07a60fec731f6167e106c07369670d697752ad8730a06` | pp. 1, 6; abstract page for the journal reference |
| grover-1996-search | https://arxiv.org/pdf/quant-ph/9605043 | as served | 67338 | `630528f5297271288797900dffc9ae2a8e14854759b54d87f6bb7b75c5b770db` | p. 1 |
| brassard-2002-amplification | https://arxiv.org/pdf/quant-ph/0005055 | v1 | 295305 | `badedce80b0fe53e6cd93f915ce79c9680e375bb6565f83d2f572bc4114b0278` | pp. 7, 19 |
| babbush-2021-focus | https://arxiv.org/pdf/2011.04149 | v2 | 639745 | `41459329be11c551d308e3de30ee335a690e9e334a0fcf6af49b2a4196a8058b` | reading row only; p. 1 |

## Not read

Journal versions (the arXiv versions above were read), the Hoefler article on the CACM site, and any source on finance besides the two listed. No search for newer results was made beyond the sources listed, so a status can be out of date.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#172](https://github.com/alinademi/quantum-computing-central/issues/172).

## Follow-up, 2026-12-24: the pricing rate (#636)

[Issue #636](https://github.com/alinademi/quantum-computing-central/issues/636). Changed at commit 04c19ae2a3d7de0aea4baf35b84ba5b197466e8b: one sentence group in line 49. Only uc-05 was checked again; the other rows stand as reviewed above. The lab text for this claim says only that the case needs a much faster machine than the survey foresees, which still holds. `option-pricing` quotes the qubit and T-depth figures and no rate. The curriculum line for `finance` (about 7,500 logical qubits, from the first arXiv versions) changes with #243. Stamatopoulos and Zeng: https://arxiv.org/pdf/2307.14310v2, p. 1, SHA-256 `e06bd0e05c184d5d072cbe707a5cae796cafc49cbdba2eb26c6cd3c2f9d74636`, 932126 bytes.

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#636](https://github.com/alinademi/quantum-computing-central/issues/636).

The changed claim (uc-05) read in full, its figures checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. The other rows stand as reviewed above. Not run: full browser suite, screen reader (#587).
