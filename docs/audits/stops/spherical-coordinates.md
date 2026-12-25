# spherical-coordinates: adversarial audit (#647)

[Issue #647](https://github.com/alinademi/quantum-computing-central/issues/647). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/spherical-coordinates.mdx` at that commit. Earlier audit: [batch-02](../batch-02.md), read only after the attack below.

**Verdict:** every formula is right. One wrong picture at the kid level, two gaps a learner could not fill from the lesson it needs, weak lab tests and a readout style, all P2, all fixed.

**Scope (curriculum):** place a point on a sphere with two angles, the map behind the Bloch sphere. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| sc-01 | θ is measured down from +z, φ around from +x toward +y; the point is R(sin θ cos φ, sin θ sin φ, cos θ) (2-3, 18, 26-35, 53-58) | Definition and theorem; R >= 0, θ in [0, π], φ in [0, 2π) | PROVEN; SOURCE-VERIFIED | Swapped names, z sign, left-handed axes: the text is consistent | P1; OpenStax Theorem 2.16; Watrous Fig. 9.1 | none |
| sc-02 | The x axis "points along the equator at the starting mark", y a quarter turn around from there (16) | Picture | FALSE | The axis runs from the center out to the equator, not along it; the side of the quarter turn was not given | (1, 0, 0) is a radius; the direction along the equator there is (0, 1, 0) | F1 |
| sc-03 | 90° and 90° give (0, 1, 0); π/3 and π/4 give (√6/4, √6/4, 1/2) (18, 37) | Examples | PROVEN | none broke | (√3/2)(√2/2) = √6/4; 6/16 + 6/16 + 1/4 = 1 | none |
| sc-04 | Poles: every azimuth gives the same point; R = 0: no angle is defined (3, 5-6, 20, 39, 51) | Degenerate cases | PROVEN | Looked for a pole reached at h > 0: impossible | sin θ = 0 exactly at 0 and π in [0, π] | none |
| sc-05 | θ = atan2(h, z), φ = atan2(y, x) mod 2π; arctan(y/x) loses the quadrant and fails at x = 0 (45-51) | Theorem, R > 0 (θ), h > 0 (φ) | PROVEN | 200,000 random points, with zero and tiny coordinates and R from 1e-6 to 1e6: the inverse returns every point | P2 | F2 |
| sc-06 | The forward map has length R (60-67) | Theorem | PROVEN | none broke | cos² + sin² = 1, twice | none |
| sc-07 | A pure qubit is cos(θ/2) and e^(iφ) sin(θ/2); its Bloch vector is the same unit-sphere point; pole behavior (3, 20, 39, 69-75) | Theorem, normalized pure state, up to global phase | PROVEN; SOURCE-VERIFIED | Sign of the y entry (conjugate on a, not b), half angles: both right | P3; Watrous Lesson 9.3, printed pp. 269-271 (PDF 275-277) | F3 |
| sc-08 | OpenStax swaps the two names; Watrous section on qubit states as points on a sphere (77) | Source note | SOURCE-VERIFIED | Checked both pages | OpenStax: θ is the azimuth, φ in [0, π] is the angle from +z | none |
| sc-09 | Lab text, hints, rows, precision (83-86); Guess: (0, 1, 0) | Math calculation | PROVEN for the special cases; tested for the rest | See Lab | Lab | F4, F5 |

## Proofs

**P1.** Drop a perpendicular from the point to the z axis. The right triangle has hypotenuse R and angle θ at the origin, so z = R cos θ and the flat distance is h = R sin θ >= 0. In the xy plane the unit-circle definition gives x = h cos φ, y = h sin φ.

**P2.** Let R > 0. The pair (z, h)/R is on the unit circle with h >= 0, so there is exactly one θ in [0, π] with cosine z/R and sine h/R; that is atan2(h, z). If h > 0, (x, y)/h is on the unit circle, so φ is fixed modulo 2π. If h = 0 every φ fits. (1, 1) and (-1, -1) have the same ratio y/x but azimuths π/4 and 5π/4.

**P3.** If a is not 0, divide out its phase, so a = |a| >= 0. As |a|² + |b|² = 1, there is one θ in [0, π] with |a| = cos(θ/2), |b| = sin(θ/2); φ is the phase of b. If a = 0, θ = π and e^(iφ) is a global phase. Then conj(a) b = e^(iφ) sin(θ/2) cos(θ/2) = e^(iφ) sin(θ)/2, and |a|² - |b|² = cos θ. So the three entries are sin θ cos φ, sin θ sin φ, cos θ.

## Lab

2,261 settings (7 radii, 17 polar angles, 19 azimuths, all edges, poles, zero radius and steps of 0.000001) were run through the sim against a separate Python program that reduces the azimuth exactly in degrees first. All rows agree within 5e-11, the rounding. The page states 1e-8. "Undefined" appears exactly at the poles and at zero radius.

In the browser: 18 inputs, among them empty, text, π/2, 1e2, a Unicode minus and values past each limit. Each bad one gives a message that fits the field and clears the old rows. The Guess and Reset work, no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 16 | sc-02. A learner who draws the x axis along the equator gets the wrong picture. | 6f9f832ad703a69e8cc75091c1f3d726eaf7e8b3 |
| F2 | P2 | line 45-51 | atan2 was used but never defined, here or in the lesson this one needs (trigonometry). The triangle was also said to have side z, which can be negative. | 1e04e8deed3ef7724a05789562108cb9367dbfaf |
| F3 | P2 | line 69-75 | The qubit step used amplitudes, a conjugate bar, e^(iφ) and sin θ = 2 sin(θ/2) cos(θ/2). None is on the page or in the needed lesson. | 9d05938b95fa40851e0e265eecc7c269ca7a6d1c |
| F4 | P2 | `src/lib/sims/spherical-coordinates.ts:38` | θ = 0.00001° showed `1.745e-7` for a coordinate; e notation is explained nowhere in this path. | 64f86450487cb60d2ec623cac00b93af5cbdff85 |
| F5 | P2 | `src/lib/sims/spherical-coordinates.test.ts` | Two planted wrong labs passed: the squared radius in the radius row and the plain distance in the squared-distance row (the default has R = 1). | a56073b9ec5c28a7500f20820f7f7671df9a7703 (both now fail) |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/2-7-cylindrical-and-spherical-coordinates | page as served on 2026-12-25; its bytes can change when rebuilt | `e8a6b5d34379158b4635d65373bd78d9cfcc9b6fcedde31c81606e90c326caa8` | definition of the spherical coordinate system; Theorem 2.16; Example 2.63 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=275 | v1, 15 July 2025, still the only version | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | Unit III, Lesson 9, 9.3 Bloch sphere, printed pp. 269-271 (PDF 275-277): ket, ranges, poles, vector, Fig. 9.1 |

Errata: the OpenStax list for this book (https://openstax.org/apps/cms/api/errata/?book_title=Calculus%20Volume%203, 1,532 entries, read 2026-12-25) was filtered for section 2.7. The entries concern figures, exercise answers and a mislabeled conversion box, all marked completed. None changes a formula used here.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: sc-13. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Changed claims, 2026-12-25, revision 9d05938b95fa40851e0e265eecc7c269ca7a6d1c

| ID | New or changed sentence | Status | Evidence |
|---|---|---|---|
| sc-10 | "the positive x axis points to a starting mark on the equator, and the positive y axis points to the spot a quarter of a turn around the equator from there, counterclockwise as seen from above" | PROVEN | Right-handed axes: seen from +z, x to y is counterclockwise |
| sc-11 | atan2(v, u) is the angle in (-π, π] whose cosine is u/√(u²+v²) and sine v/√(u²+v²), for (u, v) not (0, 0); θ = atan2(h, z) because h >= 0 | PROVEN | P2; the half-open range makes the angle unique |
| sc-12 | The named tools, e^(iφ) = cos φ + i sin φ, sin θ = 2 sin(θ/2) cos(θ/2), cos θ = cos²(θ/2) - sin²(θ/2) | PROVEN | P3; angle-sum formulas with both angles θ/2 |

## Not checked

- Native screen readers (#587); JavaScript engines other than V8.

## Changed claims, 2026-12-25, revision 7f6ca163d8f1b2a13bb9d47b614ccba0a7ef3b26

Lesson text: 11bbba8f25298ace793cb11d07219e7f3d49f5d3.

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| sc-13 | Kid: a qubit is the quantum version of a bit; its state is drawn as a spot on the Bloch sphere, not a place in space | SOURCE-VERIFIED; "not a place in space" PROVEN | Watrous, arXiv:2507.11536v1, PDF p. 19: a qubit is a bit that can be in a quantum state; PDF p. 275: qubit states as points on a sphere. The point (sin θ cos φ, sin θ sin φ, cos θ) is fixed by the two amplitudes alone, so it stays the same when the qubit is moved |
| sc-14 | Azimuth angles are angles around the z axis | PROVEN | Definition at the student level |

- The number format moved to one shared line in `plain-decimal.ts` (f87b7344, 7f6ca163); shown values are the same.

## Changed claims, 2026-12-25, revision fed5df72f61694160ce41443095cc24f3592d214

Tests: each condition, comparison, printed text and error check in the lab file was changed, one at a time, in a copy (94 changes). Then its own test file and `gaussian-matrix-labs.test.ts` were run; tests of other labs were not.

- Before: 35 of 94 changes passed. Found by this: no test read the messages, or saw that they appear at the right limit (F6, P2). Fixed in 72830b74.
- Now: 16 of 94 pass. Twelve are fixed text that depends on no input (control labels, hints, quiz text, the precision note, some row labels). The other four cannot change a result: an angle of 0 or no angle gives the same on both paths (three), and the polar angle never reaches 360° (one).
- Not tried: changes to the arithmetic other than + and −, and changes in the shared files.
- Open: for a number with more than four digits before the point, such as `12345` or `00001`, the shared `parseDecimal` says "must be a decimal number with at most six decimal places", which is not the reason. 288 reviewed lessons track that file, so it has its own ticket, #650.

## Changed claims, 2026-12-25, revision 4739f58c4daef3b4b8b852b54b615ca6fe853985

Tests: a wider script changed, one at a time, each condition, comparison, + − × ÷, index, real or imaginary part, dagger or conjugate call, order of two arguments and text of the lab file (124 changes). It ran the lab's own test file and `gaussian-matrix-labs.test.ts`.

- Before: 20 of 124 passed. Leaving out the absolute value of x or y in `toSpherical` passed: a point such as (−2, 0, 0) got radius 0. The lab itself does not send such exact points to it (F7, P2). Fixed in d915cfcccb4910e37ee8866f7cc0620316b32dda.
- Now: 18 of 124 pass. Twelve are text that no input changes (control labels, hints, quiz text, the precision note). Two give the same value with the two inputs in the other order. Four cannot change a result: an angle of 0 or no angle gives the same on both paths (three), and the polar angle never reaches 360° (one).
- The limits named in the hints are tested: the value at the limit is taken, one past it is refused.
- Not tried: a value shown in the wrong row or with an added dagger, except for a hand-made list of 35 such errors over the ten labs; and changes in the shared files.

## Independent review, 2026-12-25, revision 2f68940568a63b3b753e0d1a63047d1344768f29

PASS. The review is the `Review:` line for this revision on [#647](https://github.com/alinademi/quantum-computing-central/issues/647). The lesson was reviewed in three rounds, and errors were planted in the lab code to see if its tests fail.
