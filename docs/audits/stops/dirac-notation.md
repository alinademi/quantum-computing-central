# dirac-notation: adversarial check of the lesson (#646)

[Issue #646](https://github.com/alinademi/quantum-computing-central/issues/646). Audited commit 24b414a78cde33798e5032f390fc77b11a477d98, 2026-12-25. `L` is `src/content/stops/dirac-notation.mdx`, `S` is `src/lib/sims/dirac-notation.ts`, both at that commit. Earlier record: [batch-01](../batch-01.md), section 13, read only after the attack.

**Scope:** read and write kets such as |0⟩, |+⟩ and |ψ⟩, and bras as their conjugate rows in an orthonormal basis. **Needs:** vectors, complex-numbers.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| dn-01 | In an orthonormal basis a ket is a column and its bra is the conjugate-transpose row (L:2, 3, 18, 24, 38-44) | Definition, orthonormal coordinates | PROVEN | dropped the orthonormal condition: in the basis (1,0), (1,1) the row of (1,0) is (1,1), not (1,0). The text states the condition in every level | proof 1; Watrous Eq. 3.1; de Wolf A.10 |
| dn-02 | A pure state is a unit ket up to an overall phase (L:3, 30, 54) | Postulate, finite dimension | SOURCE-VERIFIED | looked for "every ket is a state": L:30 and L:54 deny it | de Wolf 1.2; Aaronson 3.1 (unit vector) |
| dn-03 | Myth: 1 above i has bra (1, -i), not (1, i) (L:5, 6, 18, 28) | Example | PROVEN | with (1, i) the self product is 1 + i² = 0, with (1, -i) it is 2 | direct |
| dn-04 | \|0⟩ = (1,0), \|1⟩ = (0,1), \|+⟩ is their sum over √2 and has length one (L:16, 26, 36) | Definition | PROVEN | (1+1)/2 = 1 | direct; Aaronson Eq. 3.2 |
| dn-05 | (1, i)/√2 is the unit ket; its bra is (1, -i)/√2 (L:28) | Example | PROVEN | recomputed | proof 2 |
| dn-06 | A zero column has no normalized version (L:18, 30, 54) | Theorem | PROVEN | c·0 = 0 for every c | direct |
| dn-07 | ψ = α\|0⟩ + β\|1⟩ has bra conj(α)⟨0\| + conj(β)⟨1\|, and \|α\|² + \|β\|² = 1 for a unit ket (L:44-52) | Theorem | PROVEN | complex phases on both entries | proof 1; Aaronson 3.1 |
| dn-08 | The bra of v over its norm is ⟨v\| over the same norm (L:54) | Theorem, v not 0 | PROVEN | a complex divisor would have to be conjugated; the norm is real and positive, as the text says | proof 2 |
| dn-09 | Lab rows and "exactly" (L:60, S:10-39) | Exact calculation | PROVEN | see Lab | Lab |
| dn-10 | Guess: the squared length of (1,1) is 2 (S:41-48) | Example | PROVEN | 1 + 1 = 2; the choice 4 is (1+1)² | direct |

## Proofs

1. Let the columns of P be the basis, v = Pc and w = Pd. The functional of v on w is v†w = c†(P†P)d. For an orthonormal basis P†P = I, so its row is c†, the conjugate row. The dagger conjugates scalars and is additive, which gives dn-07. For ψ = (α, β), the norm squared is |α|² + |β|².
2. For real r > 0, (v/r)† = v†/r. With r the norm of v, the new norm squared is v†v/r² = 1.

## Lab

A separate Python program with its own Gaussian-integer arithmetic and its own parser of the printed rows compared 2713 settings: every pair of coefficients with parts from -3 to 3 (2401), 12 at the nine-digit limit and 300 random up to it. It reads each radical back and compares exact squares. No difference. With a wrong sign planted in a copy of the code, the same program fails on 2664 of them, so it can fail. Refused with a message: empty, 1.5, 1e3, ten digits, i+3, NaN, HTML text. 0, -0 and 0i give the undefined rows. Browser, served page: every control used, each printed row as computed, Reset works, all three Guess choices give the right verdict, no console error. Extreme nine-digit input at 320, 390, 768 and 1280 px: no overflow and no cut value.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=10 | v1 | 200 | 152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344 | PDF p. 10 (Dirac notation is introduced here), PDF p. 12 (standard basis kets), PDF p. 80, Eq. 3.1 and 3.2 (bra is the conjugate transpose) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=19 | PDF made 21 September 2020 | 200 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Section 3.1, PDF pp. 19-21: unit vector, ket, bra, plus state |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210 | arXiv:1907.09415v6 stamp, 27 August 2026 | 200 | b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1 | PDF p. 210, A.10: ket is v, bra is its conjugate transpose; Section 1.2 (norm 1, global phase has no physical meaning) |

Retrieved 2026-12-25 without login. Title, author and version were read in each body. Working copies are outside Git; the URLs above re-fetch them.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Findings

None of severity P1 or P2. The strongest attack was the basis one in dn-01. It fails because the text keeps the orthonormal condition.

## Not checked

Other browsers than Chromium, screen readers (#587) and the full online link replay. No search for errata of the lecture notes beyond the served versions; each used statement is proved above.

## Independent review, 2026-12-25, revision 98ebe9be3184162c132cbedd7b7c08433c26c560

PASS. The review is the `Review:` line for this revision on [#646](https://github.com/alinademi/quantum-computing-central/issues/646). The whole lesson was read at every level before this ledger, every worked number was redone by hand, and the proofs here were read step by step; about 90 edge inputs over the ten labs of #646 included zero vectors.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `dirac-notation.test.ts` only. A script changed the lab code in 46 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 18 changes passed, now 9 do. Of those left, 9 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach. Each change left was also run over 1,500 inputs from a fixed random list, 1,357 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
