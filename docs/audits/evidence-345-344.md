# Evidence page records (#345, #344)

The public page `/evidence/` lists the records in [claims.json](claims.json),
with page fields in [claims-extra.json](claims-extra.json). This file says what
was read for each record. It is the writer's account, not an independent review.

Base: `1fa29eaec151e254034fdc7a4b3b71549538e355`. Date: 2026-12-23.

## What was done

- 31 records are new: 20 theorems and 11 experimental results. Six come from #340 unchanged.
- Theorems: a record was added only where an audit file on main holds the argument,
  not just a verdict. The writer read each argument and the lesson line. No status of an
  existing claim was raised. Ledger proofs were not re-derived line by line a second time.
- Outside sources: the body was a saved copy whose SHA-256 was recomputed, or a
  versioned URL fetched again with the same bytes. The place was found by searching the
  text and reading around it. No copy is kept in Git.
- Experiments: values were read in the source body. No experiment or simulation was
  repeated. Derived numbers are worked again by `rules` in `src/lib/evidence.ts`; the page shows the result
  beside the printed number and `src/components/site/evidence.test.ts` checks it.
- Not included: results with no ledger entry (for example the Micius satellite), and
  claims whose ledger gives only a verdict.

## Records

Evidence paths are under `docs/`, at the revision pinned in the record.

