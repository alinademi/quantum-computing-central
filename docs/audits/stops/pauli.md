# pauli: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/pauli.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md) (part D), read only after the attack below.

**Verdict:** every matrix, sign, product, turn and lab number held. Four P2 findings, all fixed: the kid level had no global phase and did not say which line belongs to which gate, against the picture in the lab (F1), the half turns were stated without a reason (F2), and the Guess reason named no control (F3). The text also gave the answer of the Guess (F5).

**Scope (curriculum):** use X, Y and Z as half turns on the Bloch sphere (up to global phase); X is the quantum NOT.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| pa-01 | X, Y, Z are half turns about the x, y, z axes, up to a global phase (2, 3, 16, 24, 34) | Theorem | PROVEN, SOURCE-VERIFIED | Is X itself the rotation? No: R_X(pi) = -iX; the page says "up to global phase" | P2, P3; Aaronson p. 54, Fig. 7.3 | F1, F2 |
| pa-02 | An arrow on the axis does not move; two equal turns bring the arrow back (16, 18) | Theorem | PROVEN | All six axis states | P3 | none |
| pa-03 | X is the quantum NOT: it exchanges the amplitudes of 0 and 1 (18, 24) | Definition | PROVEN, SOURCE-VERIFIED | Does it flip every state? No, plus stays | P1; Watrous PDF p. 25 (printed 19) | F4: the limit is now said |
| pa-04 | Z changes the sign of the amplitude for 1; Y exchanges, new 0 amplitude times -i, new 1 amplitude times i (24, 32) | Definition | PROVEN, SOURCE-VERIFIED | Signs of Y on 0 and 1: Y 0 = i 1, Y 1 = -i 0 | P1; Watrous PDF pp. 25, 26 (printed 19, 20); de Wolf PDF p. 210 (printed 198) | none |
| pa-05 | X, Y, Z twice give exactly the original amplitudes (26, 32) | Theorem | PROVEN, SOURCE-VERIFIED | Two half turns R_P(pi) give -I, not I; the page says gates, which is right | P1; de Wolf PDF p. 210 (printed 198) | none |
| pa-06 | Z never changes the 0/1 odds; X and Y swap them (5, 26) | Theorem | PROVEN | 100,000 random states | P1 | none |
| pa-07 | On plus, Z then H gives 1 with certainty, H alone gives 0 (6, 26) | Example | PROVEN | With Y in place of Z the result is also 1; not denied | P1 | none |
| pa-08 | Hermitian, unitary, XY = iZ, YX = -iZ and cyclic (32) | Theorem | PROVEN, SOURCE-VERIFIED | All six ordered products, exact integers | P1; de Wolf PDF p. 210 (printed 198): anticommutation | none |
| pa-09 | R_P(theta) = e^(-i theta P/2), R_P(pi) = -iP; the factor is global for a gate without a control (34) | Theorem | PROVEN | theta against theta/2; sign | P2 | none |
| pa-10 | X: (x,-y,-z); Y: (-x,y,-z); Z: (-x,-y,z) (34) | Theorem | PROVEN | 100,000 random complex states, gap below 1e-12 | P3 | F2 |
| pa-11 | Lab: amplitudes, Bloch coordinates, odds, counts; Guess: plus, Y, H: always 1 | Gate simulation, samples | PROVEN; tested | See Lab | Lab | F3, F5, F6 |

## Proofs

**P1.** On (a, b): X gives (b, a), Y (-ib, ia), Z (a, -b). Each matrix equals its conjugate transpose and squares to I, so each is unitary. XY = [[i, 0], [0, -i]] = iZ, YZ = [[0, i], [i, 0]] = iX, ZX = [[0, 1], [-1, 0]] = iY; taking the conjugate transpose of each gives YX = -iZ, ZY = -iX, XZ = -iY. The sizes of the two amplitudes stay under Z and are exchanged under X and Y. Z sends (1, 1)/sqrt 2 to (1, -1)/sqrt 2, and H sends that to (0, 1) and the first to (1, 0).

**P2.** P^2 = I, so in the power series of e^(-i t P/2) the even terms add to cos(t/2) I and the odd terms to -i sin(t/2) P. At t = pi: -iP. The vectors -iP v and P v differ by the factor -i of size 1, so all chances agree. With a control qubit the factor sits only on the part with control 1 and becomes a relative phase.

**P3.** For v = (a, b), <X> = 2 Re(a* b) = x, <Y> = 2 Im(a* b) = y, <Z> = abs(a)^2 - abs(b)^2 = z. After the gate X, <M> is <X M X>. By P1 XYX = -Y XX = -Y, XZX = -Z, XXX = X. So (x, y, z) goes to (x, -y, -z): the part along the x axis stays and the part across it changes sign, which is a half turn about the x axis. The same holds for Y and Z in turn. That R_P(theta) turns the sphere by theta about the axis of P is proved in [batch-05](../batch-05.md) (P2); here only theta = pi is used, and it is this result.

