# chemistry-materials: lesson build (#242)

[Issue #242](https://github.com/alinademi/quantum-algos/issues/242). Writer evidence for a new lesson. Audited 2026-12-24 at commit bce26d6a1e922e44dcb5e47f2b21b49f95eb5069. Line numbers refer to `src/content/stops/chemistry-materials.mdx` at that commit. Model `src/lib/sims/chemistry-materials.ts`, tests beside it.

**Scope:** why chemistry is named as a use, what accuracy is for, classical rivals, dated estimates. **Needs:** use-cases, phase-estimation, vqe. It links to them, ground-state-prep, condensed-matter and femoco, which owns the history of FeMoco estimates. The curriculum line is changed in this commit series: it now says what the 2026 classical work estimated, with its error bar.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| cm-01 | Often named the most promising use; large estimates assume error correction; no general exponential advantage shown; classical methods keep improving (2-3) | Status | SOURCE-VERIFIED | Dalzell p.48; Low p.14; Lee p.2; Zhai p.1 | none |
| cm-02 | A 2023 study looked for an exponential gain for ground-state energies and did not find it across chemistry (5-6, 42) | Published conclusion | SOURCE-VERIFIED | Lee p.2 | attributed; "may still prove useful" kept |
| cm-03 | Electrons decide what a molecule does; energies of shapes and barriers; strongly correlated molecules are harder; a starting guess is needed (16-20) | Background | SOURCE-VERIFIED | Reiher p.1, p.3; Dalzell p.45 | picture, with its break said |
| cm-04 | Rates depend exponentially on energy differences; about 1 kcal/mol, 1.6 mHa, is called chemical accuracy (26) | Principle and definition | SOURCE-VERIFIED | Reiher p.2, p.3; Low p.3; P1 | "often aim" |
| cm-05 | Factor about 5.4 at 298 K for 1 kcal/mol, all else equal (28) | Calculation | PROVEN | P2, tests | "nothing else changes" is said |
| cm-06 | 1 kcal/mol per electron moved is about 0.043 V (30) | Calculation | PROVEN | P3, tests | none |
| cm-07 | Approximate classical methods work well widely; exact calculation runs out of reach quickly (32) | Survey statement | SOURCE-VERIFIED | Dalzell p.48; Reiher p.3 | none |
| cm-08 | The example changes one energy only (34) | Limit | PROVEN | P2 | none |
| cm-09 | Catalysts and batteries; repeatedly named as most promising; phase estimation from a starting state; noise too high for near-term methods to beat classical (40) | Survey statements | SOURCE-VERIFIED | Dalzell p.36, p.45, p.47, p.48 | attributed |
| cm-10 | FeMoco turns nitrogen into ammonia; the 113-electron, 76-orbital model is the common one in estimates (44) | Background | SOURCE-VERIFIED | Zhai p.1, p.2 | none |
| cm-11 | Journal named, arXiv figures; classical run: about 2.8 million CPU core hours for UDMRG, about 40,000 for the largest coupled-cluster run; about ±1.3 kcal/mol; no formal theory of the extrapolations; model, not protein (46) | Report of computation | SOURCE-VERIFIED | Zhai p.11 | the conservative bars (±1.25 and ±1.29) are used, not the tighter ±0.31 |
| cm-12 | Projected, not run: a direct variational calculation within 1 kcal/mol of the extrapolated value, about 23 hours at Frontier's ideal speed (47) | Projection | SOURCE-VERIFIED | Zhai p.12 | said not to be run |
| cm-13 | Quantum projection: 1,459 logical qubits, 9.99 x 10^8 Toffolis, 4.5 million physical qubits, 8.6 hours, error 0.1%, starting state assumed right; preparing it costs about as much again (48) | Resource estimate | SOURCE-VERIFIED | Low p.3 Table I, p.14, p.15 | none |
| cm-14 | The two sets of numbers do not settle other molecules or quantities (50) | Scope | PROVEN | both concern one energy of one model | none |
| cm-15 | Li2FeSiO4: 2,375 to 6,652 logical qubits; at 100 MHz from under a day to about a year, a few weeks for the basis the authors call appropriate; years at 10 kHz; runs may need repeating (52) | Resource estimate | SOURCE-VERIFIED | Delgado p.21, p.22 | one run; said that it may need repeating |
| cm-16 | 10 x 10 spin and Hubbard lattices: crossover with tensor networks within hours with a few hundred thousand physical qubits (54) | Resource estimate | SOURCE-VERIFIED | Yoshioka p.1 | said to be simplified models and an estimate |
| cm-17 | Lab rows and guess (58-60) | Calculation | PROVEN | P1 to P3, tests | no molecule is computed, said |

## Proofs

**P1.** One hartree is 4.3597447222060 x 10^-18 J (CODATA 2022). Times Avogadro's number and divided by 4184 J/kcal, it is 627.51 kcal/mol. So 1 kcal/mol is 1.594 mHa, and 1.6 mHa is 1.004 kcal/mol.

**P2.** The Arrhenius form is k = A e^(−Ea/RT). Change Ea by ΔE and keep A, T and everything else. The ratio of the two rates is e^(ΔE/RT). ΔE = 4184 J/mol, R = 8.314462618 J/(mol K), T = 298 K: the exponent is 1.689 and the factor 5.41.

**P3.** A voltage is an energy per charge. With one electron per reaction unit, the error is ΔE per electron divided by the electron charge: 4184 J/mol divided by the Faraday constant 96,485 C/mol is 0.0434 V.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | Pages read |
|---|---|---|---|---|---|
| reiher-2017-femoco | https://arxiv.org/pdf/1605.03590v2 | 6666247 | `34343e00ffd4ea98f9b120e99b71586785d8ae4af984f3630b1133681508e1d8` | title on p.1 | 1-3, 5 |
| dalzell-2023-survey | https://arxiv.org/pdf/2310.03011v2 | 2762236 | `5d026bc38957ccc4f193a6fdf4c096dcf9e202c91a56b9f1cb57cbc8df903166` | title on p.1 | 36, 37, 44, 45, 47, 48 |
| lee-2023-evidence | https://arxiv.org/pdf/2208.02199v3 | 8385154 | `90e3216ba6bb518723d09e8a6aa92259fa4d8e21f3cacdd046c34e5e5b975fa1` | title on p.1 | 1, 2 |
| zhai-2026-femoco | https://arxiv.org/pdf/2601.04621v2 | 23596681 | `5ce200f36aa0edff51bef4fee9f43e0600e72dbfcfcb31278b5f663ee697563a` | arXiv title and authors on p.1; Crossref 10.1126/sciadv.aeg7106: same six authors, abstract in the same words but for two phrases, title "Classical quantum chemical solution ..." | 1, 2, 9-12 |
| low-2025-spectral | https://arxiv.org/pdf/2502.15882v1 | 2246684 | `e5d7b743129ac5a6899fbf9e110ed273331c48075f9c7b5d4f663c40683675f1` | title and authors on p.1; Crossref 10.1103/pb2g-j9cw | 1, 3, 14, 15 |
| delgado-2022-batteries | https://arxiv.org/pdf/2204.11890v2 | 2752256 | `9f21fb0baa86a85fbb149f3536e23656dae7933cfcb62e8144ff888a396580ea` | title on p.1; Crossref 10.1103/PhysRevA.106.032428 | 1, 21, 22 |
| yoshioka-2024-crossover | https://arxiv.org/pdf/2210.14109v3 | 8710823 | `aeff0ccc3e091dbbbb074ada8ff3618db7047facd8a6e189071eb19a280b898a` | title on p.1; Crossref 10.1038/s41534-024-00839-4 | 1, 8, 9 |

**Not checked:** the journal texts of all these papers (the arXiv versions were read; for Zhai and others only the journal record and abstract were checked); errata; how Low's and Delgado's numbers would change with newer methods; screen readers (#587).

## Independent review, 2026-12-24, revision 1443360e2e95082e6bfe9f1bc31a65fbff215905

PASS. The review is the `Review:` line for this revision on [#242](https://github.com/alinademi/quantum-algos/issues/242).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
