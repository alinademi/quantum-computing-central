# hadamard: adversarial audit (#657)

[Issue #657](https://github.com/alinademi/quantum-computing-central/issues/657). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/hadamard.mdx` at that commit. Earlier audit: [batch-05](../batch-05.md) (part D), read only after the attack below.

**Verdict:** every formula and every lab number held. Four P2 findings, all fixed: "a qubit does not point anywhere in space" is false for an electron spin (F1), the Guess reason named no control exactly (F2), and the flat drawing used the names of two questions of the lesson on bases the other way (F4). The text also gave the answer of the Guess (F5).

**Scope (curriculum):** use H to turn 0 into plus and back, exchanging the Z and X bases. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ha-01 | H turns 0 into plus, 1 into minus, and back (2, 3, 20, 30, 32, 48) | Theorem | PROVEN, SOURCE-VERIFIED | Signs of the second row and column | P1; Watrous PDF pp. 26, 27 (printed 20, 21); de Wolf PDF p. 21 (printed 9) | none |
| ha-02 | A Z measurement after H has the odds of an X measurement before it (3, 34, 50 to 54) | Theorem, any pure state | PROVEN | Uneven complex states, both results. The state after the measurement is not the same: only the odds are claimed | P2 | F3 |
| ha-03 | One H on 0 and a measurement: 0 and 1 with equal chance; two H and no measurement: always 0; two independent fair coin flips do not do this (6, 32, 46) | Example | PROVEN, SOURCE-VERIFIED | A second flip that reuses the first random bit can undo it; "independent" excludes that | P1; de Wolf PDF p. 21 (printed 9) has the equal chances after one H and H on plus giving 0; the comparison with coin flips is proved here only | none |
| ha-04 | The amplitudes: sum and difference over sqrt 2; numbers 1.41, 0.71, (1/sqrt 2 + 1/sqrt 2)/sqrt 2 = 1 (28 to 32, 46) | Theorem | PROVEN | Rounded numbers are marked "about" | P1 | none |
| ha-05 | H = plus 0-bra + minus 1-bra = (X+Z)/sqrt 2, H = H^dagger, H^2 = I, contributions +1/2 and -1/2 cancel (40 to 46) | Theorem | PROVEN | Exact integers with the factor sqrt 2 taken out | P1 | none |
| ha-06 | HZH = X, HXH = Z, HYH = -Y (48) | Theorem | PROVEN | Sign of Y | P1 | none |
| ha-07 | (x, y, z) goes to (z, -y, x), a half turn about the axis between x and z; on the flat circle a mirror (20, 56) | Theorem | PROVEN | Is it a mirror in space? No, a mirror would keep y; the page says "in this flat circle" | P3 | F3: no reason was given |
| ha-08 | H is the half-turn rotation -i(X+Z)/sqrt 2 times i (56) | Theorem | PROVEN | Sign: i times -i is 1 | P3 | none |
| ha-09 | Plus and minus differ only in relative phase; Z gives 50/50 for both; H then Z tells them apart (54) | Example | PROVEN, SOURCE-VERIFIED | - | P1; Watrous PDF p. 27 (printed 21) | none |
| ha-10 | "A qubit does not point anywhere in space" (22) | Physical statement | FALSE as written | The qubit of an electron spin in the state "up along n" points along n: with the axes of the drawing equal to the axes of the room, the arrow is that direction | P4 | F1 |
| ha-11 | Lab: 360 angles, four piles, readout; Guess: from halfway between 0 and minus to halfway between plus and 1 | Gate simulation, samples | PROVEN; tested | See Lab | Lab | F2, F3, F5 |

## Proofs

**P1.** Let M = [[1, 1], [1, -1]], H = M/sqrt 2. M (1, 0) = (1, 1) and M (0, 1) = (1, -1). M M = 2I, M = M^dagger, M = X + Z. M Z M = 2X, M X M = 2Z, M Y M = -2Y, all by direct product. Row 2 of H on (1, 1)/sqrt 2 is 1/2 - 1/2 = 0.

**P2.** <0|H = (1, 1)/sqrt 2 = <+| and <1|H = (1, -1)/sqrt 2 = <-|, so the amplitudes, and with them the chances, are equal for each state. After an ideal Z measurement with result 0 or 1 the state is 0 or 1, and H turns it into plus or minus, which is what an ideal X measurement leaves.

**P3.** x, y, z are the averages of X, Y, Z. After H the average of M is that of HMH before, so x becomes z, y becomes -y, z becomes x. With n = (1, 0, 1)/sqrt 2 a half turn sends v to 2(n.v)n - v = (x+z, 0, x+z) - (x, y, z) = (z, -y, x). With y = 0 this is (x, z) to (z, x), the mirror across the line x = z. (n.sigma)^2 = I gives e^(-i pi n.sigma/2) = -i n.sigma = -i(X+Z)/sqrt 2, and i times this is H.

**P4.** For a spin 1/2 the operators of spin along the axes of the room are X/2, Y/2, Z/2 (units with hbar = 1). The average spin is (x, y, z)/2, a direction in space. For other qubits, such as two levels of an atom, the arrow is no direction in space. So the statement is true for some qubits only.

## Lab

All 360 slider values were set in Chromium on the old page and on the new build: every percent and word of the odds, the sum of each pile, the certain piles and the mirror sentence agree with a separate script. The four preset buttons set 0, 90, 180 and -90. The start screen shows the piles for 0, so it does not answer or rule out a choice of the Guess. The page was opened again: the start screen shows none of the choices as the answer, each choice gave the right verdict, and the settings named in the reason show the answer.

The change-by-change script made 164 changes. Not seen at the end: 39. They were run again over all 360 angles, with 100 copies at each of the draws 0, 1/2 and 1 − 2^-53, counts 0, 1, 2, 99 and 100, and 606 box sizes (width 20 to 120, height 60 to 180): none of them changed a text, a number, a count, a grid or the Guess there. They are guards against input the page cannot give, and special cases where the general formula gives the same. Five more changed only the grid of dots; 486a8b7cbce5d48dec8fa71649bfd9fd33e7ffc8 closes them, each tried again by hand. One change makes the loop of the grid endless, so its test run never ends. The page was built and opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%: no console error, no overflow, no axe finding.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `hadamard.mdx:22` | ha-10 | 8179e1e46ff824768f8d042f8cb72466e80180a0 |
| F2 | P2 | `src/lib/sims/hadamard.ts:165` | The Guess reason said "to see the piles" and not which of the four | 2f2c9a8609d89b5b698a221a877d62dc7d8f794c |
| F3 | P3 | `hadamard.mdx:20, 54, 56`, `hadamard.ts:129`, `HadamardMirror.astro:185` | The kid level did not say which question the lab calls Z and which X; no reason for the Bloch rule; the state after "measuring in X" this way; rounded percents without "about"; a hyphen for a minus sign | 8179e1e46ff824768f8d042f8cb72466e80180a0, 19063040802e6ef6896da5d5a4a5dc7c4cce81ca, 2f2c9a8609d89b5b698a221a877d62dc7d8f794c |
| F4 | P2 | `hadamard.mdx:18, 22` | "Left or right?" is the X question here, but the Y question in the lesson on bases, and the Pauli lesson draws plus in front. No word said that this drawing is another view | a4e50d70cae7659336fc52e36c2d1a719b25233a |
| F5 | P2 | `hadamard.ts` | The student and engineer texts say that H turns plus into 0, which was the answer of the Guess | 5cea6a29777dd11b7bf90ee6e0029bc1131f7587 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, the only version on arXiv on 2026-12-25 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 26, 27 (printed 20, 21), "Hadamard operation" |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 PDF pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | PDF p. 21 (printed 9), section 1.4 |

All are teaching texts used for standard results; every formula is also proved above. No statement of the lesson depends on a date or on "best known".

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision a166137737eaa65b3aedc0e1de0160c0478f6878

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ha-12 | This flat drawing looks at the arrow from the side; on the whole ball plus is in front and minus at the back (kid) | PROVEN | The circle is the slice y = 0 with x to the right; the ball of the other lessons has x to the front, y to the right, z up |
| ha-10b | The arrow need not be a direction in the space around you (kid) | PROVEN | P4 |
| ha-02b | An ideal Z measurement leaves 0 or 1; one more H gives plus or minus, the state an ideal X measurement leaves (engineer) | PROVEN | P2 |
| ha-07b | H sends (x, y, z) to (z, -y, x) because x, y, z are the averages of X, Y, Z and HXH = Z, HYH = -Y, HZH = X (engineer) | PROVEN | P3 |
| ha-11b | "about" stands before each rounded percent and not before a whole one: at whole degrees only multiples of 30 give whole percents | PROVEN; tested | (1 + sin t)/2 or (1 + cos t)/2 is rational at a rational angle only if the sine or cosine is 0, 1/2 or 1 in size (Niven); checked at all 360 angles |
| ha-11c | Guess: H sends the arrow halfway between 0 and minus to halfway between plus and 1 | PROVEN; tested | (cos 22.5°, -sin 22.5°) goes to (sin 22.5°, cos 22.5°), the angle 135° |

## Independent review, 2026-12-25, revision 41c0e0cfff46efe031c59fe388ec208bff5c9786

PASS. The review is the `Review:` line for this revision on [#657](https://github.com/alinademi/quantum-computing-central/issues/657). The review worked out all settings of the lab again with separate code and found no wrong value. It found that the source of ha-03 holds only a part of the claim; the row now says which part.
