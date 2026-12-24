# toric-code: lesson build (#199)

[Issue #199](https://github.com/alinademi/quantum-algos/issues/199). Writer evidence for a new lesson. Audited 2026-12-24 at commit af713594a7b3e48b0938bf5938edcaab7b0c1526. Line numbers refer to `src/content/stops/toric-code.mdx` at that commit. Sim `src/lib/sims/toric-code.ts`, tests `toric-code.test.ts`, lab `src/components/tools/ToricBoard.astro`.

**Scope:** Kitaev's code on a donut shape where errors show up as anyon pairs; parent of the surface code. **Needs:** surface-code, stabilizers, anyons (all built).

**Model:** Pauli errors on the edges of an L by L torus, L = 3, 4, 5. Which checks flip, and which stored qubit a pattern with no lit check acts on. No quantum state, heat, faulty check or decoder.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| tc-01 | Qubits on edges, X checks at vertices, Z checks on faces, all commuting (3, 30, 57) | Definition and theorem | PROVEN | P1; Kitaev p. 3; test for L = 2 to 5 | none |
| tc-02 | The number of lit checks of one type is even (3, 20, 32) | Theorem | PROVEN | P2; test; Dennis p. 7 | none |
| tc-03 | Two vertex checks are a lit pair; a lit check behaves like an anyon and longer error lines move it (32) | Theorem | PROVEN | P2; Kitaev p. 6 names the two particle types; anyons lesson | none |
| tc-04 | 2L² qubits, 2L² − 2 independent checks, 2 stored qubits; L = 3 gives 18, 16, 2 (3, 34, 59) | Theorem | PROVEN | P3; Kitaev p. 3, Dennis p. 5; test counting bit strings for L = 2, 3 | none |
| tc-05 | A closed pattern changes nothing stored unless it goes round the torus (3, 22, 36) | Theorem | PROVEN | P4; test against every product of checks, L = 3 | none |
| tc-06 | The four straight loops and the flip each applies (38-43) | Theorem | PROVEN | P4; test for L = 3 to 5 | none |
| tc-07 | Shortest acting loop has L errors; the code is [[2L², 2, L]] (45, 61) | Theorem | PROVEN | P5; exhaustive test below weight L for L = 3, 4 | none |
| tc-08 | With a rim it is the surface code: one stored qubit, and one error at a rim can light one check (47) | Theorem | SOURCE-VERIFIED | Dennis p. 7; surface-code lesson | none |
| tc-09 | If one of a heat-made pair goes round the torus before they meet, the stored information is damaged (49) | Theorem | PROVEN | P4: the pair's path plus its closing piece is a loop round the torus; Dennis p. 10 | none |
| tc-10 | 2023: a toric code state on 16 qubits with joined edges, Quantinuum H1, mid-circuit measurement and feed-forward; state preparation only (51) | Experiment | SOURCE-VERIFIED | Iqbal and others v3, pp. 1-2 (4 × 4 qubits, periodic boundary conditions) | Their drawing puts qubits on sites; same code |
| tc-11 | June 2026 preprint: 16 and 32 data qubits, twisted joins, one of two logical qubits used; up to 8 rounds 0.74% and 0.56% Z error per round, the larger not following a steady rate; up to 90 and 70 rounds with reloading, 0.63% and 0.64% (51) | Experiment | SOURCE-VERIFIED | arXiv 2606.04079v1: p. 2 (sizes), p. 3 (one qubit used, the other a gauge), p. 5 (all four fits, run lengths, the caveat) | Preprint. The fits are theirs |
| tc-12 | H = −J ΣA − J ΣB; its ground space is the code space (57) | Definition | PROVEN | Each term is ±1, so the minimum is all +1; Alicki p. 19, Eq. 82 | none |
| tc-13 | A loop round a region R picks up (−1) to the number of face excitations inside (63) | Theorem | PROVEN | P6; test | none |
| tc-14 | Kitaev estimated the splitting under small perturbation as e^(−aL) (65) | Estimate | SOURCE-VERIFIED | Kitaev p. 2: "estimated" | Labelled an estimate |
| tc-15 | Time-independent local perturbations with exponentially decaying strength below a size-independent threshold: the four states lie in a band of width at most 2δ, δ = poly(L) e^(−cL^(3/8)) (6, 65) | Reported research theorem | SOURCE-VERIFIED | Bravyi, Hastings and Michalakis v1, Theorem 1, p. 5; toric code satisfies TQO-1,2, p. 11 | A long proof, reported under the exception. Zero temperature |
| tc-16 | Weak-coupling Markovian heat bath: largest relaxation time bounded independently of L, proportional to exp(2Δ/kT); generator gap at least (1/3)e^(−8J/kT) (6, 67) | Reported research theorem | SOURCE-VERIFIED | Alicki, Fannes and Horodecki v1: abstract p. 1, model p. 19, Theorem 2 p. 24 | Said "in that model" |
| tc-17 | Δ = 4J (67) | Derivation | PROVEN | P7 | none |
| tc-18 | Keeping the information against heat needs active correction (49, 67) | Consequence | PROVEN | Follows tc-16: size alone does not lengthen the memory in that model | Scoped to that model in the same paragraph |
| tc-19 | Lab, guess, readouts and labels, "Math calculation" (71-74) | Model output | PROVEN | Tests; browser pass | none |

## Proofs

Arithmetic is over the two-element field. A set of edges stands for a product of X, or of Z, on those edges.

**P1. Commuting.** A vertex and a face share no edge, or the two edges of that face that meet at the vertex. X and Z anticommute on each shared edge, and an even number of signs is +1.

**P2. Even count.** Each edge has two ends, so one Z error flips two vertex checks. Flips add, so any set of Z errors flips an even number. An edge lies between two faces, so the same holds for X errors and face checks.

**P3. Count.** Each edge is in two vertex checks, so their product is 1. Suppose the product over a set S of vertices is 1. Every edge has both ends in S or neither. The grid is connected, so S is empty or all vertices. So exactly one relation: L² − 1 independent vertex checks. The same with faces that share edges. Total 2L² − 2, and the common +1 space has dimension 2^(2L² − (2L² − 2)) = 4.

**P4. Loops.** Z patterns lighting no vertex check form the null space of the vertex incidence matrix, of dimension 2L² − (L² − 1) = L² + 1. Face boundaries span L² − 1 of it, which leaves 2. Let Z1 be all across edges of row 1 and Z2 all down edges of column 1, X1 all across edges of column 1 and X2 all down edges of row 1. Zi and Xi share one edge; Zi and Xj with i ≠ j share none. A face check shares 0 or 2 edges with each X loop. So Z1 and Z2 are not sums of faces and not sums of each other: they span the quotient, and the two overlap parities with X1, X2 give the class. X patterns are the same with vertices and faces swapped.

**P5. Distance.** The product of all vertex checks in column c turns the copy of X1 in column c − 1 into the copy in column c. A pattern with no lit vertex check has the same overlap parity with a loop and with that loop times vertex checks. So if it acts on qubit 1 it meets every one of the L disjoint copies, hence has at least L edges. The other three cases are alike, and Z1 has L edges. A general Pauli that is a logical operator has an X part or a Z part that acts.

**P6. Anyon rule.** In the product of B over the faces in R, edges inside R occur twice and cancel; the boundary remains. Moving a vertex excitation round the boundary applies Z on those edges, that is this product, whose value is (−1)^(number of faces in R with B = −1). By P2 the total number of face excitations is even, so R and its complement give the same sign.

**P7. Δ.** With H = −J ΣA − J ΣB, changing one check from +1 to −1 costs 2J. By P2 the cheapest excitation is two lit checks of one type, so Δ = 4J and exp(2Δ/kT) = exp(8J/kT), which matches Theorem 2.

## Reported results

tc-14 is an estimate and is called one. tc-15 and tc-16 are long published theorems, stated with their models and not strengthened. tc-10 and tc-11 are experiments, quoted as theirs; tc-11 is a preprint.

## Source errors and errata

None found. No search for errata beyond the arXiv listing pages. Journal versions of the arXiv bodies were not read.

## Source manifest

Fetched on 2026-12-24 from arxiv.org, generic client name, no cookies, logged out, HTTP 200. Bodies are kept outside Git; re-fetch from the URL. arXiv listing pages gave title, authors and journal reference.

| Key | URL | Version | Bytes | SHA-256 | Licence on the listing page | PDF pages read |
|---|---|---|---|---|---|---|
| kitaev-2003-anyons | https://arxiv.org/pdf/quant-ph/9707021v1 | v1 | 330438 | `095171071c8735471da47b929da4d2623d847dff9873d40930cdc169b96cb514` | arXiv assumed licence 1991-2003 | 1-3, 6 |
| dennis-2002-memory | https://arxiv.org/pdf/quant-ph/0110143v1 | v1 | 560644 | `1be59bbc46ec6abd33b1e9bf0ad2e2a5ed905e03337a3f46d89ceaa4e984db59` | arXiv assumed licence 1991-2003 | 4, 5, 7, 9, 10 |
| alicki-2009-thermalization | https://arxiv.org/pdf/0810.4584v1 | v1 | 203061 | `6be317184591f9441e4832d4756a49e609f626a412a3511f8fb977c8f727cecc` | arXiv non-exclusive | 1, 19, 24 |
| bravyi-2010-stability | https://arxiv.org/pdf/1001.0344v1 | v1 | 383319 | `826ea94d59118ccbe977572ff4beadb4a67775e83eaa65e0aa0ab981ddadf277` | arXiv non-exclusive | 1, 4, 5, 10, 11 |
| iqbal-2024-feedforward | https://arxiv.org/pdf/2302.01917v3 | v3 | 3639234 | `8127be53c8e20443878ae6a668ed9d26642e0ea7890bbe9d8d153bfb57628e77` | arXiv non-exclusive | 1, 2, 5 |
| atom-2026-toric | https://arxiv.org/pdf/2606.04079v1 | v1 | 5503943 | `546528a369f0222aa9edd45bc7a21dd453ae9da01e134a9097c0e88252c12e16` | CC BY 4.0 | 1, 2, 3, 5 |

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#199](https://github.com/alinademi/quantum-algos/issues/199).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
