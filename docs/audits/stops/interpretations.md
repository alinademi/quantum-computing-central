# interpretations: adversarial audit (#654)

[Issue #654](https://github.com/alinademi/quantum-computing-central/issues/654). Audited commit `8d480fb2838b2e4750cdd01ae7c7bab75014770a`, date 2026-12-25. L is `src/content/stops/interpretations.mdx`, S is `src/lib/sims/interpretations.ts`, T is `src/lib/sims/interpretations.test.ts`, C is `src/components/tools/FiveStories.astro`, with line numbers at the audited commit. The earlier audit is [batch 04](../batch-04.md#interpretations); it was opened only after the attacks below. Result: FIX. The mathematics holds. A 2026 result that excludes the numbers of the collapse story in a related model was missing, and several texts lacked a condition or a plain word.

Numbers named "own" come from plain Python 3.12 with matrices written out by hand. No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| in-01 | Copenhagen-style, many worlds, pilot wave and QBism give the same odds here (L:3, 6, 16, 28, 42, 50) | Statement; pilot wave in quantum equilibrium | SOURCE-VERIFIED | The kid text had no condition for the pilot wave; now it has | Myrvold Section 4.2; Goldstein, quantum equilibrium hypothesis |
| in-02 | Two-packet formula and overlap (L:36 to 42) | Theorem; free flight, ħ = m = 1 | PROVEN | Own complex numbers at uneven places and times: 2e-17 | P1 |
| in-03 | About 80% in the bright bands, about 50 of 100 with no stripes (L:26) | Rounded numbers | PROVEN | Own integral: 0.80113 and 0.5 (off by about 1e-22); "50" had no "about" | P1 |
| in-04 | Pilot-wave motion keeps \|ψ\|² odds (L:44) | Theorem; one dimension, real potential, ψ not 0, no flow at infinity | PROVEN | A complex (absorbing) potential breaks it: the condition was missing. The page never said that the motion has no randomness | P2; Goldstein |
| in-05 | Nonlocal for entangled particles; no signal in equilibrium (L:44) | Statement | SOURCE-VERIFIED | A product state has no such link; the page says "can depend" | Goldstein Section 13; Myrvold, Genovese and Shimony, Bell's theorem, Section 8.2 |
| in-06 | GRW: hit shape, rate 10⁻¹⁶ per second, width 10⁻⁷ m (L:46) | Definition | SOURCE-VERIFIED | How the hit center is chosen was not said | Bassi and Ghirardi, eqs. 6.1 to 6.4 (p. 42, printed 42), 6.54 and 6.55 (p. 52, printed 52) |
| in-07 | Coherence factor exp[−Nλt(1 − e^(−s²/4r_C²))]; 80% and 37% (L:46) | Theorem; narrow parts, independent hits | PROVEN | Own numbers 0.8016 and 0.3679. D stood for two lengths; the second is now s | P3 |
| in-08 | 63%; one hit in 300 million years (L:30) | Rounded numbers | PROVEN | 0.6321; 10¹⁶ s is 317 million years, and only on average | P3 |
| in-09 | No word on the present state of the tests (L:30, 50) | Current state | FALSE as complete | GRW's numbers are excluded in the CSL model with white noise: λ/r_C² < 3.0×10⁻³ per s and m² at 90% confidence, so λ < 3.0×10⁻¹⁷ per s at 10⁻⁷ m | Aprile et al. 2026 (p. 4; summary p. 5) |
| in-10 | Molecules beyond 25 kDa, sodium clusters beyond 170 kDa (L:30, 50) | Experiments | SOURCE-VERIFIED | Masses 25,390 to 27,703; mean 172 kDa with visibility 0.10 ± 0.01. "kDa" was not explained | Fein supplement (pp. 4, 11); Pedalino Figure 2 (p. 3) |
| in-11 | QBism: personal odds of an agent (L:18, 28, 44) | Description | SOURCE-VERIFIED | "Agent" was not explained at the student level | Fuchs, Mermin, Schack (pp. 1, 2); Healey Section 1 |
| in-12 | Copenhagen is not one view (L:44) | Description | SOURCE-VERIFIED | The student level spoke as if it were one | Myrvold Section 4.2.1; Aaronson Section 12.1 (p. 84, printed 84) |
| in-13 | Many worlds: weights as chances are disputed (L:48) | Description | SOURCE-VERIFIED | No verdict is given | Barrett Section 3.2; Vaidman Section 4 |
| in-14 | Lab numbers, texts and Guess (S, C) | Computed odds, rounded text | FALSE in some texts | See the lab comparison | Lab comparison |

## Proofs

**P1, stripes.** One packet has size proportional to exp(−(x − a)²/(4σ²(1 + τ²))) and phase τ(x − a)²/(4σ²(1 + τ²)). Right minus left gives the phase −Dτx/(2σ²(1 + τ²)) = −kx, so the cross term is 2|g_L||g_R|cos kx. The overlap at the start is e^(−D²/8σ²), and free flight keeps it. Without the cross term the share is 1/2 plus terms with e^(−m²k²w²/2) for m = 1, 3, ... (w is the width at the screen, kw = 10): about 1e-22.

**P2, pilot wave.** With a real potential V, ∂|ψ|²/∂t = −∂j/∂x with j = (ħ/m) Im(ψ*ψ'). The speed is j/|ψ|², so the odds move with the particles. A potential with an imaginary part adds a source term.

**P3, hits.** One hit on one particle multiplies the cross term by the overlap of two Gaussians a distance s apart, e^(−s²/4r_C²) = c. The number of hits is Poisson with mean Nλt, and the mean of c^K is exp(−Nλt(1 − c)). For s far above r_C this is the chance of no hit.

## Source manifest

All fetched on 2026-12-25, logged out, free to read, HTTP 200. The copies stay outside git; fetch them again from the URL. The cited place of every SOURCE-VERIFIED row was opened and read. Page numbers are PDF pages; the printed page is given where it differs.

| Key | URL | Version | SHA-256 | Places read |
|---|---|---|---|---|
| myrvold-2022-issues | https://plato.stanford.edu/entries/qt-issues/ | first 2016, revised 23 March 2022 | 30568f329b150d5e3de576d47d12f70f8b10de07f6d93a15b18c2f97736f6e2c | Sections 4.1, 4.2, 4.2.1, 4.2.2, 4.3 (web page, no pages) |
| Goldstein (Stanford) | https://plato.stanford.edu/entries/qm-bohm/ | as served | f1465138a4fc510d93667132d5e58db8a06491ccd3b2fbcb9435a8ff43adb0a4 | Introduction, quantum equilibrium hypothesis, Section 13 |
| Stanford, Bell | https://plato.stanford.edu/entries/bell-theorem/ | as served | 48cb0b0c3d0031ccfc450a0e51be7bcef3960760bb9a1e4de5a5c187639a376f | Section 8.2, no signals |
| Healey (Stanford) | https://plato.stanford.edu/entries/quantum-bayesian/ | as served | 998d26434fdfbf035af9240414756d887b18c5a98e90d5349e7f204f6cc5d739 | Section 1 |
| Faye (Stanford) | https://plato.stanford.edu/entries/qm-copenhagen/ | as served | 574b7abda1a834b68d2935fb2fad3e300bc3283671aa9c6d9008910937458915 | Differences between Bohr, Heisenberg and later authors |
| Barrett (Stanford) | https://plato.stanford.edu/entries/qm-everett/ | as served | 00cc0e9a903456bfb59f92fa823f830c15edfc1bf7e4ffccbbd68a79e6fc58c6 | Sections 2, 3.2 |
| Vaidman (Stanford) | https://plato.stanford.edu/entries/qm-manyworlds/ | as served | 2e458f3b70065fbe01d86f88c72c9058f3c6566a0f3a9f4468957b93966b06b4 | Section 4 |
| Ghirardi and Bassi (Stanford) | https://plato.stanford.edu/entries/qm-collapse/ | revised 30 September 2025 | 4403377309688fafc6aebae176c97d812d14cf05377c8b5b9c944b77be2b1cbb | Sections 5 to 7 |
| bassi-2003-dynamical | https://arxiv.org/pdf/quant-ph/0302164v2 | arXiv v2 | da6181e6fb69a53ba3f49dbb238f037d9f5954e570a142f068099c316fdb3a59 | pp. 41 to 44, 52 |
| Fein et al. 2019, supplement | https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41567-019-0663-9/MediaObjects/41567_2019_663_MOESM1_ESM.pdf | as served | e92f6d0e8bcd06fb8c04cf7d0d481f3e099ab6d5e6c1d407a1b522b39e1448cf | pp. 4, 6, 11 |
| Pedalino et al. 2026 | https://arxiv.org/pdf/2507.21211v1 | arXiv v1, the only one | 3cb7829fd4a8a9c8e5be8200ea622496ba5ef991613971c598f06c39685ad391 | pp. 1, 3 |
| xenon-2026-collapse | https://arxiv.org/pdf/2506.05507v2 | arXiv v2, 24 March 2026 | 991e1b9b76ddcd6d7b6dc4d65bdead0a224b2caec3df616507dc534756120526 | pp. 1, 4, 5 |
| Fuchs, Mermin, Schack | https://arxiv.org/pdf/1311.5253v1 | arXiv v1 | 236738e22879e5840f7bc69483d667418d4ae15e2102b434f32149d5e6f55b03 | pp. 1, 2 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | as served | 81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f | Lecture 12 (pp. 83 to 86) |

The arXiv listing pages were read on 2026-12-25: no withdrawal or erratum note. Crossref records of the versions in journals show no correction or retraction. A free copy of a newer limit than the one of 2026 was not found.

## Lab comparison

All 21 sizes in all six stories, and every count for each full hundred of dots up to 3,000, were compared with own numbers: the odds from e^(−N/10¹⁶) and percents from whole-number arithmetic. Before the fix rounded percents had no "about", exact halves such as 29 of 2,000 went down (1.4% for 1.45%), and one line said that collapse changes the odds "for large objects" though it changes all of them by a tiny amount. After the fix: 0 differences. In the browser every story, size and button ran at 320 and 1280px without an error, with hostile slider values too (−3, "zz").

The pilot-wave test at T:232 failed once under heavy load. It uses no clock and no random number. Its largest error is 0.0104 against a limit of 0.03. 900 more runs under load (load average above 100) and 160 runs with other compiler settings of Node gave no failure. The one bad value was a wrong sign of about half the size, not a near miss. The cause was not found; a fault of the just-in-time compiler or of the machine is the likely one, and it is not proved. The test was left as it is.

The last run changed S in 405 places, one at a time; `interpretations.test.ts` ran (only this file). The tests see 346, 5 of them by a run that never ends (272 of 382, and 5 without end, before). Each of the other 59 was then run over 21 sizes in six stories with 304 fixed random shots each. Draws at the ends of the range (0, 2⁻⁵³, 10⁻⁹, 1 − 10⁻⁹, 1 − 10⁻¹⁵, 1 − 2⁻⁵³), at ½ and at each limit, with the numbers next to them, ran too. Over these settings and draws, 58 of the 59 changed no text, number, chance, draw or place in the drawing that was compared (numbers to 9 decimals). They are: products with σ = 1, terms near e⁻⁵⁰, the other order of a sum or limit, `<` against `<=` at a limit that this run did not reach, and bands outside the screen. The other one (in `side`) names the side of a dot that lands exactly in the middle: the lab says "right of the middle". That needs a draw of exactly ½. An earlier version of this ledger said the same of five more changes. That was false: they move a dot when the place draw is ½ − 2⁻⁵³ (one, in `waveTable`) or 1 − 2⁻⁵³ (one in `quantile`, three in the table `NORMAL`). Tests now cover them.

For one packet, a place draw above about 1 − 10⁻¹⁵ lands short of the true value, because the table runs out of digits: at 1 − 10⁻¹⁵ it gives 7.81 widths where the bell curve has 7.94, and at 1 − 2⁻⁵³ 7.83 where it has 8.21. On the screen both are past the edge of the picture.

## Findings

| Severity | Place | What was wrong | Fix |
|---|---|---|---|
| P2 | L:30, 50; C:55 | in-09 | [4718e885](https://github.com/alinademi/quantum-computing-central/commit/4718e88580255ae4567df9542ab0f43bd4d6e3e5), [855d3199](https://github.com/alinademi/quantum-computing-central/commit/855d319945c13e3088e3fa2b3fc4c9b65dad03b0) |
| P2 | L:16, 18 | in-01; the kid text did not name the five views the lab names | [4718e885](https://github.com/alinademi/quantum-computing-central/commit/4718e88580255ae4567df9542ab0f43bd4d6e3e5) |
| P2 | L:44, 46 | in-04, in-06: the condition on the potential, "no randomness", and the choice of the hit center were missing | [4718e885](https://github.com/alinademi/quantum-computing-central/commit/4718e88580255ae4567df9542ab0f43bd4d6e3e5) |
| P2 | S:303 to 360 | Rounded percents shown as exact, halves rounded down, "Everettians" and "squared norm" not explained, the Guess did not name the size control by its label | [855d3199](https://github.com/alinademi/quantum-computing-central/commit/855d319945c13e3088e3fa2b3fc4c9b65dad03b0) |
| P2 | T | 105 changes of the lab were seen by no test | [855d3199](https://github.com/alinademi/quantum-computing-central/commit/855d319945c13e3088e3fa2b3fc4c9b65dad03b0), [8cc4a1a7](https://github.com/alinademi/quantum-computing-central/commit/8cc4a1a75e4bf93dfd40f466569affa1068ceff4) |
| P3 | L:26, 28, 30, 46, 54; S:355 | "About 50", "on average", kDa, agent, one letter for two lengths, "1 dots" | [4718e885](https://github.com/alinademi/quantum-computing-central/commit/4718e88580255ae4567df9542ab0f43bd4d6e3e5), [88250807](https://github.com/alinademi/quantum-computing-central/commit/88250807bfc9d8bb6f08531f376ebdf3b1b531ee), [376c2aa0](https://github.com/alinademi/quantum-computing-central/commit/376c2aa0b029b835974b92f37ba7642d2647c736) |
| P2 | L:30, 50 | The first fix of in-09 said that XENONnT saw "no sign" and did not say that GRW's own hits were not tested. It now says no significant sign (best fit 50 events per tonne and year, 0.3 σ), and that only the model with smooth noise is excluded at GRW's numbers. PDF p. 4 (printed 4) was read again: it holds the limit, the 90% level and "in the range originally proposed by GRW" for that model | [72d97ebe](https://github.com/alinademi/quantum-computing-central/commit/72d97ebe0ffcd0e05616bd8f1078e1ca1db64864) |
| P2 | S:360 | The start text half ruled out one Guess choice, "All of it". The choices are now under 1%, about 37% and over 99% | [72d97ebe](https://github.com/alinademi/quantum-computing-central/commit/72d97ebe0ffcd0e05616bd8f1078e1ca1db64864) |
| P3 | L:18, 28; S:343 | "Quantum equilibrium", "hits" and GRW were not explained at the kid level; "selected collapse model" | [72d97ebe](https://github.com/alinademi/quantum-computing-central/commit/72d97ebe0ffcd0e05616bd8f1078e1ca1db64864), [e33818e0](https://github.com/alinademi/quantum-computing-central/commit/e33818e0de80fd3e1994bac431068a17bef794ad) |
| P2 | T | 2 changes that alter a draw at its limit were seen by no test | [c51cfff4](https://github.com/alinademi/quantum-computing-central/commit/c51cfff4a78b87bf5f458eb56846dccf9381c52e) |
| P2 | S:111, 135, 149 | Five changes that move a dot at extreme draws were seen by no test, and this ledger said that they change nothing | [0d9aba2b](https://github.com/alinademi/quantum-computing-central/commit/0d9aba2bbe47a15623cf3d51b7a381237e82c184), [29b42c2f](https://github.com/alinademi/quantum-computing-central/commit/29b42c2fcba78cb8477d6a168c3fa2d17972457a) |

## Changed claims, 2026-12-25, revision e33818e0de80fd3e1994bac431068a17bef794ad

The lesson and the lab say that a search for X-rays in 2026 excluded GRW's numbers in the CSL model with white noise, and that other versions stay open. The kid level names the five views and says what the pilot wave needs to agree. The engineer level says that pilot-wave motion has no randomness, needs a real potential to keep the odds, and how the center of a GRW hit is chosen. The lab marks rounded percents. The lesson says that XENONnT is not a test of GRW's own hits. The kid level explains quantum equilibrium, hits and GRW.

## Not checked

Screen readers (issue #587). The online metadata check and the full live link replay. The Nature and Nature Physics articles themselves: nature.com was not opened, so the preprint and the supplement were read. The Pusey, Barrett and Rudolph theorem and relational quantum mechanics are not in the Scope and not on the page. Which view is right: the page gives no verdict.

## Independent review, 2026-12-25, revision 3fb9ae4368266b55985babe9bbacf9e5e588bb6f

PASS. The review is the `Review:` line for this revision on [#654](https://github.com/alinademi/quantum-computing-central/issues/654). The review tried five small errors that move a dot at extreme draws, and no test saw them. Tests were added before this revision.

Open, small (P3): a place draw above about 1 − 10⁻¹⁵ lands short of the true value (see the lab comparison).
