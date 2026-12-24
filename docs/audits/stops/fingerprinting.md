# fingerprinting: lesson build (#127)

[Issue #127](https://github.com/alinademi/quantum-algos/issues/127). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5b2c1ebcd452dadba42d4f214e709db7d1bebd4c. Line numbers refer to `src/content/stops/fingerprinting.mdx` at that commit. Sim `src/lib/sims/fingerprinting.ts`, tests `fingerprinting.test.ts`.

**Scope:** with no shared random numbers and a small fixed chance of error, a referee compares two big files from two quantum fingerprints exponentially shorter than classical ones; a taste of communication complexity. **Needs:** multi-qubit, interference (built).

The old curriculum line said "exponentially shorter quantum fingerprints" and left out the rules under which that is true, so the line now states them.

**Model:** simultaneous message passing: two senders, private random numbers only, one message each to a referee, a fixed error. The lab is ideal, with a toy code from 4 bits to 8. The message sizes are for the simple methods on the page, not the best known.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fp-01 | With no shared random numbers, one message each and a fixed error, about log n qubits each do what needs about √n classical bits each (2, 3) | Theorem | SOURCE-VERIFIED | Buhrman and others, PDF pp. 2-4; de Wolf notes, PDF pp. 151-152 | none |
| fp-02 | The myth: with shared random numbers a few bits are enough; sending straight to the other side needs about log n bits (5, 6) | Limit | PROVEN and SOURCE-VERIFIED | P4, P5; Gavinsky, Regev and de Wolf, PDF p. 3 | none |
| fp-03 | Kid level: whole books are long; ordinary notes must still grow with the books; quantum notes stay much shorter; equal books always pass; the test uses up a fingerprint (16-22) | Picture | PROVEN | fp-01, fp-05; a measurement leaves the state of its result | none |
| fp-04 | The scheme: shared code, superposition over places with the code bit, swap test (28-35) | Protocol | SOURCE-VERIFIED | Buhrman and others, PDF p. 3 | The source uses δ for the agreeing fraction; the page fixes it at 3/4 |
| fp-05 | Equal files always pass; different files are noticed with chance at least 7/32; 19 pairs miss with chance below 1% (37) | Calculation | PROVEN | P2; tests "swap test circuit" and "repeat counts" | none |
| fp-06 | Classical messages need about √n bits each and that many are enough; the square method (39) | Bound and protocol | SOURCE-VERIFIED and PROVEN | Buhrman and others, PDF p. 2 (lower bound of Newman and Szegedy, upper bound of Ambainis); P3 | The two originals were not read |
| fp-07 | Shared random numbers: parity bits; one side to the other: a place and its bit (41) | Protocols | PROVEN | P4, P5 | none |
| fp-08 | Sizes for 1 kB, 1 MB, 1 GB at 1% error (43-49) | Numbers | PROVEN | P1 to P5; tests "message sizes" and "repeat counts" | The code is proved to exist, not built, and the page says so |
| fp-09 | \|h_x⟩ uses ⌈log₂ m⌉ + 1 qubits; overlap at most δ; the swap test formula (55-59) | Calculation | PROVEN and SOURCE-VERIFIED | Test "swap test circuit" on all 256 pairs; Buhrman and others, PDF p. 3 | none |
| fp-10 | A random linear code with m at least n/(1 − H(1/4)) has, with positive chance, all words more than m/4 apart (61) | Existence | PROVEN | P1 | none |
| fp-11 | Θ(√n) classical bits, O(log n) and Ω(log n) qubits, constant bits with shared numbers (63) | Theorem | SOURCE-VERIFIED | Buhrman and others, PDF pp. 2-4 | none |
| fp-12 | One quantum and one classical message with private numbers still need Ω(√(n / log n)) (65) | Theorem | SOURCE-VERIFIED | Gavinsky, Regev and de Wolf, PDF pp. 1-2 | none |
| fp-13 | q qubits give at most q readable bits, so a few fingerprints cannot give the referee the files (67) | Holevo | PROVEN | holevo-bound lesson | none |
| fp-14 | Lab rows for all file pairs and settings; the toy code words differ in 4 or 8 places; Guess answer "62.5% of the time"; "Exact simulation" and "Resource model"; not shown list (71-73) | Model output | PROVEN | Tests "code words", "the lab" (3072 runs), "Guess" | none |

## Proofs

**P1.** Take a random m × n bit matrix as the code. For each nonzero x the code word is uniformly random. The number of words of weight at most m/4 is at most 2^(m H(1/4)), so the chance of such a word is at most 2^(−m(1 − H(1/4))) ≤ 2^(−n). There are 2^n − 1 nonzero x, so with positive chance no code word has weight m/4 or less. The code is linear, so two different files then differ in more than m/4 places. For the square method m is rounded up to a square s².

**P2.** The overlap of the fingerprints is the fraction of places that agree, so it is between 0 and 3/4 for different files. The swap test reads "different" with chance (1 − overlap²)/2 ≥ 7/32. So one test misses with chance at most 25/32, and (25/32)^19 < 0.01 < (25/32)^18. Each sender sends 19 × (⌈log₂ m⌉ + 1) qubits.

**P3.** Write the code word as an s × s square. Alice sends a uniformly random row and its number, Bob a column and its number. The crossing bit is at a uniformly random place, so for different files the two bits differ with chance more than 1/4, and never for equal files. 17 rounds miss with chance (3/4)^17 < 0.01. Each sends 17 × (s + ⌈log₂ s⌉) bits.

**P4.** For x ≠ y and a uniformly random r, the parities of r·x and r·y differ exactly when r·(x ⊕ y) = 1, which has chance 1/2. 7 rounds miss with chance 2^(−7) < 0.01.

**P5.** Alice sends a random place and her code bit there; Bob compares it with his own. A round misses with chance below 3/4, so 17 rounds of ⌈log₂ m⌉ + 1 bits are enough.

## Source errors and errata

- No error was found in the passages used.
- Errata search, 2026-12-24: Crossref `filter=updates:` for DOI 10.1103/PhysRevLett.87.167902 returned none; its APS abstract page showed no erratum link; an arXiv title search for comments or errata returned none. Gavinsky, Regev and de Wolf has no DOI. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| buhrman-2001-fingerprinting | https://arxiv.org/pdf/quant-ph/0102001v1 | arXiv v1 | 200, 134530 | `bbafa38f3b1600ba9b4e9b8b4a08c25dd296c25c7998edb93c1604c07b40015e` | Title and authors | PDF pp. 1-4 |
| gavinsky-2008-smp | https://arxiv.org/pdf/0807.2758v2 | arXiv v2 | 200, 178847 | `d69b3e213acef17e31cf1ae35f503126c00498134387a745140bdceb8c9a9196` | Title and authors | PDF pp. 1-3 |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv 1907.09415v6, printed on page 1 | 200, 1432933 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Title and author | PDF pp. 151-152 (Section 16.6) |

## Independent review, 2026-12-24, revision 3e588ae4d8659bf3e0bd1bce468501f581be809d

PASS. The review is the `Review:` line for this revision on [#127](https://github.com/alinademi/quantum-algos/issues/127).
