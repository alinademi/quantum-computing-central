# Batch 20 — Hardware and error correction (part 2, #416)

Audited current main `9900a05529e32cf134fd66b57f45181ec5eb1f60` (curriculum lines 484–493). Ten assigned stops; each report is on its own issue branch, linked at immutable published revisions. No lesson code, simulator code or tests modified; no merge, closure, or lesson release certification. Scope/Needs and all depths inspected, inferential and quantitative claims independently challenged; reports distinguish proof, empirical model/source, selected input vs full channel, and unverified gates.

| Ticket | Immutable evidence/derivation | Disposition |
|---|---|---|
| #89 | [error-correction](https://github.com/alinademi/quantum-algos/blob/9b73554142f4ec043bff5087606f4f71daab8fc0/docs/audits/stops/error-correction.md) | Scoped proof + simulation pass |
| #92 | [physical-vs-logical](https://github.com/alinademi/quantum-algos/blob/9b5d8c26a3c2c2c436778603cda5ca394e8e9958/docs/audits/stops/physical-vs-logical.md) | Scoped proof/fit verified; P3 comparison precision #518 |
| #93 | [repetition-code](https://github.com/alinademi/quantum-algos/blob/710bff824a965b6cbc43f0ed9b7be0ace8349b94/docs/audits/stops/repetition-code.md) | Scoped proof + simulation pass |
| #91 | [syndrome](https://github.com/alinademi/quantum-algos/blob/7a4bed698a5d5a134dc7b6cd4ea665aa2f00c762/docs/audits/stops/syndrome.md) | Scoped proof + simulation pass |
| #96 | [code-distance](https://github.com/alinademi/quantum-algos/blob/d4bb0b61e8ab4f044dbb5900315eec5f23d087fb/docs/audits/stops/code-distance.md) | Scoped proof + simulation pass |
| #95 | [error-discretization](https://github.com/alinademi/quantum-algos/blob/f7863b102b6876c5c7ca77fe85632cb5c7ed28e4/docs/audits/stops/error-discretization.md) | Current lesson proof passes; P2 curriculum counterexample #515 |
| #94 | [shor-code](https://github.com/alinademi/quantum-algos/blob/b07720ec1c46e2074b6ae95cb936910995ac68a5/docs/audits/stops/shor-code.md) | Scoped proof + simulation pass; P3 reading pinpoint #517 |
| #98 | [steane-code](https://github.com/alinademi/quantum-algos/blob/e2682075a365d282cc79d2be05cc7849fc159945/docs/audits/stops/steane-code.md) | Scoped proof + simulation pass |
| #97 | [stabilizers](https://github.com/alinademi/quantum-algos/blob/7d42b8f6c3ce6da9bcf099f0ef66446c6e015086/docs/audits/stops/stabilizers.md) | Scoped proof + simulation pass |
| #99 | [five-qubit-code](https://github.com/alinademi/quantum-algos/blob/cf6271ad684a556810ef608f2d1b5174ee353d33/docs/audits/stops/five-qubit-code.md) | Construction/minimality/CSS proof pass; P2 Rains classification not independently proven #516 |

## Independent mathematical evidence

The ten reports include proofs of CNOT encoding, ideal syndrome instruments, arbitrary-channel Knill–Laflamme necessity and sufficiency, exact distance and sharp correction bound, signed stabilizer projector rank/normalizer, all single-Pauli correction for Shor/Steane/five-qubit codes, degeneracy, and quantum Singleton minimality even for nonstabilizer/degenerate codes; CSS impossibility proven via entropy equality plus an independent exhaustive search. Rains local-equivalence theorem sourced precisely, independent classification remains #516, not concealed by enumeration. Fowler empirical fit reproduced independently, not universal empirical law; original bodies (Shor OCR, Steane, KL, Laflamme, Bennett, Rains, Terhal, Gottesman, Google, Bravyi, Gidney) used at exact locations. No proof of an empirical fit assumed.

## Reproducible artifacts on the same pinned source

