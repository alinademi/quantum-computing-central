# hybrid-hpc: lesson build (#238)

[Issue #238](https://github.com/alinademi/quantum-computing-central/issues/238). Writer evidence for a new lesson. Audited 2026-12-24 at commit fb90cabac7d97a4308f3a2542a412107c85ef9fa. Line numbers refer to `src/content/stops/hybrid-hpc.mdx` at that commit. Model `src/lib/sims/hybrid-hpc.ts`, tests `hybrid-hpc.test.ts`, lab entry `src/lib/labs/hybrid-hpc.ts`.

**Scope:** quantum processors as accelerators next to CPUs and GPUs, schedulers, and fast links (NVQLink). **Needs:** hybrid-loops and cloud, both built; the optimizer loop is linked, not repeated.

**Model:** a sum of four times that do not overlap, and one made-up deadline test. Every number in the lab and the worked example is made up.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hh-01 | Three loops by when classical work happens (3, 20-22, 36-40) | Framing | SOURCE-VERIFIED | 2312.09733v3 pp.19, 21, 23; 2405.05068v3 p.1 | The grouping in three is ours; each loop is sourced |
| hh-02 | Myth: only the link's time can shrink; about 5% in the made-up step (5-6) | Calculation | PROVEN | P1; tests | none |
| hh-03 | Kitchen picture and where it breaks (16-26) | Teaching picture | PROVEN as a picture | P1, P2 for the hatch; hh-01 | none |
| hh-04 | CPU, GPU, accelerator; a QPU added to a supercomputer as an accelerator (32) | Definition and source fact | SOURCE-VERIFIED | 2312.09733v3 p.19 | none |
| hh-05 | Job schedulers, scripts, queue; SLURM, TORQUE; real-time and near-time quantum nodes (34) | Source fact and proposal | SOURCE-VERIFIED | 2312.09733v3 p.21 | The two node kinds are the authors' suggestion, said |
| hh-06 | Inside one run: coherence deadline; error correction and dynamic circuits (38) | Source fact | SOURCE-VERIFIED | 2312.09733v3 pp.19, 23 | none |
| hh-07 | NVQLink design, over Ethernet (42) | Source fact | SOURCE-VERIFIED | 2510.25213v1 p.1 | Vendor preprint, named |
| hh-08 | Test: 3.84 µs mean, 3.96 µs max, about 1,000 packets, FPGA to GPU and back, no quantum processor, no calculation (42) | Measurement | SOURCE-VERIFIED | 2510.25213v1 pp.10, 12 | The setup on p.10 lists no quantum processor; the GPU loops packets back |
| hh-09 | 2.1 s and 2.000004 s; parts may overlap in a real system (44-46) | Calculation | PROVEN | P1; tests | Made up, said |
| hh-10 | Time per step and the bound t/(t - t_link); in-run test (52-56) | Derivation | PROVEN | P1, P2 | Assumption "no overlap" stated |
| hh-11 | Scheduler resources held for the job; co-allocation; NVQLink's tens of microseconds and CUDA-Q calls (58) | Source fact | SOURCE-VERIFIED | 2312.09733v3 p.21; 2510.25213v1 p.1 | none |
| hh-12 | Experiment: 77 of 133 qubits, 6400 Fugaku nodes, upper bounds, about 1.5 h at 64 nodes, N2 within tens of mEh of HCI; for scale the usual target, 1 kcal/mol, about 1.6 mEh; [4Fe-4S] worse than classical and better than random strings (60) | Experiment on hardware | SOURCE-VERIFIED | 2405.05068v3 pp.6, 7, 9; 2601.04621v2 pp.2, 5 | Authors' report. The target is given for scale, with no verdict. p.2 calls about 1 kcal/mol chemical accuracy; p.5 gives 100 mEh as 63 kcal/mol, so 100/63 = 1.59 mEh |
| hh-13 | Same paper: simulations suggest circuits that could pick better than HCI; more study needed (60) | Simulation and authors' statement | SOURCE-VERIFIED | 2405.05068v3 pp.10, 12 | Said to be simulations |
| hh-14 | Critique: ideal sampling, N2 and [2Fe-2S]; repeats or larger sets; their conclusion; the problems grow significantly with an approximate circuit, LUCJ; scaling sign and faster sampling needed (62) | Simulation | SOURCE-VERIFIED | 2501.07231v5 pp.9, 25-26; 2405.05068v3 p.6 (the experiment used a truncated LUCJ circuit) | Given as the authors' conclusion, no verdict |
| hh-15 | Neither paper reports a speedup over the best classical methods (64) | Reading of both | SOURCE-VERIFIED | 2405.05068v3 p.10; 2501.07231v5 pp.25-26 | none |
| hh-16 | Lab rows, guess, badge "Resource model" (68-70) | Model output | PROVEN | Tests; browser pass | Numbers said to be made up in the lab |

## Proofs

**P1.** With no overlap, t = N_s τ + t_c + t_l + t_q. Setting t_l to 0 is the most any link can do, so t_new >= t - t_l and t / t_new <= t / (t - t_l). Made-up step: 10,000 x 100 µs = 1 s; 1 + 1 + 0.1 = 2.1 s; 1 + 1 + 0.000004 = 2.000004 s; 2.1 / 2.000004 = 1.05.

**P2.** Inside one run, the answer must be back before the qubits' allowed wait ends, so link time plus computing time must be no more than that wait. The lab uses a made-up wait of 100 µs and computing time of 1 µs.

## Reported results

The experiment, the simulations, the conclusions of both chemistry papers and the NVQLink timing are quoted with their setups. They were not rerun.

## Newer versions and replies

One web search on 2026-12-24 found that both chemistry papers have journal versions (Science Advances, 2025; Journal of Chemical Theory and Computation 21, 6811, 2025) and found no published reply by either group. The journal sites refused automated requests, so the latest preprint versions were read instead: 2405.05068v3 and 2501.07231v5. The first does not cite the second.

## Source errors and errata

None found on the parts used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL. "Pages read" lists the pages whose passages were used.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| alexeev-2024-hpc | https://arxiv.org/pdf/2312.09733v3 | v3 | 4648360 | `64201a9df390169f227e13bd2c974c89e1438e3b9fd1e43818e75d1dc8b01fe4` | 19, 21-23 |
| caldwell-2025-nvqlink | https://arxiv.org/pdf/2510.25213v1 | v1 | 4909104 | `08896922d5151f7b59e4cba0837baee66ad0ccb9520c772d7658998a8028bddc` | 1, 2, 10, 12 |
| robledo-moreno-2024-chemistry | https://arxiv.org/pdf/2405.05068v3 | v3 | 22815824 | `d3a24bd3267cd56feb935891dd3b9185058c33bb17c17371704ba57223738439` | 1, 2, 6, 7, 9, 10, 12 |
| reinholdt-2025-qsci | https://arxiv.org/pdf/2501.07231v5 | v5 | 1420185 | `dca98ef0730cd900f4b1b8cbca882a28cf34db096a158fb6df6edeb2cb7c6cb1` | 1, 4, 9, 14, 16, 17, 25, 26 |
| zhai-2026-femoco | https://arxiv.org/pdf/2601.04621v2 | v2 | 23596681 | `5ce200f36aa0edff51bef4fee9f43e0600e72dbfcfcb31278b5f663ee697563a` | 2, 5 |

Earlier versions 2405.05068v2 and 2501.07231v2 were fetched first and are not the basis of any claim.

## Independent review, 2026-12-24, revision 74c2cf41cbab289cf3eed77573adc11e8b1e127d

PASS. The review is the `Review:` line for this revision on [#238](https://github.com/alinademi/quantum-computing-central/issues/238).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
