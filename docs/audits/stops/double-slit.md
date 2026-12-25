# double-slit: adversarial check of the lesson (#649)

[Issue #649](https://github.com/alinademi/quantum-computing-central/issues/649). Audited commit fb602b5c64f8c64357ad7214307aceb597b4561d, 2026-12-25. `L` is `src/content/stops/double-slit.mdx`, `S` is `src/lib/sims/double-slit.ts`, both at that commit. Earlier record: [batch-03](../batch-03.md), section A2.

**Scope:** watch single particles land one dot at a time and build stripes that vanish when the path is recorded. **Needs:** none.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence |
|---|---|---|---|---|---|
| ds-01 | Particles such as photons or electrons, one at a time, land as single dots; many dots build stripes (L:3, 18, 28) | Experiment | SOURCE-VERIFIED | asked for a real case of each particle. Photons: 272, then 2240, then 19773 single counts build the fringes. Electrons: the same in steps up to 6235 | Jacques et al. Fig. 4 and its text (a biprism, not slits); Walborn et al. Fig. 2 (photons, real double slit); Bach et al. Fig. 3 |
| ds-02 | No path record and coherent light: the amplitudes add; chance = size of the sum, squared (L:3, 28, 48) | Postulate, Born rule | SOURCE-VERIFIED | light without a steady phase gives no stripes: excluded by "coherent" | Aaronson PDF pp. 14 (the rule, eqs. 2.1 to 2.3), 15 (an example); Walborn eq. (1) and the line after it |
| ds-03 | A full record removes the stripes, also when nobody reads it; a partial record fades them (L:2, 3, 6, 20, 32, 54, 60) | Theorem, ideal marker, all detections counted | PROVEN | sorting the detections by a later reading of the marker can bring stripes back in each group; the sum of the groups still has none, which is what the page says | proof 3; Walborn eq. (2) and Fig. 3 |
| ds-04 | Pond picture: high and high rise, high and low cancel (L:16) | Picture | PROVEN | a deep part and a small high part do not cancel fully. The kid text now says "equally deep" | sum of heights |
| ds-05 | "coherent" can be understood from the page (L:18, 28) | Term | FALSE | the word is explained nowhere on the page, and the lesson has no Needs | finding 1 |
| ds-06 | Slits closer together make wider stripes (L:18, 34) | Theorem, same light and distance | PROVEN | all 17 slider settings | the gap λL/d grows when d falls |
| ds-07 | Amplitudes 1/2 and -1/2: chance 0; one slit 1/4; marked 1/2 (L:30, 32) | Example, one pixel, same light on each slit | PROVEN | does closing a slit change the other path: no, stated | 0; 1/4; 1/4 + 1/4 |
| ds-08 | Amplitudes sinc β e^(∓iφ/2)/√2, β = πay/(λL), φ = 2πdy/(λL) (L:43-46) | Theorem, far slits, small angles, equal slits | PROVEN | sum over both slits with the exact path length: largest gap to the formula for P 0.0007, 0.0015 and 0.0031, peak 2, at d = 0.04, 0.10 and 0.20 mm | proof 1 |
| ds-09 | "up to one constant factor" (L:40) | Same | FALSE | the left-out factor has phase πy²/(λL), which changes with y: a quarter turn (1.57 rad) at y = 0.5 mm and a full turn at 1 mm. The exact path sum gives 1.587 rad at 0.5 mm against 0.016 at the center, for d = 0.10 mm. Its size is 1 to 0.0002 | proof 1; finding 2 |
| ds-10 | P(y) is proportional to sinc²β cos²(φ/2) (L:49) | Theorem | PROVEN | the ds-08 sum | proof 2 |
| ds-11 | cos² peaks at y = mλL/d, spacing λL/d; the band can shift true peaks "a little" (L:52) | Theorem | PROVEN, size missing | true first side peak: 4.93 mm against 5.00 at d = 0.10 mm; 11.41 against 12.50 at d = 0.04 mm, a shift of 8.7% | proof 2; finding 5 |
| ds-12 | Exact cancelling where cos(φ/2) = 0; a stripe is missing where it meets a zero of the band; only an interval has a chance (L:52) | Theorem | PROVEN | d = 2a, 3a, 10a | proof 2 |
| ds-13 | Marker: cross term 2Re(ψ₁*ψ₂⟨m₁\|m₂⟩), visibility \|⟨m₁\|m₂⟩\|, and sinc²β(1 + γ cos φ) for real γ from 0 to 1 (L:54-58) | Theorem, unit marker states | PROVEN | complex overlap: fringes move, contrast stays \|overlap\| | proof 3 |
| ds-14 | Losing stripes to a record is decoherence; a phase shared by both paths changes nothing; φ places the stripes (L:60) | Definition, theorem | PROVEN | common factor of size 1 | proof 3 |
| ds-15 | λ = 500 nm, a = 0.020 mm, L = 1 m; at d = 0.20 mm 19 nominal orders (-9 to 9) in the central band, ±10 at zeros, as in OpenStax Example 4.4 (L:62) | Example | PROVEN, SOURCE-VERIFIED | counted | d/a = 10; OpenStax 4.3, Example 4.4 |
| ds-16 | Tonomura's team (1989) built two-path stripes one electron at a time with an electron biprism (L:62) | History | SOURCE-VERIFIED | looked for a "first" claim: none is made, and Bach et al. also cite Merli, Missiroli and Pozzi (1976) | Hitachi page: about 10 electrons per second, at most one in the microscope; Bach et al. introduction and ref. 4 |
| ds-17 | Bach et al. (2013) did it with real slits (L:62) | History | SOURCE-VERIFIED | two 62 nm slits, 272 nm apart, about 1 electron per second | Bach et al. Figs. 1-3 and text |
| ds-18 | Lab rows, line, counts and dots (S:7-111) | Ideal model, drawn detections | PROVEN | see Lab | Lab; proof 4 |
| ds-19 | The Guess reason points to the lab (S:114) | Explanation | FALSE | it names no lab setting and no number, which the science rules ask for, and it says "nominal fringe spacing" to a beginner | finding 3 |

## Proofs

1. The path from slit point x to screen point y is √(L² + (y-x)²) ≈ L + y²/(2L) - xy/L + x²/(2L). Far from the slits the last term is dropped. The factor e^(2πi(L + y²/(2L))/λ) is the same for every x; its size is 1 and its phase depends on y. What is left for a slit of width a at center c is the integral of e^(-2πixy/(λL)) from c - a/2 to c + a/2, which is a sinc(πay/(λL)) e^(-2πicy/(λL)). Put c = ±d/2 and divide by the common a.
2. |e^(-iφ/2) + e^(iφ/2)|² = 4cos²(φ/2), so P is 2 sinc²β cos²(φ/2). cos² is 1 when φ = 2πm, so y = mλL/d. There the slope of cos² is 0, so the slope of P is the slope of sinc²β: a peak moves toward the side where the band is higher. sinc β = 0 at y = nλL/a, n not 0, so order m is missing when ma/d is a whole number that is not 0. A density gives a single point chance 0.
3. The joint state ψ₁m₁ + ψ₂m₂ has squared length |ψ₁|² + |ψ₂|² + 2Re(ψ₁*ψ₂⟨m₁|m₂⟩). With ψ₁*ψ₂ = sinc²β e^(iφ)/2 and a real γ this is sinc²β(1 + γcos φ). For a complex overlap |c|e^(iδ) it is sinc²β(1 + |c|cos(φ + δ)): contrast |c|. Reading the marker in any basis splits the detections into groups; the squared lengths of the groups add up to the same total, so the full pattern does not change.
4. A point is drawn evenly and kept with chance P/max, so kept points follow P. P is at most 1 + γ, because sinc² is at most 1.

## Lab

A separate JavaScript program with its own integration checked all 34 settings (17 spacings, mark on and off) and all 201 strips: every gap is under 2e-7. Browser (Chromium, page from main and again from the fixed build): spacings 0.04, 0.10 and 0.20 mm, the marker, "Sample 1,000 more" up to 30,000, and all three Guess choices. No console errors.

Tests: 21 wrong versions of `S` written by hand (wrong sign, half phase, wrong factor, amplitude for chance, wrong words); four passed the old tests, all in the words; all 21 fail now. A script that changes each condition, comparison, arithmetic sign, index, real or imaginary part, function call, order of two arguments and text, one at a time, made 104 more on the fixed file; 12 pass the final tests and cannot change what the page shows:

- the short series for sin(x)/x below x = 1e-8 (3): the change is under 1e-16;
- "less than" against "at most" for a drawn random number (2): equal only by exact chance; at a dark spot this needs a draw of exactly 0;
- two arguments swapped where the order cannot matter: a product, a minimum, a maximum (5);
- the Guess condition set to "true", or without rounding: the gap is exactly 5, so the answer is the same (2).

Two wrong versions of the page tool (marker not used for the dots, spacing not used for the dots) fail the new browser test, which looks at the drawn dots.

## Source manifest

| Key | URL | Version | HTTP | SHA-256 | Places checked |
|---|---|---|---|---|---|
| ling-2016-up3 | https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction | web page served on 2026-12-25 | 200 | 3a8eb67b1b4cd8632b531733751695e6b26d630301b00a3e9e3ed99c1e110865 | Examples 4.3 and 4.4 |
| hitachi-doubleslit | https://www.hitachi.com/rd/research/materials/quantum/doubleslit/ | web page served on 2026-12-25 | 200 | 8d1dc7293442b7f4dd77707883cd92749d981631917359c588443122c5cf6574 | the text and Fig. 2 |
| bach-2013-double | https://iopscience.iop.org/1367-2630/15/3/033018/pdf/1367-2630_15_3_033018.pdf | journal version, CC BY 3.0 | 200 | a5dd6acbdf28190e4def4c5dd620fa8983fed73d753ae36545e1f53e932b0719 | introduction, Figs. 1-3 and their text, refs. 3 and 4 |
| walborn-2002-eraser | https://arxiv.org/pdf/quant-ph/0106078v1 | arXiv v1; journal text not read | 200 | 33bb3bd7f17d8ad7fdb24c5ad2ad6e34e3dd8fd4a7bdb01468696061ee554ce5 | eqs. (1) and (2), section IV, captions of Figs. 2 to 5 |
| jacques-2005-single | https://arxiv.org/pdf/2011.12664v1 | arXiv v1; journal text not read | 200 | 69bad8fcc50f5bae6d54643190b7727660e4a2e496e3d7476c77c3e0ce7da48e | section I; section IV, Fig. 4 caption and text |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=15 | file served on 2026-12-25 | 200 | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | PDF pp. 14, 15 |

Retrieved 2026-12-25 without login. The hash of the Bach file is of one download: the publisher stamps each copy. Working copies are outside Git; the URLs re-fetch them. The Crossref records of the Bach, Walborn and Jacques papers list no correction. The last two photon papers support ds-01 and ds-03 here; the page does not cite them. Tonomura et al. (1989) itself was not read: no lawful free copy was reached.

## Findings

1. **P2, fixed in 1e9442433c4902d841694047fc97077f2d7198d7.** "Coherent" was used and not explained (ds-05). The same commit fixes a P3: the pond needs equally high and deep parts (ds-04).
2. **P2, fixed in 61d39a8a5ba0057f0211796e67b52d5678878d79.** The left-out factor is not constant (ds-09). P(y) was right, because the factor has size 1. The same line used i and e^(iθ) without a definition, in a lesson with no Needs; they are now defined.
3. **P2, fixed in 93fc77270200513c9658e91463cec6f3ac5fddd1.** The Guess reason named no setting (ds-19). The same commit fixes a P3: with the marker on, the lab also draws two faint side bands, which a reader could take for stripes. The readout now names them.
4. **P2, fixed in 93fc77270200513c9658e91463cec6f3ac5fddd1, 7e829fa7de005eca453443ccac2440a4d87e0f13 and 2569992c497e9aae3e4d248082f3bf60a82abab2.** The tests did not read the words of the lab, and no test saw whether the marker and the spacing reach the drawn dots.
5. P3, fixed in 61d39a8a5ba0057f0211796e67b52d5678878d79: the size of the peak shift (ds-11).

There is no P1. P3, left: at the smallest spacing the readout says "about 12.5 mm" and the first side peak is at 11.4 mm. "About" and the engineer text cover it.

## Changed claims, 2026-12-25, revision 2569992c497e9aae3e4d248082f3bf60a82abab2

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ds-05b | Coherent: the waves, or the two paths, stay in step (kid, student) | PROVEN consistent | a steady phase between the paths, as ds-02 needs |
| ds-09b | The formula leaves out a factor that both paths share and whose size is the same at every y (engineer) | PROVEN | proof 1 |
| ds-09c | i² = -1 and e^(iθ) = cos θ + i sin θ (engineer) | Definition | direct |
| ds-11b | The first true side peak sits about 1% of a spacing closer to the center at d = 0.10 mm and about 9% at 0.04 mm (engineer) | PROVEN | 1.35% and 8.69%, from a search for the peak of the closed form |
| ds-18b | With a mark: one broad band with a faint band on each side (readout) | PROVEN | in the window the pattern is 0 at 25 and 50 mm, with one peak between, at 35.8 mm, 4.7% of the center |
| ds-19b | 0.0005 mm × 1,000 mm / 0.10 mm = 5 mm at the start setting (Guess) | PROVEN | direct |

## Not checked

The movie files of the papers, other browsers than Chromium, screen readers (#587) and the full online link replay.

## Changed claims, 2026-12-25, revision 8c0fa567c609776d69e0084fe08da3d7ab55406a

Read again at 7df6790b741932b1b20fa5dd7c6ed87eec815ba4 as a learner who knows only this page and its Needs, and beside the other nine physics lessons of this ticket. Fixed in 5c03090b383fa685a8b4e7d8ad5606b1a9a29bd2 and b2f56222344f433241b74f8f9f569ce519df537d.

| Severity | What failed (status of the old text: FALSE as self-contained) |
|---|---|
| P2 | No Needs, yet these words had no meaning on the page: "complex" and \|sum\|² (student); cross term, ψ*, Re, ⟨m₁\|m₂⟩, "modulation visibility", "orders", "envelope", "electron biprism" (engineer). |
| P3 | The answer said that the amplitudes "add and cancel"; they cancel only in places. |

| ID | New claim | Status | Evidence |
|---|---|---|---|
| ds-02b | When the two paths stay in step (coherent) and nothing records which slit, their amplitudes add, and in places cancel (answer) | PROVEN | ds-02 and ds-10 |
| ds-13b | \|ψ₁ + ψ₂\|² is \|ψ₁\|² + \|ψ₂\|² plus the cross term 2Re(ψ₁*ψ₂); the overlap is 1 for equal marker states and 0 if one reading always tells them apart; visibility 1 means stripes down to zero, 0 means none (engineer) | PROVEN | proof 3; with equal \|ψ₁\| and \|ψ₂\| the pattern runs between 1 - \|c\| and 1 + \|c\| times the band |
| ds-16b | The biprism is a thin filament between two plates, with one path on each side (engineer) | SOURCE-VERIFIED | Hitachi page: "two parallel plates and a fine filament at the center" |

The cited page of every source row above was opened again on 2026-12-25. Corrected: ds-02. The cited place did not hold the whole claim, or no page was named; the claim itself stands.

## Independent review, 2026-12-25, revision 0391d8645abbc8af6fe2ba0a00311b8af69ba2bf

PASS. The review is the `Review:` line for this revision on [#649](https://github.com/alinademi/quantum-computing-central/issues/649). The formulas were derived again by hand. Errors were planted in the lab code to see if its tests fail.
