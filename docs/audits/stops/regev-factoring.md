# regev-factoring: adversarial audit

Ticket [#663](https://github.com/alinademi/quantum-algos/issues/663). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit, [batch 08](../batch-08.md) (regev-factoring rows) and its Pilatte follow-ups, was read only after the attack, the source reads and the lab runs.

L = `src/content/stops/regev-factoring.mdx`, S = `src/lib/sims/regev-factoring.ts`, T = `src/components/tools/LatticeRelations.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| rf-01 | L = {z : ∏ a_i^{z_i} ≡ 1 (mod N)} is a full-rank lattice (L28) | Theorem; a_i units mod N | PROVEN | | Proof 1 |
| rf-02 | x² ≡ 1, x ≠ ±1 gives a split by gcd(x ± 1, N) (L22, L28) | Theorem; N odd | PROVEN | All 27 lab settings: every useful root gives two proper factors with product N | Proof 1 |
| rf-03 | N = 15, bases 2 and 11, (2,0) gives 4; gcds 3 and 5 (L22) | Worked value | PROVEN | 2² = 4, 16 ≡ 1 | Direct |
| rf-04 | Regev uses a_i = b_i², so his lattice is the toy's squared-residue kernel (L28) | Fact | SOURCE-VERIFIED and PROVEN | Regev p. 2 eq. (1) defines L with b_i², and L₀ with ±1 | Proof 1; Regev p. 2 |
| rf-05 | Theorem 1.1: O(√n) runs of Õ(n^{3/2}) gates, polynomial postprocessing, assuming a vector of norm exp(O(√n)) in L \ L₀ (L30) | Research theorem, conditional | SOURCE-VERIFIED | v3 p. 3: √n + 4 calls, circuit size O(n^{3/2} log n), d = √n, T = exp(O(√n)) | Regev |
| rf-06 | Original uses O(n^{3/2}) qubits; gate sum Õ(n²) (L30) | Fact, arithmetic | SOURCE-VERIFIED, PROVEN | Regev p. 1 to 2 (O(n^{3/2}) qubits); (√n + 4) · O(n^{3/2} log n) = O(n² log n) | Regev |
| rf-07 | Shor Õ(n²) per run with fast multiplication; NFS heuristic (L30) | Facts | SOURCE-VERIFIED | Regev p. 1; RV Table 1 (O(n² log n)); Shor p. 15 | RV, Shor |
| rf-08 | Ragavan and Vaikuntanathan: O(n log n) qubits, same gates; linear space with Toom-Cook at O_η(n^{3/2+η}) (L30) | Research theorem | SOURCE-VERIFIED | v5 PDF p. 6 Table 1; the (10.32 + o(1))n line assumes Regev's constant C = 1 + o(1) | RV |
| rf-09 | Pilatte: Theorem 3.18 and §4; Theorem 1.1 O(n^{3/2} log³ n) gates, O(n log³ n) qubits, O(√n) calls, constant success; Proposition 2.2 the safe-prime RSA case; the original assumption not proved (L30) | Research theorem | SOURCE-VERIFIED | arXiv v3 p. 2 Theorem 1.1; p. 7 Proposition 2.2; p. 19 Theorem 3.18; p. 23 §4.3 | Pilatte |
| rf-10 | "Each run is cheaper than Shor's" (L15) and "Each run uses fewer gates than Shor's" (L22) | Comparison | FALSE as unqualified | True only asymptotically. Regev p. 1: "not clear if the algorithm can lead to improved physical implementations in practice". Ekerå and Gärtner §5: with the space savings no advantage per run or overall at cryptographic sizes | F2 |
| rf-11 | Later versions use less memory or avoid an unproved guess (L15, L22) | Facts | SOURCE-VERIFIED | RV, Pilatte | |
| rf-12 | Error tolerance of the runs (missing) | Scope fact | added | RV p. 1: Regev's analysis needs all runs to succeed; theirs tolerates a constant fraction of corrupted runs | F3 |
| rf-13 | Concrete comparisons and newer work, dated (missing) | State of the art | added | Ekerå and Gärtner 2024; Kahanamoku-Meyer, Ragavan and Van Kirk (v3, July 2026); Van Kirk and Gidney (October 2026) | F3 |
| rf-14 | Is the original assumption still open on 2026-12-25? | Open problem | SOURCE-VERIFIED | Klurman, Shparlinski and Teräväinen (September 2026) prove a related statement for almost all moduli with (log Q)^{1+ε} primes, not Regev's √n primes | Search |
| rf-15 | Lab: grid, counts, roots, gcds (S, T) | Lab | PROVEN | All 27 settings on the page: status line, rows and every cell value match my own BigInt arithmetic | Lab |
| rf-16 | Guess: (2,0) residue at N = 15, bases 2, 11 (S) | Guess | FALSE as a test | The student text says "(2,0) gives 4" for the same N and bases | F1 |
| rf-17 | Hostile input to lab.run (S) | Lab | FALSE, P3 | N = '' gave arithmetic modulo 0; not reachable from the menus | F4 |
| rf-18 | Kid: "number's length in digits"; runs grow like the square root (L15) | Kid text | PROVEN | √n + 4 runs for n bits; digits and bits differ by a constant factor | Regev |

## Proofs

1. Each a_i is a unit, so it has a finite order r_i and r_i e_i ∈ L; these d vectors are independent, so L has full rank. L is a subgroup of ℤ^d, hence a lattice. If x² ≡ 1 and x ≢ ±1, then N | (x − 1)(x + 1) but N divides neither factor, so each gcd is a proper factor; a common divisor of x − 1 and x + 1 divides 2, and N is odd, so each prime power of N divides exactly one of x − 1 and x + 1, and the two gcds have product N. With a_i = b_i², ∏ a_i^{z_i} = (∏ b_i^{z_i})², so Regev's lattice is the set of z whose b-product squares to 1: the toy's squared-residue kernel for bases b. Guess: 13² = 169 = 4·35 + 29; 29² = 841 = 24·35 + 1; gcd(28, 35) = 7, gcd(30, 35) = 5.

## Source manifest

All fetched logged out on 2026-12-25 with User-Agent "quantum-lesson-check", HTTP 200. Copies in `papers-663/regev-factoring/` outside Git. Re-fetch from the URLs.

| Key | URL | Version | SHA-256 | Places checked (PDF page = printed page unless both given) |
|---|---|---|---|---|
| regev-2025-factoring | https://arxiv.org/pdf/2308.06572v3 | arXiv v3, 7 January 2024; J. ACM 2025 (DOI checked with check-ref.py) | `d516aa3605dd56859bc84501b3d9a20dd6103565d775698f78ae6e0122a27bb9` | p. 1 abstract and introduction; p. 2 eq. (1), L₀, n^{2.5} against n³ with schoolbook arithmetic; p. 3 Theorem 1.1 |
| ragavan-2024-factoring | https://arxiv.org/pdf/2310.00899v5 | arXiv v5, 30 April 2025 | `a1dfb566b1102b574937872c2e09c1a16ec0ccd2dbfc164bd90ab603a5edf093` | p. 1 abstract (corrupted runs); PDF p. 6 Table 1 and §1.1 |
| pilatte-2024-correctness | https://arxiv.org/pdf/2404.16450 | arXiv v3 | `66dd9883d4b148e6bfee9419d3e35878ce89ee8ec6ec7800496bf6882f41450b` | p. 2 Theorems 1.1, 1.2; p. 7 Proposition 2.2; p. 19 Theorem 3.18; p. 23 §4.3 |
| ekera-2024-comparison (new row) | https://arxiv.org/pdf/2405.14381v1 | arXiv v1, 23 May 2024 | `5d751b418a73919df9585be094a80ad470340c61cb1bd7f9dbd77a4613a5d8e3` | p. 1 abstract; p. 19 §5: no advantage, metric "deliberately biased in favor of Regev's algorithm" |
| kahanamoku-2025-pebbling (new row) | https://arxiv.org/pdf/2510.08432v3 | arXiv v3, 3 July 2026 | `2c231f78dcb358839ed55f543b9a4f1a2a1e5698880f8e20543fc6063c0b8c7f` | p. 1 abstract: depth 193 against 680 and 444; Shor "likely remains the best candidate" |
| vankirk-2026-streaming (new row) | https://arxiv.org/pdf/2610.06733v1 | arXiv v1, 5 October 2026, preprint | `e87e8ed4c9310e8bd16fd8bcb19a986cde5f233eb9587dddd87936f3a490709f` | p. 1 abstract: n + M(n) + O(√n), 4n + O(√n), short of n/2 + εn |
| (search only) Klurman, Shparlinski, Teräväinen | https://arxiv.org/pdf/2609.25393v1 | arXiv v1, September 2026 | `9fdcf97d59b944aecf3e447d0ccdbbb4b5501c924ddb0b70ea33ba01fecb5126` | p. 1 abstract and §1.1 |

Search on 2026-12-25: arXiv API `abs:Regev AND abs:factoring`, newest first (newest relevant: 2610.06733, 5 October 2026), and one web search. The 2026 papers improve costs; none makes Regev's algorithm cheaper than Shor's overall at cryptographic sizes, by its own words.

## Lab

The lab is a classical grid (T). A browser script read all 27 settings on the main build at http://127.0.0.1:4650 (390 px): the status line, all rows and every cell value, against my own BigInt powers and gcds (cmpr.py): 27 settings, 0 differences, no console error. The menus admit no typed input; lab.run was given empty and off-menu strings directly.

One script changed each condition, comparison, + − × ÷, index, order of two arguments and text of `regev-factoring.ts`, and each of its numbers (also inside lists and strings) by +1 and by −1, one at a time, in a copy. It ran the tests `regev-factoring.test.ts`, `batch08-group5.test.ts`, `notation-guesses.test.ts`. 76 changes and 152 changes of numbers: 7 were seen by no test.

A second script ran each of these 7 over all 27 settings of the lab: every step, text and number, the Guess, refused inputs. The lab draws nothing at random. Over these 27 settings, none changed a text or number.

With the lab file of `55a30b23`, these tests fail: 2 of 3 in `regev-factoring.test.ts`, 1 of 4 in `batch08-group5.test.ts`, 1 of 1 in `notation-guesses.test.ts`.

T builds its status line itself; it is not in a test. My browser run covers it for all 27 settings.

## Findings

- F1, P2, S: the Guess was answered by the student text. New Guess: N = 35, bases 2 and 13, the root 29 of (0, 2); wrong choices 28 and 30 (no gcd taken) and 1 and 35.
- F2, P2, L15, L22: "Each run is cheaper / uses fewer gates than Shor's" with no qualifier. Now "For very large numbers ..." and "For large n ...", and the engineer level says that these are asymptotic counts and what concrete comparisons found.
- F3, P2, L30: no word on error tolerance (RV) or on concrete comparisons and 2026 work. Added, dated, preprints marked.
- F4, P3, S: lab.run refuses off-menu input. Two words cut in the student text to stay within 150.
- F5, P2, kid: the unproved assumption, the version without it and the later versions with less memory were missing; student: later versions with fewer qubits. Added. Fixed in 28f84d01422fb20fcd285c00efe2ed5121d82672.

Fixed in a9e498c07e1ba182dd75e4f85ce808e247b03df9.

The strongest attack that failed: whether "Regev's actual relation lattice is the toy's squared-residue kernel" holds for any bases. It holds exactly, by eq. (1) of Regev (Proof 1).

Earlier audit: batch 08 and the Pilatte follow-ups agree. They did not ask for the concrete-cost qualifier at kid and student level; reopened here with Regev's own sentence and Ekerå and Gärtner as new evidence.

## Changed claims, 2026-12-25, revision de750cc6ed95c9ab1c8696a65bd186678a86f7ea

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| rf-19 | Kid "For very large numbers each run needs fewer steps"; student "For large n each run uses fewer gates" | PROVEN as asymptotic | Regev Theorem 1.1 against Shor Õ(n²) |
| rf-20 | RV: the classical step works with a constant fraction of corrupted runs; Regev needed every run | SOURCE-VERIFIED | RV p. 1 |
| rf-21 | Regev: not clear whether it helps in practice | SOURCE-VERIFIED | Regev p. 1 |
| rf-22 | Ekerå and Gärtner (2024, §5): biased toward Regev, no advantage of the space-saving version, per run or overall, at cryptographic sizes | SOURCE-VERIFIED | EG p. 1, p. 19 |
| rf-23 | Kahanamoku-Meyer, Ragavan, Van Kirk (2026 revision): depth 193 for 4096 bits against 444 for Shor; Shor needs much less space, "likely remains the best candidate" | SOURCE-VERIFIED | KRV p. 1 |
| rf-24 | Van Kirk and Gidney (October 2026 preprint): n + M(n) + O(√n), e.g. 4n + O(√n), above n/2 + εn for leading Shor variants | SOURCE-VERIFIED | VKG p. 1 |
| rf-25 | Guess: 29 gives 7 and 5 | PROVEN | Proof 1 |
| rf-26 | Engineer: L, L₀ and the useful points with b_i; the lab has d = 2 | PROVEN | Proof 1; Regev p. 2. Second check: N = 15, 21, 35, exponents from −6 to 6 |
| rf-27 | Engineer: superposition of radius e^{O(√n)}, QFT, a point of the dual lattice with error about 1/R | SOURCE-VERIFIED | Regev p. 3 |
| rf-28 | Engineer: about √n squarings of n-bit numbers, the other products start from small numbers, so Õ(n^{3/2}) gates | SOURCE-VERIFIED | Regev pp. 3 and 4 |
| rf-29 | Ekerå and Gärtner: the version that saves no qubits may have an advantage per run, not overall, if idle quantum memory is cheap | SOURCE-VERIFIED | EG p. 1 and p. 19. The page left this out before |
| rf-30 | Kid: "So far Shor's way still looks better in practice" | SOURCE-VERIFIED | EG p. 1; KRV p. 1 |
| rf-31 | Summary lines: gain per run, not in all runs together; cost counts so far favor Shor in total | SOURCE-VERIFIED | rf-06; EG p. 1; KRV p. 1 |
| rf-32 | Kid: about 50 runs for a number with 600 digits | PROVEN from the theorem | n is 1990 to 1994 bits, √n + 4 ≈ 48.6 (Regev, Theorem 1.1) |
| rf-33 | Kid and student: the first version needs more qubits than Shor's and an unproved assumption; later versions need fewer qubits, and one (Pilatte) no assumption | SOURCE-VERIFIED | Regev Theorem 1.1; Ragavan and Vaikuntanathan Table 1; Pilatte Theorem 1.1, sources as in the manifest; Scope line of the curriculum against each level |

## Not checked

- Screen reader (#587). Browsers other than Chromium. The new page in a browser: see the ticket's final checks.
- Pilatte's analytic estimates (reported research theorem; batch 08 marks their foundations UNRESOLVED, unchanged here).
- The journal text of Regev (J. ACM) against arXiv v3, and the journal version of Ekerå and Gärtner.

## Independent review, 2026-12-25, revision dc05d6a911de796816f6fb15602bef430ca385e9

PASS. The review is the `Review:` line for this revision on [#663](https://github.com/alinademi/quantum-computing-central/issues/663). Tried with separate code: the lattice and its useless part. Theorem 1.1 and every later version were read again at the source page. All 27 settings of the lab were computed again.
