# verifiable-advantage: lesson build (#169)

[Issue #169](https://github.com/alinademi/quantum-computing-central/issues/169). Writer evidence for a new lesson. Audited 2026-12-24 at commit 97ac4259878c07da6e38175bf7b323ca84908d8d. Line numbers refer to `src/content/stops/verifiable-advantage.mdx`.

**Scope:** certified randomness on Quantinuum H2 (preprint, March 2025) and Google Quantum Echoes (October 2025). **Needs:** rcs, advantage (built). The curriculum line and sources were reworded in this build, as approved for this ticket round: the check of the certified run was made by its own authors against a restricted attacker, and the echo claim is disputed by December 2026 preprints. The protocol's proof belongs to the planned certified randomness lesson (#222) and the echo method to the built `otoc-echoes` lesson.

**Model (lab):** the preprint's Table II, the same entries it prints, and one bit count it prints. The share `power × 2.2 s / 100.3 s` is our own reading of its expression `A·t/B`, labelled as ours; it is not the certificate. Nothing is simulated, sampled or extracted.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| va-01 | Two senses of checkable: a classical score, or a quantum repeat (2, 3, 16-22, 28, 32) | Definition | SOURCE-VERIFIED | Liu p. 3; blog | The preprint of the echo work does not use the word "verifiable"; the word is the blog's and is quoted |
| va-02 | XEB example: score 4p − 1, blind guessing averages 0, a perfect machine 0.2 (28) | Arithmetic | PROVEN | P1 | none |
| va-03 | 56 qubits, 30,010 strings, 2.154 s each, 1,522 scored, XEB 0.32 against 0.3 (30, 48) | Run | SOURCE-VERIFIED | Liu p. 5, Table I | Preprint |
| va-04 | ε-soundness definition; accept rule on mean time and XEB (40-46) | Definition | SOURCE-VERIFIED | Liu pp. 3, 4; p. 23 assumes no initial quantum state | As the source defines them |
| va-05 | 71,313 bits of smooth min-entropy and 71,273 extracted at ε = 10⁻⁶ (30, 48) | Theorem, reported | SOURCE-VERIFIED | Liu p. 6; Corollary 7, pp. 34, 35; arithmetic P2 | Published security proof reported, not re-proved; Nature version not read |
| va-06 | Attacker model: honest sample or classical simulation, at most 4 Frontiers, same tensor-network method, one sampling routine, no post-selection, no initial quantum state, no practical classical spoofing of XEB (6, 30, 48) | Assumption | SOURCE-VERIFIED | Liu pp. 3, 23, 28, 29 | Stated wherever "certified" is used |
| va-07 | Verification by the authors on supercomputers, 1.1 × 10¹⁸ FLOPS combined (3, 6, 18, 30, 48) | Run | SOURCE-VERIFIED | Liu p. 5 | No outside check found in the sources read |
| va-08 | 32 input bits for circuits; extractor seed not counted, reusable only if output stays private (30, 50) | Accounting | SOURCE-VERIFIED | Liu pp. 6, 35 | The preprint prints no seed length, so none is given |
| va-09 | Google calls expectation values verifiable (32, 52) | Reported | SOURCE-VERIFIED | blog, quoted words | Vendor claim |
| va-10 | 3.2 years on Frontier against 2.1 hours per circuit (52) | Estimate | SOURCE-VERIFIED | Abanin p. 5 | Estimate, not run |
| va-11 | Replies: SNR 2.24 (24-qubit core, two refinements); about 2.6 (34-qubit register); against 2 to 3 projected for the processor at 65 qubits (32, 52) | Run | SOURCE-VERIFIED | Bermejo p. 7; Cárdenes Wuttig p. 3; Abanin p. 5 | Preprints of 10 and 15 December 2026, not peer-reviewed; no exact reference at that size |
| va-12 | Neither check proves classical hardness (34) | Logic | PROVEN | va-06 is an assumption; a repeat on a second machine compares two quantum outputs only | none |
| va-13 | Lab labels, badge, not shown, guess (56-58) | Model output | SOURCE-VERIFIED | Liu p. 5, Table II; tests run all 25 settings | Ratio labelled as ours |

## Proofs

**P1.** For two qubits the linear score of a string with ideal probability p is 4p − 1. A uniform guess has mean 4 × (1/4) × (0.4 + 0.3 + 0.2 + 0.1) − 1 = 0. A sampler of the ideal distribution has mean 4 × (0.16 + 0.09 + 0.04 + 0.01) − 1 = 0.2.

**P2.** With the preprint's minimum of 1,297 honest quantum samples, n = 56 and ε = 10⁻⁶: 1,297 × 55 − log₂(4 × 10⁶) = 71,313 (rounded down), and 1,297 × 55 − 3 log₂(10⁶) − 2 = 71,273 (rounded down). 71,313 / (56 × 30,010) = 0.042, the table's 0.04 at A = 4.

## Test checks

The tests check the table against the bounds of P2, the share against the preprint's cost per circuit (90 × 10¹⁸ operations) and Frontier speed (0.897 × 10¹⁸ per second), and that the table never rises when the attacker grows or the error allowance shrinks.

## Source errors and errata

- Abanin p. 5: the text says the 3.2-year estimate is for the diagonal part, the figure caption says off-diagonal. The lesson says only "one 65-qubit quantity".
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|---|
| liu-2025-certified | https://arxiv.org/pdf/2503.20498 | v1 | 1898247 | `0b000ca0a4f5cea53befce6028a85b5f93006114fa58ee8ce0806cd9ed3b87c0` | pp. 1, 3, 4, 5, 6, 23, 28, 29, 34, 35 |
| abanin-2025-echoes | https://arxiv.org/pdf/2506.10191 | v1 | 9914261 | `3c5eea16f889edd17ed05d8541446f99c24e9a5bda9e487dcc1fa76e15cf21a4` | pp. 4, 5 |
| google-2025-echoes-blog | https://research.google/blog/a-verifiable-quantum-advantage/ | read 2026-12-24 | 188634 | `460147876dbec270d388605ee6a71b4adba24073ad116ea2d610a4da9709c19f` | body |
| bermejo-2026-otoc | https://arxiv.org/pdf/2612.17283 | v1 | 1381327 | `29df746046d5e634d6343e9ef1132d74d49b08a6baaa8a377b3cffc9d35bc9a6` | pp. 1, 7 |
| wuttig-2026-otoc | https://arxiv.org/pdf/2612.25068 | v1 | 644112 | `32b06a9dc6eae67259a7210eff0c288f6a5477a7a5897ffe9c1f7827a53cd5b1` | pp. 3, 4 |

**Not read:** the Nature version of Liu et al.; the Nature version of Abanin et al.; the security theorem of Aaronson and Hung beyond its abstract (not cited by the lesson).

## Independent review, 2026-12-24, revision 95d9f887b2de1c10e576587ac6ab25415e42977e

PASS. The review is the `Review:` line for this revision on [#169](https://github.com/alinademi/quantum-computing-central/issues/169).
