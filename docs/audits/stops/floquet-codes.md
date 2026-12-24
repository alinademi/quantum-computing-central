# floquet-codes: lesson build (#225)

[Issue #225](https://github.com/alinademi/quantum-computing-central/issues/225). Writer evidence for a new lesson. Audited 2026-12-24 at commit d1214120de8e23bbc729c7e62b3cf776573ff062. Line numbers refer to `src/content/stops/floquet-codes.mdx` at that commit. Sim `src/lib/sims/floquet-codes.ts`, tests `floquet-codes.test.ts`.

**Scope:** codes whose checks change each round (honeycomb code), built only from two-qubit measurements. **Needs:** stabilizers, repeated-rounds (both built). Fixed-check codes, rounds and detectors, the toric code and decoding belong to their own lessons.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fc-01 | Description and answer (2, 3) | Summary | covered by fc-03 to fc-10 | those rows | none |
| fc-02 | Myth: each step leaves a different code; one of two logical operators is updated with it (5, 6) | Theorem, reported | SOURCE-VERIFIED | Hastings and Haah pp. 5-7 | myth wording is a judgment about what readers believe |
| fc-03 | Kid picture: neighbors asked in turns (16-23) | Picture | covered by fc-05, fc-06 | proofs 2, 3 | breaks stated |
| fc-04 | Student: definition, honeycomb, two-qubit checks (29, 31) | Definition | SOURCE-VERIFIED | Hastings and Haah p. 2; letters by color allowed by its Remark | none |
| fc-05 | Worked example: six answers +1 -1 +1 +1 +1 -1 give Z on six = -1 (33) | Arithmetic | PROVEN | proof 1 | ideal measurements |
| fc-06 | 18 qubits: 0 logical as one fixed set, 2 when the checks take turns (35, 43-53) | Derived | PROVEN, with the ranks computed | proofs 2, 3; tests on a second construction; Hastings and Haah pp. 3-5 for any size | 18-qubit torus |
| fc-07 | In simulations with controlled-NOT circuits the surface code stood more noise (37) | Simulation, reported | SOURCE-VERIFIED | Gidney and others p. 1 | simulated |
| fc-08 | A Pauli error flips two hexagons for good; the same-letter one reads wrong once if struck between halves (55) | Derived | PROVEN | proof 4; state vector test; all 162 settings | perfect measurements, one error |
| fc-09 | Order matters; inner logical fixed, outer updated each step, period six (57) | Theorem, reported | SOURCE-VERIFIED | Hastings and Haah pp. 5-7 | not proved here |
| fc-10 | A threshold exists, also with faulty checks (59) | Theorem, reported | SOURCE-VERIFIED | Hastings and Haah pp. 12-13 | stated as their argument |
| fc-11 | Thresholds: SD6 0.2-0.3% against surface 0.5-0.7%; EM3 1.5-2.0% (59-62) | Simulation, reported | SOURCE-VERIFIED | Gidney and others pp. 1, 3, 6 | simulated, correlated matching, December 2021; surface compared only in SD6 |
| fc-12 | No honeycomb logical memory found; plaquettes run on IBM chips; other Floquet codes have run: Floquet-Bacon-Shor with error detection, and a compass code 4.4%/2.9% and 4.11%/2.56% per round (64-68) | Experiment; search result | SOURCE-VERIFIED; first part UNRESOLVED as a fact about the world | Wootton pp. 1-2; Sun and others pp. 1-2; McLauchlan and others pp. 2, 3, 5, 18 | Wootton and McLauchlan are preprints; neither run is a honeycomb code; which runs were left out is stated |
| fc-13 | Lab rows, Guess, badge, not-shown list (72-75) | Model output | PROVEN (numerical) | proofs 2-4; tests | none |

## Proofs

**1. Example.** For Z on six qubits, the three XX sides cover each corner once, as do the three YY sides. XY = iZ on each qubit, so (X^6)(Y^6) = i^6 Z^6 = -Z^6. Their answers multiply to +1, so Z^6 = -1.

**2. Fixed set.** 27 checks multiply to X Y Z per qubit, a multiple of 1: at most 26 independent; rank 26 computed. Commuting products are closed loops: 8 hexagons and 2 torus loops, 10 (computed). (26 - 10)/2 = 8 gauge qubits; 18 - 10 - 8 = 0.

**3. In turns.** A hexagon of color c is P_c on six corners and equals, up to sign, the product of its sides of colors c+1 and c+2, measured in consecutive steps. It commutes with every check: sides of other colors overlap it in two qubits or none, a side of color c sticking out has the letter P_c. So after four steps all nine are in the group and stay. The group holds the 9 last checks and 9 hexagons, with two relations (all hexagons multiply to 1; the three hexagons of the last color equal the nine checks of that color). At most 16; rank 16 computed. 18 - 16 = 2.

**4. Errors.** A Pauli error flips a commuting set's value exactly when they anticommute: hexagons of another letter. For the same letter, a reading taken half before and half after includes, in the later half, one side check at the qubit with another letter, which anticommutes; so that reading flips once.

## Not used

- Planar versions (Haah and Hastings, arXiv:2110.09545) and Majorana performance (Paetznick and others, arXiv:2202.11829).
- The curriculum's journal text of Hastings and Haah (Quantum 5, 564): arXiv v2 was read.

## Experiments

Web searches on 2026-12-24 (honeycomb Floquet code logical memory on hardware) found no experiment with the honeycomb code's logical qubits: for that code, theory, simulation, circuit design and Wootton's check measurements only. Other Floquet codes have run (fc-12).

## What goes out of date

The experiment sentences.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| hastings-2021-floquet | https://arxiv.org/pdf/2107.02194v2 | 750564 | `a8f76fa6c335330eb754b6ff969152c58ddd4a8837b99ecd0d9b1ec3d524f763` | title and authors on p. 1 | PDF pp. 1-7, 12, 13 |
| gidney-2021-honeycomb | https://arxiv.org/pdf/2108.10457v2 | 5009051 | `057ea087e8fadfa3c4be3b62f1602e03282a04c0372654d30ddb8559e91de751` | title and authors on p. 1 | PDF pp. 1-3, 6 |
| wootton-2022-floquet | https://arxiv.org/pdf/2210.13154v1 | 673991 | `f2394f87cc5989459ce9506d6c0e3c9820f3498b02298778928dcb7c54aa0a93` | title and authors on p. 1 | PDF pp. 1, 2 |
| sun-2025-floquet-bacon-shor | https://arxiv.org/pdf/2503.03867v4 | 4299534 | `752b9e255e776deeaec0aafebc57de95ad238fcd297635f62eb553f62fa6c745` | title and authors on p. 1 | PDF pp. 1-4 |
| mclauchlan-2026-compass | https://arxiv.org/pdf/2610.11658v1 | 1955683 | `b0f6c474043714156120b7de91381bc7364fa3ffc5fb9d4704f745b05f8fa9ef` | title and authors on p. 1 | PDF pp. 1-3, 5, 18 |

Bodies fetched at unversioned addresses: the version is the stamp printed on p. 1. Gidney and others' journal version (Quantum 5, 605) was identified through api.crossref.org.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#225](https://github.com/alinademi/quantum-computing-central/issues/225).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