| id | status | evidence lines | outside source | what was read and checked |
|---|---|---|---|---|
| no-cloning-distinct-rays | PROVEN | audits/batch-04.md:217-219 | none | Record from #340, unchanged. Read NC2: the inner product step, orthogonality and the channel dilation match the statement. |
| no-cloning-universal | PROVEN | audits/batch-04.md:217-219 | none | Record from #340, unchanged. Follows from NC2 with the pair /0⟩, /+⟩. |
| bell-hensen-2015-chsh | SOURCE-VERIFIED | audits/batch-03.md:585 | hensen-2015-loophole (sha256 c4acd5fca8) | Record from #340, unchanged. Read the ledger row. New page fields checked in the source: S, 245 trials, 220 hours (p. 6), p at most 0.039, 0.019 (p. 6), 1.3 km. No data link found in this version. |
| np-in-bqp | UNRESOLVED | audits/batch-12.md:752-755 | none | Record from #340, unchanged. Read the lines: they give the known inclusions and the open status, no proof either way. Shown as open. |
| low-rank-unrestricted-normalized-sampling | FALSE | audits/stops/dequantization.md:12-18 | none | Record from #340, unchanged. Read the rank 2 counterexample and its query bound. Shown as false, with its replacement. |
| low-rank-column-space-normalized-sampling | PROVEN | audits/batch-14-residuals.md:32-40 | none | Record from #340, unchanged. Read steps 1 to 6 of the restricted proof; they use the column space condition the statement names. |
| no-signaling-local-channel | PROVEN | audits/stops/no-go-theorems.md:16-17 | aaronson-2018-qclec (sha256 81ac13def4) | Read the trace argument in the ledger. Source p. 46 names the theorem; the proof is the ledger lines. |
| teleportation-one-ebit-two-bits | PROVEN | audits/stops/teleportation.md:24-26 | watrous-2025-understanding (sha256 152c46edc5) | Read the branch algebra and the arbitrary-input Kraus argument. Source p. 105 analyses the protocol. |
| superdense-coding-capacity | PROVEN | audits/stops/superdense.md:26, audits/stops/superdense.md:28 | watrous-tqi (sha256 c8f3011658) | Read the Bell-basis argument and the 2 log d upper bound. Source p. 375 gives the protocol; the upper bound is the ledger proof. |
| holevo-bound | PROVEN | adversarial-science-audit-2026-11-30.md:55-63 | watrous-tqi (sha256 c8f3011658) | Read relative entropy monotonicity to Holevo in the 2026-11-30 audit. Source p. 307 states Theorem 5.49. |
| quantum-data-processing | PROVEN | audits/stops/data-processing.md:10-14 | watrous-tqi (sha256 c8f3011658) | Read the Petz contraction proof, supports included. Source p. 288 states Theorem 5.35. |
| strong-subadditivity | PROVEN | audits/stops/strong-subadditivity.md:11-12 | watrous-tqi (sha256 c8f3011658) | Read the reduction to data processing. Source p. 289 states Theorem 5.36. |
| chsh-tsirelson-bound | PROVEN | audits/stops/tsirelson.md:23, audits/stops/tsirelson.md:27 | cirelson-1980-chsh (sha256 0f2168e891) | Read the deterministic bound, the operator square, the dilation step and attainment. Source p. 2 (scan, read as an image) states 2√2. |
| search-query-lower-bound | PROVEN | audits/stops/bbbv.md:25 | bennett-1997-strengths (sha256 7ade70e376) | Read the hybrid argument with its constant √N/12. Source pp. 7-8 give the hybrid lemma; the constant is from the ledger. |
| grover-optimal-fixed-queries | PROVEN | audits/stops/bbbv.md:27, audits/stops/bbbv.md:29 | zalka-1999-optimal (sha256 5a65281cdc) | Read the angle argument and the matching Grover rotation. Source p. 1 states optimality; the exact sin² form is the ledger proof. |
| deutsch-jozsa-query-separation | PROVEN | audits/batch-08.md:155-162 | cleve-1997-revisited (sha256 2f4e608d20) | Read the one-query amplitude and the classical bounds. Source p. 7 gives the circuit; the classical bounds are the ledger proof. |
| bernstein-vazirani-queries | PROVEN | audits/batch-08.md:176 | cleve-1997-revisited (sha256 2f4e608d20) | Read the Fourier step and the decision tree bound. Source p. 7 gives the circuit; the classical bound is the ledger proof. |
| simon-query-separation | PROVEN | audits/batch-08.md:188-190 | simon-1997-power (sha256 09d2e807b1) | Read the sampling count and the classical lower and upper bounds. Source p. 6 states Theorem 3.2; classical bounds are the ledger proof. |
| knill-laflamme-condition | PROVEN | audits/stops/error-discretization.md:9 | knill-1997-qec (sha256 756239de9d) | Read necessity and sufficiency in the ledger. Source p. 13 states Theorem 3.2. |
| eastin-knill | PROVEN | audits/stops/transversal-gates.md:6 | eastin-2009-transversal (sha256 7b08440c2c) | Read the Lie group argument. Source pp. 2-3 state non-universality; finiteness up to phase is the ledger proof. |
| gottesman-knill-simulation | PROVEN | audits/batch-07.md:303, audits/batch-07.md:316 | gottesman-1998-heisenberg (sha256 4c5f0b3c81) | Read the stabilizer update and measurement proof. Source p. 19 states the theorem. |
| solovay-kitaev-length | PROVEN | audits/batch-07.md:456-468 | dawson-2005-solovay (sha256 4cd7033be2) | Read the net, commutator recursion and counting bound. Source p. 4 states Theorem 1. The lower bound is the ledger proof. |
| naimark-dilation | PROVEN | audits/batch-05.md:385-387 | watrous-tqi (sha256 c8f3011658) | Read the isometry and its unitary extension. Source p. 117 states Theorem 2.42. |
| choi-kraus-characterization | PROVEN | audits/batch-05.md:413-422 | watrous-tqi (sha256 c8f3011658) | Read the Kraus and Choi directions and the trace condition. Source p. 90 states Theorem 2.22. |
| entropic-uncertainty-quantum-memory | PROVEN | audits/stops/entropic-uncertainty.md:10-11 | berta-2010-memory (sha256 76dd2e058a) | Read the relative entropy proof; it uses data processing. Source p. 6 states Theorem 1. |
| helstrom-bound | PROVEN | adversarial-science-audit-2026-11-30.md:69 | watrous-tqi (sha256 c8f3011658) | Read the spectral projector argument. Source p. 136 states Theorem 3.4. |
| bell-shalm-2015-pvalue | SOURCE-VERIFIED | audits/batch-03.md:587 | shalm-2015-bell (sha256 e4f16a8d1e) | p-values, 177,358,351 trials (Table I, p. 8). The paper says raw data will be made available; no link in this version. |
| gbs-jiuzhang-2020 | SOURCE-VERIFIED | audits/batch-12.md:275 | zhong-2020-jiuzhang (sha256 08b8ee00b3) | 50 inputs, 100 modes, up to 76 clicks. The paper says all data are in the manuscript or supplement. The supplement link answered 200; not opened. The same site did not open over https on 2026-12-23, so the link stays http. |
| gbs-jiuzhang4-2025 | SOURCE-VERIFIED | audits/batch-12.md:263 | liu-2026-jiuzhang (sha256 525f4d50af) | 1,024 states, 8,176 modes, 3,050 detection events. The data link in reference 42 answered 200; contents and licence not checked. |
| rcs-sycamore-2019-xeb | SOURCE-VERIFIED | audits/batch-12.md:197 | arute-2019-supplementary (sha256 c9872c1e05) | 2.24 ± 0.21, and 0.10 systematic, 0.18 statistical (p. 41); quadrature gives 0.206. The pinned ledger row gives the 0.18 and 0.10 parts. Dryad licence read from the Dryad API. |
| rcs-sycamore-2019-classical-estimate | SOURCE-VERIFIED | audits/stops/advantage.md:35 | arute-2019-supplementary (sha256 c9872c1e05) | Table XI (p. 57): m = 20, 10,000 years, 0.2% fidelity. |
| rcs-pan-2022-classical-sampling | SOURCE-VERIFIED | audits/batch-12.md:149 | pan-2022-sycamore (sha256 e37d2b18d1) | 2^20 samples, fidelity about 0.0037 = 2^-8 × 0.9565, about 15 h, 512 V100. Repository licence read with gh. |
| surface-code-willow-2024-below-threshold | SOURCE-VERIFIED | audits/stops/physical-vs-logical.md:37 | google-2024-threshold (sha256 9ba05a64df) | Table S1 (p. 13) errors for distance 3, 5, 7 and Λ. A weighted fit gives 2.137 ± 0.021; without weights, from distances 3 and 7 only, 2.132. Zenodo licence read from the Zenodo API. The paper version read does not use the name Willow, so the record does not either. |
| hardware-willow-2024-t1 | SOURCE-VERIFIED | audits/stops/t1-t2.md:59 | google-2024-willow-spec (sha256 53f451a593) | Spec sheet p. 1: 68 ± 13 µs and 98 ± 32 µs. The sheet does not say what ± means. |
| resource-gidney-2025-rsa2048 | SOURCE-VERIFIED | audits/stops/physical-vs-logical.md:38 | gidney-2025-million (sha256 3c42eedf9a) | Under 1,000,000 qubits and under a week; 12.07 h, 9.2 shots, 93.3% (p. 20). The printed formula has 9.1 where the text says 9.2; 9.2 gives the printed 4.63 and 4.96 days. Zenodo licence read from the Zenodo API. |
| surface-code-fowler-2012-threshold | SOURCE-VERIFIED | audits/stops/threshold.md:8 | fowler-2012-surface (sha256 eaeb6b9d12) | 0.57% per step, a simulated value without stated uncertainty. No data link found. |
| logical-t-gate-perlin-2026 | SOURCE-VERIFIED | audits/stops/ft-algorithm-demos.md:93 | perlin-2026-ft (sha256 71a1cd038b) | 2.7(4) from the dephasing model (p. 11), which the paper calls a poor fit; 1 − 0.960^(1/16) = 0.00255 against the printed 2.6(4). Data statement read. |
