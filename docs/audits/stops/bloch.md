# bloch: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers in the first table refer to `src/content/stops/bloch.mdx` at that commit. Earlier audits: [batch-03](../batch-03.md), [bloch-591](bloch-591.md), [bloch-595](bloch-595.md), read only after the attack below.

**Verdict:** no wrong statement found. One P2, fixed: the student level used "(1 + height)/2" and never said what the height is.

**Scope (curriculum):** draw any one-qubit pure state as a point on a sphere with two angles. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| bl-01 | Every pure one-qubit state is cos(t/2) 0 + e^(i phi) sin(t/2) 1 up to a global phase, t in [0, pi], phi in [0, 2 pi) (3, 29 to 34, 42 to 48) | Theorem | PROVEN, SOURCE-VERIFIED | Zero amplitudes, negative and complex first amplitude | P1; Watrous PDF pp. 275, 276 | none |
| bl-02 | phi is the relative phase, not defined at the poles (3, 21, 32, 62) | Definition | PROVEN | a = 0 and b = 0 | P1 | none |
| bl-03 | The point is (sin t cos phi, sin t sin phi, cos t) = (2 Re a* b, 2 Im a* b, abs(a)^2 - abs(b)^2) = the expectation values of X, Y, Z; the projector is (I + xX + yY + zZ)/2 (48 to 54) | Theorem | PROVEN, SOURCE-VERIFIED | Sign of y, a* b against a b*; 2,000 random states, gap below 2e-15 | P2; Watrous PDF pp. 276, 277 | none |
| bl-04 | The chance of 0 is (1 + height)/2; phi never changes it; equator 50%; near the top almost always 0 (2, 19, 36, 54) | Theorem | PROVEN | Range of "height" not given: a reader could take 0 to 1 and get 50% at the bottom | P2 | F1 |
| bl-05 | A Hadamard gate moves 0 to the equator, to the plus state (19, 36) | Example | PROVEN | none broke | P2 | none |
| bl-06 | Squared overlap is (1 + cos T)/2 = cos^2(T/2); opposite points are orthogonal and one measurement tells them apart every time (36, 56 to 62) | Theorem; ideal measurement | PROVEN, SOURCE-VERIFIED | T against T/2; antipodes of 2,000 random states | P3; Aaronson p. 52, Fig. 7.1 | none |
| bl-07 | The six named states sit on the axes (62) | Example | PROVEN, SOURCE-VERIFIED | i and -i swapped: no | P2; Watrous PDF p. 278, Fig. 9.2 | none |
| bl-08 | Mixed states are inside the ball, length below 1 (36, 64) | Theorem | PROVEN | Length 1 gives a pure state | P4 | none |
| bl-09 | Every one-qubit unitary turns the sphere as a rotation (64) | Theorem | PROVEN | Looked for a reflection: complex conjugation flips y, but it is not unitary | P5 | none |
| bl-10 | A standard measurement gives one bit and the angles are lost (6, 23, 64) | Ideal projective measurement | PROVEN | After the result the state is 0 or 1, with no phi or t in it | P6 | none |
| bl-11 | No one machine copies every unknown qubit state exactly (6) | Theorem | PROVEN | A machine for one known pair of orthogonal states does exist, so "every" is needed; it is there | P6 | none |
| bl-12 | One qubit gives at most one bit of mutual information about its label, with no shared entanglement or other side information (64) | Reported theorem (Holevo) | PROVEN in an earlier ledger | Superdense coding gives two bits, but uses shared entanglement, which the page excludes | [holevo-bound](holevo-bound.md), claims 1, 2 | none |
| bl-13 | Lab text, numbers, Guess (68 to 76) | Ideal probabilities and samples | PROVEN; tested | See Lab | Lab | F2 |

## Proofs

**P1.** Let abs(a)^2 + abs(b)^2 = 1. There is one t in [0, pi] with cos(t/2) = abs(a), sin(t/2) = abs(b). If both are nonzero, taking out the phase of a leaves e^(i phi) on b with phi = arg b - arg a, one value in [0, 2 pi). If b = 0 the state is 0 up to a phase; if a = 0 it is 1 up to a phase; phi drops out.

**P2.** a* b = cos(t/2) sin(t/2) e^(i phi) = (1/2) sin t e^(i phi), and cos^2 - sin^2 of t/2 is cos t. Expand: <X> = a* b + b* a, <Y> = -i a* b + i b* a = 2 Im a* b, <Z> = abs(a)^2 - abs(b)^2. The matrix (I + xX + yY + zZ)/2 has entries (1 + z)/2 = abs(a)^2 and (x - iy)/2 = a b*, so it is the projector. P(0) = abs(a)^2 = (1 + z)/2. H sends 0 to a = b = 1/sqrt 2: the point (1, 0, 0).

**P3.** The squared overlap is the trace of the product of the two projectors, (1 + r . s)/2, with r . s = cos T. At T = pi it is 0, and the projective measurement on these two states gives each its own result with probability 1.

**P4.** rho = (I + r . sigma)/2 has eigenvalues (1 +- abs(r))/2. It is pure exactly when abs(r) = 1. A state that is not pure has both eigenvalues above 0, so abs(r) < 1.

**P5.** U (r . sigma) U^dagger is Hermitian and traceless, so it is (R r) . sigma with R real and linear. Lengths stay, since (r . sigma)^2 = abs(r)^2 I. So R is orthogonal. U is e^(i g) e^(iK) with K Hermitian; U_s = e^(i g s) e^(iKs) joins it to I, det R is continuous and +-1, so it is 1: a rotation.

