# squeezing: lesson build (#216)

[Issue #216](https://github.com/alinademi/quantum-computing-central/issues/216). Writer evidence for a new lesson. Audited 2026-12-24 at commit f726dded720c05af0d915a7115a59f65d45f5c09. Line numbers refer to `src/content/stops/squeezing.mdx` at that commit. Model `src/lib/sims/squeezing.ts`, tests `squeezing.test.ts`, lab entry `src/lib/labs/squeezing.ts`.

**Scope:** where interferometer noise comes from, squeezed light as the fix, and spin squeezing of atoms. Squeezed vacuum variances stay in cv-model, loss on squeezed light in photon-hardware, 1/√N in shot-noise-limit.

**Model:** N two-level atoms, all along x, twisted by H = χJ_z² (ħ = 1, μ = 2χt), kept in the N + 1 states of the largest total spin. No noise, perfect readout. The interferometer formula is not in the lab.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sq-01 | Less noise in one quantity, more in its partner; the error can fall below the value of independent particles; moved, not removed (2-3, 26) | Theorem | PROVEN | P1 (light), P4 and tests (atoms) | "Can", not "does" |
| sq-02 | Myth and sum: 0.1 and 10, product 1, total 10.1 against 2, for a pure state (6, 30) | Derivation | PROVEN | V = e^(∓2r) in empty-space units; 10 dB is e^(2r) = 10; 0.1 × 10 = 1, 0.1 + 10 = 10.1 | "Perfect (pure)" said both times |
| sq-03 | Balloon picture and where it breaks (16-20) | Picture | PROVEN as a picture | sq-02; limits on line 20 | none |
| sq-04 | Vacuum from the empty port causes much of the counting noise; squeezed vacuum there lowers it; idea credited to Caves, 1981 (28) | Theorem and record | PROVEN; SOURCE-VERIFIED | P1; 1611.03986v3 p. 61 | Caves not read; said "who credits" |
| sq-05 | Separate atoms give about 1/√N; the right entanglement squeezes the noise and lowers the error (32) | Theorem | PROVEN | shot-noise-limit lesson; P2, P4; 1609.01609v3 p. 13 | none |
| sq-06 | GEO600, 2011: 10 dB in, up to 3.5 dB less noise above 700 Hz, efficiency 62%; 0.62 × 0.1 + 0.38 = 0.442 (34) | Experiment and derivation | SOURCE-VERIFIED; PROVEN | 1109.2295v1 pp. 6-7; −10 log₁₀ 0.442 = 3.55; test | none |
| sq-07 | Δθ² for coherent light and squeezed vacuum, its limits r = 0 and large α (40-46) | Theorem | PROVEN | P1; test against sums over photon numbers; matches 1611.03986v3 Eq. 39, p. 61 | Assumptions beside it |
| sq-08 | ξ² and Δθ = ξ/√N per run (48-54) | Definition and error propagation | SOURCE-VERIFIED; PROVEN | 1609.01609v3 Eq. 36, p. 13; P2 | none |
| sq-08a | Atoms with no entanglement between them never give ξ² below 1; all in the same pure state along s they give exactly 1 (54) | Theorem | PROVEN; SOURCE-VERIFIED | P5; 1609.01609v3 p. 14 (ξ² < 1 is a sufficient condition for entanglement, Sørensen et al. 2001) | The lab label "below 1 beats separate atoms" follows. The value 1 is not reached only by identical atoms (P5), so the page does not say "only" |
| sq-09 | ξ² ≥ 1/N (56) | Theorem | PROVEN | P3 | A tighter 1/(N + 2) follows in P3; the page keeps the shorter one |
| sq-10 | ξ² ≥ 2/(N + 2), found among minimum uncertainty states (56) | Reported | SOURCE-VERIFIED | 1609.01609v3 p. 14, Eqs. 37-38 | Said "a review gives" and "this page does not prove it". The review derives it for the states of Eq. 37; a random search over symmetric states for N = 2, 3, 4, 6 found nothing below it, which is not a proof |
| sq-11 | One-axis twisting, arrow length and smallest variance (58-62) | Theorem | SOURCE-VERIFIED; PROVEN numerically | Kitagawa and Ueda Eqs. 1 and 4, journal pp. 5139-5140; P4 | Their large-S minimum is approximate and is not quoted |
| sq-12 | Too much twist curls the spread and shortens the arrow (64) | Model output | PROVEN | Tests: ξ² = 0.310 at μ = 0.4 and 1.451 at 0.8 for N = 10 | none |
| sq-13 | LIGO, 2023: amplitude noise near 1 kHz down 4.0 dB (Hanford) and 5.8 dB (Livingston); radiation pressure noise up below a few hundred hertz; angle turned with frequency (66) | Experiment | SOURCE-VERIFIED | Ganapathy et al., PRX 13, 041021, repository copy: PDF p. 2 (abstract), p. 6 | none |
| sq-14 | 2020 preprint: few hundred ytterbium-171 atoms, 4.4 dB over the standard quantum limit, optical clock (66) | Experiment | SOURCE-VERIFIED | 2006.07501v2 p. 1 | Preprint read, not the journal text |
| sq-15 | Lab, guess, badge "Exact simulation" (70-72) | Model output | PROVEN | P4; tests; browser pass | The code evolves the N + 1 amplitudes and takes every number from them |

## Proofs

**P1.** Modes a (coherent, real α) and b (squeezed vacuum, ⟨b†b⟩ = sinh²r = s², and ⟨b²⟩ = +sinh r cosh r, which is the squeezing angle used). At mid fringe the count difference after the second beam splitter is D = i(b†a − a†b), up to sign, and its slope in the phase is a†a − b†b. ⟨D⟩ = 0. ⟨D²⟩ = ⟨a†a⟩(s² + 1) + (⟨a†a⟩ + 1)s² − ⟨a†²⟩⟨b²⟩ − ⟨a²⟩⟨b†²⟩ = α²(s² + 1) + (α² + 1)s² − 2α² sinh r cosh r = α²(cosh r − sinh r)² + s² = α² e^(−2r) + s². The slope is α² − s². Error propagation: Δθ² = (α² e^(−2r) + sinh²r)/(α² − sinh²r)².

**P2.** Turn the state by θ about n, across the mean direction s. For small θ, J_⊥ changes on average by ±θ⟨J_s⟩, so Δθ = ΔJ_⊥/|⟨J_s⟩| per run = ξ/√N.

**P3.** [J_⊥, J_n] = ±iJ_s. With A = J_⊥ − ⟨J_⊥⟩ the Cauchy-Schwarz inequality gives ⟨J_s⟩² = |⟨[A, J_n]⟩|² ≤ 4 (ΔJ_⊥)² ⟨J_n²⟩. ⟨J_n²⟩ ≤ N²/4, so ξ² ≥ 1/N. Sharper: ⟨J_n²⟩ ≤ J(J + 1) − ⟨J_s⟩², J = N/2, since ⟨J²⟩ ≤ J(J + 1) and ⟨J_s²⟩ ≥ ⟨J_s⟩². With v = (ΔJ_⊥)² and m = ⟨J_s⟩²: m ≤ 4v(J(J + 1) − m), so m ≤ 4vJ(J + 1)/(1 + 4v) and ξ² = Nv/m ≥ N(1 + 4v)/(4J(J + 1)) ≥ 1/(N + 2).

**P4.** The twist is diagonal in J_z, so from the all-x state the amplitude on J_z = m is 2^(−N/2) √C(N, N/2 − m) e^(−iμm²/2), exactly. The code builds these and computes ⟨J_x⟩ and the 2 × 2 covariance of J_y and J_z, whose eigenvalues are the two variances. Checked in the tests against a state vector of N separate spins (N = 3, 4, 6) and against Kitagawa and Ueda Eqs. 1 and 4 (N = 2, 3, 4, 10, 20, 100), to 1e-9. Numbers are ordinary floating point.

**P5.** Take a product state of N atoms, each with Bloch components a_i along ⊥ and c_i along s, a_i² + c_i² ≤ 1. Then (ΔJ_⊥)² = Σ(1 − a_i²)/4 ≥ Σc_i²/4 and ⟨J_s⟩ = Σc_i/2. The Cauchy-Schwarz inequality gives (Σc_i)² ≤ N Σc_i², so ⟨J_s⟩² ≤ N (ΔJ_⊥)², that is ξ² ≥ 1. For a mixture of product states with weights p_k, the variance is at least Σp_k v_k, where v_k is the variance in part k, and (Σp_k m_k)² ≤ Σp_k m_k² ≤ N Σp_k v_k with m_k = ⟨J_s⟩ in part k. So ξ² ≥ 1 for every state without entanglement. All atoms pure along s (a_i = 0, c_i = 1) give v = N/4, m = N/2 and ξ² = 1. Equality does not require identical atoms: two atoms with c = ½ and a = ±√¾ also give ξ² = 1.

## Reported results

The bound of sq-10, and the LIGO, GEO600 and clock results, are quoted from their papers with year and setup. No result is ranked against another.

## Source errors and errata

None found. No search for published errata was made.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| schnabel-2017-squeezed | https://arxiv.org/pdf/1611.03986v3 | v3 | 6207204 | `bdb70ea2059b5b8c6c5a8d6e791b2f4cc65439100ced85881e5f42b7b1bbe057` | contents, 57-61 |
| pezze-2018-metrology | https://arxiv.org/pdf/1609.01609v3 | v3 | 10565699 | `1952288bfbf89813c794feccfe21882db7a24df84144007ea5b51f0baa4ce93c` | 13-14 |
| kitagawa-1993-squeezed | https://ir.library.osaka-u.ac.jp/repo/ouka/all/77656/PhysRevA_47_06_005138.pdf | journal copy | 499246 | `865db91e1fd29742e1526d2580fab13f688b29d48d64eccab4f18e06caac3523` | 1-4 |
| wineland-1994-squeezed (not linked) | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=105699 | journal copy | 2071065 | `e6fe81cc00a6cc6ae80609f043ed7684192cd3c7b11a359fece8a9a11a314b8d` | 9 |
| lsc-2011-geo600 | https://arxiv.org/pdf/1109.2295v1 | v1 | 414847 | `3e99f73272c03bb82f27face2f5fa0cc4b620f8b9b7dbfd46e0c6e9a40a5bade` | 6-7 |
| ganapathy-2023-squeezing | https://par.nsf.gov/servlets/purl/10557007 | journal copy | 3884972 | `3e14a9083468d8bde06a24eabdf60449f04d79cc08975e6d43cca46c9a779d7f` | 1-6 |
| pedrozo-2020-clock | https://arxiv.org/pdf/2006.07501v2 | v2 | 642262 | `4a53d55e5aa7eca863ff9b5a21500496ccde157188f689811372c74ba2112c10` | 1 |

## Independent review, 2026-12-24, revision 50a1b03d75834f3c1c807ba7210ce20cecce1743

PASS. The review is the `Review:` line for this revision on [#216](https://github.com/alinademi/quantum-computing-central/issues/216).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
