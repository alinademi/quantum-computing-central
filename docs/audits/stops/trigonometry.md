# trigonometry: adversarial audit (#645)

[Issue #645](https://github.com/alinademi/quantum-computing-central/issues/645). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. Line numbers refer to `src/content/stops/trigonometry.mdx` at that commit. Earlier audit: [batch-01](../batch-01.md), read only after the attack below.

**Verdict of the first pass:** no wrong statement in the lesson text; one P2 in the tests, fixed in d39ce9d40f64ee9c9ae0d64e8a2307deb106aaa4. The review then found F2 below, which this pass had missed.

**Scope (curriculum):** radians, the unit circle, sine, cosine and half-angle forms. Every item is present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| tr-01 | Radians are signed arc length on the unit circle; 360 degrees is 2 pi; theta = d pi/180 (2-3, 16, 26, 43) | Definition; any real angle, whole turns counted | PROVEN consistent; SOURCE-VERIFIED | Sign, extra turns, angle 0, clockwise turns: no clash | P1; OpenStax 5.1 | none |
| tr-02 | Cosine is the horizontal and sine the vertical coordinate; squares sum to 1; both stay in [-1, 1] for every angle (3, 18, 28, 37, 43) | Definition and consequence | PROVEN; SOURCE-VERIFIED | Looked for a swap in "sine and cosine give the vertical and horizontal coordinates": the order matches | P1; OpenStax 5.2 | none |
| tr-03 | cos^2(theta/2) = (1 + cos theta)/2 and sin^2(theta/2) = (1 - cos theta)/2, also in words in the kid level (3, 18, 30-35, 45-50) | Theorem, all real theta | PROVEN; SOURCE-VERIFIED | Sign, factor 2, swapped formulas; 17,113 angles at 60 digits, no failure | P2, P3; OpenStax 7.3 | none |
| tr-04 | cos(2t) = cos^2 t - sin^2 t (45) | Theorem | PROVEN | as tr-03 | P2 | none |
| tr-05 | The sign of the root comes from the half angle; at 360 degrees the half angle has cosine -1 (6, 20, 37, 52) | Theorem and counterexample | PROVEN | Tried to make the positive root right for a full turn: it gives +1, the point is (-1, 0) | P4 | none |
| tr-06 | A full turn more keeps the original coordinates and negates both half-angle coordinates; do not drop whole turns before halving (20, 52) | Theorem | PROVEN | Zero coordinates (theta = pi): minus zero is zero, still true. Two extra turns change nothing, so the advice is stricter than needed, not wrong | P4 | none |
| tr-07 | Worked numbers: 90 degrees is pi/2, point (0, 1); at pi/4 both coordinates are 1/sqrt(2); both squares are 1/2 (26, 28, 37) | Example | PROVEN | none broke | P5 | none |
| tr-08 | Qubit amplitudes contain half angles in rotations and on the Bloch sphere; the picture is not a real arrow in a qubit (20, 58) | Model statement, pure qubit | PROVEN | Tried full angles: cos theta, sin theta gives the Bloch vector at 2 theta, so half angles are needed | P6 | none |
| tr-09 | Lab rows, hint, range of two turns, precision row (60-62) | Math calculation | PROVEN for the exact cutoff; tested for the rest | See Lab | Lab, P7 | F1 |
| tr-10 | Guess: at 90 degrees the answer is 0.5, not 0.7071 or 0 (61) | Example | PROVEN | Read as cos, not cos^2: that is the offered wrong choice | P5 | none |

## Proofs

**P1.** Let g(theta) be the point at signed arc length theta from (1, 0), counterclockwise positive. |g| = 1 gives g . g' = 0, and arc length gives |g'| = 1, so with this direction g' = Jg, where J is the counterclockwise quarter turn (x, y) to (-y, x). With g = (c, s): c' = -s, s' = c, c^2 + s^2 = 1, so |c|, |s| <= 1. The circumference is 2 pi by definition of pi, so g(theta + 2 pi) = g(theta), and 360 degrees is 2 pi radians; other degree values scale.

If two curves solve g' = Jg with the same start, their difference d has (|d|^2)' = 2 d . Jd = 0, so d = 0. Solutions are unique.

**P2.** For fixed phi, g(theta + phi) and c(theta) g(phi) + s(theta) J g(phi) both solve g' = Jg in theta (use J^2 = -1) and both start at g(phi). So they are equal. In coordinates: cos(theta + phi) = cos theta cos phi - sin theta sin phi, and sin(theta + phi) = sin theta cos phi + cos theta sin phi. With phi = theta = t: cos 2t = cos^2 t - sin^2 t.

**P3.** Put t = theta/2. Add and subtract cos^2 t + sin^2 t = 1: 2 cos^2 t = 1 + cos theta and 2 sin^2 t = 1 - cos theta. No case is left out, theta is any real number.

**P4.** The map p to -p keeps arc lengths and swaps the two arcs between (1, 0) and (-1, 0), so each has length pi: g(pi) = (-1, 0). By P2, g(t + pi) = -g(t). At theta = 2 pi the root of (1 + 1)/2 is 1 but cos pi = -1. Adding 2 pi to theta adds pi to theta/2, so both half coordinates change sign.

**P5.** By P2 with t = pi/2, cos pi = 2 cos^2(pi/2) - 1 = -1, so cos(pi/2) = 0 and the point is (0, 1) (the upper half is swept first). At pi/2, P3 gives both squares 1/2; at pi/4 both coordinates are positive, so 1/sqrt(2).

**P6.** For a|0> + b|1> with a = cos(theta/2), b = e^(i phi) sin(theta/2), the Bloch height is |a|^2 - |b|^2 = cos theta, and the other two parts are 2 Re(a* b) = sin theta cos phi and 2 Im(a* b) = sin theta sin phi. So the point at angle theta from the top has half angles in its amplitudes. R_Y(theta)|0> is the case phi = 0.

**P7.** The radian limit in the sim is floor(4 pi 10^16) = 125663706143591729. Recomputed with 60 digits (Machin: pi = 16 atan(1/5) - 4 atan(1/239)). pi-token inputs p pi/q compare the integers p <= 4q, which is exact.

## Lab

17,113 inputs were run through the sim: every whole degree from -720 to 720, 6,000 random decimal degrees, 6,000 random decimal radians (up to 15 places), and all p pi/q with q up to 24 and both signs. Expected values came from a separate Python program (Decimal, 60 digits, own pi and own sine and cosine series, nothing taken from the sim). All eight numeric rows agree; the largest difference is 5e-11, the rounding to 10 places. The page states 1e-9.

In the browser 37 inputs were typed, among them empty, -0, 1e999, NaN, markup, 400 digits, full-width digits, 720.0000000000000001, 12.566370614359173 (just over 4 pi), 1 pi/0 and 2 pi+1. Every bad input gives a plain message and clears the old rows; every good one shows the right rows. A setting change clears the old result until Calculate. Reset and the Guess work. No console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `src/lib/sims/trigonometry.test.ts` | The test named "All controls, boundaries, output labels and bad inputs" checked only that there are nine rows starting with the "about" sign. Seven wrong versions of the lab (cosine shown as sine, the positive root shown as cos(theta/2), degrees shown as radians, and so on) passed all tests. | d39ce9d40f64ee9c9ae0d64e8a2307deb106aaa4: one input (200 degrees) with eight different values, every label and value fixed from the separate program. All seven wrong versions now fail. |

P3 (fixed later, see the last section): the hint could say that a decimal times pi, like 1.5 pi, is not accepted (3 pi/2 is). The error message does give the accepted form.

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/5-1-angles | `f360d1259249a2147a167d39ce572ef1f15fd08adc215e725b5826187c0f3e29` | sign of an angle; radian measure as arc length over radius; full turn is 2 pi; on a circle of radius 1 the measure is the arc length |
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions | `41dd3fe26fe735c0ed76218805634e0292ba5e8e75f48f759f67e623c68d6260` | "Unit Circle" and "Defining Sine and Cosine Functions": x = cos t, y = sin t |
| abramson-2021-precalc | https://openstax.org/books/precalculus-2e/pages/7-3-double-angle-half-angle-and-reduction-formulas | `0622865b5bf3f5edb41eaf8895788c50c0c9715e4fd6201108ccfc14762a8f34` | box "Half-Angle Formulas": both formulas, with the sign left as plus or minus |

OpenStax pages: Precalculus 2e, content version 789b540, archive 20260604.144757, revised 2026-06-12, CC BY-NC-SA 4.0 by the notice on the page. Copies are kept outside git; the same URLs return them. The bytes can change when the page is rebuilt.

Errata: all 273 entries of the OpenStax errata list for Precalculus 2e (58 current, 215 archived; read 2026-12-25 through https://openstax.org/apps/cms/api/errata/) were filtered for sections 3.1, 5.1, 5.2, 7.3 and 8.5. They concern exercises, figure labels, answer keys and wording ("subtend", the name "imaginary part"). None changes a definition or formula used here.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Not checked

- Native screen readers (#587). The page itself did not change, so the four-width layout sweep was not repeated; the lab was driven by keyboard at 390 px in Chromium.
- JavaScript engines other than V8. The stated tolerance is "tested" and "runtime-dependent", which is what was tested.

## Changed claims, 2026-12-25, revision 847d8f241c5d83a0b1ad3663638e8a21f15047a9

Repairs after the review of #645. Line numbers refer to this revision.

- F2, P2, fixed in c24255edd9a144f82325c895b138138d92e0af41 (`src/lib/sims/trigonometry.ts:40`): values between 5e-11 and 1e-6 were shown as 1.745e-7, on a beginner page that says "rounded to 10 decimal places". The first pass compared numbers and read that form without a complaint. The lab now shows plain decimals. A test with 89.99999 and -0.00001 degrees failed before the fix. The 17,113 inputs were run again with a reader that accepts plain decimals only: no difference above 5e-11.
- P3, fixed in d92b4d4995eccd6f2facf36a5bbdeea338870e9b: line 16 says counterclockwise (up first) for "left"; the hint says that 3 pi/2 works and 1.5 pi does not.

| ID | New claim | Status | Evidence |
|---|---|---|---|
| tr-01b | A positive angle turns counterclockwise, up first; a negative one clockwise, down first (line 16) | PROVEN | From (1, 0) the direction of motion is (0, 1) for a positive angle, P1 |
| tr-09b | Rows are plain decimals rounded to 10 places | PROVEN in form; tested | Fixed-point text with end zeros removed; test and rerun above |

## Independent review, 2026-12-25, revision 07fb5203b76258f51f490cea7dad39ca56c2a7e0

PASS. The review is the `Review:` line for this revision on [#645](https://github.com/alinademi/quantum-computing-central/issues/645). The whole lesson was read at all levels; every worked number was redone by hand, and 823 angles were compared with 90-digit values. Small open points stay as listed above.

## Changed claims, 2026-12-25, revision 95789100231f1fa03633f54c96bd04a4d226c31b

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `trigonometry.test.ts` only. A script changed the lab code in 108 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 22 changes passed, now 11 do. Of those left, 10 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 1 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over 1,500 inputs from a fixed random list, 1,146 of them accepted and the rest refused: the numbers, verdicts and texts stayed the same. Expected values come from a separate calculation. |
