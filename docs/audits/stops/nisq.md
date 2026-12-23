# nisq — independent scientific audit (#86)

**Pin:** `10ee8dd14d3e0d76305aea35b7ac527e53d7603a` (main); 2026-12-04 Vancouver. [Issue #86](https://github.com/alinademi/quantum-algos/issues/86); [batch #415](https://github.com/alinademi/quantum-algos/issues/415). Evidence only, no lesson/simulator or coverage change. Independent review pending; not a release certificate.

**Scope:** [docs/curriculum.md#L476](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/docs/curriculum.md#L476): noisy intermediate-scale machines, physical qubits without full correction. Needs: circuits, qubit. Read pinned [src/content/stops/nisq.mdx](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/content/stops/nisq.mdx), [src/lib/sims/nisq.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/nisq.ts), [src/lib/sims/nisq.test.ts](https://github.com/alinademi/quantum-algos/blob/10ee8dd14d3e0d76305aea35b7ac527e53d7603a/src/lib/sims/nisq.test.ts), shared math-lab/Guess and applicable gates, older adversarial audit and hardware/QEC seam findings. Prior observations are not current proofs.

**Acceptance and advance challenge:** all depths, worked values, mathematical hypotheses, primary body evidence, permitted controls, honest model and reader access. Observer pre-work challenge: dated terminology, zero faults ≠ accuracy, independent vs coherent errors.

## Claim ledger

Line numbers refer to pinned MDX unless marked sim. Equivalent statements are grouped only where the same model holds.

| Claim ID | Statement / location | Type and conditions | Status | Evidence | Finding or gate |
|---|---|---|---|---|---|
| nisq-01 | Preskill named NISQ 2018, 50–few hundred historically, now descriptive not fixed count/complexity (2–3,16,24,34) | Historical source; descriptive term | **SOURCE-VERIFIED** | Preskill §4.1 & §4 |  |
| nisq-02 | Widths and reliable depths separate; gate/idle/prep/readout noise; count alone not reliable circuit or advantage (3,6,16–18,24–28,34,44) | Qualitative regime; no universal scaling | **PROVEN** | P1 counterexample and model scope; source examples |  |
| nisq-03 | m=nd, P0=(1−p)^m, P≥1 complement, 100×10×0.001 -> .368 <.5; exp approximation when mp² small (18,26,36–42; sim) | Independent Bernoulli gates, same p, nonzero n,d; exact endpoints | **PROVEN** | P1 logarithm bound, 80 settings |  |
| nisq-04 | Zero faults not probability of correct outcome; errors can cancel or be coherent/correlated (18,26,42) | Model limitations | **PROVEN** | P1 two-X cancellation and Z on \|0⟩; no general success inference |  |
| nisq-05 | 53 physical Sycamore 2019; >6100 atom array 2025; Willow below-threshold memory not universal fault tolerance (28,44) | Dated demonstrations, not record ranking | **SOURCE-VERIFIED** | Arute body/Fig.1, Manetsch Fig.1, Google Fig.2 memory |  |
| nisq-06 | Logical operations, repeated syndrome, appropriate noise conditions vs NISQ (18,28,44) | Fault-tolerance context not an asserted threshold proof | **SOURCE-VERIFIED** | Willow and Preskill; explicit no guarantee from memory alone |  |
| nisq-07 | No state evolution, idle/prep/measurement errors; 0/1 endpoints, underflow flag; Guess <half (lab, sim) | Illustrative probabilities | **PROVEN** | P1 and checker |  |

## Independent argument and falsification

**P1.** m=nd independent Bernoulli fault opportunities. Joint probability none is product (1−p)^m; complement exactly 1−that. At m=1000,p=.001, .999^1000=.3676954. For 0≤p<1, log(1−p)=−p−Σ_{k≥2}p^k/k; remainder magnitude ≤p²/[2(1−p)] so relative exponential approximation is justified when mp²/(1−p)≪1. At p=0 Pnone=1, p=1 Pnone=0 for m>0. Positive p increases chance of any fault monotonically with m (strict for p∈(0,1)). Two X faults cancel; Z acting on |0⟩ changes no observed bit, thus any fault does not imply wrong answer; coherent fault model need not even have Bernoulli events. Compare independent power calculation and stable complement with 80 valid settings, tiny values flagged once underflow. No extensive output accuracy or quantum advantage follows. Guess correct <half.

Historical Preskill scale is dated, not a claimed cutoff. Physical count and protected memory are not a universal logical circuit demonstration; budget and fault model vary by device.

## Primary source body locations (checked 2026-12-04)

- Preskill, *Quantum computing in the NISQ era and beyond*, Quantum 2,79 (2018), 1801.00862v3, §4.1 historical scale and §4.
- Arute et al., *Quantum supremacy using a programmable superconducting processor*, Nature (2019), 1910.11333v2, Fig.1 and 53-qubit sampling body.
- Manetsch et al., 2403.12021v4 Nature (2025), Fig.1 and loading body, >6100 physical atoms; Google Quantum AI, *Quantum error correction below the surface code threshold*, Nature (2025), 2408.13687v1, Fig.2 memory logical errors, not general universal logical computer.

## Lab and release evidence

- Independent [checker](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-check.mjs) (Node v24.22.3) checked **80** valid settings, Guess answer **0** (zero-based index); invalid menu/missing/extra inputs, and lesson-specific domains. Tests are evidence over the stated finite domain, not a theorem proof.
- Static labels, unit and precision disclosures inspected directly (not all are machine assertions): Compared preparation row, per-gate independent fault chance, approximation and underflow wording, no correct-answer probability claim.
- Pinned baseline: 3,269 tests passed, zero failures/skips; typecheck 803 files, zero errors/warnings, 181 hints; build 345 pages; coverage guard retained historical/queued stale warnings, zero reviewed entries. No lesson repair/deployment or CI run asserted.
- Chromium 158.0.8127.0, Playwright and axe 4.14.1, 8 visits at 320/390/768/1280 px, light/dark, reduced motion, 24 depth scans, real control recompute/reset, keyboard Guess/level, math, target sizes, overflow and console: no automated problems. Native screen reader unavailable and manual contrast incomplete: [#510](https://github.com/alinademi/quantum-algos/issues/510). [Browser evidence](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-browser-results.jsonl).
- [Scoped link results](https://github.com/alinademi/quantum-algos/blob/issue-415-audit-batch-19/docs/audits/batch-19-link-results.txt): 43/46 requests 200, 1 PMC 203, 2 IBM 403 (curl; not proof of broken reader links). Actual body citations verified separately. Global canonical/reference access [#7](https://github.com/alinademi/quantum-algos/issues/7), [#9](https://github.com/alinademi/quantum-algos/issues/9); full `check-ref.py docs/references.md` hit its 180-second timeout, exit 124, not PASS.

**Disposition:** No confirmed defect; named examples and fault probabilities correctly scoped. Pending independent review; no self-approval or unconditional release PASS.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

Claude Sonnet writer, ticket #415. The ledger above stays as written against pin `10ee8dd14d3e0d76305aea35b7ac527e53d7603a`. Its curriculum row is unchanged at this revision. This section has no verdict; the reviewer gives it.

No lesson or sim line of this stop changed since the pin, and the earlier ledger has no open row. The earlier rows stand. Shared code did change (`MathLab.astro`, `guess.ts`, `quantum.ts`), so the tests and browser checks below were run again.

### Sources

Each reading-list row and inline link of the lesson, fetched logged out on 2026-12-22 with one script, 15 seconds between arXiv requests. Downloaded bodies are kept outside Git.

| Source | URL | Version | HTTP | Fetched (UTC) | SHA-256 | Licence as the site states it | Place checked and result |
|---|---|---|---:|---|---|---|---|
| manetsch-2024-tweezer | https://arxiv.org/pdf/2403.12021v4 | v4 | 200 | 2026-12-22 | `abd0eef3e6be178d68037230a4e8ec8b43e88c93881d5771377cc825ea78bb70` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | Over 6,100 atoms; two-qubit gates not shown. Supports. |
| preskill-nisq | https://quantum-journal.org/papers/q-2018-08-06-79/pdf/ | - | 200 | 2026-12-22 | `06fd0388985b6b9903ba585b07fb145b9ffe43a53f4e723f85e43fab93843d3b` | not established | §4.1, "50 to a few hundred" qubits, PDF pp.4–5. Supports. |
| hagar-2024-quantcomp | https://plato.stanford.edu/entries/qt-quantcomp/ | - | 200 | 2026-12-22 | `d37c669232d38147fec5cc11d57dc7f1db512ab4febb1a97e9a1e351497d4783` | not established | Anchor #Real exists, §4 Realisations. Supports. |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687v1 | v1 | 200 | 2026-12-22 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | http://creativecommons.org/licenses/by/4.0/ | Memory below threshold. Supports. |
| arute-2019-sycamore | https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor/ | - | 200 | 2026-12-22 | `bc7131667983fdd091afe677bc6fc742cc64fdbca8af3db2e4052e75cf165d4f` | not established | Publisher page: 53 qubits, 2019. Supports. |

### Lab, numbers and browser

- `node --test src/lib/sims/nisq.test.ts`: 3 of 3 pass.
- The batch checker `batch-19-check.mjs` from commit `04c61739`, run against current code (only its import paths changed): pass, 80 valid settings for this stop.
- Recomputed: 0.999^1000 = 0.367695.
- Real browser (Playwright Chromium, preview of a fresh build of `main` at `43ad07bb`; the later commits up to this revision touch only the map): 320, 390, 768 and 1280px, light and dark, reduced motion. All three levels, the right Guess answer, every lab choice, Calculate and Reset, no overflow, no console errors. No axe WCAG A/AA violation.
- Not run: screen reader (see #587); Safari and Firefox; the full live link replay (#7, #9).
