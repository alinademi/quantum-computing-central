# nv-centers: lesson build (#260)

[Issue #260](https://github.com/alinademi/quantum-algos/issues/260). Writer evidence for a new lesson. Audited 2026-12-24 at commit a661303324c705acded6ec6887e2f51ddae555a9. Line numbers refer to `src/content/stops/nv-centers.mdx` at that commit.

**Scope:** the NV defect, how light sets and reads its spin, the two microwave dips, room temperature and nanoscale use. **Needs:** magnetometers, spin-qubits. magnetometers owns SQUIDs, atom sensors and the diamond sensitivity figure; quantum-sensing the waiting time; spin-qubits silicon qubits; entangling distant centers is heralded-entanglement (not built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| nv-01 | Nitrogen next to a missing carbon; spin set and read with light at room temperature; field moves two microwave frequencies; myth (2-6) | Report | SOURCE-VERIFIED | Barry p.2-3 | room temperature said of the spin and readout only, no comparison |
| nv-02 | Compass picture; green light, red glow, microwaves dim the glow (kid) | Picture | PEDAGOGICAL | Barry p.2-3, p.5; Doherty p.4 | break said |
| nv-03 | Three spin states; green laser drives into 0, state 0 brighter; 532 nm laser suffices; red emission | Report | SOURCE-VERIFIED | Barry p.2, p.3, p.5; Doherty p.4 (637 nm line) | none |
| nv-04 | Near 2.87 GHz; axial field splits the dip; sweeping microwaves reads a steady field | Report | SOURCE-VERIFIED | Barry p.2, p.5 eq. (6), p.9 | none |
| nv-05 | About 28 MHz per mT; 1 mT gives 2.842 and 2.898 GHz, gap 56 MHz | Calculation | PROVEN | P1; g about 2.003 (Barry p.4), Bohr magneton (CODATA p.1); test | none |
| nv-06 | Ensembles give stronger signal; single center on a tip images below 100 nm | Report | SOURCE-VERIFIED | Degen et al. p.7, p.8 | none |
| nv-07 | Hamiltonian, D about 2.87 GHz | Model | SOURCE-VERIFIED | Barry p.4 eq. (2) | none |
| nv-08 | Axial and transverse closed forms; 0.27 MHz at 1 mT across | Theorem and calculation | PROVEN | P1, P2; tests | none |
| nv-09 | D shifts -74 kHz per kelvin; 1 K looks like 2.6 uT on one dip; the axial gap does not contain D | Report and calculation | SOURCE-VERIFIED; PROVEN | Barry p.18; P1; test | none |
| nv-10 | Real centers feel strain, electric fields and nuclear spins | Report | SOURCE-VERIFIED | Barry p.4 | left out, said at the result |
| nv-11 | Lab rows and guess | Calculation | PROVEN | P1, P2; test solves the matrix equation at other angles | `notShown` said |

## Proofs

**P1.** Basis +1, 0, -1. Field along z: H = diag(D + w, 0, D - w) with w = gamma B, so the transitions from 0 are D + w and D - w and their difference is 2w.

**P2.** Field along x: matrix elements of S_x between 0 and each of +1, -1 are 1/sqrt(2). (|+1> - |-1>)/sqrt(2) does not couple to |0> and keeps energy D. (|+1> + |-1>)/sqrt(2) couples to |0> with strength w. The 2 x 2 matrix [[0, w], [w, D]] has levels (D -+ s)/2, s = sqrt(D^2 + 4w^2). From the lowest level (D - s)/2 the two lines are D - (D - s)/2 = (D + s)/2 and s. Their difference is (s - D)/2, about w^2/D.

**General angle.** det(H - x) = 0 gives x^3 - 2D x^2 + (D^2 - w^2) x + D w^2 sin^2(a) = 0, solved in closed form in the code.

## Source errors and errata

None found in the parts read. No erratum was searched for. Barry eq. (7), a weak-field approximation, is not used.

## Registry changes

None. The three reading picks and nist-2022-codata were already registered.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, logged out. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|
| barry-2020-nv | https://arxiv.org/pdf/1903.08176v2 | 6727699 | `b2e593dad7433c9a115be66017f0916f05fa8c344a7ef1331f40be3c9e234814` | 2-5, 9, 18 |
| degen-2017-sensing | https://arxiv.org/pdf/1611.02427v2 | 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | 7-8 |
| doherty-2013-nv | https://arxiv.org/pdf/1302.3288v1 | 3293873 | `4943c7b34c8838fecfa367592a780b637aea3449f3d6225a8e95af7d4987b99e` | 4, 24, 26 |
| nist-2022-codata | https://physics.nist.gov/cuu/pdf/all.pdf | 193554 | `5c4a2c8127a80698d05f4d682bd4cac200dabcd9c2e9dd783661a0aa60f4bb1c` | 1 |

**Not checked:** journal versions; line intensities and selection rules; any device; screen readers (#587). The browser check runs typed lab values in one extra script, at 320 px.

**Join:** magnetometers has one bullet on diamond sensors that could link `/learn/nv-centers/` in a later link batch.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#260](https://github.com/alinademi/quantum-algos/issues/260).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
