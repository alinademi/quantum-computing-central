# linear-optics: lesson build (#143)

[Issue #143](https://github.com/alinademi/quantum-computing-central/issues/143). Writer evidence for a new lesson. Audited 2026-12-24 at commit 9f5932d0c4c15a1403992dbfb27baa233ffc631a. Line numbers refer to `src/content/stops/linear-optics.mdx`.

**Scope:** beam splitters, Hong-Ou-Mandel bunching, and the proof by Knill, Laflamme and Milburn (KLM) that extra photons, detectors and feed-forward can stand in for photon-photon contact, in principle. **Needs:** photonic, interference (built).

**Model (lab):** three ideal optical paths. Path 1 is the signal with 0, 1 or 2 photons, path 2 holds one helper photon and goes to detector 1, path 3 is empty and goes to detector 2. Identical photons, a lossless network, the matrix of KLM section V.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| linear-optics-01 | With only the two dual-rail photons, no passive network does a controlled-Z every time, whatever empty paths it has (3, 48) | Theorem | PROVEN | P1 | none |
| linear-optics-02 | With helper photons and detectors a gate works some of the time and signals when; KLM showed it can scale up in principle (3, 6, 20) | Theorem, ideal parts | SOURCE-VERIFIED | KLM preprint, p. 1 and sections V to VIII | The preprint was read, not the Nature paper |
| linear-optics-03 | Light beams pass through each other; a lack of photon-photon interaction is the obstacle (16) | Physics | SOURCE-VERIFIED | Okamoto et al., p. 1 | An everyday statement: at ordinary light levels |
| linear-optics-04 | Two identical photons into a half-and-half splitter leave together (18, 30) | Theorem, ideal parts | PROVEN | P2; Brańczyk, section 3 | none |
| linear-optics-05 | Beam splitters and phase shifters give any unitary mixing of paths and keep the photon number when lossless (28) | Theorem | SOURCE-VERIFIED | Clements et al., p. 1 | Photon number: the network maps creation operators to sums of creation operators |
| linear-optics-06 | The sign gate: factors 1/2, 1/2, -1/2, kept 1 time in 4 for every input (32, 50) | Theorem | PROVEN | P3; tests multiply out creation operators | Matches KLM eq. (9) |
| linear-optics-07 | Heralded and post-selected, as defined; which number is which (34, 36, 54, 56) | Definition | PROVEN by construction | KLM and Eisert keep runs by detectors on helper paths; Ralph et al. and Okamoto et al. keep runs by coincidences | Knill (2002, 2003) and Eisert say "postselection" for detector results on helper paths, which the lesson calls heralded |
| linear-optics-08 | A controlled-Z from two sign gates succeeds with chance 1/16 (36) | Theorem | PROVEN | P4 | none |
| linear-optics-09 | Feed-forward and teleportation make success approach 1 in principle (20, 38, 52) | Theorem, ideal parts | PROVEN for the teleport step (P5); SOURCE-VERIFIED for scalability | KLM, sections VI and VIII | The teleport step assumes the helper state is already made |
| linear-optics-10 | A failed try can destroy the qubits (40) | Fact | SOURCE-VERIFIED | Kok et al., p. 2 | none |
| linear-optics-11 | Permanent formula for the amplitudes (46) | Theorem | PROVEN | P3; test against multiplied-out operators | none |
| linear-optics-12 | n/(n+1) per qubit, n^2/(n+1)^2 for controlled-Z; 1/4 at n = 1, 16/25 at n = 4 (52) | Theorem | PROVEN | P5; a numerical check for n = 1 to 5 | KLM section VI calls 1/(n+1) a success probability in one sentence; it is the failure probability (their next paragraph) |
| linear-optics-13 | Sign gate: at most 1/4 with postselection, no feed-forward, any helpers (54) | Published theorem | SOURCE-VERIFIED | Eisert, p. 1 | Not re-proved |
| linear-optics-14 | Controlled-Z: at most 3/4 with single helper photons, photon counting, no feedback (54) | Published theorem | SOURCE-VERIFIED | Knill 2003, p. 1 | Not re-proved |
| linear-optics-15 | 2/27 with two helper photons is the best heralded controlled-Z found (54) | Search result, dated | SOURCE-VERIFIED for the construction; "best" UNRESOLVED as a proof | Knill 2002, p. 1; Kok et al. p. 10 ("to date", 2007); Smith and Kaplan, p. 6 (numerical search with up to 8 helpers found no higher value for their sub-operation) | Worded as "the best we found, in a short search". Two web searches on 2026-12-24 found no higher scheme. Not a full literature search. Unreviewed preprints claiming optimality were not used |
| linear-optics-16 | A post-selected CNOT from beam splitters alone succeeds with chance 1/9 (54) | Theorem | SOURCE-VERIFIED; amplitudes recomputed | Ralph et al., p. 3; a separate script gave 1/3 on each of the four amplitudes | none |
| linear-optics-17 | 2011 KLM CNOT from two sign gates, process fidelity 0.78, counted on fourfold coincidences (56) | Experiment | SOURCE-VERIFIED | Okamoto et al., pp. 1 and 6 | The preprint was read, not the PNAS paper |
| linear-optics-18 | Lab rows, Guess answer "The same for all three: 1 run in 4", badge "Exact simulation", not-shown list (60-62) | Model output | PROVEN | P3; tests run every setting | The "click" rule shows that detectors which cannot count let wrong photon numbers through |

## Proofs

**P1.** Before the network, two independent dual-rail qubits are (αa0† + βa1†)(γc0† + δc1†) on the vacuum: a product of two linear forms in creation operators. A passive network replaces each creation operator by a linear combination of creation operators, so the output is again a product of two linear forms. As a quadratic form, a product has rank at most 2. Take α = β = γ = δ = 1/√2. The controlled-Z of that input is (a0†c0† + a0†c1† + a1†c0† − a1†c1†)/2. Its matrix has off-diagonal blocks proportional to [[1, 1], [1, −1]] and that block's transpose, so its rank is 4. Empty extra paths do not change the rank. So the output can never equal it.

**P2.** With a† → (a† + b†)/√2 and b† → (a† − b†)/√2, the input a†b† becomes (a†² − b†²)/2. The mixed term cancels. On the vacuum this is (|2,0⟩ − |0,2⟩)/√2.

**P3.** A passive network sends the j-th creation operator to Σ U_ij b_i†. Expanding the product for input counts s and collecting the term with output counts t gives the permanent of the matrix with row i taken t_i times and column j taken s_j times, divided by √(∏t_i! ∏s_j!). For detector counts (1, 0) and k signal photons this gives U22 for k = 0, U11 U22 + U12 U21 for k = 1 and U11 (U11 U22 + 2 U12 U21) for k = 2. With U11 = 1 − √2, U12 = U21 = 2^(−1/4), U22 = 1/2 (KLM eq. 9) these are 1/2, 1/2 and −1/2. Each squared is 1/4. The tests check unitarity and compare every amplitude with multiplied-out operators.

**P4.** Mix the two paths that mean 1 in a half-and-half splitter. For input |11⟩ the two photons leave together (P2), so each output holds 2 or 0 photons; a sign gate on each output changes the sign of both terms once, and the reversed splitter returns −|11⟩. For |10⟩ and |01⟩ each output holds 0 or 1 photon, which the sign gate leaves unchanged, and |00⟩ has none. Each sign gate keeps 1/4 for every input (P3), independently, so the controlled-Z is kept with chance 1/16. A separate 8-mode script gave amplitudes +1/4, +1/4, +1/4, −1/4.

**P5.** The helper state is (1/√(n+1)) Σ_j |1^j 0^(n−j)⟩ |0^j 1^(n−j)⟩ over two blocks of n paths. Apply an (n+1)-point Fourier transform to the input path and the first block and count k photons in all. With input α|0⟩ + β|1⟩, k = s + j for s in {0, 1}. k = 0 happens only for s = 0, j = 0, and k = n+1 only for s = 1, j = n. Their chances are |α|²/(n+1) and |β|²/(n+1), so together 1/(n+1): these are the failures. For 0 < k < n+1 two terms contribute, (s = 0, j = k) and (s = 1, j = k−1). The first block with the input path is then a run of k ones in two positions shifted by one, so the Fourier transform gives the two terms amplitudes of equal size with a relative phase fixed by the counts. The second block differs only in its path k, which is 0 in the first term and 1 in the second. So that path holds α|0⟩ + β|1⟩ up to a known phase, and success has chance n/(n+1) for every input. For a controlled-Z both qubits are teleported independently: n²/(n+1)². A brute-force script confirmed n = 1 to 5.

## Source errors and errata

- KLM preprint, section VI: "probability of success 1/(n+1)" should read as the chance of failure (linear-optics-12).
- Kok et al., section II.B, says Knill's 2003 bound of 1/2 for the sign gate is "using feed-forward". Knill's abstract says without feedback. The lesson follows Knill and does not quote the 1/2 bound. No lesson on main repeats either version.
- Kok et al. write two-path qubits, and KLM label |0⟩ as the photon in the second path of a pair. The photonic lesson of this site uses the other labelling. Nothing in this lesson depends on it.
- On 2026-12-24 Crossref listed no "updated-by" notice for Eisert, Knill (2002, 2003), Ralph et al. or Okamoto et al. That is not a full errata search.

## Source manifest

Fetched on 2026-12-24 with `curl`, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| knill-2001-linear | https://arxiv.org/pdf/quant-ph/0006088v1 | arXiv v1 | 153640 | `bc7bdf8a6a294b54a203ed6f74a0bd07033abce662a062c2c6236493acee6221` | Title, authors, arXiv stamp | pp. 1-6 |
| kok-2007-loqc | https://arxiv.org/pdf/quant-ph/0512071v2 | arXiv v2 | 804677 | `f36f5af148692c75146fa5ff4114309db754e9c5d86fe5bd1f08e2f1ef648150` | Title, authors, arXiv stamp | pp. 2, 8-11 |
| knill-2003-bounds | https://arxiv.org/pdf/quant-ph/0307015v1 | arXiv v1 | 79981 | `a8cc55cfd680b2f9a23e3a56fe380e2ef84b682039287ce91f1c6a912410915c` | Title, author, arXiv stamp | p. 1 |
| eisert-2005-optimizing | https://arxiv.org/pdf/quant-ph/0409156v4 | arXiv v4 | 108501 | `62f9ae9226b35b70372ea1fca578e9693ed56680bbe33181157ff5e719c0a18f` | Title, author, arXiv stamp | p. 1 |
| knill-2002-postselection | https://arxiv.org/pdf/quant-ph/0110144v2 | arXiv v2 | 100223 | `1cfd00f165c69e43ba7c1b59cba06fcc0fc3e5f5a0d441b8b2a9717bc32e3f5d` | Title, author, arXiv stamp | p. 1 |
| ralph-2002-cnot | https://arxiv.org/pdf/quant-ph/0112088v1 | arXiv v1 | 195104 | `4850f94c887501f65d4f2af6aafa2707e49dbc865d5cb7b86bbc676ffefaf5f2` | Title, authors, arXiv stamp | pp. 1-3 |
| okamoto-2011-cnot | https://arxiv.org/pdf/1006.4743v1 | arXiv v1 | 504620 | `5cafa7728b4603d89e2dc433c4546364c997138ffab339327b83310680e43126` | Title, authors, arXiv stamp | pp. 1, 6 |
| clements-2016-interferometers | https://arxiv.org/pdf/1603.08788v2 | arXiv v2 | 2051403 | `580fd72c212454def027c59bf7f1db9f13ac481faa4b23c4d36bdd5696fe8a99` | Title, authors, arXiv stamp | p. 1 |
| branczyk-2017-hom | https://arxiv.org/pdf/1711.00080v1 | arXiv v1 | 1743670 | `76bf695b5c101d8359104a7b3537a4e06dd16c9e09d68297f2265d68a3c8d90b` | Title, author, arXiv stamp | p. 3, section 3 |
| (not in the registry, search evidence only) Smith and Kaplan | https://arxiv.org/pdf/1711.01319v2 | arXiv v2 | 561482 | `0a9022d6daef2289cd89f2d922d0db723e8da038c42fb8506bd650d66a944bb8` | Title, authors, arXiv stamp | p. 6, section VI |

## Not checked

The Nature, PNAS and other journal bodies (preprints were read); the bounds of Eisert and Knill were not re-proved; no full literature search for a better controlled-Z than 2/27.

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#143](https://github.com/alinademi/quantum-computing-central/issues/143).
