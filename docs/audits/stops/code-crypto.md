# code-crypto: lesson build (#211)

[Issue #211](https://github.com/alinademi/quantum-algos/issues/211). Writer evidence for a new lesson. Audited 2026-12-24 at commit ab40f7ede397c2beb853217bf89e9584239d19e8. Line numbers refer to `src/content/stops/code-crypto.mdx` at that commit. Model `src/lib/sims/code-crypto.ts`, tests `code-crypto.test.ts`.

**Scope:** hide a message in deliberate errors; McEliece and HQC; NIST status; sizes; what is assumed. **Needs:** post-quantum (built, linked). Families and broken schemes stay with post-quantum and other-pqc; dates for migration with pqc-migration.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cc-01 | Hamming [7,4]: with one mark the syndrome is the column number (28) | Theorem | PROVEN | P1; tests | none |
| cc-02 | The scramble S is invertible and the column order uses each column once (30) | Calculation | PROVEN | P2; tests | toy values |
| cc-03 | Public columns, the run for position 3, and the two-mark failure (32-40) | Calculation | PROVEN | P2, P3; tests | none |
| cc-04 | The toy hides nothing; real codes are too large to try every set, and the best known generic decoding is slow (42) | Reading of source | SOURCE-VERIFIED | IR 8545 p.22 | generic decoding only |
| cc-05 | McEliece 1978: scrambled Goppa generator matrix plus errors; 1024, 524, 50; about 2^65 steps for the attack he describes (48) | Paper | SOURCE-VERIFIED | McEliece p.114-115 (PDF 1-2) | his estimate of 1978, said |
| cc-06 | Classic McEliece uses binary Goppa codes in the Niederreiter form (48) | Standard report | SOURCE-VERIFIED | IR 8545 p.21 | none |
| cc-07 | One route to security: matrix indistinguishable from random, and random decoding hard (50) | Assumption | SOURCE-VERIFIED | IR 8545 p.21 | stated as assumptions |
| cc-08 | General decoding of linear codes NP-complete, reported at McEliece's page (52) | Theorem, reported | SOURCE-VERIFIED | McEliece p.115 | worst case; not a proof for these keys, said. The 1978 paper of Berlekamp, McEliece and van Tilborg was not read |
| cc-09 | HQC has no hidden structure in its code; proof rests on quasi-cyclic decoding problems (54) | Standard report | SOURCE-VERIFIED | IR 8545 p.17 | none |
| cc-10 | HQC selected 11 March 2025 as backup, final expected 2027; not out on 2026-12-24 (54) | Status | SOURCE-VERIFIED | NIST news 11 March 2025; IR 8547 p.11 | dated on the page |
| cc-11 | HQC sizes from specification 5.1 of 9 November 2026 (58) | Specification | SOURCE-VERIFIED | HQC spec p.44, Table 9 | IR 8545 gives older sizes |
| cc-12 | Classic McEliece public keys 261,120 to 1,357,824 bytes, ciphertexts 96 to 208 (59) | Standard report | SOURCE-VERIFIED | IR 8545 p.14 | round four sizes, dated |
| cc-13 | NIST did not select Classic McEliece and said it remained confident, but that recent cryptanalysis somewhat undermines the case for an especially conservative choice (March 2025); ISO standard June 2026 (61) | Status | SOURCE-VERIFIED | IR 8545 p.23; BSI note p.1 | ISO's own page not read |
| cc-14 | BSI, 29 September 2026: no longer in new developments or new plans (63) | Official advice, reported | SOURCE-VERIFIED | BSI note p.1 | quoted and dated; no advice of the lesson's |
| cc-15 | BSI's limits: no practical attack yet on its recommended sets; newest papers not fully peer reviewed; one claimed cost 2^99 to 2^102; HQC not affected; revision early 2027 (65) | Official summary of unreviewed work | SOURCE-VERIFIED | BSI note p.1-3 | BSI's report only; the 2026 attack papers were not read |
| cc-16 | Lab and guess values (71-73) | Calculation | PROVEN | tests run every setting | toy, said |
| cc-17 | Myth: a long record is not proof (5-6) | Reasoning | SOURCE-VERIFIED | IR 8545 p.23; BSI note p.3 | 2026 results are claims, said |

## Proofs

**P1.** Column j of H is j in binary, so the seven columns are different and not zero. With one mark at j the sum of marked columns is column j, which names j.

**P2.** S(x1, x2, x3) = (x1+x2, x2+x3, x3) mod 2. Its matrix has ones on the diagonal and zeros below, so its determinant is 1 and it is invertible; the inverse is (y1+y2+y3, y2+y3, y3). The order (5, 2, 7, 1, 4, 6, 3) lists 1 to 7 once each. Public column i is S applied to column ORDER(i), so the sum of marked public columns is S applied to the sum of secret columns. Undoing S gives the secret column number, and the order gives the public position. For position 3: S(1,1,1) = (0,0,1); undoing it gives 7, and ORDER(3) = 7.

**P3.** Columns 1 and 2 of the public matrix are 111 and 110; their sum is 001, which is public column 3. So marks {1, 2} and {3} cannot be told apart. In general the sum of two different columns is a third non-zero column, so two marks always read as some other single position.

## Source errors and errata

IR 8545 (March 2025) lists HQC sizes of an earlier specification; the lesson uses version 5.1. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out, from the URLs in `docs/references.md`. Source bodies are kept outside Git. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| mceliece-1978-public-key | DSN 42-44, 1978, scan | 251651 | `33a47430ca58a8374a19180cb90fcb186925dace20c03e73a19b85ae359603dc` | title page image | 1-3 |
| alagic-2025-ir8545 | March 2025 | 588999 | `d802f4849a52d18001533cef86e0950f31350643cc06881ee62b2382e1ea0e9d` | title page | 14, 17, 18, 21-23 |
| moody-2026-ir8547 | final, October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | title page | 11, 24 |
| bsi-2026-mceliece | 29 September 2026 | 155023 | `2cde870a80059ca747391fec90e26be97c3ce81f23e16d15c60bdd349bc9ef89` | title and date | 1-4 |
| hqc-2026-spec | 5.1, 9 November 2026 | 2027078 | `45be0bc16b6a44836a5f6d9f7bafbaf39e368d0bceac6aa1fea64d1320471b2f` | title page | 1, 44 |

The NIST news page of 11 March 2025 was read as HTML.

**Not checked:** the 2026 attack papers that BSI lists; any NIST statement on them (none found by search); ISO's own page for the standard; the paper of Berlekamp, McEliece and van Tilborg; the HQC security proof; screen readers (#587).

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#211](https://github.com/alinademi/quantum-algos/issues/211).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