## Lab

All 72 settings (6 states, 3 axes, 2 second operations, 2 steps) were set in Chromium on the old page and on the new build: name of the step, amplitudes, Bloch coordinates, odds and the sum of the counts agree with a separate script. Chance 0 and chance 1 always gave 0 and 100 dots. In the picture x points to the front, y to the right and z up. The start screen shows X on 0, so it does not answer or narrow the Guess. The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

The change-by-change script made 45 changes; 10 are not seen. The 10 were run again over the 36 menu settings and three steps of `pauli.ts`, with three shots at each of the draws 0, 1/2 and 1 − 2^-53: none of them changed a text, a number, a count or the Guess there. All are in the search for the index of the Guess answer. The page was built and opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no axe finding.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `pauli.mdx:16, 18` | "Up to global phase" of the Scope was missing at the kid level. The lines were listed as left to right, front to back, top to bottom, then "X, Y and Z", so a reader takes X as the left-to-right line. The lab draws x to the front and y to the right. "Quantum NOT" was missing too | 3be5f1654bca11571eb294db9446040be24740ec |
| F2 | P2 | `pauli.mdx:34` | The main claim of the lesson, the half turns, had no reason; "conjugates the Bloch vector" is the wrong word: the gate conjugates the matrix and turns the vector; R_P was not defined as a rotation | 3be5f1654bca11571eb294db9446040be24740ec |
| F3 | P2 | `src/lib/sims/pauli.ts:14` | The Guess reason did not name the settings that show it | 5c1063b5d2359b15ba83f388f1e6f4d7b3eb7191 |
| F4 | P3 | `pauli.mdx:6, 26` | "Z then H gives 1" is a measurement result; no limit of the word NOT | 3be5f1654bca11571eb294db9446040be24740ec |
| F5 | P2 | `pauli.ts` | The myth and the student text say that Z and then H on plus gives 1, which was the answer of the Guess | f31eb4341fa485b7175ad4a17529c7382a8fa44c |
| F6 | P3 | `bloch-gate-text.ts` | The readout showed rounded amplitudes and coordinates such as 0.707107 and 0.866 with no sign for rounding, and an exact half as 0.500; only the note said that numbers with decimals may be rounded | f8f343ed0a0a03ec3f8ae6ec4f2dd0e401357d2d |


`BlochGateStudy.astro` is shared with the lesson on rotations. Its readout wrote "-1.000" for the exact value −1 and did not say which amplitude belongs to 0 and which to 1; 7573bdee6bb62e465eb960e96518a2178a212f61 repaired both. It said "Z odds", which the kid level does not explain; since a4e50d70cae7659336fc52e36c2d1a719b25233a it says "Ideal chance of 1" (P3). Since f8f343ed0a0a03ec3f8ae6ec4f2dd0e401357d2d it marks rounded values with "≈" (F6).

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, the only version on arXiv on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 25, 26 (printed 19, 20), "Pauli operations" |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 PDF pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 210 (printed 198), appendix A.9 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 21 September 2020, 260 pages; PDF and printed page numbers agree | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 54, section 7.1.1, Fig. 7.3 |

All are teaching texts used for standard results; every formula is also proved above. No statement of the lesson depends on a date or on "best known".

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision f8f343ed0a0a03ec3f8ae6ec4f2dd0e401357d2d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pa-01b | X turns about the front-to-back line, Y about the left-to-right line, Z about the top-to-bottom line (kid) | PROVEN as a naming that matches the lab | P3; camera of the lab |
| pa-01c | A gate can turn both amplitudes by the same angle, a global phase; the arrow does not show it and no measurement of the qubit does (kid, student) | PROVEN | P2 |
| pa-02b | Y swaps up and down and flips an arrow to the front, X does not; Z leaves up and down (kid) | PROVEN | P3 |
| pa-03b | X leaves plus as it is, so it does not turn every state into its opposite (student) | PROVEN | X (1, 1) = (1, 1) |
| pa-08b | XY = iZ = -YX, YZ = iX = -ZY, ZX = iY = -XZ (engineer) | PROVEN | P1 |
| pa-10b | The averages of Y and Z after X are minus those before, the average of X stays (engineer) | PROVEN | P3 |
| pa-11b | Guess: plus, Y, H gives 1 every time | PROVEN; tested | Y (1, 1) = (-i, i); H then gives 0 for 0 and -i for 1 |
| pa-11c | In the readout "≈" stands before a rounded amplitude or coordinate, once per number; all others are exact | PROVEN; tested | All 72 settings read again on the page and compared with own numbers |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value.
