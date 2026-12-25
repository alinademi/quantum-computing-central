# su2: adversarial audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/su2.mdx` at that commit. Earlier audit: [batch-02](../batch-02.md), read only after the attack below.

**Verdict:** every formula and both directions of the two-to-one map hold. The P2s are words and formulas used but never explained, weak lab tests and a readout style, all fixed.

**Scope (curriculum):** why each one-qubit unitary turns the Bloch sphere, and why a 360 degree fixed-axis SU(2) turn gives a minus sign without an extra phase. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| su-01 | Every 2 by 2 unitary is a phase times an SU(2) matrix; two choices, V and -V (3, 26, 48-55) | Theorem | PROVEN | Both square roots on 5,000 random unitaries: determinant 1 each time | P1 | F4 |
| su-02 | V(n, α) = e^(-iα n·σ/2) = cos(α/2) I - i sin(α/2) n·σ; unitary, determinant 1 (28-33, 69-75) | Theorem; real unit n, real α | PROVEN; SOURCE-VERIFIED up to the sign convention | Compared with a power-series exponential on 5,000 random axes and angles; largest gap 1e-13 | P2 for a general axis; Wilde (3.64), PDF p. 83, and (3.68)-(3.70), PDF p. 84, and Branson node279 for the axes X, Y and Z only | none |
| su-03 | Without a unit axis the cosine-sine form fails: (2, 0, 0) at π gives -2iX, with product 4I (75) | Counterexample | PROVEN | The exponential itself stays unitary (it is -I there); the text speaks only of the form, so it is right | (-2iX)†(-2iX) = 4I | none |
| su-04 | Turning |+> by π/2 about z gives e^(-iπ/4)(|0> + i|1>)/√2, Bloch vector (1,0,0) to (0,1,0) (16, 35-42) | Example | PROVEN | Sign: +y, not -y | V = diag(e^(-iπ/4), e^(iπ/4)) | none |
| su-05 | 360° gives -I, 720° gives I; both leave the Bloch vector alone; with a phase, diag(1, e^(iα)) returns to I at 2π (3-6, 18, 42, 100) | Theorem; fixed axis, no added phase | PROVEN; SOURCE-VERIFIED | Looked for "every full turn gives -I": the text limits it to SU(2) and shows the counterexample | P2; Branson, last sentence | F1 |
| su-06 | Kid: two numbers in the rule circle at half speed in opposite directions, and both amplitudes flip sign at 360° (18) | Picture of the eigenvalues e^(-iα/2), e^(iα/2) | PROVEN | none broke | P2 | F2 |
| su-07 | (a·σ)(b·σ) = (a·b) I + i(a×b)·σ (61-68) | Theorem, real a, b | PROVEN | Sign of the cross product on random pairs: right | P3 | F3 |
| su-08 | Every SU(2) matrix is [[a, b], [-b*, a*]] and equals V(n, α) with α in [0, 2π] (77-84) | Theorem | PROVEN | Rebuilt 10,000 matrices from p and q; p = 1 and p = -1 (q = 0) checked by hand | P4 | none |
| su-09 | Conjugation turns r by the Rodrigues formula; the phase cancels; also inside the ball (3, 16, 20, 86-94) | Theorem; density matrix, real r, length at most 1 | PROVEN | Random mixed states and phases; largest gap 1e-13 | P5 | none |
| su-10 | Every SO(3) matrix fixes an axis and is such a rotation; the map from SU(2) is onto and respects products (96) | Theorem | PROVEN | Read "product in that order" as VW: z then x on (1,0,0) gives (0,0,1), the other order (0,1,0). The phrase did not say which | P6 | F3 |
| su-11 | The map is exactly two-to-one, the double cover (3, 98) | Theorem | PROVEN | Looked for a third matrix with the same rotation: none | P7 | none |
| su-12 | The sign is a global phase for an uncontrolled gate (20, 100) | Consequence | PROVEN | A controlled V(n, 2π) does show the sign; the text says unconditional | (-V)ρ(-V)† = VρV† | none |
| su-13 | Aaronson 7.1.1; Wilde and Branson use the opposite sign, and -I and I stay (102) | Source note | SOURCE-VERIFIED | Read all three | Wilde (3.64) and Branson have e^(+iθσ/2); at 2π and 4π cosine is -1 and 1 and sine is 0 | none |
| su-14 | Lab text, hints, rows, precision (108-111); Guess: (1, 0, 0) | Math calculation | Tested | See Lab | Lab | F5, F6 |

## Proofs

