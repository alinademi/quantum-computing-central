# system-metrics: lesson build (#200)

[Issue #200](https://github.com/alinademi/quantum-algos/issues/200). Writer evidence for a new lesson. Audited 2026-12-24 at commit a2ba115bcf9b15a7e6dc5f62e05fe8b80b419d21. Line numbers refer to `src/content/stops/system-metrics.mdx` at that commit. Model `src/lib/sims/system-metrics.ts`, tests `system-metrics.test.ts`.

**Scope:** CLOPS for speed, layer fidelity and EPLG for big chips, algorithmic qubits, and why no single number wins. **Needs:** quantum-volume (built, linked).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sm-01 | No single score captures performance (3, 77) | Source fact | SOURCE-VERIFIED | Proctor p.3 | none |
| sm-02 | Quantum volume: largest passing square circuit, best qubit subset (26, 40-43) | Source fact | SOURCE-VERIFIED | Cross p.1; McKay p.1 | none |
| sm-03 | CLOPS: 100 templates, 10 updates, 100 shots, D layers, total time; quality not in the number (45-48) | Definition | SOURCE-VERIFIED | Wack 2021 p.1, p.4-5 | none |
| sm-04 | 1419 CLOPS on a 5-qubit device (49) | Vendor result | SOURCE-VERIFIED | Wack 2021 p.5 | 2021 device |
| sm-05 | CLOPS_h: introduced November 2023; layers per second in steady state under layer fidelity settings; speed only; different layer from CLOPS (51-55) | Vendor definition | SOURCE-VERIFIED | IBM blog; Wack 2026 p.6-8 | 2026 text is a preprint, marked |
| sm-06 | 950, 250,000, 330,000; 4x hardware and about 60x software for June 2022 to March 2025 (56-57) | Vendor result | SOURCE-VERIFIED | Wack 2026 p.9 | Vendor's own split, attributed |
| sm-07 | LF method, EPLG = 1 - LF^(1/n2Q), crosstalk in, preparation and readout out, lower bound with crosstalk (59-64) | Definition | SOURCE-VERIFIED | McKay p.1-3 | none |
| sm-08 | 127-qubit Eagle LF 0.26, EPLG 1.7%; 133-qubit Heron LF 0.61, EPLG 0.62%, both 80-qubit chains (65) | Vendor result | SOURCE-VERIFIED | McKay p.1; P1 | see Source errors |
| sm-09 | IBM's page quotes 4/5 of the paper's EPLG (67) | Vendor documentation | SOURCE-VERIFIED | IBM QPU information, read 2026-12-24 | none |
| sm-10 | F_avg = (d F_pro + 1)/(d + 1), so average error is 4/5 of process error for d = 4 (67-69) | Theorem | PROVEN | P2; test on a 2-design | none |
| sm-11 | #AQ definition, what it includes, Forte 29, 25 variants (71-75) | Vendor definition and result | SOURCE-VERIFIED | Chen p.4, 8, 9 | Vendor's own metric and machine, said |
| sm-12 | 99 gates at 99% give 37%; lab values 31, 14, 9 and speeds (32, lab) | Calculation | PROVEN | P3; tests | Toy, said on the page |

## Proofs

**P1.** Check of sm-08 with EPLG = 1 - LF^(1/79): 0.983^79 = 0.26 and 0.9938^79 = 0.61.

**P2.** For a channel with Kraus operators K_k on d levels, the average of |<psi|K|psi>|^2 over pure states is (tr(K†K) + |tr K|^2) / (d(d+1)), because the average of two copies of |psi><psi| is (I + SWAP)/(d(d+1)). Summed over k this is (d + d^2 F_pro) / (d(d+1)), with F_pro = sum |tr K_k|^2 / d^2. So F_avg = (d F_pro + 1)/(d + 1). For d = 4, 1 - F_avg = (4/5)(1 - F_pro).

**P3.** Independent gates that each work with chance 1 - e all work with chance (1 - e)^(number of gates). The size score uses m^2 gates. The speed is D layers over (fixed time + D layer times) per shot.

## Source errors and errata

McKay v1, abstract: for the 100-qubit Heron chain it gives LF 0.26 and EPLG 1.2e-2, but 1 - 0.26^(1/99) is 1.35e-2. The page uses only the 80-qubit figures, which agree with the definition. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| wack-2021-clops | https://arxiv.org/pdf/2110.14108v2 | v2 | 200, 2348892 | `8beb61989e46a2ebc38573d443a26a937ebecc1976db7536d29e6d1de34f6510` | arXiv identifier and title page | PDF pages 1-5 |
| mckay-2023-layer | https://arxiv.org/pdf/2311.05933v1 | v1 | 200, 1188406 | `ca08f0e2d9bb712e60e6a9529e5827bb87186ecb9e374e3dbc52b7423e98d2e7` | arXiv identifier and title page | PDF pages 1-4 |
| proctor-2024-benchmarking | https://arxiv.org/pdf/2407.08828v2 | v2 | 200, 1394576 | `006bc3f566b1897c5f23a1f65921e3fef4f44e74149a2c3def434abd70516a49` | arXiv identifier | PDF page 3 |
| chen-2024-forte | https://arxiv.org/pdf/2308.05071v2 | v2 | 200, 4008157 | `0ac37aef26333fc82ed233810e955a2500a2b77c020bee99594a0cdabe382223` | arXiv identifier; Crossref 10.22331/q-2024-11-07-1516 | PDF pages 1, 2, 4, 8, 9 |
| wack-2026-clops | https://arxiv.org/pdf/2608.18044v2 | v2, 21 August 2026 | 200, 435137 | `e1d6183ec4d8c4cdb118a6e8a28f7373db977221c845c40f902c943b11dd52f9` | arXiv identifier and title page | PDF pages 1, 3, 6-9 |
| ibm-2023-layer-fidelity | https://www.ibm.com/quantum/blog/quantum-metric-layer-fidelity | 20 November 2023 | 200, 108187 | `65c02f1918b2c791b39b3af47f15d309c0e87d148b52e36c9d60b24fc6b0ed48` | Page title and authors | Whole post |
| ibm-qpu-information | https://quantum.cloud.ibm.com/docs/en/guides/qpu-information | Read 2026-12-24 | 200, 733237 | `56c36ea18331ed9d40dab8ade0fcd4c3a8af1a606d23130009ae1fdf7e2c34b1` | Official documentation page | 2Q error (layered) and CLOPS entries |
| cross-2019-volume | https://arxiv.org/pdf/1811.12926v2 | v2 | 200, 943512 | `e1afffd53a9df09dd46c146980be4835aa0dc65b2a405595fb5fcaece5f22a0b` | arXiv identifier and title page | PDF page 1 |

**Not checked:** journal versions against the preprints; errata; other companies' versions of these scores; a competitor's critique of #AQ, which the page leaves out.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision fe6973b056c1929ca8d51c2f4805041c7c08b04d

PASS. The review is the `Review:` line for this revision on [#200](https://github.com/alinademi/quantum-algos/issues/200).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