**P6.** A projective measurement leaves 0 or 1, which hold no angle. If a machine (a unitary with extra systems) maps each state v to v v e_v, then <v|w> = <v|w>^2 <e_v|e_w> for all v, w. For 0 < abs<v|w> < 1 the right side is smaller. So no machine does it for all states, not even for two states that are neither equal nor orthogonal.

## Lab

744 pairs of angles were set in Chromium, on the old page and again on the new build: point, ket, odds and counts were compared with values from the check script. No difference above the rounding shown. The six named buttons, the view, the drag picture (0 on top, plus to the front left, plus i to the right: right-handed) and the fold were used too.

Planted errors: 26 by hand, all seen by the tests. The change-by-change script made 155 changes; 18 were not seen at first. Two of these could give a wrong result: a draw of exactly 0 when the chance of 0 is 0, and the angle function giving a phi to the state 0 with a global phase (the page does not call that function). These and six text or edge gaps are now closed. In the final run of the script (now also index, function call, order of two arguments) 15 of 216 changes are not seen. One that could show was closed in f5bc3bff07e6314181277ddbf76f6f2ae3c90604: degrees with a long decimal part while the point moves. The last 15 cannot change what a reader sees: five swaps where the order cannot matter; three edges where both sides give the same value; the edge of the tolerance that decides between "=" and "≈", which no angle of the slider meets; the special case at 180 degrees (the general formula gives the same); a half turn added or taken away; two in the pattern of the faint dots; and two parts of the Guess key, where both chances are 50%.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `bloch.mdx:36` | "The chance of 0 is (1 + height)/2" with no scale for the height | dd2f2ab0ba507dce26488cd5ac127184e3437f22 |
| F2 | P3 | `src/lib/sims/bloch.test.ts` | See Lab: a wrong result for a draw of exactly 0 was not seen | 54da0f107c3528cc60048a1576d184d1d4c9229a |
| F3 | P3 | `bloch.mdx:21, 36` | "It matters later" did not say when; "changes results in other bases" is "can change" (0 at the pole never changes) | dd2f2ab0ba507dce26488cd5ac127184e3437f22 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. Copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 275 to 278, section 9.3 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 21 September 2020, 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF pp. 51 to 53, section 7.1 |
| zwiebach-2013-805 | https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/a56c316e4ec548d8bd0a554fac9a74e8_MIT8_05F13_Chap_02.pdf | 17 September 2013 | `ad1304a7c1aea96a536a723bad9a43db4b87334786e13680df49d2c767a39f40` | PDF pp. 16 to 18, eqs. 4.67 to 4.87 |

## Not checked

- The Holevo bound was not proved again here; it rests on its own ledger. Native screen readers (#587).

## Changed claims, 2026-12-25, revision 54da0f107c3528cc60048a1576d184d1d4c9229a

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bl-04b | The height is cos t: 1 at the top, 0 on the equator, -1 at the bottom; at 60 degrees it is 0.5 and the chance of 0 is 1.5/2 = 75% (36) | PROVEN | P2, cos 60 degrees = 1/2 |
| bl-02b | Going around is called the relative phase, except at the poles; it can matter when a gate comes before you measure, because then amplitudes can add up or cancel (21) | PROVEN | P1; [phase](phase.md), P2. After H the chance of 0 is (1 + sin t cos phi)/2, which depends on phi; after Z or S it stays (1 + cos t)/2, and after X it is (1 - cos t)/2, with no phi |
| bl-06b | phi can change results in other bases (36) | PROVEN | For the X basis P(+) = (1 + sin t cos phi)/2, by P3 |

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 736c6da7616807a9f459e9588a425db3749e3113.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Scope says "any pure state". The kid level said only "every superposition". The angle of a complex number (student), e^(iφ), ᾱ, the matrices X, Y, Z, σ and the states ±i (engineer) had no meaning on the page or in Needs. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bl-01b | Every pure state is one spot on the surface: 0, 1, and every superposition of 0 and 1 (kid) | PROVEN | P1 |
| bl-02c | Draw x + yi as an arrow to the point (x, y): it has a length and an angle (student) | Definition | direct |
| bl-03b | The matrices X, Y, Z; x, y, z are the average results, +1 or -1 each time, of measuring them (engineer) | PROVEN | for ψ = (α, β): ⟨X⟩ = ᾱβ + β̄α = 2Re ᾱβ; ⟨Y⟩ = -iᾱβ + iβ̄α = 2Im ᾱβ; ⟨Z⟩ = \|α\|² - \|β\|² |

Read once more. Fixed in d2d8db37d6740951c2736b5457a841308d6fdf6b.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P2 | "It matters when a gate comes before you measure" | FALSE as written | X, Z and S are gates, and after them phi still changes no chance of 0 or 1 (bl-02b). |
| P3 | "only θ, the height" | FALSE as written | θ is an angle; the height is cos θ. |
| P3 | Readout "z = 1.00" at 5° | FALSE as written | cos 5° = 0.9962, so 1.00 is rounded. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| bl-04c | The readout writes "z =" only where two decimals are exact (0°, 60°, 90°, 120°, 180°), else "z ≈" | PROVEN; tested | all 181 angles of the slider, with the cosine worked out in the test |

The cited page of every source row above was opened again on 2026-12-25. No row needed a correction.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The lab output at all 181 × 360 slider settings was computed again with separate formulas, with no mismatch. Errors were planted in the lab code to see if its tests fail.
