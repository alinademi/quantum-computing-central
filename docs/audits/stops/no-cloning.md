# no-cloning: adversarial audit

Ticket [#653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited commit `8408b96ce9343b4fce96b9fb42055488754c00fa`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 04](../batch-04.md), proofs NC1 to NC5. It was read only after the attack and the lab run below.

L = `src/content/stops/no-cloning.mdx`, S = `src/lib/sims/no-cloning.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| nc-01 | No single machine copies every unknown pure qubit state (L2, L3, L6, L16, L22, L28, L40) | Theorem; deterministic, exact, finite dimension ≥ 2 | PROVEN | Allowed a blank, workspace, any output phase and any channel; still impossible | Proofs 1, 2; Watrous PDF pp. 93 and 94 (87 and 88) |
| nc-02 | A known set that one measurement tells apart perfectly can be copied; a known state can be made twice (L3, L6, L22, L34, L44) | Theorem | PROVEN | Tried \|0⟩ with \|+⟩: fails, as the text says | Measure, then prepare; Proof 2 |
| nc-03 | H on 0 gives equal amplitudes; the 0/1 copier gives 00 or 11, never 01 or 10; two true copies give all four (L18, L30) | Example | PROVEN | Redone by hand | Proof 1 |
| nc-04 | One reading gives 0 or 1, not the amplitudes (L20) | Born rule (postulate) | PROVEN from it | None found | Direct |
| nc-05 | CNOT copies 0 and 1; \|+⟩ gives (\|00⟩+\|11⟩)/√2, not 0.5 each (L30) | Example | PROVEN | By hand | Proof 1 |
| nc-06 | Every gate fails somewhere because copies need products and a gate gives sums (L32) | Theorem and reason | PROVEN; the reason had a gap | The +/− copier gives the right products for \|+⟩, so "sums, not products" alone does not show a failure | Proof 1; F3 |
| nc-07 | No many copies to measure amplitudes; no perfect certain copies of BB84 qubits; other attacks are not ruled out (L34, L51) | Consequence | PROVEN | BB84 has the pair \|0⟩, \|+⟩ with overlap 1/√2 | Proof 2 |
| nc-08 | Linearity: α\|00⟩+β\|11⟩ is the same ray as the copies only if αβ = 0, also with other output phases (L42) | Theorem | PROVEN | 4,000 random complex inputs, no counterexample | Proof 1 |
| nc-09 | Inner products: \|x\| = \|x\|², so 0 or 1; workspace and channels do not help; pairwise orthogonal is needed (L44) | Theorem; same fixed blank and workspace | PROVEN | Tried workspace overlap 0 and 1, x = 0 and 1 | Proof 2 |
| nc-10 | A known linearly independent set can be cloned exactly with a success signal and possible failure (L44) | Reported theorem | SOURCE-VERIFIED, and proved for two states | Efficiency 1/(1+c) works for a pair; a little more fails | Duan and Guo, Theorem 1, PDF p. 3: "secretly chosen from the set", "if and only if" linearly independent |
| nc-11 | Approximate copies are possible (L44) | Existence | PROVEN | The 0/1 copier at 1° has squared overlap above 0.999 | Proof 4; Watrous PDF p. 94 (88) |
| nc-12 | A cloner would allow: learning a state from one copy, telling non-orthogonal states apart, signals (L48 to L50) | Consequences | PROVEN; L50 did not name the shared pair | Without the pair the sentence has no meaning | Proof 3; F1 |
| nc-13 | Squared overlap (a³+b³)²: 1/2 for \|+⟩, 0 for \|−⟩ (L53) | Formula; real a, b | PROVEN | For complex inputs it is \|a*\|a\|²+b*\|b\|²\|²; the page names real amplitudes | Proof 4 |
| nc-14 | Lab, Guess "No" (L57 to L60, S) | Exact simulation and samples | PROVEN; small counts were shown as 0 | See Lab | Lab; F4 |

## Proofs

1. CNOT sends (α, 0, β, 0) to (α, 0, 0, β). Two copies are (α², αβ, αβ, β²). If a gate copies 0 and 1, even with phases p and q, it gives pα\|00⟩ + qβ\|11⟩. The middle entries are 0, so it is a multiple of the copies only if αβ = 0. For \|+⟩ all four entries of the copies are 1/2. Fixed workspace states on the two outputs do not add a \|01⟩ or \|10⟩ part.
2. Let U send \|φ⟩ and \|ψ⟩, each with the same fixed blank and workspace, to \|φφ⟩\|g⟩ and \|ψψ⟩\|h⟩ up to phase. U keeps inner products, so \|x\| = \|x\|²\|⟨g\|h⟩\| ≤ \|x\|². So \|x\| is 0 or at least 1, which means 0 or 1. A channel is U on a larger space with the environment left out; a pure output on the two copies leaves the environment in a product with them. \|x\| = 1 is the same ray. For orthogonal states, measure in a basis that holds them and prepare two.
3. (\|00⟩+\|11⟩)/√2 = (\|++⟩+\|−−⟩)/√2. If Alice measures Z, Bob's half is \|0⟩ or \|1⟩, and two copies give equal Z results. If she measures X, it is \|+⟩ or \|−⟩, and two copies give different Z results with chance 1/4 + 1/4 = 1/2. After m pairs, "X if any difference" is wrong with chance 2^−m. Perfect discrimination of a non-orthogonal pair, then making two, would break Proof 2.
4. ⟨ψψ\|out⟩ = a²·a + b²·b for real a, b. At a = b = 1/√2 the square is 1/2, at b = −a it is 0. At 1° a = cos 0.5°, and (a³+b³)² > 0.999.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git: no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | arXiv:2507.11536v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 93 to 95, theorem, proof and remarks; reader link `#page=93` |
| duan-1998-probabilistic-cloning | https://arxiv.org/pdf/quant-ph/9804064v1 | quant-ph/9804064v1, the only version listed | `dc0d22cbc6973302d470e1fcc50457b6ffbb7f80b6dc16877838343cf1676f92` | PDF pp. 2 to 6, Theorem 1 on p. 3 |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. No page was wrong; printed pages were added.

## Lab

A script with its own closed forms ran all 361 angles with both machines and both checks: amplitudes, squared overlap and odds agree within 2e-15. In Chromium 13 angles from −180° to 180° with both machines and both checks (52 settings) gave the right table, full piles of 200, and no console error. Both Guess choices gave the right verdict. The inputs are sliders, buttons and radios, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, conjugate call, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file. At first 59 of 215 changes passed; now 41 of 237. Left: ties and float dust that change no shown value, the order of two factors, the fallback in `shot` that never runs because `draw` skips a chance of 0, and three calls that matter only for complex amplitudes, which the page cannot reach. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. One did change the picture: which of two equally big dot grids is used. A test now holds it (3519382361e2fa9df8cbfc42984bfadd6b398789). Of the rest: none changes a number, a text, a verdict, the picture or a draw.

## Findings

- F1, P2, L50: the signal argument spoke of Bob's "conditional pure state" but named no shared pair. Fixed in 836c3ed383dd3d9bfc3844b3ecf5ba54055fe51c.
- F2, P2, L16 to L22: the kid level did not say what the theorem rules out (Scope). Fixed in the same commit.
- F3, P2, L32: the student reason did not show a failure (nc-06). Fixed in the same commit.
- F4, P3, S: an expected count such as 0.0076 was shown as 0, also where the count can be more than 0, and "about 1 times". Fixed in f5529e686a0bd69d390a49efd0efbf985c5d9075.
- F5, P2, L kid: "No machine can copy" left out "perfectly", and the reason covered one machine, not every machine that copies 0 and 1. Fixed in 39af5682e23ba19d21a4f49e5122efa366f9b217.
- F6, P2, S: the starting lab showed the answer to the Guess. Fixed in b6df91050d47426fbee7564df37767b2a553c7f6.
- F7, P3, S: an input close to 0 or 1 read "1.000\|0⟩ + 0.009\|1⟩", a 1 next to something more. It now reads 0.99996. Fixed in a68151543e1fd1da20e239ac5bdf11ca902c0b9d.

The strongest attack that failed: a machine with workspace whose end states depend on the input (Proof 2).

## Not checked

- Screen reader (#587). Other browsers than Chromium.
- Wootters and Zurek 1982, named in the curriculum row, was not opened: the publisher's site was off limits here. The lesson credits nobody for the theorem and does not link the paper.

## Changed claims, 2026-12-25, revision a68151543e1fd1da20e239ac5bdf11ca902c0b9d

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| nc-15 | Kid: nobody can turn one unknown qubit into many perfect copies and read them all to learn its amplitudes | PROVEN | Proof 2: already two copies are impossible |
| nc-16 | Student: the fixed numbers of a gate can fit some inputs, never all; a gate that copies 0 and 1 gives \|+⟩ no \|01⟩ or \|10⟩ part, and two copies need both | PROVEN | Proof 1 |
| nc-17 | Engineer: with the shared pair (\|00⟩+\|11⟩)/√2 and a perfect cloner, Alice's basis choice would show in Bob's results over many pairs | PROVEN | Proof 3 |
| nc-18 | Lab: a real count below 0.05 reads "<0.1" | PROVEN | Test failed before the fix; sin²(0.5°) × 100 = 0.0076 |
| nc-19 | Kid: a machine that copies 0 and 1 treats the 0 part and the 1 part each on its own, so no 01 or 10 appears for + | PROVEN | Proof 1 (linearity) |
| nc-20 | Guess: the +/− copier copies + exactly, and reading both gives each string with chance 1/4 | PROVEN | \|+⟩\|+⟩ has four amplitudes 1/2 |

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The lab output was checked at all 361 angles for both copiers.
