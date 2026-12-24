# real-time-decoding: lesson build (#265)

[Issue #265](https://github.com/alinademi/quantum-computing-central/issues/265). Writer evidence for a new lesson. Written 2026-12-24 for commit 042725fcf0eef3aea283ce0b725e2419e5f9802d. Line numbers refer to `src/content/stops/real-time-decoding.mdx` at that commit.

**Scope:** the decoder must keep pace with the rounds of checks, about a million per second on superconducting chips, or a backlog builds up. **Needs:** decoders, control-electronics. **Neighbours:** decoders owns the methods and their thresholds, control-electronics the wiring and signals; this lesson owns speed, delay and the backlog.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rt-01 | A decoder slower than the data builds a backlog (3, 16, 30) | Model result | PROVEN | P1; Terhal p.23; Google v1 p.5 | none |
| rt-02 | With one decoder in order and each waiting gate needing all earlier rounds, D_(k+1) >= f D_k, equality and D_k = f^(k-1) D_1 when waits follow at once; the sum (45 to 49) | Theorem under a model | PROVEN | P1, unit tests | model stated beside it |
| rt-03 | A pile with no waiting gate grows only linearly (49) | Model result | PROVEN | P2; Terhal p.24 | only when f > 1, said |
| rt-04 | Superconducting chips: a round about 1 µs, about a million per second; 1.1 µs in Google's run, about 900,000 per second (18, 26, 45) | Hardware figure | SOURCE-VERIFIED | Google v1 p.5; Battistel p.2; 1/1.1 µs = 909,091 per second | said for superconducting chips only |
| rt-05 | Ions and spins allow more time (26) | Review's estimate | SOURCE-VERIFIED | Battistel p.2 | none |
| rt-06 | Speed (rounds per second) and delay (time for one answer) differ; delay may exceed a round (6, 30, 31, 51) | Definitions; one example | SOURCE-VERIFIED | Google v1 p.6; Caune p.1 | none |
| rt-07 | Some gates, such as the T gate, need the current fix first (33) | Theory | SOURCE-VERIFIED | Terhal p.23; Google v1 p.5 | said as "may have to wait" |
| rt-08 | Worked example: 100 rounds, 200 µs, 200 rounds, 400 µs, 400 rounds; 102,400 ten waits later (35) | Arithmetic | PROVEN | P3 | none |
| rt-09 | Decoding windows side by side can raise the decoding rate; a simulated proposal (20, 37) | Proposal | SOURCE-VERIFIED | Skoric v2 pp.1, 3 | reported, not proved here |
| rt-10 | Google, 27 August 2024: live, distance 5, 72 qubits, workstation, 63 +- 17 µs up to 10^6 rounds of 1.1 µs, no feedback; 0.35% live against 0.269% offline at 24 µs per cycle (6, 39, 55) | Experiment | SOURCE-VERIFIED | Google v1 pp.5, 6 | preprint v1; the journal version was not read |
| rt-11 | Caune, 8 October 2024: live, FPGA, Rigetti superconducting, 8-qubit stability experiment, below 1 µs per round, 9.6 µs = 6.5 + 3.1 µs for 9 rounds, feedback included (56) | Experiment | SOURCE-VERIFIED | Caune v1 pp.1, 2, and Section II for what the experiment tests | preprint |
| rt-12 | Higgott and Gidney, 14 January 2025: simulated data, distance 17, 0.1% circuit noise, under 1 µs per round for X and Z, one core of an M1 Max, decoding only (57) | Benchmark | SOURCE-VERIFIED | Sparse Blossom v2 pp.1, 25 | arXiv v2; journal text not compared |
| rt-13 | Lab rows and the guess (63 to 65) | Calculation | PROVEN | P1 to P3; tests play the waits one by one and use the closed sum | made-up settings, said |

## Proofs

**P1.** Rounds arrive one every t_r. One decoder takes them in order, t_d each, f = t_d / t_r. Count rounds as a continuous amount. Let D_k be the rounds not decoded when wait k starts. The gate needs exactly these, so the wait lasts D_k t_d. In that time D_k t_d / t_r = f D_k rounds arrive. The decoder was busy with the old ones, so all new ones are still waiting: the pile at the end of wait k is f D_k. If the next wait starts at once, D_(k+1) = f D_k, so by induction D_k = f^(k-1) D_1. If there is a gap before it, the pile changes at rate 1/t_r - 1/t_d during the gap, which is not negative when f >= 1, so D_(k+1) >= f D_k. With no gaps the first k waits add up to t_d D_1 (1 + f + ... + f^(k-1)) = t_d D_1 (f^k - 1)/(f - 1) for f not 1, and k t_d D_1 for f = 1.

**P2.** With no waiting gate and a decoder that is never idle while rounds are waiting, after time T there are T/t_r rounds made and at most T/t_d decoded. For f > 1 the decoder is always behind after the start, so the pile is T (1/t_r - 1/t_d): linear in T. In one second with times in µs this is 10^6/t_r - 10^6/t_d; for f <= 1 it is 0.

**P3.** t_r = 1 µs, t_d = 2 µs, f = 2, D_1 = 100. Wait 1 lasts 200 µs and 200 rounds arrive. Wait 2 lasts 400 µs and 400 arrive. Ten waits after the first is k = 11: D_11 = 2^10 x 100 = 102,400.

## Source errors and errata

Terhal, arXiv 1302.3428v7, p.23, gives the wait for D_k bits at r_proc bits per unit time as "r_proc D_k". It should be D_k / r_proc. The conclusion, exponential growth, is unaffected. The lesson does not quote the expression.

## Registry changes

Added: battistel-2023-realtime, caune-2024-realtime, skoric-2022-parallel, one pick (terhal-2015-qec). The google-2024-threshold pick now opens the pinned PDF at Section V instead of the abstract page. Already listed: google-2024-threshold, terhal-2015-qec, higgott-2023-blossom, ibm-course-toolsadvantage (existing pick; Section 5.1 of its page was opened). The curriculum row now says which chips the million rounds per second holds for, and lists Caune et al. The offline reference check passes; the live link check was not run.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `reference-check/1.0`, logged out.

| Key | Version | Bytes | SHA-256 | Read |
|---|---|---|---|---|
| google-2024-threshold | arXiv 2408.13687v1 | 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | PDF pp. 1, 5, 6 |
| terhal-2015-qec | arXiv 1302.3428v7 | 1905577 | `527ad18f17e6b85eb6dfc8e69403c77448e7eafbdadadcc386a7f1caa3984b2c` | PDF pp. 23, 24 |
| caune-2024-realtime | arXiv 2410.05202v1 | 7964035 | `f616a3f9e66d6365576d3deb31b6314b8d5e83442197f7583e3c8c3a027e7162` | PDF pp. 1, 2, Sections II to IV |
| higgott-2023-blossom | arXiv 2303.15933v2 | 4871803 | `706cf03ee388fa418a2cac5275e2b8405512f5478eebd6e850a602d01804baf2` | PDF pp. 1, 25 |
| battistel-2023-realtime | arXiv 2303.00054v2 | 1463912 | `4774df84e9c8e35c0c2d2ab8933a2a2acb236b2907efaecf5a0f713a6e1f5756` | PDF pp. 1, 2 |
| skoric-2022-parallel | arXiv 2209.08552v2 | 4090858 | `8c9b5bef09bed5001b9d220e76631041de4e1de10f18dfb012d13446bb2e9648` | PDF pp. 1, 3 |
| ibm-course-toolsadvantage (text form) | page | 110910 | `9c4d5df8d326d8b538c490e29bd98fad52a6fda34f2cdb234e3e1c5fd44d3041` | Section 5.1 |

**Not checked:** the journal versions of the Google and Higgott and Gidney papers; later versions of the preprints; decoders on other platforms; the live link check; screen readers (#587).

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#265](https://github.com/alinademi/quantum-computing-central/issues/265).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
