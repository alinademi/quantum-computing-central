# stochastic-matrices: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Lines refer to `src/content/stops/stochastic-matrices.mdx` at that commit. Earlier audit: [batch 01](../batch-01.md), section 6. It was read after this attack.

**Scope:** Write coin flips and random steps as probability vectors and stochastic matrices, the classical twin of quantum states.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sm-01 | Probability vector: entries >= 0 with sum 1 (3, 18, 26, 45) | Definition | SOURCE-VERIFIED | none broke it | Watrous printed p. 5 (PDF 11): entries nonnegative with sum 1, any number of states; printed p. 6 (PDF 12): the name, "probability vectors". Aaronson (2.5), p. 15, has only the case of two states |
| sm-02 | Column-stochastic: entries >= 0, each column sums to 1; M_ij is the chance of i given j (3, 5-6, 20, 28, 45) | Definition; column vectors | SOURCE-VERIFIED | Row convention, below | Watrous printed p. 10 (PDF 16); Aaronson (2.7), p. 16 |
| sm-03 | Such M sends probability vectors to probability vectors, and only such M does (45-53) | Equivalence; real m x n, m, n >= 1 | PROVEN | Rectangular, 1 x n, negative entries, zero columns | P1; Watrous printed pp. 10-11 (PDF 16-17) |
| sm-04 | Coin rule: Mp = (3/4, 1/4), M^2 p = (11/16, 5/16); row sums 5/4 and 3/4 (6, 16-18, 28-37) | Computation | PROVEN | none broke it | P2 |
| sm-05 | All entries 1/2 always gives (1/2, 1/2) (37) | Theorem | PROVEN | p = (1,0), (0,1) | Each output is (p0+p1)/2 |
| sm-06 | NMp = (1/4, 3/4) but MNp = (1/2, 1/2); the rightmost matrix acts first (39, 57) | Computation | PROVEN | none broke it | P2; Watrous printed p. 11 (PDF 17) |
| sm-07 | Columns that sum to 1 are not enough: (2,0;-1,1) sends (1,0) to (2,-1) (55) | Counterexample | PROVEN | none broke it | Direct product |
| sm-08 | Row-stochastic (1,0;1/2,1/2) on the column (1,0) has sum 3/2; its transpose is column-stochastic (55) | Counterexample | PROVEN | none broke it | Output (1, 1/2) |
| sm-09 | A product of stochastic maps is stochastic; M^k is k steps when the same rule holds and only the current state matters (3, 57) | Theorem under a stated assumption | PROVEN | A rule with memory breaks M^k; the text states this limit | P3 |
| sm-10 | Pure states hold amplitudes: squared sizes sum to 1 and give the chances in that basis; a unitary keeps the squared norm (20, 39, 59) | Postulate and theorem | SOURCE-VERIFIED; norm part PROVEN | Negative and complex entries | Watrous printed p. 12 (PDF 18): entries and norm; printed p. 17 (PDF 23): the chances; P4 |
| sm-11 | Lab rows, guess and its reason (65-68) | Computation; 2 x 2, up to 12 digits per integer | PROVEN | 6,640 inputs, 514 of them invalid | Lab section |
| sm-12 | Scope: stochastic matrices at the student level | Scope | FALSE (missing) | The student text never named a stochastic matrix or gave its two rules in general | Finding F1 |

## Proofs

**P1.** If the columns are probability vectors and p is one, (Mp)_i = sum_j M_ij p_j >= 0 and sum_i (Mp)_i = sum_j p_j sum_i M_ij = sum_j p_j = 1. If M sends every probability vector to one, apply it to the basis vector e_j: the image is column j, so column j is a probability vector.

**P2.** M(1,0) = (3/4, 1/4). M^2(1,0) = (9/16 + 2/16, 3/16 + 2/16) = (11/16, 5/16). N swaps: NM(1,0) = (1/4, 3/4). MN(1,0) = M(0,1) = (1/2, 1/2).

**P3.** N(Mp) is a probability vector for every p by P1 used twice, and equals (NM)p. So NM is stochastic by the "only" part of P1. By the total probability rule, p' = Mp when the chance of i given j is M_ij at that step. If this holds at every step whatever came before, induction gives M^k p. With memory it can fail: "repeat the last change" is not fixed by the current state alone.

**P4.** For U†U = I, the squared norm of Ua is a†U†U a = a†a.

The search used exact fractions: 60,000 random matrices up to 3 x 3 with entries from -1/2 to 1, tested on basis and random probability vectors. The two sides of sm-03 always agreed. The proof, not the search, supports the claim.

