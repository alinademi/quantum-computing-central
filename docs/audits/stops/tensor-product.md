# tensor-product: adversarial audit

Ticket [#647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, 2026-12-25. Line numbers are at that commit. The earlier audit is [batch 02](../batch-02.md), rows TP1 to TP8. It was read only after the attack below, except that a file search showed short extracts of its findings table (B02-B2, B02-B3, B02-B5) early on.

L = `src/content/stops/tensor-product.mdx`, S = `src/lib/sims/tensor-product.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| tp-01 | The product has multiplied dimension mn; its basis is the pairs of basis vectors (L3, L33, L51) | Theorem; positive finite dimensions | PROVEN | Tried dimension 1 and unequal sizes | Proof 1 |
| tp-02 | (u⊗v) has entry u_j v_k at place jn+k, first factor slow (L3, L16, L26, L51) | Definition in fixed bases | PROVEN | Tried m ≠ n, where jm+k would go wrong; the page has jn+k | Proof 1; Watrous PDF p. 38 (printed 32) has the same column |
| tp-03 | (2,3)⊗(5,7) = (10,14,15,21); two lists of three give nine entries, not six (L6, L16, L28 to L31) | Example | PROVEN | Redone by hand | 2·5, 2·7, 3·5, 3·7 |
| tp-04 | Kronecker product: entry A_ij B_kl at row ip+k, column jq+l; size mp by nq; two 2 by 2 grids give 4 by 4 (L16, L35, L53 to L59) | Definition | PROVEN | Built by blocks, without the index formula, for all sizes 1 to 3 | Proof 1; de Wolf A.6 |
| tp-05 | X⊗I as shown, 01 to 11; I⊗X sends 01 to 00; order matters (L35 to L43) | Example | PROVEN | Column 1 of each matrix read by hand | Proof 2 |
| tp-06 | 0⊗1 is 01, q0 on the left (L18, L33, L61) | Convention | PROVEN | Watrous numbers qubits the other way round; the first factor is on the left in both | science-rules, Conventions |
| tp-07 | n qubits have 2ⁿ labels and amplitudes; each qubit doubles the list (L3, L18, L45, L61) | Theorem; pure states | PROVEN | A mixed state would need 4ⁿ matrix entries; the page says pure state each time | Proof 1, used n times |
| tp-08 | Squared norms multiply; unit times unit is unit (L45, L51) | Theorem | PROVEN | 729 shape sets with complex integers, exact | Proof 3; Watrous PDF p. 51 (printed 45); Zwiebach eq. 1.28 |
| tp-09 | The product map is bilinear and extends to the whole space by linear combinations (L51) | Theorem | PROVEN | Checked that the definition is linear in each factor alone, not in the pair | Proof 1; Zwiebach eqs. 1.2 and 1.3 |
| tp-10 | (A⊗B)(u⊗v) = Au⊗Bv, and (A⊗B)(C⊗D) = AC⊗BD if A fits C and B fits D (L59) | Theorem; matching inner sizes | PROVEN | All 729 shape sets with sizes 1 to 3, exact, no failure | Proof 4; de Wolf PDF p. 209 (printed 197) |
| tp-11 | The size condition does not follow from the full sizes: 1×2, 1×3, 3×1, 2×1 (L59) | Counterexample | PROVEN | 1×6 times 6×1 exists; 2 ≠ 3 and 3 ≠ 2 | Direct |
| tp-12 | A zero factor gives zero; zero is not a state (L61) | Theorem | PROVEN | The reverse holds too | Proof 3 |
| tp-13 | w00 w11 = w01 w10 for products; the Bell vector breaks it, so it is no product; the two-case reason at student level (L20, L45, L61) | Theorem | PROVEN | All 256 vectors with entries 0, 1, −1, i: the rule holds for exactly the 70 products | Proof 5 |
| tp-14 | Lab: exact products, sizes, local action; Guess (10,14,15,21) (L67 to L70, S26 to S57) | Exact calculation | PROVEN | See Lab | Lab |

## Proofs

1. Let e_j and f_k be the standard bases. Put e_j⊗f_k at place jn+k. Each place in 0 to mn−1 has one quotient j and one remainder k, so these are all mn standard basis vectors. Set u⊗v = Σ u_j v_k e_j⊗f_k. It is linear in u for fixed v and in v for fixed u. A bilinear map F gives one linear map with e_j⊗f_k to F(e_j, f_k). For matrices, do the same with row pairs and column pairs. For n qubits the dimension is 2·2·…·2.
2. X⊗I has blocks 0, I, I, 0. Column 1 has its 1 in row 3, which is 11. I⊗X has blocks X, 0, 0, X. Column 1 has its 1 in row 0, which is 00. The two matrices differ.
3. Σ_jk |u_j v_k|² = (Σ_j |u_j|²)(Σ_k |v_k|²). It is 1 if both are 1, and it is 0 if and only if u or v is zero.
4. Entry (i,k),(r,s) of the left side is Σ_jl A_ij B_kl C_jr D_ls = (Σ_j A_ij C_jr)(Σ_l B_kl D_ls). The sums exist when A and C share the range of j, and B and D share the range of l. The local action is the case of one-column C and D.
5. For w = u⊗v both products are u0 u1 v0 v1. The Bell vector gives 1/2 and 0. The student case: if no entry is zero, all four amplitudes are nonzero. u0 = 0 or v0 = 0 kills 00; u1 = 0 or v1 = 0 kills 11.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv:2507.11536v1, 15 Jul 2025; v1 is the only version listed | 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 200 | PDF pp. 37 to 39 (definition, column order, bilinear), 47 and 48 (matrices), 51 (norm); reader link `#page=37` |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ffe665c0cba2eae19a83e88dec42925c_MIT8_05F13_Chap_08.pdf | MIT OpenCourseWare, 8.05, Fall 2013, dated 14 Dec 2013 | 2026-12-25 | `45ce009e73358d06b6bb3829d758fbda885b47d3fcc6938bab4d4e135ae93b8f` | 200 | §1, pp. 1 to 6, eqs. 1.2 to 1.8 and 1.26 to 1.31; reader link `#page=1` |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | arXiv:1907.09415v6 stamp, 27 Aug 2026 | 2026-12-25 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | 200 | A.6, PDF pp. 208 and 209; reader link `#page=208` |

Title and author on each body match the registry. Not committed: no license to redistribute was checked. Fetch them again from the URLs.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Lab

A Node script drew 3,000 inputs: sizes 1 to 3 by 1 to 3, complex parts up to 1, 3 or 1000, with 2,082 where the local action fits and 918 where it does not. A Python script built each product by blocks, as nested loops over rows, and parsed the printed text back. All rows were equal, with no tolerance.

In Chromium: defaults, complex, zero, largest parts, empty, row in place of column, four entries, `2,3`, `2, 3`, letters, `1e3`, decimals, 1001, ragged, trailing semicolon, 500 digits and an HTML tag. Each gave the right numbers or a clear message. The three Guess choices gave the right verdicts. No console errors.

## Findings

No P1 or P2. The strongest attack was the exact search in tp-10 and tp-13.

- P3, S45: with A 1×2, B 1×3, u of 3 and v of 2 entries, (A⊗B)(u⊗v) exists (it is 67 for A = (1 2), B = (1 2 3), u = (1,2,3), v = (1,2)), but the lab only says the local action does not fit. What it says is true.
- P3, S41: "1 rows".
- P3, shared parser: `2,3` is read as 2+3i, an old pair form. The hint asks for semicolons.
- P3, L51: "The tensor product is bilinear, extended to the whole space" puts the map and the space in one sentence.

## Not checked

- Screen reader (#587).
- The Nielsen and Chuang sections and the Microsoft Katas named in the curriculum row were not opened.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: ca5ace1fc404fb7433aa9a713d46461374b5fd81.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| tp-15 | The map (u, v) to u⊗v is linear in each factor while the other stays fixed; the product space holds all linear combinations of the basis pairs | PROVEN | Proof 1 |
| tp-16 | Kid: a pure qubit state has two amplitudes, one for the label 0 and one for the label 1, and they can be complex | SOURCE-VERIFIED (postulate) | Watrous, arXiv:2507.11536v1, PDF p. 19, examples of qubit states |
| tp-17 | Student: the Bell state is (\|00⟩ + \|11⟩)/√2 | PROVEN | Same state as at the engineer level |
| tp-18 | k runs through all its values before j moves | PROVEN | Place jn + k with 0 ≤ k < n |
| tp-19 | Lab: "1 row × 6 columns", "2 rows × 1 column" | PROVEN | Test failed before c9c0b04a |

- The points on "1 rows", on the comma and on L51 are closed. The shared reader now refuses a comma.
- S45 stays: the message is true.
- A planted wrong value passed the old tests in the row "A ⊗ B". This was one starting input and wrong digits only; the tests of 18739ff1 catch those. It did not try the branches: see the last section.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (64 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 29 of 64 changes passed. Found by this: testing only the full size, or only A against u, passed. Then A = 1 by 2, B = 1 by 3, u with 3 entries and v with 2 would break in place of the message (F1, P2). Fixed in 03666c4e.
- Now: 13 of 64 pass. All 13 are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (87 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 14 of 87 passed. Showing the sum of the two lengths as the number of entries passed, because 2 + 2 = 2 × 2 (F2, P2). Fixed in ba36ba994cbfb6b6e2e540a1060d09626790f542.
- Now: 13 of 87 pass. Twelve are text that no input changes (control labels, hints, quiz text, the precision note). One gives the same product in the other order.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail; the values were recomputed with another method, direct arithmetic.
