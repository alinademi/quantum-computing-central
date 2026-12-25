# mbqc: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/mbqc.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the theorems and all lab numbers held; one worked example did not show what it claimed. Four P2, all fixed: students could not follow the worked example (F1), a Guess whose answer stood in the text (F2), tests that did not see wrong lab texts (F3), an example that needed no adapting (F6). Two P3, fixed.

**Scope (curriculum):** compute from a suitable entangled cluster resource by adaptive single-qubit measurements and outcome-dependent byproduct interpretation.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| mb-01 | Measuring one site of a joined pair at angle α leaves X^m H RZ(−α) on the next, m equally likely (22, 28) | Theorem, up to phase | PROVEN | RZ(+α) or a Z byproduct in place of X fails. Sign and basis agree with the lab | P1 | none |
| mb-02 | Second angle (−1)^m β gives X^(m₂) Z^m H RZ(−β) H RZ(−α) (28) | Theorem, up to phase | PROVEN | All multiples of 45° and all four results | P2 | none |
| mb-03 | Input 0, angles 0° and 45°, first result 1: 1/2 without adapting, even after the record is used, 1 with −45°; given as an example that adapting is needed (22) | Example | FALSE | The state after the first step is plus for both results, so the X does nothing. With +45° the raw output is already right for second result 0, and one X makes it right for 1. The 1/2 came only from the Z of the record | Own numbers, P2 | F2, F6 |
| mb-04 | Adapting is essential for general angles; at Clifford angles a wrong sign is a known Pauli (22, 28) | Theorem | PROVEN | Among multiples of 45°, only multiples of 90° can be repaired by a Pauli | P3 | F1 (students were not told which angles) |
| mb-05 | A chain gives one-qubit gates; universal computing uses a 2D cluster (16, 22, 28) | Theorem | PROVEN (chain); SOURCE-VERIFIED (2D) | "Most entangled states are useful" would be wrong; the page did not say it | P4; Raussendorf and Briegel Fig. 2 | none |
| mb-06 | Byproducts need not be applied, only tracked (16, 22, 28) | Theorem | PROVEN | The raw output alone is wrong: fidelity 0 for plus, 0°, result 1 | P2 | F1 |
| mb-07 | CZ is CNOT with H on the target on both sides (30) | Theorem | PROVEN |  | Matrix product | none |
| mb-08 | A 0/1 measurement generally does not transfer the input (30) | Theorem | PROVEN | It leaves plus or minus on the next qubit, whatever the amplitudes | P1 | none |
| mb-09 | Lab rows and texts (34) | Gate simulation | PROVEN and tested | All 640 settings, own numbers | Lab | F3 |

arXiv abstract pages opened on 2026-12-25: v1 is the last version of Raussendorf and Briegel, v2 of the review; no erratum is noted there. Journal errata were not searched.

## Proofs

**P1.** CZ on (a|0⟩ + b|1⟩)|+⟩ gives a|0⟩|+⟩ + b|1⟩|−⟩. Projecting the first qubit on (|0⟩ ± e^(iα)|1⟩)/√2 leaves (a|+⟩ ± e^(−iα)b|−⟩)/√2, with squared length 1/2. For + this is H diag(1, e^(−iα)) applied to the input, and H RZ(−α) up to phase. For − it has an extra Z before H, which is X after H. Projecting on 0 or 1 instead leaves plus or minus, without a and b.

**P2.** Let J(α) = H RZ(−α). Then J(β)X = Z J(−β), since RZ(θ)X = X RZ(−θ) and HX = ZH. So J((−1)^m β) X^m J(α) = Z^m J(β) J(α), and the second result adds X^(m₂). Also J(β)Z = X J(β): a Z flips the next result. In the example (plus, 45°, 45°, first result 1) the qubit before the second measurement has the Bloch vector (0, y, z) with y² = z² = 1/2. The wrong sign turns it by 90° too much about z, to (±y, 0, z), so with the Z of the record the squared fidelity is (1 + z²)/2 = 3/4. The other choices of X and Z give 0, 1/2 or 3/4.

**P3.** With the wrong sign the leftover is RZ(±2β). It is a Pauli up to phase only if 2β is a multiple of 180°. So at multiples of 90° the nominal angle can always be used, and such measurements need not wait for earlier results.

**P4.** J(0)J(γ)J(β)J(α) = RZ(−γ) RX(−β) RZ(−α), as H RZ(θ) H = RX(θ). These are Euler angles for every one-qubit gate up to phase.

## Lab

