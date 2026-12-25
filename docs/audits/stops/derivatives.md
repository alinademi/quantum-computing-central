# derivatives: adversarial audit (#648)

[Issue #648](https://github.com/alinademi/quantum-computing-central/issues/648). Audited commit `24b414a78cde33798e5032f390fc77b11a477d98`, date 2026-12-25. L is `src/content/stops/derivatives.mdx`, S is `src/lib/sims/derivatives.ts`, T is `src/lib/sims/derivatives.test.ts`, with line numbers at the audited commit. The earlier audit is [batch 02](../batch-02.md); it was opened only after the attacks below. Result: FIX. The formulas and numbers hold. The kid level left out a condition that the gradient needs, the engineer level used terms it did not define, and the lab tests missed wrong readouts.

Checks ran in Python 3.12 with exact fractions. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| de-01 | Answer: limit of the average rate "over a shrinking interval" (L:3) | Definition | FALSE | Over [−h, h] the average rate of \|x\| is 0 for every h, so this limit exists at 0, where there is no derivative. One end must stay at the point | Exact; reworded |
| de-02 | f'(x) is the finite two-sided limit of (f(x+h)−f(x))/h; one-sided at an endpoint (L:26 to 32, 42) | Definition | PROVEN | Consistent with the myth and the lab | OpenStax V1, 3.1, equations 3.5 and 3.6 |
| de-03 | Myth and corner: \|x\| is continuous with slopes −1 and 1 at 0 (L:6, 18, 34, 42) | Counterexample | PROVEN | Exact quotients for many steps | \|h\|/h = ±1 |
| de-04 | x²: quotient 2x+h, derivative 2x; at 2 with h = 1/2 the quotient is 9/2, not 4 (L:18, 34) | Theorem, example | PROVEN | Negative h gives 7/2 | ((x+h)²−x²)/h |
| de-05 | Kid: the list of slopes along two horizontal directions points uphill most steeply (L:20) | Theorem; smooth hill, nonzero gradient | FALSE | Missing condition: right angles. For F = x, the slopes east and north-east are 1 and 0.71; one step of each gives (1.5, 0.5), but steepest is (1, 0) | P1; condition added |
| de-06 | F = x²+2y² has gradient (2x, 4y), (4,4) at (2,1) (L:36, 54) | Example | PROVEN | Second differences in each variable | Quotients 2x+h, 4y+2h |
| de-07 | F(a+v) = F(a)+g·v+o(‖v‖) forces g to be the gradient (L:44 to 50) | Theorem; U open, F differentiable at a | PROVEN | Without differentiability it fails, see de-09 | P1; OpenStax V3, 4.4, equation 4.26 |
| de-08 | D_uF = ∇F·u; largest slope ‖∇F‖, in the gradient direction; all zero if ∇F = 0 (L:20, 36, 50) | Theorem; F differentiable, u unit | PROVEN | 200,000 directions at (2,1): best 5.65685 at 45°, against 4√2. For xy/√(x²+y²) at 0 the partials are 0 but the slope along (1,1)/√2 is 1/2; the page demands differentiability | P1; OpenStax V3, Theorems 4.12, 4.13 |
| de-09 | G = xy/(x²+y²), G(0,0) = 0 has both partials 0 but is not continuous (L:54) | Counterexample | PROVEN | G(t,t) = 1/2 for t not 0 | Exact |
| de-10 | Every term on the page is explained there or in its Needs | Can be followed | FALSE | Need is only powers-and-logs. The dot product, ‖v‖, directional derivative and Cauchy-Schwarz were used with no meaning given; the student gradient had no step | P1; added |
| de-11 | Derivatives of gate-angle costs guide variational circuits (L:20, 60) | Link to use | SOURCE-VERIFIED | Real gate angles are real variables, so the definitions apply | de Wolf notes, 19.4.1, PDF p. 181 (printed 169): the parameters are gate angles, and gradient descent on the cost is one way to tune them. Before, the row named two lessons of this site, which are no source |
| de-12 | Lab, Guess and its reason (L:62; S) | Exact calculation | PROVEN | 2,160 settings | Lab comparison |

## Proofs

**P1, gradient.** Let F(a+v) = F(a)+g·v+R(v) with R(v)/‖v‖ → 0. Take v = tu with ‖u‖ = 1. Then (F(a+tu)−F(a))/t = g·u + R(tu)/t, and |R(tu)/t| = |R(tu)|/‖tu‖ → 0. So D_uF(a) = g·u. With u the j-th coordinate direction this is the j-th partial derivative, so g is the gradient. For g not 0 and ‖u‖ = 1, 0 ≤ ‖g − (g·u)u‖² = ‖g‖² − (g·u)², so |g·u| ≤ ‖g‖, with equality at u = g/‖g‖. If g = 0 every slope is 0. The coordinates must be at right angles: only then is the slope along u the sum of (slope along e_j) times u_j with u a unit vector in the plain sense.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. Title and authors on the first page or heading match the registry row.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| strang-2016-calculus | https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative | page dated 15 July 2026 | fd1cecd25cc095a37d95974e0a6e7734d3152d9092c05326fc0dde4e5b2187b3 | Definition of the derivative at a point |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient | page dated 15 July 2026 | 79f84a09bd0d769e257c07a09093c23b6e7672adb7808b2f9223807e0f429e76 | Directional derivative, Theorems 4.12, 4.13 |
| strang-2016-calculus | https://openstax.org/books/calculus-volume-3/pages/4-4-tangent-planes-and-linear-approximations | page dated 15 July 2026 | 1a2384a68be22d816ef744e1c5aaeec59e392c1d7b56b5a890e37b6f0ca69657 | Definition of differentiability; not a reader link |

For de-11, not cited in the lesson: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf, PDF p. 181, SHA-256 `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1`.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. Corrected: de-11. The cited place did not hold the whole claim, or the page was wrong or missing. The claims themselves stand.

## Lab comparison

2,160 settings: both curves, x from −12 to 12 and ±999999999, ten steps down to 1/999999999, four values of y. Every readout was rebuilt with exact fractions from the difference quotients: 0 differences. In a real browser at 320 and 1280px, 14 settings, hostile input included, gave the calculator's text, with no console error and no overflow. Each Guess choice gave the right verdict. The rebuilt page had no problem at 320, 390, 768 and 1280px, light and dark, at 100% and 200% text, on all levels. Of 14 wrong results planted in the lab, the old tests missed 6; the final run is below.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:20 | Kid gradient without right angles (de-05) | [3df1fc3f](https://github.com/alinademi/quantum-computing-central/commit/3df1fc3f5402ce9434cd69e3163109cd616af41b) |
| P2 | L:36, 50 | Dot product, length, directional derivative and Cauchy-Schwarz used but not given; no step for the student gradient (de-10) | [62911858](https://github.com/alinademi/quantum-computing-central/commit/62911858cbdf1c436f1f75a2a80b9c9580c69492) |
| P2 | L:3 | The answer defined the derivative by a shrinking interval, which gives \|x\| the slope 0 at 0 (de-01) | [a840e213](https://github.com/alinademi/quantum-computing-central/commit/a840e213a96d095bef8a37221f0ce8ea303f5e49) |
| P2 | T | The tests missed 6 of 14 wrong readouts, among them left and right slope swapped | [d9d9a125](https://github.com/alinademi/quantum-computing-central/commit/d9d9a125ed5b539e9a087eb44a7da24adcf24083) |
| P3 | L:62 | The lab said "enter a point", but takes whole numbers only | [a840e213](https://github.com/alinademi/quantum-computing-central/commit/a840e213a96d095bef8a37221f0ce8ea303f5e49) |

## Changed claims, 2026-12-25, revision d9d9a125ed5b539e9a087eb44a7da24adcf24083

The answer keeps one end at the point (de-02). The kid level asks for right angles (P1). The student level shows both quotients. The engineer level defines the dot product, the length and the directional derivative, states Cauchy-Schwarz and links to the lesson that proves it (P1).

## Changed claims, 2026-12-25, revision 3cd95583d91253026dd65e3f49b58e8f24db461d

A second reading of all three levels as a learner who knows only this page and the lessons it needs. Line numbers refer to this revision. Fixed in [c2f2e2ec](https://github.com/alinademi/quantum-computing-central/commit/c2f2e2ec59aafa5a8cd0a7abd6e2b5e441b001b2).

P2: the kid definition let one side decide the slope, against the myth on the same page (line 16). P2: "differentiable" for several variables had no meaning at student level (line 36). P3: "circuit training" at kid level (line 20).

| ID | New claim | Status | Evidence |
|---|---|---|---|
| de-L1 | The slope exists when the steps to the right and to the left approach the same number (line 16) | PROVEN | Two-sided limit; \|x\| at 0 gives 1 and −1 |
| de-L2 | Differentiable means that very close to the point the graph looks like a flat, possibly tilted, plane (line 36) | PROVEN consistent | F(a+v) = F(a) + g·v + R(v) with R(v)/‖v‖ → 0; said for two variables, the case on the page |

## Changed claims, 2026-12-25, revision be17daaf81e9a5b52f2b5d86759c6edf018f2f67

Repairs after the review of #648. Line numbers refer to this revision. Fixed in [b7359d4f](https://github.com/alinademi/quantum-computing-central/commit/b7359d4fc52106a80463776b10858f4791536ba8), [aef588cc](https://github.com/alinademi/quantum-computing-central/commit/aef588ccafd35bafb6860ec31b8454398045950d).

P2: a step denominator that is not a number was told to be a "signed whole number", and a negative one was then refused; the message now says 1 to 999999999. P3: "quantum circuit" and "gates" at kid level (line 20).

The final run changed the lab file in 86 places, one at a time: conditions, comparisons, arithmetic, indexes, real against imaginary part, argument order and every text. The tests see 84. The 2 that no test sees change nothing a reader can get: `<=` for `<` at 0, where |0| is 0 and the corner is handled first. The run does not cover faults of other kinds, such as two changes at once.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| de-M1 | Some gates have an angle that people can set, and tuning them can make a cost small (line 20) | PROVEN consistent | The numerical-optimization lesson, de Wolf 19.4.1 |

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay; no source row or registry reader link changed. The new link goes to the lesson inner-product on this site.

## Independent review, 2026-12-25, revision ab35d4ca6868b8d7026f93161b420a28858e24fe

PASS. The review is the `Review:` line for this revision on [#648](https://github.com/alinademi/quantum-computing-central/issues/648). The lab before and after the repairs that followed the first review was compared on 677 settings: no accepted input changed its result. Errors were planted in the lab code to see if its tests fail.
