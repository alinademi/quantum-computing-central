# zx-calculus: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/zx-calculus.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the rules on the page held. Six P2, all fixed: rounding noise shown as if it were a real difference (F1), menu names "Green" and "Red" for dots drawn in other colors (F2), the result of a rewrite not said in text (F3), three rules only named (F4), boundary conditions missing for engineers and thin for students (F5), a Guess whose answer stood in the text plus weak tests (F6). Three P3, fixed.

**Scope (curriculum):** represent linear maps as spider diagrams and simplify them under valid rewrite conditions, including scalar and boundary conventions.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| zx-01 | Z spider: |0…0⟩⟨0…0| + e^(iα)|1…1⟩⟨1…1|; X spider the same with plus and minus (29) | Definition, unnormalized | SOURCE-VERIFIED | Same convention as the review | van de Wetering section 3.1, PDF p. 9 | none |
| zx-02 | Same-type spiders joined by at least one ordinary wire fuse; angles add modulo 360° (23, 29) | Theorem | PROVEN | One and two joining wires. Fails with no wire, with an H on the wire, and for different types: the page excludes these | P1 | none |
| zx-03 | H on every leg changes the type (23, 29) | Theorem, no scalar | PROVEN | Up to 3 legs on each side, all multiples of 45° | P2 | none |
| zx-04 | Z copy joined to X merge is CNOT/√2 (23, 29) | Theorem | PROVEN | Exact scalar; swapping the types reverses control and target | P3 | none |
| zx-05 | Phases on the control fuse through CNOT (23, 29) | Theorem | PROVEN | A phase on the target does not pass | P3 | none |
| zx-06 | "Other standard rules": π copy, bialgebra, Hopf (29) | Named only | PROVEN; the page did not state them | Learner check: names without content | P4 | F4 |
| zx-07 | Moving dots without changing connections is fine (6) | Theorem; the order of open ends is kept | PROVEN | Swapping two open ends changes the map: CNOT with its outputs swapped is not CNOT | P5 | F5 |
| zx-08 | Scalars must be kept for chances (17, 23, 29) | Convention | PROVEN | CNOT/√2 gives total chance 1/2 | P3 | none |
| zx-09 | Source for fusion: "Theorem 7.10" (29) | Citation | FALSE (P3) | 7.10 is the rule without phases; with phases it is 7.11 | Coecke and Duncan PDF p. 51 | F7 |
| zx-10 | Lab: "Maximum matrix entry difference" with values such as 2.220446e-16 (33) | Numerical check | FALSE as shown (P2) | The two maps are equal; the shown number is rounding noise of the computer. One setting printed 0.000000e+0 | Lab | F1 |
| zx-11 | Lab: fused angle of 180° and 180° drawn as 360° (33) | Display | PROVEN; the text says modulo 360° | 360° is the same map as 0° | Lab | F3 |

arXiv abstract pages opened on 2026-12-25: v3 is the last version of Coecke and Duncan, v1 of the review and of the extraction paper; no erratum is noted there. Journal errata were not searched. The page makes no claim about completeness of the rules.

## Proofs

Write Z(m,n,α) for the Z spider with m inputs and n outputs.

**P1.** A joining wire sums over a shared basis label. The first spider forces the label to equal its own index, the second to its own. So both indices agree and the phases e^(iα) and e^(iβ) multiply. More wires repeat the same condition. For X, use the basis plus and minus.

**P2.** H swaps the bases 0, 1 and plus, minus, and H² = I.

**P3.** The X merge has entries (1 + (−1)^(i+j+k))/(2√2): 1/√2 if i = j XOR k, else 0. Joined to a copy of the control it maps |a, b⟩ to |a, a XOR b⟩/√2. The phase depends only on a, which both parts keep.

**P4.** π rule: X on every output turns |0…0⟩⟨0…0| + e^(iα)|1…1⟩⟨1…1| into |1…1⟩⟨0…0| + e^(iα)|0…0⟩⟨1…1|. This is e^(iα) times (|0…0⟩⟨1…1| + e^(−iα)|1…1⟩⟨0…0|), the spider at −α after X on every input. Bialgebra: the left side sends |a, b⟩ to |c, c⟩/√2 with c = a XOR b; the right side without the factor gives |c, c⟩/2. So the factor is √2. Hopf: merging the two copies of a gives a XOR a = 0 with factor 1/√2, the map (1/√2)|0⟩(⟨0| + ⟨1|). X(0,1)Z(1,0) is √2|0⟩(⟨0| + ⟨1|). So the factor is 1/2.

**P5.** (⟨00| + ⟨11|) ⊗ I applied to I ⊗ (|00⟩ + |11⟩) is I: a bent wire can be pulled straight. The map of a diagram is a sum over labels of joined legs, which knows no positions, only the order of the open ends.

All of these were also checked with exact arithmetic for all multiples of 45°, and the scalars again in the unit tests with matrices written out from the definition.

## Lab

All 80 settings (5 rules, 16 angle pairs), both drawings, were read from the page in Chromium before and after the fixes. Before: 5 different noise values, among them 2.288783e-16, and one 0.000000e+0. After: each text agrees with own numbers. All Guess choices were clicked: only the right one is accepted. Every control works, takes keyboard focus and is 44 px high or more. The page check at four widths in light and dark found 0 problems, no console errors.