All 640 settings and 3520 steps were read from the page in Chromium before and after the fixes and compared by script with own numbers (own Python, no lab code): the states up to phase, chances, the three fidelity rows, the Pauli record in the note and the "≈" marks. No difference. All Guess choices were clicked: only the right one is accepted. Every control works, takes keyboard focus and is at least 24 px high; the two controls for the second angle show only with two edges. The page check at four widths in light and dark found 0 problems, no console errors.

Planted changes by script: 167; before the fixes 76 were not seen. The lab now has 175, and 17 are not seen. They swap the two states inside a fidelity, drop a rounding that has no effect at these angles, weaken the test for multiples of 90° in ways that no menu angle meets, or touch the search for the right Guess index. Run again over these 640 settings and 21120 draws, none changed a text, number or draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `mbqc.mdx:22` | "An equatorial angled basis" and "its rotated state" gave students neither the basis nor the output, "fidelity" was not explained, and "non-Clifford angles" was not said in degrees. The example could not be followed | 6703a800dc534089b5bfe46afbc7e0fd9314cc24, 2c36a383a991e28f99924373a663ff7b0e335fe6 |
| F2 | P2 | `mbqc.ts:37` | The text gave the Guess answer −45°. New Guess: plus, 0°, result 1, byproduct ignored: fidelity 0 | 6703a800dc534089b5bfe46afbc7e0fd9314cc24 |
| F3 | P2 | `mbqc.test.ts` | 76 of 167 planted changes were not seen, among them wrong notes, labels and angles | 6703a800dc534089b5bfe46afbc7e0fd9314cc24 |
| F4 | P3 | `mbqc.mdx:28` | No limit on "suitable" resources: 1D cluster, GHZ and W states are not enough. No rule for longer chains. Link to the exact figure | 6703a800dc534089b5bfe46afbc7e0fd9314cc24, ca09aca0b6509b7151d23cebd4925767256f7afc |
| F5 | P3 | `mbqc.mdx:16` | "Two-dimensional pattern" and "logical states" at kid level | 6703a800dc534089b5bfe46afbc7e0fd9314cc24 |
| F6 | P2 | `mbqc.mdx:22` | mb-03: the example did not show that the second angle must be adapted. New example with plus, 45°, 45° | 497aca66f2f85111db44846a9ecf89a6260d737b |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| raussendorf-2001-oneway | https://arxiv.org/pdf/quant-ph/0010033v1 | v1, 7 October 2000, 4 pages | `1e6915de7930c9471fb812c3eeb0b94fe13bdc8f27ca0447064f55e87fee839c` | PDF p. 2: wire, rotations, CNOT with Fig. 2; p. 3: angles adjusted to earlier results |
| briegel-2009-mbqc | https://arxiv.org/pdf/0910.1116v2 | v2, 9 October 2009, 20 pages | `3daf7e0902712bea0b41fffcd93785facc003ca1a6159e026eca72b609a0b58f` | PDF pp. 3 and 4: graph and cluster states, same output for all results; pp. 9 and 10, "Entanglement as a resource for computational power": 1D cluster, GHZ and W states are not universal state preparators |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | file of 239 pages | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Section 20.6, PDF pp. 190 to 192, printed pp. 178 to 180 |

## Not checked

- A full proof that the 2D cluster is universal; the source is cited.
- States that are useful in weaker senses, for example with classical output only; the page says "in this sense".
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 497aca66f2f85111db44846a9ecf89a6260d737b

| ID | New claim | Status | Evidence |
|---|---|---|---|
| mb-01b | Student: basis (|0⟩ ± e^(iα)|1⟩)/√2; the next qubit carries RZ(−α), then H, and X if m = 1 | PROVEN; tested | P1 |
| mb-04b | For multiples of 90° no feed-forward is needed; these measurements can all be done at once | PROVEN; tested | P3 |
| mb-05b | Four steps with α, β, γ, 0 give RZ(−γ) RX(−β) RZ(−α) | PROVEN; tested | P4 |
| mb-10 | 1D cluster, GHZ and W states cannot prepare every output state this way | SOURCE-VERIFIED | Briegel et al., PDF p. 10 |
| mb-11 | In a longer chain X reverses the next angle and Z flips the next result | PROVEN; tested | P2 |
| mb-12 | Guess: plus, 0°, result 1, byproduct ignored: fidelity 0 | PROVEN; tested | P2: X|0⟩ = |1⟩ |
| mb-03b | Student: input plus, 45° and 45°, first result 1: with +45° the record gives 3/4 for both second results and no other X or Z gives more; with −45° it is 1 | PROVEN; tested | P2; I, X, Z, XZ on the raw output give 0, 1/2, 3/4, 3/4 for second result 0 and 1/2, 0, 3/4, 3/4 for 1. The lab shows 0.75 and 1 |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all 640 settings of the lab, and the new example for both second results.
