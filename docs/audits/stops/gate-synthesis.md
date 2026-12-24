# gate-synthesis: lesson build (#157)

[Issue #157](https://github.com/alinademi/quantum-algos/issues/157). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0651d54ea3ff942e451fff7ecb62392bd519c12d. Line numbers refer to `src/content/stops/gate-synthesis.mdx` at that commit. Sim `src/lib/sims/gate-synthesis.ts`, tests `gate-synthesis.test.ts`.

**Scope:** turning a unitary into gates, exactly where the gate set allows and approximately where it does not. **Needs:** universal, rotations, decomposition, two-qubit-synthesis (all built).

**Model:** every one-qubit Clifford+T operator up to 10 T gates, compared with a turn about Z in operator norm after the best global phase. No ancillas, no measurement. Floating point.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| gs-01 | Exact or approximate: what synthesis is (3, 16-18, 26) | Definition | PROVEN | P1 | none |
| gs-02 | Two qubits need at most 3 CNOTs, with any one-qubit turns (18, 28) | Theorem | SOURCE-VERIFIED | Vatan and Williams, Theorem 5 | none |
| gs-03 | One-qubit turns and CNOT build every unitary exactly (28) | Link | SOURCE-VERIFIED | The built universal gate sets lesson | none |
| gs-04 | Solovay-Kitaev: length is a power of the number of digits (30) | Theorem | SOURCE-VERIFIED | Dawson and Nielsen | none |
| gs-05 | 90 degrees is S, 45 is T; 22.5 is never exact without measurement (32) | Calculation | PROVEN | P2; test | none |
| gs-06 | Best errors 0.196, 0.158, 0.056 for 22.5 degrees at 0, 4, 7 T (32) | Calculation | PROVEN | P3; tests against a separate Python enumeration | none |
| gs-07 | Clifford+T entries are in Z[1/sqrt 2, i]; one qubit: the converse; n qubits: with at most one ancilla (40) | Theorem | SOURCE-VERIFIED | Kliuchnikov, Maslov and Mosca, Theorem 1; Giles and Selinger 2012, Theorem 1 | none |
| gs-08 | 22.5, 60 degrees, 0.1 and 1 radian have no exact circuit, clean ancillas or not, without measurement (42) | Result | PROVEN | P2; Lindemann | The approved "no T budget works without ancillas" was too weak |
| gs-09 | Two ancillas, two Toffolis, S and a measurement do diag(1, (3+4i)/5) with chance 5/8, else Z (44) | Calculation | PROVEN | P4; test | So no claim that measurement never makes a turn exact |
| gs-10 | Normal form, fewest T, 24(3·2^k − 2) operators up to k (46) | Theorem, count | SOURCE-VERIFIED | Giles and Selinger 2013; P3 | Matsumoto and Amano's own paper was not read |
| gs-11 | Two qubits: 3 CNOT and 15 y and z turns, up to phase (50) | Theorem | SOURCE-VERIFIED | Vatan and Williams | Phase gates belong to their gate family |
| gs-12 | Toffoli without ancillas or measurement needs 7 T, by exhaustive search (6, 51) | Computer proof | SOURCE-VERIFIED | Gosset and others, Section 5.3 | none |
| gs-13 | With a stabilizer ancilla, measurement and a Clifford fix, 4 T suffice (6, 52) | Construction | SOURCE-VERIFIED | Jones, Section II | none |
| gs-14 | 3 T are not enough under stabilizer rules when the circuit always succeeds (6, 52) | Theorem | SOURCE-VERIFIED | Howard and Campbell, equation (6); P5 | The bound says nothing about catalysts or about circuits that sometimes give up |
| gs-15 | O(log^3.97) gates; exponent above 1.44042 (53, 54) | Theorems | SOURCE-VERIFIED | Dawson and Nielsen; Kuperberg, Theorem 1.1 (preprint) | Agrees with the solovay-kitaev lesson |
| gs-16 | Ross and Selinger: typical 3 log2(1/ε) T, optimal with factoring, near-optimal under a hypothesis (55) | Theorem | SOURCE-VERIFIED | Abstract | none |
| gs-17 | Fallback and mixed fallback fits, diamond norm, ε below 10^-4 (56) | Numerical fit | SOURCE-VERIFIED | Kliuchnikov and others, Table 1 | A fit, not a theorem |
| gs-18 | Repeat-until-success about 1.15 log2(1/ε) T, its own distance (57) | Numerical evidence | SOURCE-VERIFIED | Bocharov, Roetteler and Svore | none |
| gs-19 | Kid picture and its break (16-20) | Picture | PROVEN | Gates do not commute | none |
| gs-20 | Lab rows, Guess (answer 0.050 = 2 sin 0.025), badges, not-shown list (63-65) | Model output | PROVEN | P3; tests | none |

## Proofs

**P1.** A finite gate set gives countably many circuits, and there are uncountably many unitaries, so most targets are not exact.

**P2.** Let a Clifford+T circuit without measurement apply diag(1, e^(iθ)) up to a phase λ, with any ancillas returned to 0. Then λ and λe^(iθ) are matrix entries, so both lie in R = Z[1/sqrt 2, i], which is closed under conjugation. |λ| = 1, so e^(iθ) = (λe^(iθ)) conj(λ) is in R, inside Q(e^(iπ/4)), of degree 4 over Q. e^(iπ/8) has degree 8. If e^(iπ/3) = (1 + i sqrt 3)/2 were there, sqrt 3 would be in Q(sqrt 2). e^(0.1i) and e^i are transcendental by Lindemann. 45 degrees is T.

**P3.** Each operator has one normal form, so with exactly j ≥ 1 T gates there are 2^(j-1) words T(HT|SHT)^(j-1) and 2^j words (HT|SHT)^j, each times 24 Cliffords, and 24 with none: in all 24(1 + 3(2^k − 1)) = 24(3·2^k − 2). Trying all of them gives the best error for the budget. For 2 by 2 unitaries the operator norm of U − pV at the best phase p is the Frobenius norm over sqrt 2, which the code computes; the test recomputes it as sqrt(2 − |tr(U†V)|). For doing nothing and a turn by θ it is 2 sin(θ/4).

**P4.** Ancillas in |++>. Toffoli, S on the data, Toffoli gives the data S when the ancillas are 00, 01 or 10 and XSX when they are 11. Projecting on <++| gives (3S + XSX)/4 = diag(3+i, 1+3i)/4, of norm squared 5/8, proportional to diag(1, (3+4i)/5). Each other outcome gives ±(S − XSX)/4, proportional to Z, with chance 1/8. 5 is not a unit of Z[1/sqrt 2, i], so (3+4i)/5 is not in the ring.

**P5.** Howard and Campbell: the robustness of magic R does not grow under stabilizer operations, R of three T states is less than R of the CCZ state, and Toffoli differs from CCZ by Hadamards. A circuit with 3 T gates, Clifford gates, Pauli measurements, stabilizer ancillas and later gates chosen by results is a stabilizer operation on three T states. So it cannot always output the CCZ state. We also solved the two linear programs over all 1080 three-qubit stabilizer states: 2.219 and 2.556, matching the paper (a check, not part of the build).

## What goes out of date

Lower T counts and Solovay-Kitaev exponents, and the review status of Kuperberg's preprint.

## Source errors and errata

- None found in the parts read.
- Errata search, 2026-12-24: Crossref `filter=updates:10.1103/PhysRevLett.118.090501` returned none. This does not show none exists. The other sources were read as arXiv versions and were not searched.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied. Web pages can change after this date.

| Registry key or page | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| kliuchnikov-2012-exact | https://arxiv.org/pdf/1206.5236v4 | 1206.5236v4 | 547800 | `0946f767e7120ce6526b5e235b00a5cc8d5ded827920cdf5589422458c3d55c5` | Title, authors | Theorem 1, PDF p. 2 |
| giles-2012-exact | https://arxiv.org/pdf/1212.0506v3 | 1212.0506v3 | 175173 | `14ef7a276792a66504ec1a0637ac5b5c494791a308840be10db134499f2a65ca` | Title, authors | Theorem 1, PDF p. 1; Section 5.2, one ancilla |
| giles-2013-normal-form | https://arxiv.org/pdf/1312.6584v2 | 1312.6584v2 | 245897 | `a5b170f48bf8d3a522dd45b374f222f27c6dd59611abf65a3b4adee6d0c2f44e` | Title, authors | Abstract and Section 1, PDF p. 1; normal form, PDF pp. 1, 9 |
| vatan-2004-optimal | https://arxiv.org/pdf/quant-ph/0308006v3 | quant-ph/0308006v3 | 133707 | `992b768ef08773ceac91383d1904a469a340934d68248f637310031bc9c90ade` | Title, authors | Theorem 5, PDF p. 4; gate family, abstract |
| gosset-2013-tcount | https://arxiv.org/pdf/1308.4134v1 | 1308.4134v1 | 514075 | `106aad5ec0b55eac446651bef3bf6fd2cbf869dd1a357a2897402b37c4faf6f4` | Title, authors | Section 5.3, PDF p. 10 |
| jones-2012-toffoli | https://arxiv.org/pdf/1212.5069v1 | 1212.5069v1 | 1106507 | `c68ab77dd351016781172068a2abfadc0493c700c9754f3fcbdd6d5df4f7067d` | Title, authors | Section II, PDF pp. 1-2 |
| howard-2017-robustness | https://arxiv.org/pdf/1609.07488v2 | 1609.07488v2 | 724987 | `6fbe277c72942d682af1ae54faf8e6aff6c9b2a9eceafdab6ee275b85edbc02e` | Title, authors | Lower bounds on gate synthesis, PDF p. 3; monotonicity, supplement PDF p. 6 |
| dawson-2005-solovay | https://arxiv.org/pdf/quant-ph/0505030v2 | quant-ph/0505030v2 | 222679 | `4cd7033be2dd4265b228ff0a834d07715558b398b8fa16d8365392638fd4ea7e` | Title, authors | Abstract, PDF p. 1; Definition 1; Section 5, qudits |
| kuperberg-2023-solovay | https://arxiv.org/pdf/2306.13158v2 | 2306.13158v2 | 645044 | `29fee6b50a28ca27f4a7204fbad9bb5a98d2dbdf8cc50fcb0339bfa26bf2cee1` | Title, authors | Theorem 1.1, PDF p. 2 |
| ross-2014-synthesis | https://arxiv.org/pdf/1403.2975v3 | 1403.2975v3 | 597099 | `4792f897a1326cb5e039e167d13620d5d7d8c0ef82a3de6ce891a9ab4ed74a70` | Title, authors | Abstract, PDF p. 1; norm, equation (10); Section 9, up to a phase |
| kliuchnikov-2022-shorter | https://arxiv.org/pdf/2203.10064v2 | 2203.10064v2 | 2975807 | `f63d1d14526eb18eec55f9cae07b6448c3abdab66a55d0ca5e0833bab3a20553` | Title, authors | Diamond norm, PDF p. 7; Table 1, PDF p. 8; Figure 1, PDF p. 3 |
| bocharov-2014-rus | https://arxiv.org/pdf/1404.5320v2 | 1404.5320v2 | 1540399 | `35f72121a891402be4fd7ba4ce77509d88d06608362109937fbfd1f04b82cb8a` | Title, authors | Abstract, PDF p. 1; distance d, PDF p. 2 |
| Lindemann's theorem | https://encyclopediaofmath.org/wiki/Lindemann_theorem | page | 24431 | `c7faa53f88d04c03ac0ab5578a470906c7bdffbc0fd2c3a8c66b19cdec7f26bf` | Encyclopedia of Mathematics | First paragraph |

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#157](https://github.com/alinademi/quantum-algos/issues/157).