- [Independent checker](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-check.mjs), [actual numerical/test/build/typecheck logs summary](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-results.txt): 45 focused and 3,269 full tests pass; 345-page build succeeds; 803-file typecheck 0 errors/0 warnings, 181 hints. Exact finite checks: 66 bit-flip, 144 repetition, 42 syndrome, 96 rotation, 24 resource, 9 distance settings (+1152 classifications), 168 Shor, 98,304 Steane and 6,144 five-qubit state/error pairs, 30 stabilizer settings. Algebraic enumeration all 4^5,4^7,4^9 Paulis; 374 binary subspaces, 2,077 orthogonal CSS rank-4 pairs max d2. 21 stabilizers weight4 +42 weight6 in Steane; 42/189 weight-two faults recover; 0/90 five-qubit weight-two recover. All independent assertions pass. Text input readout rows for syndrome/residual/fidelity checked exhaustively for five/Steane; other row mapping inspection and all dropdown calls; explicit invalid input and Guess comparisons. Exact finite computations do not establish every continuous classification claim.
- [Browser script](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser.mjs), [80 actual visit records](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-browser-results.jsonl): 320/390/768/1280 × light/dark; 240 level renders, 176 control exercises; wrong/right keyboard Guess, Calculate/Reset, valid/invalid Pauli text, math, layout, hit targets, reduced-motion preference, no automated axe violations/page errors; manual contrast incomplete/no native AT, #514.
- [Scoped reference replay](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-ref-check.py), [source results](https://github.com/alinademi/quantum-algos/blob/89a6f0624a9005e58a961a03adbf6e532b5b75a7/docs/audits/batch-20-source-results.txt): 29 reading picks, 60 inline links (17 external), 19 registry rows, 14 arXiv title matches, DOI title/year checked; direct IBM HTTP403 access limitations, indexed official bodies and author PDFs, EC Zoo gzip anchor verification, OCR evidence for Shor but page pinpoint mismatch #517. Canonical full reference check timed out after 120s (exit 124), not a pass, #513. Textbook original and short Steane PRL limited, alternate author body checked.
- Coverage guard: 340 built records, 240 historical, 100 queued, 0 reviewed; guard exit 0 and 14 mutation tests OK. Manifest remains queued since independent branches are not merged on main and unresolved gates remain; this index records actual branch evidence.

## Follow-up tickets and gate disposition

P1 none established; P2 #515 curriculum scope overgeneralizes syndrome projection (actual lesson correctly explains), #516 independent uniqueness classification gap; P3 #517 Shor reading target and #518 LDPC error-rate precision. Required release gates #513 source access/canonical replay and #514 native/manual AT remain open. Scientific proof and simulator validations are not universal fault-tolerance or physical hardware verification. No all-clear: all audit tickets stay open for review, distinct handoffs remain unresolved.

Observer challenged the plan before work, then reviewed drafts, derivations, primary bodies and actual test/browser logs; requested norm assertion, GF(4) scalar closure and exact source pinpoints, all addressed and rerun. Final immutable candidate review and issue comments to be recorded separately.

## Dated link record, 2026-12-22 (#513)

Scope: the source and reader links of the ten lessons of this batch. No lesson, sim, claim or link changed here.

### Canonical replay

Weekly-links run 50975493481, `check-ref.py docs/references.md --links`, at `07da43ca9a646ab53c14bca42551c9a8da7357bb`, 2026-12-22. The whole run failed (52 problems across the site). The ten lesson files have not changed since that commit, and no reading row of these lessons changed. It reports two lines for this batch:

- steane-code, eczoo: page citation title does not match source.
- five-qubit-code, eczoo: page citation title does not match source.

Both are checker false alarms. The page title is the code's own name with its parameters. Both pages were opened logged out on 2026-12-22:

| Page | Title | id="description" | HTTP | SHA-256 of the body |
|---|---|---|---|---|
| https://errorcorrectionzoo.org/c/steane | [[7, 1, 3]] Steane code | present | 200 | `de0baab8fea4cd82d74466a5d33cafbf7617d4ce9d1c24aa6f2c6aa7c8526bce` |
| https://errorcorrectionzoo.org/c/stab_5_1_3 | [[5, 1, 3]] Five-qubit perfect code | present | 200 | `9844bbe229860c09dd386f84235e2fa2a50e0a6b8e4bb610037942c62ad1f397` |

The earlier "anchor not found" result was from reading the compressed bytes. The replay reports no missing anchor for this batch.

### IBM links

The checks of 2026-12-05 and 06 recorded HTTP 403 from IBM. On 2026-12-22 22:59 UTC every IBM reading link of the ten lessons was opened logged out (`curl`, no cookies):

| Lesson | Page (under quantum.cloud.ibm.com/learning/en/courses/) | Section found | HTTP |
|---|---|---|---|
| syndrome | foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited | #syndromes | 200 |
| syndrome | foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes | #bit-flip-errors | 200 |
| physical-vs-logical | quantum-business-foundations/quantum-technology | #error-correction | 200 |
| repetition-code | foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes | #encoding-qubits | 200 |
| repetition-code | foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes | #modified-repetition-code-for-phase-flip-errors | 200 |
| repetition-code | tools-for-quantum-advantage/error-correction-ii | #12-a-worked-example-the-three-qubit-repetition-code | 200 |
| shor-code | foundations-of-quantum-error-correction/correcting-quantum-errors/shor-code | page "The 9-qubit Shor code" | 200 |
| error-discretization | foundations-of-quantum-error-correction/correcting-quantum-errors/discretization-of-errors | page "Discretization of errors" | 200 |
| code-distance | foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | #distance-of-a-stabilizer-code | 200 |
| code-distance | foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | #5-qubit-code | 200 |
| stabilizers | foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | #definition-of-stabilizer-codes | 200 |
| steane-code | foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | #7-qubit-steane-code | 200 |
| steane-code | foundations-of-quantum-error-correction/quantum-code-constructions/css-codes | #example-the-743-hamming-code | 200 |
| five-qubit-code | foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes | #5-qubit-code | 200 |

SHA-256 of the 8 page bodies:

- foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited: `446ec6d5a0e131f0b304d515a4a647c303d5d61ca05b145e7bbbe15c60fe205b`
- foundations-of-quantum-error-correction/correcting-quantum-errors/repetition-codes: `68c24b574c4be528f9ad91765a4d8c06208bfc81964925c02137d70c8a4177d6`
- quantum-business-foundations/quantum-technology: `2ec98880226d087958572426eeaa70661fc76e3e14895c05a744e34dc4e3976a`
- tools-for-quantum-advantage/error-correction-ii: `0db2f1597c3e394959629419e6812741791bbc754908eb74b64d80de3a4c086c`
- foundations-of-quantum-error-correction/correcting-quantum-errors/shor-code: `2699f62e560e11e3bff525b75892c40b04cb487ff894909a893a8e3707eab0cf`
- foundations-of-quantum-error-correction/correcting-quantum-errors/discretization-of-errors: `9edad51f006ca23bc75bf2ffd9313caece26e22717341bece7f1c07e107f1f82`
- foundations-of-quantum-error-correction/stabilizer-formalism/stabilizer-codes: `6c7ffa384db98d5510f4a29854c71d0b16457617174107e432bc5c828efa32d5`
- foundations-of-quantum-error-correction/quantum-code-constructions/css-codes: `6efe7d55fbb8b15e38c08b02b7efd35c7becb32ffc28cf2f47d8d68e0b2a5be7`

error-correction has no IBM reading link. The ten lessons have no inline IBM link.

### Shor scan page

The `#page=2` link to a course-folder scan of Shor 1995 is no longer on the site, so there is nothing to open. The source rule removed it (see [stops/shor-code.md](stops/shor-code.md)). The shor-1995-memory row in docs/references.md now has no URL and records the gap.

### Counts and limits

- Now: 28 reading rows and 16 inline links in the ten lessons. The issue recorded 29 and 17 at its pin.
- The other links passed the replay. They were not opened by hand again here.
- This is a scoped result for batch 20, not a site-wide pass (#9).
- Screen-reader check: not run, see #587.
