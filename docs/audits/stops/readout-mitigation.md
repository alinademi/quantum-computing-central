# readout-mitigation: lesson build (#153)

[Issue #153](https://github.com/alinademi/quantum-algos/issues/153). Writer evidence for a new lesson. Audited 2026-12-24 at commit f86af2074236201e7ac365d7ce3c2261eb150ba6. Line numbers refer to `src/content/stops/readout-mitigation.mdx` at that commit. Sim `src/lib/sims/readout-mitigation.ts`, tests `readout-mitigation.test.ts`.

**Scope:** measure how often 0 reads as 1 and 1 as 0, then undo it in the averages. **Needs:** readout, error-mitigation (built). The curriculum line changed in this build: the old one named only 0 read as 1, and said "in the counts".

**Model:** one qubit. A true 0 is reported as 1 with chance ε and a true 1 as 0 with chance η, the same in every shot, shots independent, ε and η known exactly. The lab sums over every count of 1s in N shots. The rate pairs 2%/5% are made up; 10%/20% is the example matrix of Bravyi and others, Section II.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rm-01 | Calibrate by preparing 0 and 1, then correct averages over many shots (3, 26) | Method | SOURCE-VERIFIED | Bravyi and others, Sections II and V; Cai and others, Section III.C | none |
| rm-02 | Columns of A add to 1, read = A times true, when the measurement operators are diagonal in the 0/1 basis (40) | Model | PROVEN | P1; Bravyi II; Cai III.C | none |
| rm-03 | Assumptions: A invertible, known, independent of the circuit, stable; gate errors stay; A from finite shots has its own error that circuit shots do not remove; preparation errors count as readout errors (42) | Assumption and theorem | PROVEN | P2; two tests | none |
| rm-04 | One qubit: mean, correction, unbiased, variance, spread divided by 1 − ε − η for every p and N (32, 44-53) | Theorem | PROVEN | P3; test lists every shot pattern | none |
| rm-05 | ε = η multiplies the Z average by 1 − 2ε, 0.96 for 2% (53) | Calculation | PROVEN | Z = 1 − 2p, so 1 − 2q = (1 − 2ε)(1 − 2p); the zne lesson states the factor | none |
| rm-06 | Worked example 31 gives 30; 8 gives a negative value, about −2.9 ones and 102.9 zeros (28-30) | Calculation | PROVEN | (31 − 10)/70; (8 − 10)/70; test | none |
| rm-07 | At a true 50%, 2%/5%, 100 shots, the corrected value is typically farther off than the raw one (34) | Calculation | PROVEN | P4; test | Root mean square error |
| rm-08 | The corrected numbers add to 1, can be negative, and averages from them stay unbiased (55) | Theorem | PROVEN | P1, P3; Nation I; Bravyi Lemma 1 | none |
| rm-09 | Forcing them into a valid distribution can add a bias (55) | Theorem | PROVEN | P5; test | "Can", shown for one qubit |
| rm-10 | 4Γ²/δ² shots are enough for error δ with chance at least 2/3, for diagonal observables in [−1, 1] and A known; a bound; Γ = 1 for perfect readout (57) | Theorem | PROVEN | P6; test at six true values; Bravyi Eqs. 3 and 4 | none |
| rm-11 | Γ of independent qubits, and it grows exponentially when rates do not shrink (57-63) | Theorem | PROVEN | P7; test for two qubits | none |
| rm-12 | Full table needs 2^n basis states; independent qubits 2n rates; one correlated model 2n² rates; M3 works among seen bit strings and is an approximation (65) | Resource and method | SOURCE-VERIFIED | Bravyi Sections III, IV; Nation II | 2n is also counted in P7 |
| rm-13 | Each shot gets a weight whose mean is the corrected value; no shot gets a corrected bit; not for results that steer what happens next (67) | Theorem and limit | PROVEN | P8; Bravyi I says the same | none |
| rm-14 | Kid picture and its break (16-20) | Picture | PROVEN | P3 | none |
| rm-15 | Myth: with finite shots values leave 0 to 1; 2%/5%, 100 shots, true 0 gives about 40% negative (5, 6) | Theorem and calculation | PROVEN | P9; test | none |
| rm-16 | Lab rows, Guess, badges, not-shown list (71-73) | Model output | PROVEN | Tests `readout-mitigation.test.ts` | none |

## Proofs

**P1.** If each element of the measurement is diagonal in the 0/1 basis, the chance of reading y is the sum over x of A(y, x) times the chance of true outcome x. For each x the chances of all y add to 1. So a row of ones times A is a row of ones, and then also a row of ones times A⁻¹ is that row: A⁻¹ applied to frequencies that add to 1 gives numbers that add to 1.

**P2.** If preparing 0 gives 1 with chance r, the measured rate of 1 is (1 − r)ε + r(1 − η) = ε + r(1 − ε − η). If the rates used, ε′ and η′, are not the true ones, the mean of the corrected value is (q − ε′)/(1 − ε′ − η′), which does not depend on N and is in general not p.

**P3.** Each shot reads 1 with chance (1 − p)ε + p(1 − η) = ε + (1 − ε − η)p = q. So the fraction f has mean q and variance q(1 − q)/N. The corrected value (f − ε)/(1 − ε − η) is a shift and a scaling of f: mean p, variance divided by (1 − ε − η)², so standard deviation divided by 1 − ε − η.

**P4.** At p = 1/2, ε = 0.02, η = 0.05: q = 0.485, spread of f is √(0.485 × 0.515/100) = 0.0500, lean 0.015, root mean square error 0.0522. The corrected value has no lean and spread 0.0500/0.93 = 0.0537.

**P5.** At p = 0 the corrected value has mean 0 and is negative with a positive chance, so it is positive with a positive chance too. Raising the negative values to 0 then gives a mean above 0.

**P6.** For one shot read as s, let v(s) be the sum over x of O(x) times A⁻¹(x, s). Then |v(s)| is at most Γ. The corrected average is the mean of v over M independent shots, unbiased by linearity, with variance at most Γ²/M. Chebyshev: the chance of an error of δ or more is at most Γ²/(Mδ²), which is 1/4 at M = 4Γ²/δ². So the success chance is at least 3/4, more than 2/3.

**P7.** For one qubit A⁻¹ is [[1 − η, −η], [−ε, 1 − ε]] divided by 1 − ε − η. Its column sums of absolute values are (1 − η + ε) and (η + 1 − ε) over 1 − ε − η; the larger is (1 + |ε − η|)/(1 − ε − η). For a tensor product the column sums multiply, so the maximum is the product of the maxima. Each factor is at least 1/(1 − ε − η), which is above 1 by a fixed amount when the rates do not shrink. Each qubit has two rates, so 2n in all.

**P8.** The mean of the weights −ε/s (for 0) and (1 − ε)/s (for 1), with s = 1 − ε − η, over a run with fraction f of ones is ((1 − ε)f − ε(1 − f))/s = (f − ε)/s. The weight is a number attached to the shot; no rule here turns it into the true bit.

**P9.** The corrected value is negative when f < ε and above 1 when f > 1 − η. For 0 < q < 1 the count of no ones has a positive chance, so a value below 0 is always possible when ε > 0. At p = 0, ε = 0.02, N = 100 the count must be 0 or 1: 0.98^100 + 100 × 0.02 × 0.98^99 = 0.403.

## Source errors and errata

- None found in the parts used.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1103/PhysRevA.103.042605, 10.1103/PRXQuantum.2.040326 and 10.1103/RevModPhys.95.045005 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. The published journal texts were not read, only the arXiv versions.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| bravyi-2021-mitigation | https://arxiv.org/pdf/2006.14044v2 | arXiv v2 | 200, 1592000 | `721040ac1d9a36a460d71d4e5a0c79d15c9016fc9a62d3aa73fc3d503fc7b226` | Title, authors; journal reference on the arXiv page; Crossref record | Sections I to V, PDF pp. 1-6; start of VI; Appendix A |
| nation-2021-readout | https://arxiv.org/pdf/2108.12518v1 | arXiv v1 | 200, 1436177 | `70b49440f26ed9a35d4d4d67d7a9bf5aa49471cc08340b3589df6437f9a661ba` | Title, authors, journal reference | Sections I to V, PDF pp. 1-5 |
| cai-2023-mitigation | https://arxiv.org/pdf/2210.00921v3 | arXiv v3 | 200, 1365805 | `0e503485ad9d16c55e2880c0672315bf325711e0c7de9cbad7e62a7bf92957fe` | Title, authors | Section III.C, PDF pp. 9-11 |
| ibm-course-toolsadvantage | https://quantum.cloud.ibm.com/learning/en/courses/tools-for-quantum-advantage/error-mitigation | page as served | 200, 3334363 | `2073c1ad4b0512b736623b8508999087b6e1c44d192919c877033eb0a7a27a32` | Course page | Anchor `#m3`: the assignment matrix and M3 |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#153](https://github.com/alinademi/quantum-algos/issues/153).