**P1.** det(AB) = det A det B, so U†U = I gives |det U|² = 1. Let g² = det U; then |g| = 1, and V = U/g is unitary with determinant det U / g² = 1. The other root is -g and gives -V. Products and inverses of unitary matrices are unitary, and the same holds with determinant 1, so both sets are groups.

**P2.** Let A = n·σ, with A† = A and A² = I by P3. In the exponential series the even powers give cos(α/2) I and the odd ones -i sin(α/2) A. A has trace 0 and A² = I, so its eigenvalues are 1 and -1, and V has eigenvalues e^(-iα/2) and e^(iα/2): unitary, determinant 1. At α = 2π the cosine is -1, at 4π it is 1, and the sine is 0.

**P3.** X² = Y² = Z² = I, XY = iZ, YZ = iX, ZX = iY, and the reversed products have the opposite sign. Expand; equal letters give a·b, unequal ones the cross product.

**P4.** Let the first row be (a, b). The second row is a unit vector orthogonal to it, so it is c(-b*, a*) with |c| = 1, and the determinant is c, so c = 1. With p = Re a and q = (-Im b, -Re b, -Im a), pI - i q·σ has first row (p - iq_z, -q_y - iq_x) = (a, b), and the second row follows. p² + |q|² = |a|² + |b|² = 1. For α/2 in [0, π] the sine is not negative, so cos(α/2) = p gives sin(α/2) = |q|. If q = 0, p is 1 or -1, α is 0 or 2π, and any axis works.

**P5.** Let c = cos(α/2), s = sin(α/2), B = r·σ. (cI - isA)B(cI + isA) = c²B - ics(AB - BA) + s²ABA. By P3, AB - BA = 2i(n×r)·σ and ABA = 2(n·r)A - B. The sum is (c² - s²)B + 2cs(n×r)·σ + 2s²(n·r)A, the Rodrigues formula. It keeps the part along n and turns the plane across n by α in the sense from r to n×r.

**P6.** For R in SO(3), det(R - I) = det(R) det(I - R^T) = det(I - R) = -det(R - I), so it is 0 and R fixes a unit n. R maps the plane across n to itself, with determinant 1 there, so it is a plane rotation, and P5 gives it. W(VρV†)W† = (WV)ρ(WV)†.

**P7.** If V and W act the same, W†V commutes with X, Y and Z. Commuting with Z kills the off-diagonal entries, commuting with X makes the diagonal equal, so W†V = cI with c² = 1. The converse is clear. Each rotation has two sources, V and -V, which are never close (their distance is 2), and the map is a continuous homomorphism of compact groups, so it is a double cover.

## Lab

8,320 settings (8 axes with tiny and long ones, 13 angles, 5 polar angles, 4 azimuths, 4 phases, edges included) were run through the sim against a separate Python program (entries of V, ket product, Rodrigues formula). All 14 numeric rows agree within 7e-11. The page states 1e-9.

In the browser: 17 inputs, among them empty, 2pi, two coordinates, zero axis, text and values past each limit. Each bad one gives a fitting message and clears the old rows. The Guess and Reset work, no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 2, 108 | "Spinor" was in the description and the lab title and explained nowhere on the site. | 249bda8f9100fd57aee8f7f84b5d4b95cc109aa0 |
| F2 | P2 | lines 16-20 | Kid level: "unitary gate", "mixed state", "amplitudes", "unitary matrices" and "common phase" had no plain words. | 3540791e9dcfc98aef47051163b7cadf1255fee2 |
| F3 | P2 | lines 68, 96, 98 | The cross product was used in two formulas and defined nowhere on the site. The fixed-axis step gave three words, not the reason. "Product in that order" left the order open, and the order matters. | 62019cbf096828ffaf093f2da69b755ffcb03183 |
| F4 | P2 | lines 26-28, 55 | "Group" is in no lesson this one builds on. The student level used the determinant without a formula; vector-spaces gives one only at the engineer level. The reason that the determinant has magnitude one was missing. | 7c5279075a6e55fdb80a39dddbcfc3abf275ea26 |
| F5 | P2 | `src/lib/sims/su2.ts:46` | α = 0.00001° showed `8.73e-8i`; e notation is explained nowhere in this path. | de5da4b4505fd671dce37ef15574e9be89ead766 |
| F6 | P2 | `src/lib/sims/su2.test.ts` | 14 of 16 planted wrong labs passed, for example the two determinants swapped, the start ket shown as the result, the axis not normalized, and the rotation run backwards. | 59dabd16be3c1a448286d63a9eb4135a7d3c1fa9 (all now fail) |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| wilde-qit | https://arxiv.org/pdf/1106.1445v8#page=83 | v8, 14 July 2019, still the newest version | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 3.3.5: (3.64), (3.66), PDF p. 83; (3.68)-(3.70), Figure 3.4, PDF p. 84 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=54 | file as served on 2026-12-25 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | 7.1.1 and Figure 7.3: every gate is a 3D rotation about the axis of its eigenvectors |
| branson-2003-quantum | https://quantummechanics.ucsd.edu/ph130a/130_notes/node279.html | page dated 2013-04-22 | `ba59652a2172ec42d90cf2562e4132b71a63147b4c1e9927e84ba9b7103215f4` | the three matrices; last sentence: identity at 720 degrees, minus the identity at 360 |

