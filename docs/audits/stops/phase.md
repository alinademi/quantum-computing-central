# phase: adversarial audit (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited 2026-12-25 at commit fb602b5c64f8c64357ad7214307aceb597b4561d. Line numbers in the first table refer to `src/content/stops/phase.mdx` at that commit. Earlier audits: [batch-03](../batch-03.md), [phase-591](phase-591.md), [phase-595](phase-595.md), read only after the attack below.

**Verdict:** the formulas held. Two P2 findings, both fixed: a step that gave 1.42 for an amplitude (F1) and a Guess question without a needed condition (F2).

**Scope (curriculum):** tell global phase (no effect) from relative phase (changes results in other bases). Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ph-01 | Phase is the angle of a nonzero amplitude; relative phase is undefined if one amplitude is 0 (3, 31, 53) | Definition | PROVEN consistent | Amplitude 0 | P1 | F4: the difference of angles is only fixed up to 2 pi |
| ph-02 | Turning every amplitude by the same angle changes nothing you can measure, now or after gates, also for POVMs (2, 3, 21, 33, 45) | Theorem; the whole system is turned | PROVEN, SOURCE-VERIFIED | Tried to see it with a controlled gate: that turns only the part with control 1, so it is not global. The page says so at the end | P1; Watrous PDF pp. 91, 92; Aaronson pp. 23, 24 | none |
| ph-03 | The chance of a result is the squared size of its amplitude; a longer arrow is more likely (17, 31) | Born rule | postulate | none broke | - | none |
| ph-04 | Plus and minus both give 50/50; after a Hadamard gate plus gives 0 and minus gives 1, always (6, 23, 35, 59) | Example, ideal gate | PROVEN | H signs swapped: no | P2 | none |
| ph-05 | "A second Hadamard gate adds the two to make the amplitude for 0" (23, 35) | Worked step | FALSE as written | 0.71 + 0.71 = 1.42, and its square is about 2, not a chance. The factor 1/sqrt 2 was dropped | P2 | F1 |
| ph-06 | Changing the relative phase turns the point around the z axis; global phase does not move it (37, 53) | Theorem | PROVEN | Sense of the turn: phi grows from plus to plus i, as drawn | [bloch](bloch.md), P2 | none |
| ph-07 | Any state is e^(i g)(cos(t/2) 0 + e^(i phi) sin(t/2) 1) (45 to 51) | Theorem | PROVEN | a = 0 and b = 0 | [bloch](bloch.md), P1 | none |
| ph-08 | H, P(phi), H on 0: chance of 0 is cos^2(phi/2) (53 to 57) | Theorem | PROVEN | phi against phi/2, sign; 2,000 random angles | P2 | none |
| ph-09 | The X-basis test sees only cos phi; the Y basis gives (1 + sin phi)/2 and separates phi from -phi when sin phi is not 0, not always in one shot (59) | Theorem, equal sizes | PROVEN | phi = 0 and 180: equal, as stated | P3 | none |
| ph-10 | R_z(phi) = e^(-i phi/2) P(phi); a control turns this phase into a relative one (61) | Theorem | PROVEN | Checked that controlled R_z and controlled P differ | P4 | none |
| ph-11 | Lab text and numbers (65 to 73) | Gate simulation, samples | PROVEN; tested | See Lab | Lab | F3, F4 |
| ph-12 | Guess: "With relative phase 180 degrees", Hadamard then measure always gives 1 | Example | FALSE as asked | Sizes 0.6 and 0.8 with relative phase 180 degrees give 1 with chance 0.98 only | P2 | F2 |

## Proofs

**P1.** <e^(i g) v| E |e^(i g) v> = e^(-i g) e^(i g) <v|E|v> for every effect E, and U e^(i g) v = e^(i g) U v because U is linear. With b/a = r e^(i phi), r > 0, turning both amplitudes leaves phi. If a or b is 0 there is no such phi.

**P2.** <0|H v> = (a + b)/sqrt 2 and <1|H v> = (a - b)/sqrt 2. So P(0) = 1/2 + abs(a) abs(b) cos phi. With both sizes 1/sqrt 2 this is (1 + cos phi)/2 = cos^2(phi/2): 1 at phi = 0 and 0 at phi = pi. In numbers: 0.71 x (0.71 + 0.71) is 1.0082, about 1; the exact value is 1. With sizes 0.6 and 0.8 and phi = pi: P(1) = 1/2 + 0.48 = 0.98.

**P3.** <+i|v> = (1 - i e^(i phi))/2, squared size (2 + 2 sin phi)/4 = (1 + sin phi)/2. At 90 degrees it is 1 and at 270 degrees 0, so this measurement tells the two apart every time. For phi and -phi the chances differ by sin phi.

**P4.** diag(e^(-i phi/2), e^(i phi/2)) = e^(-i phi/2) diag(1, e^(i phi)). Under a control the factor sits only on the part with control 1, so it is diag(1, e^(-i phi/2)) on the control qubit.

## Lab

325 pairs of slider values were set in Chromium, on the old page and again on the new build: both angles, both sizes, the ket and all four counts were compared with values from the check script. The global phase moved no dot at any setting. The relative phase moved only the second batch.

