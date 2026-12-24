# leakage: lesson build (#262)

[Issue #262](https://github.com/alinademi/quantum-computing-central/issues/262). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5836cbf7918632af933bd15757b6ef410cd604f4. Line numbers refer to `src/content/stops/leakage.mdx` at that commit.

**Scope:** leakage out of 0 and 1: what it is, why one error model misses it, how it is cleared, and a two-state model. **Needs:** noise-sources, transmon. DRAG and pulses stay with pulse-control, anharmonicity with transmon, round-by-round checking with repeated-rounds.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| lk-01 | Extra levels; leakage is slipping into one; it can last many rounds until it falls back or is reset; myth | Definition and report | SOURCE-VERIFIED | McEwen p.1; Miao p.1, p.2 | none |
| lk-02 | Ball on a staircase (kid) | Picture | PEDAGOGICAL | - | break said |
| lk-03 | Transmon levels are spaced only a little differently; pulses can reach the next level; shaping lowers that | Report | SOURCE-VERIFIED | Krantz p.30 | none |
| lk-04 | Leakage spreads to neighbors; breaks the independent-errors assumption | Report | SOURCE-VERIFIED | Miao p.2; McEwen p.5 | none |
| lk-05 | A reset returns a leaked qubit to 0 | Report | SOURCE-VERIFIED | McEwen p.1 (over 99% in 250 ns from the first three excited states) | none |
| lk-06 | One processor, bit-flip repetition code, 30 rounds: suppression 2.80 with reset of measure qubits, 1.98 without | Report | SOURCE-VERIFIED | McEwen pp.4, 5 (Fig. 6) | bounded to that device and code, said in the sentence |
| lk-07 | One processor, distance-3 surface code, data qubits: nearly 5% leaked after 30 rounds with no reset, over 1.5% with measure-qubit reset, about 0.1% with data-qubit removal too | Report | SOURCE-VERIFIED | Miao pp.4, 5 (Fig. 3, page image) | used instead of the abstract tenfold, which is not quoted |
| lk-08 | Recurrence, closed form of p_n, long-run share, mean stay 1/L2 | Theorem | PROVEN | P1; test steps the recurrence; Wood p.3 for the same decay | none |
| lk-09 | Wrong twice running: p(1-L2)/4 against p^2/4; worked 0.1, 0.4 gives 3% against 1% | Calculation under a model | PROVEN | P2; hand-worked test | the coin-flip check is an assumption of the model, said on the page; no source is claimed for it |
| lk-10 | Same chances and no spreading are simplifications; leakage spreads to neighbors on a real device | Report | SOURCE-VERIFIED | Miao p.2 | no claim is made that the chances change |
| lk-11 | Lab and guess | Calculation | PROVEN | P1, P2; tests | `notShown` said |

## Proofs

**P1.** p_{n+1} = (1-L2) p_n + L1 (1-p_n) = L1 + (1-L1-L2) p_n. With q = L1/(L1+L2): q = L1 + (1-L1-L2) q, so p_{n+1} - q = (1-L1-L2)(p_n - q). From p_0 = 0: p_n = q (1 - (1-L1-L2)^n). A stay in the leaked state ends each round with chance L2, a geometric time of mean 1/L2; with L2 = 0 it never ends.

**P2.** In the long run the chance to be leaked in a round is p = q. A leaked check is wrong with chance 1/2, independently each round, and an unleaked one never. So one round is wrong with p/2. Wrong in two rounds in a row needs leaked in both, chance p (1-L2), and two wrong coins, 1/4. Independent errors at rate p/2 give p^2/4. The ratio is (1-L2)/p. In the lab L2 = 1 - (1-own)(1-reset).

## Source errors and errata

None found in the parts read. No erratum was searched for.

## Registry changes

Added mcewen-2021-leakage and wood-2018-leakage; DOIs checked at Crossref. New reading pick for McEwen (third of three).

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| krantz-2019-guide | https://arxiv.org/pdf/1904.06560v5 | 5205132 | `7925f8e9ee45eac83142ec8862d12e2728e6913ac26b2f912f72ecdadca2f10d` | 30 |
| mcewen-2021-leakage | https://arxiv.org/pdf/2102.06131v1 | 1432685 | `93d0488667b5e5ba908898d7efe4e69f6fcf6575b382c2116b1bec7676a182e2` | 1, 4, 5 |
| miao-2023-leakage | https://arxiv.org/pdf/2211.04728v1 | 4800316 | `f82e81b7f62dd1ac5d14e27c4d4b6c0b0a81f5aae9e96b1f45973a48d8991e40` | 1, 2, 4, 5 |
| wood-2018-leakage | https://arxiv.org/pdf/1704.03081v1 | 657227 | `789f605107a2e0e4203ce65fe3cbbe6934efda7d675f0e3d7a893278ac03bdfb` | 3 |

**Not checked:** journal versions; supplementary material; any device; screen readers (#587). The browser check runs typed lab values in one extra script, at 320 px.

**Join:** noise-sources or transmon could link `/learn/leakage/` in a later link batch.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#262](https://github.com/alinademi/quantum-computing-central/issues/262).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
