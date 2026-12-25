# decomposition: adversarial audit

Ticket [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 07](../batch-07.md). It was read only after the attack and the lab run below.

L = `src/content/stops/decomposition.mdx`, S = `src/lib/sims/decomposition.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dc-01 | Two-level rotations and diagonal phases give a constructive route to every unitary (L3, L16, L22, L28) | Theorem, finite dimension | PROVEN | Zeros, diagonal, identity, permutations, 3,016 matrices | Proof 1; Barenco et al., PDF p. 27 |
| dc-02 | At most d(d−1)/2 eliminations (L28) | Theorem; the diagonal is one more factor | PROVEN | Never more than 6 for d = 4 | Proof 1 |
| dc-03 | X gates and a CNOT bring any two labels of two wires next to each other; the controlled gate then uses two CNOTs (L28) | Construction | PROVEN | All 6 pairs of labels, 200 random blocks each: largest gap 3 × 10⁻¹⁵ | Proof 2 |
| dc-04 | A Gray-code path does this for n wires (L28) | Construction | PROVEN | None found | Proof 2; Barenco et al., PDF pp. 27 and 28 |
| dc-05 | KAK: at most three CNOTs for any two-qubit unitary (L22, L28) | Theorem | SOURCE-VERIFIED | None found | Ledger of two-qubit-synthesis; Shende et al. 2006, Table 1 |
| dc-06 | Almost every n-qubit unitary needs exponentially many gates (L6, L16, L22) | Theorem | FALSE without two conditions | The proof is for exact circuits without extra qubits. L6 left out "without extra qubits", L16 and L22 both conditions | F1 |
| dc-07 | ⌈(4ⁿ−1)/15⌉ gates for almost every unitary (L28, S) | Lower bound; exact, no ancilla, up to global phase | PROVEN | n = 1 to 26 against whole-number arithmetic | Proof 3 |
| dc-08 | "Reconstruction error" 5.117875 × 10⁻¹⁶ (S) | Display | FALSE as an error of the method | Doubles have steps of about 10⁻¹⁶ near 1. The factors are exact | F2 |
| dc-09 | S refuses a matrix that is not unitary | Input check | FALSE | A matrix with entries of 10²⁰⁰ passed: the test value was not a number, and "not a number > 10⁻¹⁰" is false | F3 |
| dc-10 | Counts in the last step: 5, 6 and 1 two-level factors; 46, 58 and 15 gates; 16, 18 and 6 CNOTs (S) | Exact counts for this method | PROVEN | See Lab | Lab |
| dc-11 | Guess: 17 for four qubits (S) | Lower bound | PROVEN | 255/15 = 17 exactly | Proof 3 |

## Proofs

1. For a and b in one column with r = √(\|a\|² + \|b\|²) > 0, the rows (a\*, b\*)/r and (−b, a)/r are orthonormal and send (a, b) to (r, 0). Going up each column, column by column, keeps the earlier zeros. There are d(d−1)/2 entries below the diagonal, and an entry that is already 0 needs no step. A unitary upper-triangular matrix is diagonal: its first column has norm 1 and one entry, so the first row has no other entry, and so on. Inverting the steps rebuilds U.
2. X gates change bits of both labels. If two labels of two wires differ in both bits, one CNOT makes them differ in one. The 2 × 2 block is then a controlled one-qubit gate, e^{iγ}AXBXC with ABC = I: two CNOTs. For n wires, swap neighbors along a path of single-bit changes until the labels differ in one bit, apply the multi-controlled gate, and undo.
3. The unitaries of n qubits up to phase have dimension 4ⁿ − 1. A gate on two qubits adds at most 15. For g gates there are finitely many choices of wires, and each gives a smooth map from at most 15g parameters. If 15g < 4ⁿ − 1 each image has measure zero, and so has their finite union. (4ⁿ − 1)/15 is a whole number for even n: 1, 17, 4369 and 1,118,481 for n = 2, 4, 8, 12. For n = 3 it is 63/15 = 4.2, so 5.
4. With CNOTs and one-qubit gates only, k CNOTs leave at most 3n + 4k parameters, because a rotation about Z passes the control and one about X passes the target. So 3n + 4k ≥ 4ⁿ − 1. For n = 2: k ≥ 9/4, so 3.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs. A web page has the date it was read; its SHA-256 can change with each visit. Title and authors on each body match the registry.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| barenco-1995-elementary | https://arxiv.org/pdf/quant-ph/9503016v1 | v1, the only version listed | `e329e6e56e234a4c572f8eb2d493b07864e308027fe142985fb76e62229e154d` | PDF p. 27: product of two-level matrices and a diagonal, no work bits; p. 28: Gray code |
| shende-2004-minimal (new) | https://arxiv.org/pdf/quant-ph/0308033v3 | v3; the journal text (Phys. Rev. A 69, 062321) was not opened | `73703d808c9fbf8740d6297a4b8fb3e840c7a4b952770083b626062d2f284725` | PDF p. 2: Proposition III.1 and its proof |
| shende-2006-synthesis | https://arxiv.org/pdf/quant-ph/0406176v5 | v5 | `bbabb28235b3fdebf1968c61c7aa03d54e08b917a36405dacbb26265629e0832` | PDF p. 14, Table 1: lower bounds 0, 3, 14, 61, 252, 1020, 4091 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of that day | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF pp. 124 and 125, Section 16.1: counting argument |

## Lab

The gate lists of the three targets were rebuilt from their printed names (for example "RY(−45°)") with separate matrix code. They agree with the targets to 3 × 10⁻¹⁵. All 72 settings were driven to the last step in Chromium before and after the fixes: 288 chances agree with separate numbers, with no console error. The page has no matrix field. By script, 3,016 unitary matrices (3,000 random, six permutations with phases, a diagonal, the identity and eight close to a special case) were split and rebuilt: the largest gap is 9 × 10⁻¹³, from terms that S skips below 10⁻¹², with at most six two-level factors and 18 CNOTs. A zero row, a scale of 1.001, a missing number and an empty list were refused before the fix; the huge matrices only after it.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test files: 294 changes, 38 not seen. Each unseen change was then run over the 72 settings, 400 random unitary matrices, 10 broken matrices and 9 qubit counts, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a refusal. They are: the order of two arguments where the result is the same, < against ≤ at limits that were not met, parts of the input check that another part repeats, and the gap in the last row, which is below 10⁻¹² for all six factor lists.

## Findings

- F1, P2, L6, L16, L22: dc-06. Fixed in 5bafc3a989f3baff0ed6361536a1de134f56d3d9. The kid level also used "complex amplitudes".
- F2, P2, S: dc-08. The row now says "0, apart from computer rounding below 10⁻¹²"; a larger gap would print as a number. Fixed in the same commit.
- F3, P3, S7, S20: dc-09. No visitor can reach it. Fixed in the same commit.
- F4, P3: the student level had no numbers for the count or the elimination, and the Givens rotation was named, not given; the CNOT lower bound was missing; the Guess reason did not name the control "Step"; "Generic exact gate lower bound" is now a plain sentence; angles had 12 decimals and now have two with "≈"; two picks opened abstracts. Fixed in the same commit.

The strongest attack that failed: a unitary with zeros, equal phases or a permutation that breaks the elimination or needs more than six factors.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were read and run, not changed.
- The shared lab shows ideal chances as whole percents. For "Rotations and CNOT" two equal chances of 12.5% can show as 12% and 13%. That is #650, not repaired here.
- Whether most unitaries also need exponentially many gates for an approximate circuit. The page says that these counts do not settle it.
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 5bafc3a989f3baff0ed6361536a1de134f56d3d9

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| dc-12 | The count needs exact circuits and no extra qubits; special unitaries can be simple (myth, kid, student) | PROVEN | Proof 3; SWAP is three CNOTs |
| dc-13 | The rotation with rows (3/5, 4/5) and (−4/5, 3/5) sends (3/5, 4/5) to (1, 0); six entries, so at most six rotations | PROVEN | 9/25 + 16/25 = 1 and −12/25 + 12/25 = 0 |
| dc-14 | Three qubits: 63 parameters, at least 5 gates | PROVEN | Proof 3 |
| dc-15 | The Givens matrix is unitary and maps (a, b) to (r, 0) | PROVEN | Proof 1 |
| dc-16 | ⌈(4ⁿ − 3n − 1)/4⌉ CNOTs for almost every unitary, with CNOTs and one-qubit gates only; 3 for n = 2 | PROVEN and SOURCE-VERIFIED | Proof 4; Shende, Markov and Bullock, PDF p. 2 |
| dc-17 | "0, apart from computer rounding below 10⁻¹²" for five of the six factor lists, and "0" for the two-level factors of SWAP | PROVEN by calculation | Largest gap 5.2 × 10⁻¹⁶; tested |

## Changed claims, 2026-12-25, revision 79f05ae236a7922f7049c1f2cb967049373fd0d3

Made when the ten lessons of #660 were joined, after a read of all ten as a new reader. Paragraphs were also split at sentence ends.

| New or changed claim | Status | Evidence |
|---|---|---|
| Student: \|+i⟩ = (\|0⟩ + i\|1⟩)/√2, a start state of the lab | Definition | Lab control "Start q0" |
| Last row: "0, apart from computer rounding below 10⁻¹²", the words of the other labs, and "0" for the two-level factors of SWAP, where the gap is exactly 0 | PROVEN by calculation; tested | All 72 settings |
| "Helper qubits", also called ancillas once, for "extra qubits" and "ancillary wires" | Wording | Same condition as before |
| The lab file now has 289 one-place changes and 36 unseen. Each of the 36 was run over the 72 settings, 400 random unitary matrices, 10 broken matrices and 9 qubit counts, with matrix entries to 9 decimals: none changed a number, a text or a refusal | Test record | Same script as in Lab |

## Independent review, 2026-12-25, revision 29117efe37d9a3b81809db81710443a8b5cb1ab7

PASS. The review is the `Review:` line for this revision on [#660](https://github.com/alinademi/quantum-computing-central/issues/660). Tried with separate code: the factor counts, and the three lab targets rebuilt from the printed gates.