Planted errors: 25 by hand on the old tests, 1 not seen (the Y basis sentence of the readout). The change-by-change script made 107 changes; 21 were not seen at first. One gave a wrong number: 1 + p in place of 1 - p for the chance of 1 in the slider model. The page shows only the chance of 0 from that function, and the Guess uses the chance of 1 at 180 degrees. Now both chances are checked at every whole degree against the closed form and against the gate simulation. In the final run of the script (now also index, function call, order of two arguments) 19 of 136 changes are not seen. One that could show was closed in f5bc3bff07e6314181277ddbf76f6f2ae3c90604: a percent with a long decimal part, such as 93.301% at 30 degrees. The last 19 cannot change a number: one swap in a product; two special cases where the general formula gives the same; fifteen in the size of the dot grid (tests keep all dots inside the box); and the Guess key fixed to the right value.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `phase.mdx:35`, also 23 | The step "adds the two" gives 1.42 for an amplitude | 7b32582275c98370db745ed59e25953afec26c83 (student), c1bec759c7c669569f3b77b085819bd161fda1ef (kid) |
| F2 | P2 | `src/lib/sims/phase.ts:131` | The Guess left out that the two sizes are equal (ph-12) | 755df3ee435256fa0e12710f97ff352069642c67 |
| F3 | P3 | `src/lib/sims/phase.test.ts` | See Lab | 54da0f107c3528cc60048a1576d184d1d4c9229a |
| F4 | P3 | `phase.mdx:21, 53`, `phase.ts:126` | "together" is now "by the same angle"; phi up to whole turns; "Y-basis" in the readout of a page that comes before that lesson | c1bec759c7c669569f3b77b085819bd161fda1ef |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for both. Copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 91, 92, "Irrelevance of global phases" |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 21 September 2020, 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF pp. 23, 24, section 3.3.1 |

## Not checked

- Native screen readers (#587).

## Changed claims, 2026-12-25, revision 54da0f107c3528cc60048a1576d184d1d4c9229a

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ph-05b | The new amplitude for 0 is about 0.71 (1/sqrt 2) times the sum: about 1 for plus, 0 for minus (35); the kid level says the sum is shrunk a little (23) | PROVEN | P2 |
| ph-12b | Two amplitudes of the same size, relative phase 180 degrees, Hadamard gate, then measure: always 1 | PROVEN | P2 |
| ph-01b | phi = arg b - arg a, up to whole turns of 2 pi (53) | PROVEN | P1: arg is fixed only up to 2 pi |
| ph-09b | A measurement that asks plus i or minus i tells 90 from 270 degrees every time (readout) | PROVEN; tested | P3 |

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 583e0a56619e439bed191808134a7dfd3283bd0c.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | Scope says "changes results in other bases". The kid and student levels never said that a Hadamard gate and then a measurement is a measurement in another basis. "Always" and "never" stood there without "ideal". |
| P2 | Engineer level: after the text on the second H, "this state" in the Y basis could be read as the state after that gate. For φ = 90° the state before it gives +i always, the state after it never. "Rank-one projective" and "effects" had no meaning. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ph-04b | A Hadamard gate, then the usual measurement, measures in the basis plus, minus (kid: another basis; student) | PROVEN | ⟨0\|H = ⟨+\| and ⟨1\|H = ⟨-\| |
| ph-09c | Before the second H, the state gives +i in the Y basis with probability (1 + sin φ)/2 (engineer) | PROVEN | \|(1 - i e^(iφ))/2\|² = (2 + 2 sin φ)/4. After the second H the state is a phase times (cos φ/2, -i sin φ/2), which gives (1 - sin φ)/2 |

Read once more. Fixed in 6424cf088b7d5ca00232d3c88b41edfb55cce1cc.

| Severity | Old text | Status | Why |
|---|---|---|---|
| P3 | "no gate U removes the factor" | FALSE as written | The gate U = e^(-iγ)I gives back the vector without the factor. The state is the same all along. |
| P3 | Kid: "A gate first, then the measurement: that is a way to measure in another basis" | FALSE as written | A Z gate first changes no odds of 0 and 1, so the measurement still asks 0 or 1. Fixed in 8c0fa567c609776d69e0084fe08da3d7ab55406a. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ph-02b | The factor passes through every gate unchanged: U e^(iγ)\|ψ⟩ = e^(iγ) U\|ψ⟩ (engineer) | PROVEN | U is linear |
| ph-04c | The right gate first, then the measurement, is a way to measure in another basis (kid) | PROVEN | for a basis a, b take U with U a = 0 and U b = 1; H is this gate for plus, minus |

The cited page of every source row above was opened again on 2026-12-25. No row needed a correction.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The lab output at all 361 × 361 slider settings was computed again with separate formulas, with no mismatch. Errors were planted in the lab code to see if its tests fail.

## Changed claims, 2026-12-25, revision d3c84e8c4c86012181602c000bddc565f3d7fa9b

P3 of the review of #649, fixed in this commit (#655): the kid level used "basis" and did not say what it is.

| ID | New text | Status | Evidence |
|---|---|---|---|
| ph-04d | The right gate first, then the measurement, is a way to measure in another basis, which means another pair of answers (kid) | PROVEN | As ph-04c. A basis of one qubit is a pair of perpendicular states, and a measurement in it has one answer for each of the two |