## Lab

Expected rows came from separate Python code with exact fractions and plain index sums. It covered every p, M and N with entries in quarters (3,125 settings), 3,000 random settings with denominators up to 12 digits, 500 matrices that may break the rules, and invalid text. All 6,640 cases matched. In the browser, 101 of them matched, plus 16 broken inputs, and each guess choice gave the right verdict. Empty, decimal, zero or negative denominators, wrong shapes, wrong sums and 5,000-digit input give a clear message and no result.

## Findings

- **F1, P2, fixed** (line 28). Scope names stochastic matrices, and every Scope item must appear at every level. The student level showed one example with columns that sum to 1, but never gave the rule or the name. Commit fe469c035725d2eb6f56e3a9711caf6f32a37f19.
- The earlier audit is not contradicted. It did not note F1.

## Sources

Retrieved 2026-12-25, HTTP 200, logged out. Copies are kept outside Git; fetch them again at the URL.

| Key | URL | Version, license | SHA-256 | Checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=16 | v1, the only version on this date; CC BY-SA 4.0 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | Printed p. 5 (PDF 11): the two properties; printed p. 6 (PDF 12): the name "probability vectors"; printed p. 17 (PDF 23): the chances of a standard basis measurement; printed pp. 10-12 (PDF 16-18): both rules, the equivalence, order of products, quantum state vectors |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=15 | Fall 2018 notes; no license seen on PDF pp. 1-4 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 2.1, pp. 15-16: (2.5), (2.7), both rules; p. 18: squared amplitudes |

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: sm-01 and sm-10. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Not checked

Screen readers (#587).

## Changed claims, 2026-12-25, revision fe469c035725d2eb6f56e3a9711caf6f32a37f19

| ID | New text (line 28) | Status | Evidence |
|---|---|---|---|
| sm-12b | No entry is negative, and every column sums to 1, because some output always happens. Such a matrix is called stochastic | PROVEN; name SOURCE-VERIFIED | For a fixed input j the entries M_ij are the chances of all outputs, so they are >= 0 and sum to 1; Watrous printed p. 10 (PDF 16) |

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- P3, fixed in 79f70c58e01ff77caea964bad7209ed1c0a81af3 (line 28): "some output" does not give a sum of 1. "Exactly one output" does.
- P3, fixed in the same commit (line 20): the kid level used "basis" without a definition. It now speaks of the outcomes of a measurement.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| sm-12c | Every column sums to 1, because exactly one output happens | PROVEN | For a fixed input the outputs exclude each other and cover every case, so their chances add up to 1 |
| sm-10b | There is one amplitude for each outcome of a measurement, and its squared size gives the chance of that outcome (pure state) | SOURCE-VERIFIED | Watrous printed p. 12 (PDF 18): entries and norm; printed p. 17 (PDF 23): the chances; same rule as sm-10 |

## Changed claims, 2026-12-25, revision a014618cf4477b571b6179dc36a98b10e10cd241

P2 found by the second review, fixed in 99db83daab5fd85b60ae6b920e72f36a1ffdfa68 (line 20). The repair above had dropped the condition "in that basis".

| ID | Claim | Status | Evidence |
|---|---|---|---|
| sm-10b | "There is one amplitude for each outcome of a measurement, and its squared size gives the chance of that outcome" (revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9, line 20; replaced) | FALSE | The amplitudes (1/√2, 1/√2) belong to the results 0 and 1. Measured in the plus/minus basis this state gives chances 1 and 0, not 1/2 and 1/2. The line did not tie the list to the measurement |
| sm-10c | Write the state as a list with one amplitude for each result of a chosen measurement. The squared size of each amplitude then gives the chance of that result (pure state) | SOURCE-VERIFIED | Watrous printed p. 17 (PDF 23), "Measuring quantum states": the rule for a standard basis measurement; printed p. 12 (PDF 18): entries and norm. For another orthonormal basis, a unitary takes it to the standard basis and the list to the amplitudes in that basis. For the state above the plus/minus list is (1, 0), with chances 1 and 0 |

Citation correction: row sm-10 and the source table name printed p. 12 (PDF 18) for this rule. That page gives the state vectors and their norm only; the rule for the chances is on printed p. 17 (PDF 23), read 2026-12-25 in the same file.

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, and two counterexamples were tried against the sentence on amplitudes at the kid level. An earlier wording was sent back once; the present one passed. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `stochastic-matrices.test.ts` only. A script changed the lab code in 161 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 66 changes passed, now 31 do. Of those left, 18 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 2 swap two arguments whose order does not matter; 11 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,312 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
