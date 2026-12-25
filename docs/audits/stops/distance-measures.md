# distance-measures: adversarial re-audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/distance-measures.mdx`, S is `src/lib/sims/distance-measures.ts`, with line numbers at the audited commit. The earlier audit is [batch 05](../batch-05.md); it was opened only after the attacks below. A second look at one angle is in [the axis report](../batch-05-distance-395-2026-12-06.md). Result: FIX. No P1. Five P2, all fixed.

Checks ran with own code for complex matrices (double precision, Node 24). No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| dm-01 | T = ½‖ρ−σ‖₁ is the largest gap in the chance of one result (L:3, 18, 28, 46) | Theorem; same finite space | PROVEN | 400 random pairs in 2 to 4 dims, uneven rank: the best effect reaches T | P1; Wilde PDF 250-253 (its trace distance has no ½) |
| dm-02 | With equal odds the best one-copy guess is right with chance ½ + ½T (L:3, 18, 30, 46) | Theorem (Helstrom); equal priors | PROVEN | Equal and orthogonal states: ½ and 1 | P1; Watrous course PDF 349 with p = ½ |
| dm-03 | 0 and +: gap 0.50 in the 0/1 basis, T = 1/√2 on the axis 45° toward −, right with about 85% (L:30) | Worked example | PROVEN | ½ + 1/(2√2) = 0.8536 | P1, P4 |
| dm-04 | F = (tr√(√ρσ√ρ))² = ‖√ρ√σ‖₁², squared on this site (L:38-44) | Definition and identity | PROVEN | Both forms on 400 pairs | P2; Watrous course PDF 369 uses the root |
| dm-05 | T = 0 only for equal states; T = 1 and F = 0 only for orthogonal supports; F = 1 only for equal states; F symmetric (L:46-48) | Theorem | PROVEN | Rank 1 against overlapping rank 2 tried | P1, P2 |
| dm-06 | Unitaries keep T; no channel raises T or lowers F (L:46-48) | Theorem | PROVEN | 145 random channels, no break | P1, P2; Wilde PDF 259 and 268 |
| dm-07 | F = \|⟨ψ\|φ⟩\|² for pure states; F = ⟨ψ\|σ\|ψ⟩ if ψ is pure (L:32, 48) | Fact | PROVEN | 135 pairs | √ρ = ρ for a pure ρ |
| dm-08 | Uhlmann: F is the largest squared overlap of purifications; helper at least the larger rank (L:48) | Theorem | PROVEN | Reached with helper size exactly the larger rank | P2; Wilde PDF 265; Watrous course PDF 375-376 |
| dm-09 | 1 − √F ≤ T ≤ √(1−F); right side equal for pure pairs (L:50-56) | Theorem | PROVEN | 400 pairs, 47 pure | P3; Fuchs and van de Graaf Theorem 1, Eq. 46 (root form) |
| dm-10 | F does not fix T: F = ½ with T = ½ or 1/√2; T does not fix F (L:6, 56) | Counterexample | PROVEN | Exact | P4 |
| dm-11 | Qubit formulas for T and F; pure states at angle Δ (L:58-64) | Theorem | PROVEN | Grid with center, pure and opposite states | P4 |
| dm-12 | Lab numbers (S:27-215) | Exact model output | PROVEN | 9,604 pairs, 5 axes each. No wrong number | Lab comparison |
| dm-13 | Lab words (S:230-251) | Text | FALSE | See F1 | F1 |
| dm-14 | Guess "About 71%" (S:253) | Quiz | FALSE | The start screen printed 0.707 | F2 |

## Proofs

**P1.** D = ρ−σ is Hermitian with trace 0. Write D = P−N with P, N positive semidefinite on orthogonal eigenspaces. Then Tr P = Tr N = ½‖D‖₁ = T. For 0 ≤ E ≤ I, Tr ED ≤ Tr EP ≤ Tr P = T, and E = the projector on the support of P gives T. A guess with effect E for ρ is right with chance ½Tr Eρ + ½Tr(I−E)σ = ½ + ½Tr ED ≤ ½ + ½T. T = 0 means D = 0. T = 1 means Tr Eρ = 1 and Tr Eσ = 0 for that projector E, so the supports are orthogonal; the converse uses the projector on the support of ρ. For a channel Φ, Tr EΦ(D) = Tr Φ*(E)D with 0 ≤ Φ*(E) ≤ I, so the maximum cannot grow; for a unitary it also cannot shrink, by the inverse.

**P2.** With A = √ρ√σ, AA† = √ρσ√ρ, so tr√(√ρσ√ρ) = ‖A‖₁, and ‖A‖₁ = ‖A†‖₁ gives symmetry. Purifications can be written as the matrices √ρU and √σV with U, V having orthonormal rows on the supports, which needs a helper of at least the rank; their overlap is |Tr(U†√ρ√σV)|, whose maximum is ‖A‖₁. F = 0 means √ρ√σ = 0, so orthogonal supports. F = 1 means equal purifications up to a phase, so equal states. For a channel, apply its isometry to the best purifications: they purify the outputs with a larger helper and have the same overlap, so F cannot fall.

**P3.** Upper side: the best purifications Ψ, Ψ' are pure with F = |⟨Ψ|Ψ'⟩|². For a pure pair, D has eigenvalues ±√(1−F), so T = √(1−F). Tracing out the helper cannot raise T. Lower side: let S = √ρ−√σ, with sign matrix U = sgn(S). Then Tr(ρ−σ)U = ½Tr[S(√ρ+√σ)U + (√ρ+√σ)SU] = Tr |S|(√ρ+√σ) ≥ Tr |S|·|S| = Tr S², because ±S ≤ √ρ+√σ, taken on each eigenvector of S. So 2T ≥ Tr S² = 2 − 2Tr√ρ√σ ≥ 2 − 2√F.