These are textbook results, proved above. No errata list was found or needed for these pages.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: su-02. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Changed claims, 2026-12-25, revision 62019cbf096828ffaf093f2da69b755ffcb03183

| ID | New or changed sentence | Status | Evidence |
|---|---|---|---|
| su-15 | A group here is a set of matrices with the identity, all products and all inverses; the determinant of rows (a, b), (c, d) is ad - bc; scaling a matrix scales it by the square | PROVEN | Definitions; a 2 by 2 determinant has two factors per term |
| su-16 | Determinants multiply, so U†U = I gives a determinant of magnitude one | PROVEN | P1 |
| su-17 | a·b and a×b written out | PROVEN | P3 |
| su-18 | det(R - I) = det(R) det(I - R^T) = det(I - R) = -det(R - I) in dimension three | PROVEN | P6 |
| su-19 | Conjugating by V and then by W equals conjugating by WV | PROVEN | P6 |
| su-20 | Kid: every ideal gate on one qubit, called a unitary gate, turns the ball; other rules for the same turn can also turn both amplitudes by one shared angle | PROVEN | P1, P5 |

## Not checked

- Native screen readers (#587); JavaScript engines other than V8.
- The curriculum source row (Sakurai and Napolitano 3.3, Nielsen and Chuang 4.2) is not a reader link and was not opened.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 49e559d7a667988b17d06cfbace53e977db69f2d.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| su-21 | Kid: a unitary gate keeps the odds that tell any two states apart, so it cannot stretch or bend the ball | PROVEN | \|⟨Uψ\|Uχ⟩\| = \|⟨ψ\|χ⟩\|, which fixes the angle between the two points |
| su-22 | Student: the eigenvectors of A sit at n and −n, and V multiplies them by e^(−iα/2) and e^(iα/2) | PROVEN | A = n·σ has Bloch vector n for the eigenvalue 1; e^(−iαA/2) on eigenvalues 1 and −1 |
| su-23 | Student: the relative phase of any other pure state grows by α, so its point goes around the axis by α | PROVEN | e^(iα/2)/e^(−iα/2) = e^(iα) |
| su-24 | Student: every matrix in SU(2) has this form | PROVEN | Shown at the engineer level |

- F7, P2, found and fixed here: the Scope asks why each one-qubit unitary turns the sphere, and only the engineer level said why.
- The number format moved to one shared line in `plain-decimal.ts` (f87b7344, 7f6ca163); shown values are the same.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (116 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 48 of 116 changes passed. Found by this: no test read the messages, or saw that they appear at the right limit (F8, P2). Fixed in fed5df72.
- Now: 17 of 116 pass. Sixteen are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). The other one cannot change a result: a zero imaginary part has the plus sign on both paths.
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.
- Student (F9, P3): for the z axis the relative phase is the azimuth φ of the point, so the step from "the phase grows by α" to "the point goes around by α" has its reason; the engineer level proves it for every axis. PROVEN: Rodrigues' formula there, and φ in the Bloch sphere lesson. Lesson text: 4c079cfe.
- Open: for a number with more than four digits before the point, such as `12345` or `00001`, the shared `parseDecimal` says "must be a decimal number with at most six decimal places", which is not the reason. 288 reviewed lessons track that file, so it has its own ticket, #650.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (179 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 22 of 179 passed. No new gap of a wrong result was found. Tests: 4739f58c4daef3b4b8b852b54b615ca6fe853985.
- Now: 22 of 179 pass. Sixteen are text that no input changes (control labels, hints, quiz text, the precision note). Five give the same value with the two inputs in the other order, or compare U†U and UU†, which are both I. In the last, a zero imaginary part has the plus sign on both paths. By hand: a fixed 0 in the two error rows also passes, because both errors are 0 at ten places; so does showing the vector after V in the row of the rotation formula, because the two are equal.
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.
- F10, P3: "azimuth" is in no lesson this one builds on. The student level now says it is the angle φ around the z axis. Lesson text: a3145b4aeedad10d9a9c890d37aec435e332cad5.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail.