Planted changes by script: 178; before the fixes 77 were not seen. The lab now has 245, and 32 are not seen. Run again over these 160 screens and over all 320 settings of the step list with 9216 draws, none changed a text or number that the page shows. Six of them change notes or a difference in the step list of the sim, which this page never shows: the page prints only the texts of `rewriteText`. In those, the true difference is below 10⁻¹² in both versions.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `SpiderRewrite.astro:29` | Rounding noise was printed as a difference. Below 10⁻¹² the page now says "0, up to computer rounding below 10⁻¹²"; a real difference still shows as a number. The badge said "Classical demo"; it is a math calculation | 520240b062736216c55465442f9183626c0b643a |
| F2 | P2 | `SpiderRewrite.astro:2` | "Green fusion" was drawn in blue, and no text said that green means Z. The menu now says Z fusion and X fusion | 520240b062736216c55465442f9183626c0b643a |
| F3 | P2 | `SpiderRewrite.astro:29` | The new spider was only drawn, so a reader without the picture got no result. The text now names both drawings and gives the angle modulo 360° | 520240b062736216c55465442f9183626c0b643a |
| F4 | P2 | `zx-calculus.mdx:29` | π copy, bialgebra and Hopf were names only. They now stand with exact scalars | 520240b062736216c55465442f9183626c0b643a |
| F5 | P2 | `zx-calculus.mdx:23, 29` | Scope: the order of the open ends was not stated at engineer level; bending a wire was not mentioned; no limit of the method was given | 520240b062736216c55465442f9183626c0b643a |
| F6 | P2 | `zx-calculus.ts:42`, `zx-calculus.test.ts` | The text gave the Guess answer 135°. New Guess: 180° and 180° fuse to a plain wire. Tests did not see 77 of 178 planted changes | 520240b062736216c55465442f9183626c0b643a, 02d63a3fff8355d2c10a8d64881085d51f1ebe33 |
| F7 | P3 | `zx-calculus.mdx:29` | Theorem 7.10 instead of 7.11 | 520240b062736216c55465442f9183626c0b643a |
| F8 | P3 | `zx-calculus.mdx:17` | "their sum" at kid level did not say that a full turn counts as none | 520240b062736216c55465442f9183626c0b643a |
| F9 | P3 | `zx-calculus.ts`, Guess | "Two Z spiders" without the number of wires; only spiders with one input and one output give a plain wire here | 0d87b8e837ebc52092a0b8ca466f015a9af54e45 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| coecke-2011-zx | https://arxiv.org/pdf/0906.4725v3 | v3, 21 April 2011, 80 pages | `744f6cf8f9c3283b5e78fb33c0c7394fa65d6f4f91c06c43f816bb2fdc14c10a` | PDF p. 51: Theorems 7.10 and 7.11 |
| vandewetering-2020-zx | https://arxiv.org/pdf/2012.13966v1 | v1, 27 December 2020, 93 pages | `f593352d0407511b09fa657ab67c59a7f6083bc37d223e224666af4134639f01` | PDF p. 9: section 3.1, spiders; p. 16: scalars dropped; p. 18: section 4; pp. 24 to 26: bialgebra and Hopf; p. 27: Figure 1 |
| debeaudrap-2022-extraction | https://arxiv.org/pdf/2202.09194v1 | v1, 18 February 2022, 20 pages | `2f403946876bbf4d2b445c805960db95bc5b53249c60584bc0387b4845e0d70f` | PDF p. 8: the problem, with a promise that the map is proportional to a unitary, and its two outputs; p. 9: Theorem 3.1 |

## Not checked

- Completeness theorems: the page does not claim them.
- The proof of the #P-hardness theorem; it is reported as the result of its authors.
- Printed journal copies; the arXiv texts were read.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 0d87b8e837ebc52092a0b8ca466f015a9af54e45

| ID | New claim | Status | Evidence |
|---|---|---|---|
| zx-04b | Student: the X merge gives the XOR times 1/√2; copy and merge give CNOT/√2 | PROVEN; tested | P3 |
| zx-06b | Engineer: π rule with e^(iα), bialgebra with √2, Hopf with 1/2 | PROVEN; tested | P4 |
| zx-07b | Student and engineer: open ends keep their order; a leg can be bent with |00⟩ + |11⟩ | PROVEN; tested | P5 |
| zx-09b | Fusion with phases is Theorem 7.11 | SOURCE-VERIFIED | PDF p. 51 |
| zx-10b | Lab: differences below 10⁻¹² are called computer rounding; the text names both drawings | PROVEN; tested | 160 screens |
| zx-12 | Finding a circuit of polynomial size for a general diagram of a unitary, or saying there is none, is #P-hard | SOURCE-VERIFIED | de Beaudrap et al., Theorem 3.1 |
| zx-13 | Guess: 180° and 180° fuse to a plain wire | PROVEN; tested | P1, Z² = I |
| zx-13b | Guess: each spider has one input and one output | PROVEN; tested | P1 |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: 320 settings, and every rule with its exact scalar. The pages with the theorems were read again.
