# pennylane: lesson build (#270)

[Issue #270](https://github.com/alinademi/quantum-computing-central/issues/270). Writer evidence for a new lesson, 2026-12-24. Line numbers refer to `src/content/stops/pennylane.mdx` at commit d89f0db5b77fba70f6f9b914526c36a32b42b666. Sim `src/lib/sims/pennylane.ts`, tests `pennylane.test.ts`.

**Scope:** Xanadu's library for differentiable circuits and quantum machine learning across many backends. **Needs:** hello-quantum, variational (built).

**Model:** Lab: one qubit, E(theta) = cos(theta), slope from two shifted runs with shots drawn by the site's seeded generator, not by PennyLane.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| pl-01 | PennyLane is Xanadu's open-source Python library; a framework for differentiable programming with plugins to simulators and hardware (3, 18, 26) | Description | SOURCE-VERIFIED | Paper pp. 1-2; README | none |
| pl-02 | With finite shots the slope is an estimate that changes between runs (5, 6, 20) | Theorem | PROVEN | P2; the second listing | none |
| pl-03 | An angle in a gate changes the chances of reading 0 or 1 (16) | Theorem | PROVEN | P1 | none |
| pl-04 | The slope comes from two runs, shifted a quarter turn up and down (18) | Theorem | PROVEN | P1 | none |
| pl-05 | The paper names quantum machine learning models among the uses of PennyLane (67) | Description | SOURCE-VERIFIED | arXiv:1811.04968v4, p. 2 | none |
| pl-06 | First listing: 0.540, -0.841, 1.421, 0.149 on default.qubit and lightning.qubit (37, 61, 65, 76) | Recorded run | SOURCE-VERIFIED | "The run"; test recomputes from cos and sin | none |
| pl-07 | Second listing: five estimates, all within 0.02 of -sin 1 (81, 94, 97) | Recorded run | SOURCE-VERIFIED | "The run"; test | none |
| pl-08 | Standard error |cos theta|/sqrt(2N); 0.012 at theta = 1, N = 1000; four times the shots halves it (99) | Theorem | PROVEN | P2; test compares 400 seeded runs | none |
| pl-09 | parameter-shift uses the shift rule for supported operations with finite differences as fallback; default.qubit is written in Python (101) | Description | SOURCE-VERIFIED | `qnode.py` lines 254-256; `default_qubit.py` line 369 | none |
| pl-10 | Install line and versions (31, 103) | Recorded run | SOURCE-VERIFIED | README; "The run" | none |
| pl-11 | Lab rows, Guess, badge and not-shown list (107, 108) | Model output | PROVEN | P2; test | none |

## Proofs

**P1.** RY(theta)|0> = cos(theta/2)|0> + sin(theta/2)|1>, so E(theta) = <Z> = cos^2(theta/2) - sin^2(theta/2) = cos theta. Then (E(theta + pi/2) - E(theta - pi/2))/2 = (-sin theta - sin theta)/2 = -sin theta = dE/dtheta: exact.

**P2.** A shot gives +1 or -1 with mean m, so its variance is 1 - m^2. At theta +/- pi/2, m = -/+ sin theta, variance cos^2 theta. The mean of N independent shots has variance cos^2(theta)/N. The estimate is half the difference of two independent means: variance (1/4)(2 cos^2(theta)/N) = cos^2(theta)/(2N). At theta = 1, N = 1000: 0.5403/44.72 = 0.0121.

## The run

Python 3.12.13, pennylane 0.45.1, pennylane_lightning 0.45.0, NumPy 2.5.5, macOS, 24 December 2026, in a virtual environment made once for these builds. The listings were saved as files exactly as on the page and run with `python -I -B <file>`, with all network access denied (`sandbox-exec`, `(deny network*)`).

| File | SHA-256 | Printed |
|---|---|---|
| `step.py` (line 40) | `a6700903a20849e6b1c708051c0ffbe2c29da76c1bf98d4502658c93090ca73c` | `default.qubit: 0.540 -0.841 1.421 0.149`, the same for `lightning.qubit` |
| `shots.py` (line 79) | `43c9c2bb126e01bc00f351e594d24aea00020e33055af404f39ad13f534461ba` | `[-0.844, -0.826, -0.822, -0.853, -0.854]` |

## What goes out of date

Version, method names (`set_shots`), device names, the random generator.

## Source errors and errata

- None found in the parts used.

## Source manifest

Fetched on 2026-12-24, logged out, no cookies, user agent `research-reader/1.0`; arXiv PDF by pinned version. Bodies kept outside Git; nothing is copied. Web pages can change after this date; release tags and arXiv versions are pinned.

| Registry key | URL opened | Bytes | SHA-256 | Locations checked |
|---|---|---|---|---|
| pennylane-source-0-45-1 | https://raw.githubusercontent.com/PennyLaneAI/pennylane/v0.45.1/README.md | 8701 | `e513f75efd7e19b999169c21722b2c9a12f0c56761d5844c334a55f69dccf2c8` | installation |
| pennylane-source-0-45-1 | https://raw.githubusercontent.com/PennyLaneAI/pennylane/v0.45.1/pennylane/workflow/qnode.py | 38824 | `6dfe3db16ba82e12678a283a286e0003935783402d6b5545f1938e7739f01af2` | lines 254-256 |
| pennylane-source-0-45-1 | https://raw.githubusercontent.com/PennyLaneAI/pennylane/v0.45.1/pennylane/devices/default_qubit.py | 47600 | `fe3b5d0bffc81420441e18faaf3f42407036fc7e807ff893ff81b92e90a04054` | lines 368-369 |
| pennylane-docs | https://docs.pennylane.ai/en/stable/introduction/interfaces.html | 266350 | `7db298d317893795be8a05d8d2f4ed711a734383e9ce32653a3697765bf47bc8` | gradients, `diff_method` |
| bergholm-2018-pennylane | https://arxiv.org/pdf/1811.04968v4 | 1501955 | `d8d45d8fa978c2aa419f78cc7522da4d78c68a76878d4ec50dc368ecf959588a` | pp. 1-2 |

## Independent review, 2026-12-24, revision 2a0eea0d4777bc8dddaa6d3d2051a9d241522b3d

PASS. The review is the `Review:` line for this revision on [#270](https://github.com/alinademi/quantum-computing-central/issues/270).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Browser suite on this revision: 1930 of 1930. Large-text sweeps run at once: seven of eight passed; the 390px light one timed out on /learn/readout-mitigation/ under load and passed when run alone. Not run: screen reader (#587).
