# quantum-memories: lesson build (#185)

[Issue #185](https://github.com/alinademi/quantum-algos/issues/185). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5e360339c288246cfb7de3d037b9782c643300f7. Line numbers refer to `src/content/stops/quantum-memories.mdx` at that commit. Model `src/lib/sims/quantum-memories.ts`, tests `quantum-memories.test.ts`.

**Scope:** what a quantum memory is judged by, the fibre as the simplest memory, and dated reported results. **Needs:** flying-qubits, decoherence (both built).

Every result is its paper's report. The evidence shows that the paper says it, not that it was repeated by others. The list is not complete and not a ranking.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qm-01 | Takes in a state carried by light and releases it; judged by efficiency, time, fidelity and modes (2-3, 16, 28-33) | Definition | SOURCE-VERIFIED | Lvovsky p.1; p.1 efficiency is an energy ratio and does not show added noise | none |
| qm-02 | A state cannot be read and rewritten, or copied (18-20) | Theorem | SOURCE-VERIFIED | no-cloning lesson | Linked |
| qm-03 | A network photon may have to wait (26) | Source fact | SOURCE-VERIFIED | Lvovsky p.1-2, synchronising photons | none |
| qm-04 | Fibre at 1.5 µm: half after about 70 µs, about 15 km, 0.2 dB per km, delay fixed by length; about 5% after 300 µs (35) | Source fact and calculation | SOURCE-VERIFIED / PROVEN | Lvovsky p.2; P1 | none |
| qm-05 | On demand with a control beam off and on; fixed delay (37) | Source fact | SOURCE-VERIFIED | Hsiao p.2 | none |
| qm-06 | Caesium: 895 nm, bright pulses, 92.0%, no time for that figure, 325 µs fit (45) | Reported result | SOURCE-VERIFIED | Hsiao p.1-4 | Lab leaves it out: no time |
| qm-07 | Rubidium: single-photon polarization qubits, 795 nm, 85.6% and 86.3% after about 0.7 µs, over 78.1% up to 3 µs, fidelity above 99%, on demand (46) | Reported result | SOURCE-VERIFIED | Wang p.3 (about 700 ns pulse), p.4-5 and Table I | none |
| qm-08 | Europium cavities: 580 nm, 80.3% at 1 µs, 75.2% at 2 µs, 69.8% single photons at 2 µs; fixed delay; on demand shown separately (47) | Reported result | SOURCE-VERIFIED | Meng p.1, p.3-5 and Table I | none |
| qm-09 | Europium preprint: 9.65% at 28.1 µs, 8.2% and 88.0% fidelity at 5.6 s (48) | Reported result | SOURCE-VERIFIED | Lv p.1, p.4 | The paper does not say on demand |
| qm-10 | Europium 2021: one hour, fidelity 96.4%, 0.052% total at 5 minutes, bright pulses (49, 6) | Reported result | SOURCE-VERIFIED | Ma p.2-3, p.5 | No efficiency taken at one hour |
| qm-11 | Praseodymium preprint: 606 nm, 180 µs single photons, about 3 ms bright pulses, on demand, comparatively low efficiency (50) | Reported result | SOURCE-VERIFIED | Rodríguez-Moldes p.1-5, p.8 | No efficiency figure taken |
| qm-12 | Erbium crystal: 1536 nm, about 720 photons, 10.36% at 300 µs, 1.42% at 1 ms, 20% to the output fibre not counted, on demand (51) | Reported result | SOURCE-VERIFIED | Sethia p.1, p.3 | See the finding below |
| qm-13 | Erbium fibre: 1532 nm, single photons, 0.1% to 1% system efficiency, 5 to 230 ns, fixed, 1650 modes at 200 ns (52) | Reported result | SOURCE-VERIFIED | Wei p.5-8 | none |
| qm-14 | Delay-bandwidth product (54) | Definition | SOURCE-VERIFIED | Lvovsky p.1-2 | none |
| qm-15 | Guess: at 300 µs more energy arrives through the fibre (5.13%) than out of the crystal set-up (about 2%) (lab) | Calculation from reported data | PROVEN | P1, P2; tests | See the finding below |
| qm-16 | Lab filter lists only reported pairs of time and efficiency (lab) | Model fact | PROVEN | Tests | No line between points |
| qm-17 | Papers count efficiency in different places (43, lab notShown) | Summary | SOURCE-VERIFIED | Lvovsky p.1; Hsiao p.1; Sethia p.3; Wei p.5; Lv p.4 | none |

## Finding: the memory figure is not what arrives

The erbium paper's 10.36% is the memory's own retrieval efficiency after the noise is subtracted. Its p.3 gives a 20% transmission to the output fibre off resonance and about 14 photons out of about 720. So through the set-up about 2% arrived at 300 µs, less than the 5% of a plain fibre. The Guess says this. Detector and modulator losses come after the output fibre and are not counted on either side. The fibre share leaves out connector losses.

## Proofs

**P1.** A share that halves every 70 µs is 2^(-t/70 µs): 0.0513 at 300 µs. Half over 15 km is 3.01 dB per 15 km, 0.201 dB per km.

**P2.** 0.20 times 0.1036 is 0.0207, and 720 times that is 14.9, which the paper gives as 14.

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git. Journal records were checked with Crossref (title, venue, volume, year); journal bodies were not read.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| lvovsky-2009-memory | https://arxiv.org/pdf/1002.4659v3 | v3 | 200, 1917978 | `c5626cc69596563f9c4d6a707c4316dd4bf4ff1c1892921704da9531d24fcbeb` | arXiv stamp and title page | Pages 1-2 |
| heshami-2016-memories | https://arxiv.org/pdf/1511.04018v2 | v2 | 200, 749968 | `007e0867483a2d34247611875193a7acdafba4b8e591aa66e23b46b16f7f4c6f` | arXiv stamp and title page | Opening pages; no claim rests on it |
| hsiao-2018-eit-memory | https://arxiv.org/pdf/1605.08519v2 | v2 | 200, 1003327 | `a9b4cbf6687cbf7ddec1aed163506c4f5e316a4f82d09ccd55205963a092fe8a` | arXiv stamp; journal DOI on the abstract page | Pages 1-4 |
| wang-2019-qubit-memory | https://arxiv.org/pdf/2004.03123v1 | v1 | 200, 2318828 | `4dc09afceec46c06c7e528fd68814a602333dee882db22c5d0419d6eae1b9805` | arXiv stamp; journal DOI on the abstract page | Pages 1, 3-6 |
| meng-2026-integrated-memory | https://arxiv.org/pdf/2511.05928v1 | v1 | 200, 5020660 | `2fdcfe6f8a38bcd825fa89ef549381184d01ae0b7f35ee7769172121e8348ad9` | arXiv stamp; journal DOI on the abstract page | Pages 1-5 |
| lv-2025-minute-memory | https://arxiv.org/pdf/2511.12537v2 | v2 | 200, 1481271 | `afd849285d5e050d9669919a95959bc90bd5fedc65d0062cc0eeb8409d01a3c8` | arXiv stamp and title page | Pages 1-4 |
| ma-2021-onehour-storage | https://arxiv.org/pdf/2012.14605v3 | v3 | 200, 1345233 | `4e3a245d76d500e8aade56d5219fd47584818a90c83eb072664b62c385baf3ab` | arXiv stamp; journal DOI on the abstract page | Pages 1-5 |
| rodriguez-2026-spinwave | https://arxiv.org/pdf/2609.02579v1 | v1 | 200, 628335 | `9e6e4e7a001c9fd74610736ebbf6b6c310f6604f32521b65e99a4504cbbdf7bd` | arXiv stamp and title page | Pages 1-5, 8 |
| sethia-2026-telecom-memory | https://arxiv.org/pdf/2512.17181v3 | v3 | 200, 2062389 | `adfbf2463ce3f8a6ce47fda3a7f750b1f7d60aa75f5e9cebc63ed16bdc0e5528` | arXiv stamp; journal DOI on the abstract page | Pages 1, 3 |
| wei-2024-multimode-memory | https://arxiv.org/pdf/2209.00802v2 | v2 | 200, 27497357 | `587a16161bc801f54950941c64199fd7159dbd46e1420d5895db341a30d5736b` | arXiv stamp; Crossref title | Pages 1, 5-8 and the efficiency supplement |

**Not checked:** journal bodies; errata; fidelity, noise and modes for most results; newer results than the search found.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#185](https://github.com/alinademi/quantum-algos/issues/185).