**P4.** ρ−σ = ½(r−s)·σ has eigenvalues ±½|r−s|, so T = ½|r−s|. For a 2 by 2 positive M with eigenvalues a², b²: (a+b)² = Tr M + 2√det M. With M = √ρσ√ρ, F = Tr ρσ + 2√(det ρ det σ) = ½(1+r·s) + ½√((1−r²)(1−s²)). Pure at angle Δ: F = ½(1+cos Δ) = cos²(Δ/2), T = sin(Δ/2). At 60°: T = ½, F = ¾. Pure and center: T = ½, F = ½. 0 and +: F = ½, T = 1/√2.

## Lab comparison

9,604 pairs of states on 5 axes against own numbers: T, F, both bounds, both chances, gap, rule and verdict. No number was wrong. The text was wrong as in F1. After the fix the same settings give none of these faults. The built page was opened with Playwright at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility problem. 346 browser readouts of the three labs of this ticket part agreed with the lab files.

Planted errors: a script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time (395 changes), and ran the lab's tests. 62 passed. Each of these was then run over a grid of 8,100 pairs of states and compared with the real lab. Four give another text, all from the last bit of a rounded number: a best axis at exactly half a degree is shown rounded up or down, and an own axis equal to the best one says "No axis does better" or "That matches T to 3 decimals". Both forms are true. The others change nothing a reader can see: a sum in the other order or a guard for input the sliders cannot give. Not tried: changes in the component and in shared files.

## Findings

| ID | Severity | Place | Note | Fixed in |
|---|---|---|---|---|
| F1 | P2 | S:230-251 | "T = 0.707", "T = <0.001"; "best axis (360°)" beside a slider at 0°; "59%, where the best axis gives 59%" beside "below T"; a zero gap could show as "<0.001" | 77d75426 |
| F2 | P2 | S:253 | The Guess asked for the gap that the start screen shows. New question: \|0⟩ against the center, 75% | 77d75426 |
| F3 | P2 | L:46 | "supports" was not explained here or in a lesson this one needs | b183087f |
| F4 | P2 | L:46 | "quantum channel" was not explained here or in a lesson this one needs | dc0001ee |
| F5 | P2 | S, Guess | The page gives T = ½ for a pure state against the center, next to ½ + ½T, so it answered the second Guess | 2bd7d69b: B is now a mix with 75% \|0⟩ |
| F6 | P3 | L, S | "Completely mixed" where the other lessons say "fully mixed" | 2bd7d69b, 854c44a0 |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out; all answered HTTP 200. Copies are kept outside Git because redistribution was not checked. Refetch: get the URL and compare the hash. Where the version column says latest or only, the arXiv listing was read. No erratum was looked for unless a row says so.

| Key | URL | Version | SHA-256 | Pages read (PDF / printed) and what they say |
|---|---|---|---|---|
| fuchs-1999-distinguishability | https://arxiv.org/pdf/quant-ph/9712042v2 | v2, 3 Apr 1998, latest listed | `ab8a0efa881ef98eacbb347158254bfb96b85ec099914b1aec8ff10a715f4a21` | 17 / 17, Theorem 1, Eq. 46, root fidelity; 17-18, proof |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 349 / 343, Helstrom; 356 / 350, purification needs a helper of the rank; 369-371 / 363-365, root fidelity, its properties and the inequalities; 375-376 / 369-370, Uhlmann |
| wilde-qit | https://arxiv.org/pdf/1106.1445v8 | v8 | `2f5f5feea82ed99dbbbe0d8a79f1c371cda690ab70dbfc929bbda7fb1ae1d6ee` | 250-253, trace norm; 258-259, no channel raises it; 265, Uhlmann; 268, partial trace; 274, Theorem 9.3.1 in the squared form |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | author copy, 598 pages | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | 169 / 161, Theorem 3.33, root form. Errata of 21 June 2021 read: nothing on these claims |

## Not checked

- The lesson does not claim that F is or is not a metric, and does not treat distances between gates; the scope does not ask for them.
- Screen readers: tracked in #587.
- Text cuts and drawn pictures are not read by the tests; the pictures were looked at only through the page checks (load, overflow, contrast, keyboard names).

## Changed claims, 2026-12-25, revision d53f747f35692b8432b41b7c0daf78dfa0d39ef5

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| dm-r01 | The support is the span of the eigenvectors with nonzero eigenvalue | PROVEN | Definition for a Hermitian matrix |
| dm-r02 | A quantum channel is a physical change of the state with no result picked out | SOURCE-VERIFIED | Same words as the channels lesson; Wilde PDF 150 |
| dm-r03 | Guess: \|0⟩ against the mix 75% \|0⟩, 25% \|1⟩, equal odds, one copy: right with 62.5% | PROVEN | T = ¼, so ½ + ⅛; measuring 0 or 1 reaches it: (1 + ¼)/2 |
| dm-r04 | Lab: "=" for exact, "≈" or "about" for rounded, "<" and ">" near 0 and 1; 0° in place of 360°; equal rounded percents say "a little less" | PROVEN | Grid test with own formulas |

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code for 312,600 cases, with 0 wrong. The Fuchs-van de Graaf inequalities and Uhlmann's theorem were checked in the squared convention.
