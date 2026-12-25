# reversible: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). A few of its headline lines were seen in a search before the attack was finished; its text was read only after the attack and the lab run below.

L = `src/content/stops/reversible.mdx`, S = `src/lib/sims/reversible.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| rv-01 | Reversible computation keeps enough information to recover its input (L3) | Definition | PROVEN; the general rule (x, y) to (x, y ⊕ f(x)) stood nowhere | None found | Proof 1; F1 |
| rv-02 | Myth: kT ln 2 is an average bound for erasing an independent fair bit with a bath that starts uncorrelated, not for every gate (L5, L6) | Theorem | PROVEN | Known, biased and linked bits cost less | Proof 3 |
| rv-03 | Kid: keep both answers and flip a third mark; the swap rule also gives the test; any ordinary calculation can be reversed (L16) | Theorem; finite Boolean, with work bits | PROVEN | None found | Proofs 1 and 2 |
| rv-04 | Toffoli: 110, 111, 110; target 1 gives NAND; Fredkin gives AND, NOT and a copy (L22, L28) | Truth tables | PROVEN | All 8 inputs of both gates | Proof 1 |
| rv-05 | "NAND alone, or AND and NOT with the ability to copy" is enough (L22) | Theorem | PROVEN; read strictly, the copies are named only for the second set, but NAND circuits need them too | NAND of two single-use bits | Proof 2; F2 |
| rv-06 | Bennett: keep history, copy the answer, undo (L22, L28) | Attribution and method | SOURCE-VERIFIED for the method; the credit through Li and Vitányi | Read both | Manifest |
| rv-07 | Q ≥ k_BTΔS and Q/(k_BT) = ΔS + I + D (L28) | Theorem 3 of Reeb and Wolf; product start, thermal bath, unitary, finite dimension | PROVEN and SOURCE-VERIFIED; the page did not say "finite-dimensional" | 60 random cases, memory dimension 2 or 3, bath 2 to 4, error 2e-15 | Proof 3; F3 |
| rv-08 | About 3 × 10⁻²¹ J at 300 K; k_B exact (L22, L28) | Arithmetic | PROVEN; SOURCE-VERIFIED for k_B | 1.380649e-23 × 300 × ln 2 ≈ 2.870979e-21 | Manifest |
| rv-09 | A finite bath at T > 0 cannot reset a fair bit exactly (L22, L28) | Theorem | PROVEN | Rank count | Proof 4 |
| rv-10 | Keeping only AND loses 2 − H₂(1/4) ≈ 1.19 bits; "nonuniform inputs may lower the erasure cost" (L28) | Formula; fair independent inputs | PROVEN; other odds can also lose more | 00, 01 and 10 at 1/3 each lose log₂3 ≈ 1.58 | Proof 5; F3 |
| rv-11 | "This does not imply zero energy dissipation in hardware" (L28) | Limit of the claim | PROVEN | The theorem gives only a lower bound | Proof 3 |
| rv-12 | Lab, Guess "111" (L32 to L34, S) | Truth tables, formula | PROVEN | See Lab | F4, F5 |

## Proofs

1. (x, y ⊕ f(x)) maps again to (x, y ⊕ f(x) ⊕ f(x)) = (x, y), so the map is its own inverse for every f. x ↦ f(x) alone has an inverse only if no two inputs share a value. Toffoli is the case f = AND. Fredkin sends (a, b, 0) to (a, (1 − a)b, ab) and (a, 0, 1) to (a, a, 1 − a).
2. Every finite truth table is an OR of ANDs of inputs and their NOTs, and each of these is made of NANDs if bits can be copied. Toffoli(a, b, 1) writes NAND(a, b), Toffoli(1, a, 0) writes a copy, each into a fresh constant bit. t such gates forward, m CNOTs for the answer, t gates backward: 2t Toffoli gates, and every work bit is back. If T = 2^k steps are split in halves, reaching the end needs three runs of half the length (first half, second half, first half undone), so 3^k steps, and one more stored result per level.
3. The total entropy is constant under a unitary, so ΔS + I = S(bath after) − S(bath before). For a thermal start, S(after) − S(before) = Q/(k_BT) − D. So Q/(k_BT) = ΔS + I + D, and I, D ≥ 0. A permutation of the memory alone has ΔS = 0. I = D = 0 leaves the bath state as it was, so its entropy change is 0 and ΔS = 0.
4. The start state (I/2) ⊗ (thermal) has full rank, a unitary keeps the rank, and a pure bit times any bath state has at most half of it.
5. H(A, B) − H(A∧B) = 2 − H₂(1/4) = ¾log₂3 ≈ 1.188722. If 11 never occurs, the output is always 0 and the whole input entropy is lost.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| reeb-2014-landauer | https://arxiv.org/pdf/1306.4352v3#page=9 | v3 | `18539e266db33cb8934113cfa423d861281b59f3235eb81c8d373d6397db2fba` | PDF = printed: p. 9 Theorem 3; p. 10 Corollary 4; p. 11 Proposition 5; p. 21 Proposition 8 |
| preskill-1998-ph229-ch6 | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf#page=17 | PDF of that day | `6bade292d99701c8254a7af54f6f713e927c6fb3efb086f8c5beb9d84795df53` | PDF = printed: p. 10 general embedding; p. 17 compute, copy, undo; pp. 17 to 19 stored results against steps |
| li-vitanyi, quant-ph/9703022 | https://arxiv.org/pdf/quant-ph/9703022v1#page=5 | v1 | `0c9499a7189f0f11a0b137e249cf1341dd56a86390333faf6ce0ee2bce76f29e` | PDF pp. 5 and 6: Bennett 1973 and 1989 |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations | page of that day | `16cea4e73a4630ea553b9ddecf9c676f7c1d092da70148b3d35ad57c3fd53459` | (y, 0, x) to (y ⊕ f(x), 0, x), garbage cleanup, O(t) gates |
| BIPM | https://www.bipm.org/en/measurement-units/si-defining-constants | page of that day | `7a18dc5cbbb2806f1147bb36c5e381cafa6e8caba8b502d04236a03490618d89` | k = 1.380 649 × 10⁻²³ J/K |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 64 settings, step by step to the end. The odds agree with the hand values within the page's rounding, a real 0 is shown as 0%, and there was no console error. The controls are selects, so there is no text field to attack.

Own numbers at 300, 77, 4 and 1 K: 2.870978885e-21, 7.368845806e-22, 3.827971847e-23 and 9.569929617e-24 J.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 81 changes, 7 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are: the text of an error that no menu temperature can raise, a comparison at a limit that no chance meets, and signs, an index and imaginary parts that act on numbers that are 0 for every basis state.

## Findings

- F1, P2, L3, L16, L22, L28: the general embedding, the reason for the extra bit, and the price in work bits were missing (Scope: embed finite classical computations). Fixed in 10e6870bd73cfedf206524f8b1b1bc8b974ced7a, and the wording sharpened in 89b7ed922ca3bc9455d6e479ed55c74e9fa474db.
- F2, P3, L22: rv-05. The page now says "NAND gates and copies of bits". Fixed in 10e6870bd73cfedf206524f8b1b1bc8b974ced7a.
- F3, P2, L28: Theorem 3 stood without "finite-dimensional", with no word on when the bound can be approached, and the page said only that other inputs may lower the loss. Fixed in the same commit.
- F4, P2, L22: the text above the lab gave the answer to the Guess. New Guess: 110 through Fredkin. Fixed in the same commit.
- F5, P2, L16, S: the lab note used H(1/4) and "logical erasure" with no explanation, and a, b, target, K and J were not explained for the kid. Fixed in the same commit.
- F6, P3, `docs/references.md`: the row for Reeb and Wolf was missing for this lesson. Added in 7eaacee4844683c28461c742374a85f0a305014e.

The strongest attack that failed: random memory and bath states with a random unitary, to find Q below k_BTΔS. The smallest Q/(k_BT) − ΔS found was 0.153, and the identity held to 2e-15.

## After the ten lessons were joined

"Helper bits" in place of "work bits" and "workspace", and their leftovers are records. NAND, NOT a, "Erasure" and "controlled SWAP", which the lab shows, are named at the kid level. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0 and 512084a6f69da0ae0738a66d2544f7d71217c93b.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 64 settings, 256 steps, 1536 amplitudes and chances, 320 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The four heat rows read ≈ 2.8710 × 10⁻²¹, ≈ 7.3688 × 10⁻²², ≈ 3.8280 × 10⁻²³ and ≈ 9.5699 × 10⁻²⁴. The one-change-at-a-time run was repeated on the lab file with the new display: 81 changes, 7 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 7 changed a number, a text, the Guess or a draw.

One more finding, P3: rv-21, fixed in d76a8f46590f090438ae316e0b0270eaafded702.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 22 changes, 1 not seen by the tests. It was run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and it changed no number, text, Guess or draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (37.5% reads 38%), under the heading "ideal probability (rounded)".
- Landauer 1961 is paywalled and was not opened. The bound rests on Proof 3 and on Reeb and Wolf.
- Bennett 1973 was not opened. The method was read in Preskill, the credit in Li and Vitányi.
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision bfaad5a9b701850f1eee4ac5749b2ea66c8bb40d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| rv-13 | (x, y) to (x, y ⊕ f(x)) is reversible for every f of finitely many bits, with one bit of y for each bit of f(x); x to f(x) alone only for a bijection | PROVEN | Proof 1 |
| rv-14 | Toffoli and constants give NAND and copies, so every finite Boolean calculation | PROVEN | Proof 2 |
| rv-15 | t NAND and copy gates need 2t Toffoli gates and m CNOTs, with clean helper bits | PROVEN | Proof 2 |
| rv-16 | T = 2^k equal steps: at most k + 1 stored results, 3^k = T^(log₂3) steps | PROVEN and SOURCE-VERIFIED | Proof 2; a full search with 1 to 4 stored results reaches 1, 3, 7 and 15 steps; Preskill, pp. 18 and 19 |
| rv-17 | Equality only for ΔS = 0; larger baths come as close as you like if the final memory state has full rank | PROVEN for the first part, SOURCE-VERIFIED for both | Proof 3; Reeb and Wolf, Corollary 4 and Proposition 8 |
| rv-18 | For a reversible gate the bound is zero, which says nothing about real hardware | PROVEN | Proof 3 |
| rv-19 | 00, 01 and 10 at 1/3 each lose about 1.58 bits | PROVEN | Proof 5 |
| rv-20 | Guess: Fredkin sends 110 to 101 | PROVEN | Proof 1 |
| rv-21 | "XOR f(x) into an extra bit" for any function f (page at 512084a6f69da0ae0738a66d2544f7d71217c93b) | FALSE if f(x) has more than one bit | It needs one extra bit for each bit of f(x). Replaced by rv-13 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 64 settings of the lab, and the counts of stored results. The conditions of Landauer's principle were checked at the source.
