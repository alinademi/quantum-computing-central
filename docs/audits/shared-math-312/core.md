# #312 part A: shared math core

Base `e5d80996d4a77c173f0e30fba26c7c1809a6563d`. Files: `src/lib/quantum.ts`, `src/lib/sims/gate-lab.ts`, `gate-lab-checks.ts`, `decomposition-support.ts`. Audit only: no code or lesson change.

Rerun from the repo root (node 24, no packages needed):

```
node docs/audits/shared-math-312/core-check.mjs            # or: ... core-check.mjs /path/to/other/root
```

Output of that run: [core-output.txt](core-output.txt). A count of checks is not evidence by itself; "Not covered" below says what is left.

## Result

- All functions below behave as stated for the inputs tried. No wrong value shown to a reader was found.
- One finding, A1 (P2, [#608](https://github.com/alinademi/quantum-computing-central/issues/608)), in the test helper `checkLabs`.

## Older proofs and whether they still apply

`quantum.ts` is the same git blob as at `a6079f0d` (#385). `gate-lab.ts` is the same blob as at `6c39bb66` (#384). All four files are the same as at `692cdcde`. So these proofs are linked, not redone:

- [385.md](../repairs/385.md), "Proof and domains": raw weights, `abs2`, `probs`, `norm2`, `probOne`, `normalize`, `measureQubit`, `draw`, `sample`.
- [384.md](../repairs/384.md), "Independent derivations" 1 to 3: `apply`, `control`, `inverse`, `probability`, `branch`, joint readout, `mixture`, `estimateShots`.
- [383.md](../repairs/383.md) is about search and walk files, not these.

## Conventions

q0 is the leftmost (most significant) bit. `inner(a,b)` conjugates `a`. Angles are radians in `quantum.ts`, degrees only in `deg`, `angles` and `rotation`. `R_P(t) = exp(-itP/2)`. `phaseRotation(P,t) = exp(-itP)` (full angle). Matrices act on column vectors; a list of ops runs left to right, so the later matrix is on the left. All match the table in [science-rules.md](../../science-rules.md).

## Ledger

"Use" = number of non-test files that import the name (`.ts` and `.astro`). Calls inside the same file are not counted. Proof keys P1 to P9 are below the tables. Every row is also exercised by `core-check.mjs`.

### quantum.ts

| Function | Promise, assumptions | Use | Status, proof |
|---|---|---|---|
| `C`, `State`, `Matrix` | types: pair, list, list of rows | 44, 80, 64 | n/a |
| `c(re,im=0)`, `add`, `sub`, `mul`, `scale(a,k)`, `conj` | complex arithmetic, binary64; `scale` takes a real | 122, 60, 31, 76, 62, 37 | PROVEN P1 |
| `abs2`, `abs` | squared modulus, modulus; tiny values go through `hypot` | 53, 31 | PROVEN P1, 385 |
| `arg(a)` | `atan2(im,re)` in [-pi, pi]; sign of a zero `im` picks the branch at -1 | 3 | PROVEN P1. `phase.ts` wraps the result and tests zero amplitudes first |
| `expi(t)` | exp(it); exact table when `t === k*(pi/4)` in binary64 and abs(k) <= 32; no snapping otherwise | 30 | PROVEN P2. Exact zeros in labs rely on it |
| `basis(n,i)` | unit vector i of 2^n, 0 <= n <= 30, else RangeError | 29 | PROVEN P3 |
| `ket0`, `ket1`, `plus`, `minus` | the four named qubit states, fresh arrays | 37, 13, 13, 10 | PROVEN P3 |
| `fromBloch(theta,phi)` | cos(theta/2), e^(i phi) sin(theta/2); Bloch point (theta, phi) | 14 | PROVEN P6 |
| `norm2(s)` | sum of abs2; finite entries assumed | 17 | PROVEN 385 |
| `normalize(s)` | same direction, norm 1; dense finite nonzero, else RangeError | 12 | PROVEN 385 |
| `inner(a,b)` | sum conj(a_i) b_i; equal length or RangeError | 47 | PROVEN P4 |
| `tensor(a,b)` | a is the slow (left) factor | 22 | PROVEN P3 |
| `probs(s)` | raw weights abs2, no clamp | 68 | PROVEN 385 |
| `readoutProbs(s)` | probs with (1, 1+1e-12] set to 1 | 0 | PROVEN by definition; no runtime caller (note N1) |
| `I X Y Z H S T`, `P(phi)` | textbook gates; `P` = diag(1, e^(i phi)) | 4 to 43 each | PROVEN P5 |
| `RX RY RZ(t)` | exp(-itP/2) | 7, 34, 11 | PROVEN P5 |
| `matVec`, `matMul`, `dagger`, `kron` | dense linear algebra; no unitarity assumed; shape errors throw in the first two | 56, 45, 36, 18 | PROVEN P7. `dagger`, `kron` assume nonempty rectangular input |
| `apply1(s,u,q,n)` | u on wire q; rejects zero or bad state, bad wire, non 2x2 u; u need not be unitary | 22 | PROVEN P8 |
| `controlled(s,u,controls,t,n)`, `cnot` | u on t where all controls are 1; no controls = `apply1` | 3, 15 | PROVEN P8 |
| `probOne(s,q,n)` | raw weight of q = 1; a probability only for unit s | 2 | PROVEN 385 |
| `measureQubit(s,q,rand,n)` | outcome 1 iff rand() < relative weight of 1; never an absent branch; returns unit state | 5 | PROVEN 385 (up to binary64 rounding at interval ends) |
| `draw(p,rand)`, `sample(p,shots,rand)` | half open intervals; never a zero chance outcome; p within 1e-12 / 1e-10 | 28, 12 | PROVEN 385 (same limit) |
| `rng(seed)` | mulberry32; same seed, same stream in [0,1); period 2^32 | 2 | SOURCE-VERIFIED P9. No claim of statistical quality |
| `bloch(s)` | (<X>,<Y>,<Z>) of a unit qubit; does not check length or norm | 14 | PROVEN P6 |
| `label(i,n)` | ket text, n bits, q0 left | 1 | PROVEN P3 |

### gate-lab.ts

| Function | Promise, assumptions | Use | Status, proof |
|---|---|---|---|
| `Values`, `Control`, `Row`, `Diagram`, `Step`, `Lab`, `Op` | types | up to 143 | n/a |
| `choice`, `defaults` | control record; first option of each control | 140, 29 | PROVEN by definition |
| `deg`, `angles` | degrees to radians; menu 0 to 360 | 29, 3 | PROVEN by definition |
| `displayProbability`, `idealProbabilityText` | meters only: below 1e-15 shows 0, above 1-1e-15 shows 1, marked with "≈" | 1, 3 | PROVEN by definition (cases) |
| `num`, `complex` | 6 significant digits; abs < 1e-12 prints 0 | 1, 12 | PROVEN by definition. Display, not exact support |
| `shotDescription`, `row`, `details`, `stateStep` | text and records; expected raw attempts = n/p | 1, 160, 27, 32 | PROVEN by definition |
| `ket`, `kets`, `product`, `bits`, `bstate` | named states, q0 left; `bstate` takes 1 to 30 bits | 20, 5, 44, 15, 5 | PROVEN P3 |
| `describeState(s)` | remembered ket name, else up to 4 terms above abs2 1e-20; display only | 1 | PROVEN by definition |
| `eye`, `permutation(n,map)` | size 1 to 1024; maps basis x to map(x); not a bijection throws | 7, 9 | PROVEN P7 |
| `control(u,count,on)` | u on the block whose leading (control) bits equal `on` | 20 | PROVEN 384 |
| `SWAP`, `op`, `cx`, `ccx`, `swap` | op records, wires listed control first | 5, 49, 36, 8, 4 | PROVEN P7 |
| `G`, `gate(name,wire)` | named gates; SX = HSH = square root of X; unknown name throws | 2, 49 | PROVEN P5 |
| `rotation(axis,degrees,wire)` | exp(-itP/2), exact at multiples of 180 degrees, period 720 | 9 | PROVEN P5 |
| `apply`, `runOps`, `inverse` | ordered wires, any linear map; `inverse` is the adjoint, an inverse only for unitaries | 13, 5, 7 | PROVEN 384 |
| `sequence` | step i holds U_i ... U_1 start | 67 | PROVEN P7 |
| `matrixRows`, `densityRows` | rows of M; entries of the outer product s s† | 6, 0 | PROVEN P7 |
| `probability`, `branch` | raw projected weight; unit conditional state, null when absent | 12, 8 | PROVEN 384 |
| `mixture` | sum of p_b abs2(psi_b), unit states | 2 | PROVEN 384 |
| `distribution` | clamps only 1e-12 roundoff at 0 and 1; does not validate p | 47 | PROVEN by definition |
| `phaseRotation(P,t)` | exp(-itP), needs P*P = I; full angle | 10 | PROVEN P5 |
| `fidelity` | abs2 of inner product, unit states | 14 | PROVEN P4 |
| `matrixGap`, `maxColumnGap` | largest entry difference; equal shapes assumed (note N3) | 18, 0 | PROVEN by definition |
| `fullMatrix(n,ops)` | column j = circuit applied to basis j | 16 | PROVEN P7 |
| `stateDistribution`, `measurementDistribution` | Born weights, listed wire order | 0, 5 | PROVEN 384 |
| `partialReadout`, `alternateReadout`, `stepDistribution`, `stepAmplitude`, `stepEstimate`, `readoutLabel` | marginal or reordered readout hides amplitudes and estimates | 0, 1, 1, 1, 1, 1 | PROVEN by definition (all ordered wire lists up to 4 qubits) |
| `estimateShots(p,counts,values)` | empirical mean, ideal mean, ideal SE = sigma/sqrt(N) | 1 | PROVEN 384 |

### gate-lab-checks.ts and decomposition-support.ts

| Function | Promise, assumptions | Use | Status, proof |
|---|---|---|---|
| `close(a,b,eps=1e-9)` | fails unless abs(a-b) < eps; NaN fails | tests only, 51 files | PROVEN. Absolute tolerance: values under 1e-9 cannot be told from 0 |
| `state`, `matrix` | equal length, each entry within 1e-9, phase counts | 41, 28 | PROVEN for dense inputs (note N4). Uses `q.abs`, `q.sub`, checked here by P1 |
| `phase`, `all`, `value` | e^(it) M; all strings; numeric row, missing row throws | 14, 8, 28 | PROVEN by definition (note N4) |
| `checkLabs(ids)` | every control combination: finite unit states, valid distributions, no NaN rows, "matrix equality readouts" zero | 61 | **FALSE** in part: finding A1. It checks invariants only, never an independent value |
| `applyExactSupport(example,mode,a,b,ops,steps)` | replaces certified zero amplitudes by exact 0; throws on another circuit or a nonzero (> 1e-12) masked value | 1 (`decomposition.ts`) | PROVEN, see below |

## Proofs

- **P1.** Definitions of complex numbers: (a+bi)(x+yi) = (ax-by) + (ay+bx)i; abs(z)^2 = re^2 + im^2. Checked with exact Gaussian integers.
- **P2.** e^(ik pi/4) has period 8 in k and the eight values are 0, 1, -1 and ±sqrt(2)/2 parts. The code returns that table only on exact float equality, so nearby angles are not moved. Degrees -360 to 360 in steps of 45 all reach the table. Beyond that, some do not (405, 495, 675, 765 and more): they get cos/sin, about 1e-16 off zero. `rotation` has its own exact branch.
- **P3.** Index i = sum of b_w 2^(n-1-w). So |i>|j> with j on n bits has index i 2^n + j, which is the flatMap order in `tensor`; `basis`, `bits`, `label` write the same digits.
- **P4.** `inner` is the sum conj(a_i) b_i, the definition in the rules. `fidelity` is its squared modulus.
- **P5.** For P*P = I the series gives exp(-ixP) = cos x I - i sin x P. x = t/2 gives RX, RY, RZ with the Pauli P; x = t gives `phaseRotation`. In `rotation`, t = 180m degrees gives t/2 = 90m, so cos and sin come from m mod 4 (720 degree period). H S H = (1/2)[[1+i,1-i],[1-i,1+i]], whose square is X.
- **P6.** For psi = (a,b): <X> = 2 Re(a* b), <Y> = 2 Im(a* b), <Z> = abs2(a) - abs2(b). With a = cos(t/2), b = e^(if) sin(t/2): (sin t cos f, sin t sin f, cos t).
- **P7.** Matrix product, adjoint and Kronecker product are the code's index formulas. A permutation matrix with M[map(j)][j] = 1 sends e_j to e_map(j). Linearity gives column j of a circuit as its action on e_j, and step i as the ordered product.
- **P8.** With m = 2^(n-1-q), the pairs (i, i+m) with bit q of i zero partition the indices; `apply1` applies u to each pair. A target-only map does not change control bits, so taking the new value where all controls are 1 and the old value elsewhere is the controlled map.
- **P9.** Compared line by line with `mulberry32` in [bryc/code PRNGs.md](https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32) (fetched 2026-12-22, SHA-256 `432df82ca72e71f1e73c98b7cb15ea6c3e9f482c6940bbaf7a27b1a70559bd76`), and with a BigInt copy for 9 seeds. The state step 0x6d2b79f5 is odd, so it visits all 2^32 states.

### Support certificates

- Zeros are exact: `src/lib/sims/decomposition-support.py` reduces each amplitude exactly (SymPy). Run here unchanged with SymPy 1.14.0 in a temporary venv outside the repo: "All six exact support tables verified." Its side relations were rechecked by hand: z^32-z^16+1 is the 96th cyclotomic polynomial; with cos(a1) = sqrt(3/5), cos(a2) = sqrt(3/8), 4 c2 s2 = sqrt(5/2) = 5 c1 s1 and 2 cos(a1) cos(a2) = 3/sqrt(10) = 3 c1 s1.
- Separate check in `core-check.mjs`, 320-bit integers, own matrices and own two-level factoring: 6720 amplitudes; the 2236 shown as 0 are below 2^-250, all others at least 0.059. So no zero is missing and none is false. All 72 (example, mode, input) settings.
- `npm test` does not run the Python script (SymPy is not a project package).

## The check can fail

Each mutation was applied alone to a copy of `src/lib` outside the repo, then `core-check.mjs <copy>` was run. The unchanged copy exits 0. All nine exit 1.

| Mutation (exact replacement) | First rows that fail |
|---|---|
| sign: in `RY`, `c(-h.im)], [c(h.im)` swapped to `c(h.im)], [c(-h.im)` | RY, rotation, support masks |
| conjugation: `mul(conj(x), b[i])` to `mul(x, b[i])` | inner, fidelity |
| wire order: `apply1` `1 << (n - 1 - q)` to `1 << q` | apply1, controlled, cnot |
| wire order: `apply` `2 ** (n - w - 1)` to `2 ** w` | apply, runOps, fullMatrix |
| factor: `bloch` `2 * ab.re` to `ab.re` | bloch |
| sign: `phaseRotation` `-h.im` to `h.im` | phaseRotation |
| factor: `rotation` `turns / 180 % 4` to `turns / 90 % 4` | rotation |
| certificate: one mask digit `edcb73a50a50` to `...51` | support masks |
| helper: `eps=1e-9` to `eps=1e-6` | helpers reject wrong values |

## Finding A1 (P2, [#608](https://github.com/alinademi/quantum-computing-central/issues/608)): checkLabs does not read all it says it reads

`gate-lab-checks.ts` says "Matrix equality readouts are checked over all settings". It picks them by a label regex, and rejects a row only if its whole text is NaN or Infinity.

- Missed labels that are matrix equalities: "Braid relation gap" (`topological-model`), "Maximum entry difference" (`circuit-identities`, identities other than Z vs I), "Gap PQ vs ±QP" (`pauli-strings`).
- Missed bad values: "NaN%" and "NaN + NaNi" (what `pct` and `complex` print for NaN).
- Reproduction: the "checkLabs on a fake lab" rows of `core-check.mjs`. A one-step lab with row "Braid relation gap" = 0.5, or "NaN%", passes `checkLabs`.
- A reader sees nothing wrong today: the three rows are 0 for every setting (checked in `core-check.mjs`). `topological-model` and `circuit-identities` also test the matrices directly. No test found that reads "Gap PQ vs ±QP".
- Duplicate search (open and closed: "gate-lab-checks", "checkLabs", "NaN row test helper"): none found.

## Notes, not defects

- **N1.** 385.md says GateLab readouts use `readoutProbs`. Now they use `endpointProbability` (the #384 version), with the same clamp. `readoutProbs`, `densityRows`, `maxColumnGap` have no runtime caller. (P3 at most: record wording.)
- **N2.** `expi` snapping beyond ±360 degrees, see P2. The shared angle menu stops at 360.
- **N3.** `matrixGap(a,b)` ignores entries of a larger `b`. No caller found that can send unequal shapes; test helpers check lengths first.
- **N4.** `state` skips holes in a sparse first argument; `value` reads an empty string as 0. No caller can send these.

## Not covered

- Branches: under `node --experimental-test-coverage`, `gate-lab.ts` and `decomposition-support.ts` are at 100% lines and branches. In `quantum.ts` one line is not run: the `draw: no outcome has a chance above 0` throw (line 204). It cannot be reached, because accepted weights sum to about 1. `gate-lab-checks.ts` is at 100% lines and branches when all `*.test.ts` files run; in `core-check.mjs`, `checkLabs` runs only in a child process.
- Values: not every float. Extreme ranges rest on the 385 and 384 arguments. Matrices up to 4 qubits (states up to 6), non-menu angles only as sampled.
- `decomposition.ts`, lesson text, pages and browser behavior are not part of this file's audit.
- One-off sweep, script not committed: 140 labs, 21749 control combinations, no "NaN", "Infinity" or "undefined" in titles, notes or rows. `controlled-gates`, `qdrift`, `single-qubit-unitary` were sampled with a stride.
- Full suite on this branch after `npm ci`: `npm test` 3404 pass, 0 fail.
