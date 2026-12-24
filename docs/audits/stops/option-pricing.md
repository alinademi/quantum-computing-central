# option-pricing: follow-up for the two resource estimates (#637)

[Issue #637](https://github.com/alinademi/quantum-algos/issues/637). Writer evidence for changed claims. Audited 2026-12-24 at commit eb1689239d4480b9acacac0f27d98ab05af6be65. Line numbers refer to `src/content/stops/option-pricing.mdx` at that commit. This is not a whole-lesson audit: the other claims keep their audit in [batch 12](../batch-12.md).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| option-637-01 | 2021 estimate: total price error 0.002 in scaled units, 68% confidence; 8,000 and 11,500 logical qubits, T-depth 54 and 82 million (34) | Estimate, reported | SOURCE-VERIFIED | Chakrabarti p.3 Table 1, p.14 | numbers unchanged; the error is now named |
| option-637-02 | The 2024 estimate uses the same three-asset benchmark: 20 time steps, total error 0.002; 4,700 qubits, T-depth 45 million at amplitude estimation error 0.001 (34) | Estimate, reported | SOURCE-VERIFIED | Stamatopoulos and Zeng p.10, p.11 | the page called it a different autocallable: wrong |
| option-637-03 | 45 and 54 million were counted differently: the 2024 re-count of the older method needs 19,200 qubits and 207 million T layers a second against 45 million; 2021 assumed a piecewise polynomial, the re-count uses a lookup table (34) | Estimate, reported | SOURCE-VERIFIED | Stamatopoulos and Zeng p.11, p.12 Table 1 and text | per step the re-count is 36k T-depth; 2021 printed 9.5k (Chakrabarti p.14) |

## Other places checked, unchanged

- Kid level: "thousands of protected qubits". Student level: "thousands of logical qubits and tens of millions of sequential T layers". Both still hold.
- Lab and Guess: a two-price toy model; they use none of these figures.
- Registry rows for both papers: unchanged.
- The wording follows the finance lesson (#243), lines 59 to 62 of `finance.mdx` on its branch.

## Source errors and errata

- Chakrabarti and others, p.14, print an amplitude estimation error of 10^-4 for this count; their own T-depth fits 10^-3 (p.11). Recorded with the finance lesson (#243). The page names only the total error for 2021.

## Source manifest

Fetched on 2026-12-24, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | Pages read |
|---|---|---|---|---|---|
| chakrabarti-2021-threshold | https://arxiv.org/pdf/2012.03819v3 | 1621048 | `c3db8707a45e9c659ff0d738e60d82388ee1792ae7814e0002bdd80cd82703ae` | title and authors on p.1 | 3, 14 |
| stamatopoulos-2024-qsp | https://arxiv.org/pdf/2307.14310v2 | 932126 | `e06bd0e05c184d5d072cbe707a5cae796cafc49cbdba2eb26c6cd3c2f9d74636` | title and authors on p.1 | 10, 11, 12 |

**Not checked:** the other claims of this lesson, which were not reopened; the journal versions; screen readers (#587).

## Changed claims, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#637](https://github.com/alinademi/quantum-computing-central/issues/637).

Every changed claim read in full, its figures checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. The rest of the lesson was not read again. Not run: full browser suite, screen reader (#587).
