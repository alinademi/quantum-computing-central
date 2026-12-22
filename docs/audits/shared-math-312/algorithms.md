# Shared math audit: algorithm code (#312, writer B)

Code pinned to main `e5d80996d4a77c173f0e30fba26c7c1809a6563d`. Audit only: nothing under `src/` or `scripts/` changed.

Result: **no defect found**. All listed functions are PROVEN as exact math, under the limits below. Float accuracy is checked on the listed inputs, not proven. Observations are at the end.

## Rerun

```
node docs/audits/shared-math-312/algorithms-check.mjs            # this repo
node docs/audits/shared-math-312/algorithms-check.mjs <root>     # another tree with <root>/src/lib
```

Node 24.18.0, no packages needed, about 5 s. Summary output: [algorithms-output.txt](algorithms-output.txt). The check count is not evidence by itself. The "max error" column also holds display rows rounded to 6 digits (searchSteps, noncommuting) and ratio checks (estimateOdds).

Expected values are built inside the script: own complex arithmetic, own gate embedding, dense integer matrices and BigInt rationals for search, Chebyshev polynomials for Grover, a rotation-matrix circuit for amplitude estimation, a Jacobi eigensolver for `exp(-itH)`, direct root sums for Fourier. It imports the labs only to feed or compare them.

## Older proofs and code drift

`git diff` from the report commit to the pinned main is empty for every file: search and walks since `9c4a7afd` ([383.md](../repairs/383.md)), Fourier and support since `30636479` ([386.md](../repairs/386.md)), Hamiltonian since `71c0c307` ([387.md](../repairs/387.md)), spectral since `b370f49b` ([batch-10.md](../batch-10.md), "QSP pair theorem" and "Factored spectral prefix recurrence"). The helpers from `quantum.ts` and `gate-lab.ts` belong to writer A.

## Conventions seen in this code

| Topic | Convention | Where checked |
|---|---|---|
| Wire order | q0 leftmost (most significant); in `block` and `walk` the helper is q0 | qftOps, exactFourierSupport, block |
| Inner product | conjugates the first argument | reflect, density, expectation |
| Angles | radians. `CP` gate names show degrees as text only | qftOps |
| Fourier sign | QFT is `exp(+2 pi i xy/N)/sqrt(N)`, inverse is the adjoint; `phaseRegister` is `exp(+2 pi i k phi)`, phi in turns | fourier, qftOps, phaseRegister |
| Time | `exp(-itH)`, hbar = 1, time without units | evolve, twoEvolution |
| Spectral phase | `phase` means `exp(-i phi Z)`; `wx` true is `[[x,is],[is,x]]`, false is `[[x,s],[-s,x]]`, `s=sqrt(1-x^2)` | spectralPrefixes. qsp.mdx engineer text says the lab uses `e^{-i phi Z}` |

## Ledger

"Callers" counts non-test importers. "Edge" names callers that rely on an edge behaviour. Status is PROVEN for every row.

### algorithm-search.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `reflect(s, axis): State` | `(2\|a><a\| - I)s`; finite equal length vectors, unit axis within 1e-12 | 0 (tests only) | 383 "Reflection and graph". Complex and uniform axes against a dense matrix, applied twice; 6 rejects |
| `searchSteps(n, marked, rounds): Step[]` | Uniform start, then oracle and diffusion per round; exact BigInt numerators, rounded once; `rounds<=4096`, `n(2r+1)<=100000` | 3: grover, collision-finding, minimum-finding. Edge: minimum sends an empty marked set | 383 "Exact search". Every grover, collision and minimum setting, N=1, all marked, duplicates, N=2 at 4096 rounds, long runs; signs and exact zeros exact; 12 rejects |
| `groverChance(p, j): number` | `sin^2((2j+1) asin sqrt p)`; `p` in [0,1], `j` a whole number. Exact returns for p = 0, 1/4, 1/2, 3/4, 1 | 3: graph-queries, amplitude-amplification, triangle-finding. Edge: exact 0 and 1 | P1 below. All menu fractions, j 0..8, against exact Chebyshev rationals |
| `estimateOdds(p, m): number[]` | Ideal amplitude estimation outcome law, `m` a power of two | 4: amplitude-estimation, quantum-counting, mc-speedup, option-pricing. Edge: exact zero bins at p = 0, 1/2, 1 | P2 below. Every p and m of the four labs, plus m 1, 2, 4; mirror, sum, exact support; near 0, 1/2 and 1 (offset 2^-30) |
| `decoded(y, m): number` | `sin^2(pi y/m)`; exact 0, 1/2, 1 | 4: same four labs. Edge: `mc-speedup` gets radius exactly 0 at mean 1/2 | P3 below. m = 1..256 powers of two, y from -m to 2m |

**P1.** Grover's iterate is a rotation by `2 theta` in the good and bad plane, `sin^2 theta = p` (383 "Exact search"), so after `j` rounds the good weight is `sin^2((2j+1) theta)`. p = 0, 1 give p. p = 1/2: odd multiples of pi/4 give 1/2. p = 1/4: theta = pi/6, the value is 1 when `2j+1` is 3 mod 6 (`j` is 1 mod 3), else 1/4. p = 3/4: theta = pi/3, the value is 0 for the same `j`, else 3/4.

**P2.** The start state has weight 1/2 on each of two orthogonal eigenvectors with eigenphases `+phi` and `-phi` turns, `phi = theta/pi` (for p = 0 or 1 the two coincide, same result). So the law is `(D(phi - y/m) + D(-phi - y/m))/2`, with `D` the phase estimation law `phaseOdds` (386). `D` is even and 1-periodic, so the second term is the first at `m - y`. For p near 1/2: `sin(2 theta - pi/2) = 2p - 1`, so `phi = 1/4 + asin(2p-1)/(2 pi)`, and the shift by 1/4 is the index shift `3m/4` (`m>=4`). For p > 3/4: `phi = 1/2 - asin(sqrt(1-p))/pi`, index shift `m/2`. Near values: at m = 4, first order in `d` gives bin 0 = `2d^2` at p = 1/2 +- d, bin 2 = `d` at p = d, bin 0 = `d` at p = 1 - d.

**P3.** `sin^2(pi y/m)` has period `m` in `y` and is even, so reduce `y` to `k = min(r, m-r)`; k = 0, m/4, m/2 give 0, 1/2, 1.

### algorithm-walks.ts and walk-graph-layout.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `graph(n, kind): Matrix` | Simple adjacency of Path, Cycle, Complete, Hypercube; `n` 1..1024, cube needs a power of two. Cycle with n=2 is one edge | 6: WalkGraph, GraphQueryTrail, ctqw, spatial-search, graph-queries, triangle-finding. Edge: ctqw offers n=2 | 383. Exact against own edge lists, n 1..12, cube 1..32; 5 rejects |
| `evolve(h, s, time): State` | `exp(-ith)s` by Taylor steps; Hermitian `h`, any finite vector, work limit | 4: ctqw, glued-trees, spatial-search, condensed-matter. Edge: exact zeros off the start block; t=0 returns a copy | 383 "Walk exponential" (bound is for exact arithmetic). All settings of the four labs against Jacobi; X and Y sign, complex Hermitian, K_n closed form, disconnected graph; 8 rejects, 2 overflow rejects, tiny coupling |
| `vertex(n, i): State` | Basis vector `i` of `n` | 3: ctqw, glued-trees, quantum-walks | 383. All n 1..16; rejects |
| `subsets(n, r): number[][]` | All `r` element subsets of `0..n-1`, lexicographic. No input check | 3: element-distinctness, triangle-finding, GraphQueryTrail | The recursion picks increasing elements, each subset once, in order. n, r 0..9 against bit masks. Callers send whole numbers only |
| `hypercubeLayout(n)` | Points, radius and an SVG path per edge; for n = 8, 16, 32 | 1: WalkGraph | Exact endpoints for every cube edge, 12, 32, 80 edges; all inside the 340x260 box; each path stays over radius + 0.8 px from other disks; no two edges share 1 px for over a quarter of their length (401 samples, so sampled, not symbolic) |

Drawn edges and math edges: WalkGraph draws from `graph(n, kind)`. The spatial-search cube lab does not use that matrix (it evolves Hamming weight shells); the script evolves the full drawn cube and gets the same probabilities for every cube size, multiplier and time. GraphQueryTrail repeats the two edge edits of its sims (`Two components`, `Cycle plus chord`); read and equal.

### algorithm-fourier.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `range(n)` | `[0..n-1]`, n 0..100000 | 27 (labs, two pictures, algorithm-walks) | Trivial; rejects |
| `parity(x)` | Bit count mod 2, safe integers | 4: simon, simon-attacks, deutsch-jozsa, dqi | 386. 0..4999 and large values |
| `uniform(n)` | `n` entries `1/sqrt n` | 2: algorithm-search, spatial-search | 386. Exact doubles |
| `fourier(n, reverse)` | DFT matrix, n 1..1024 | 0 (tests only) | 386. n 1..40 both signs |
| `qftOps(n, reverse): Op[]` | H, controlled phases, swaps; equals the DFT on `n` wires, q0 most significant | 3: qft, phase-estimation, gradient-estimation | P4 below. Every basis state, n 0..6, both directions, with own gate embedding |
| `phaseRegister(m, phase)` | `exp(2 pi i k phase)/sqrt m` | 2: phase-estimation, gradient-estimation (negative phase) | 386. All settings of both labs with exact rational phases |
| `phaseOdds(m, phase)` | Phase estimation law, `m` a power of two; exact delta on the grid, no clipping | 2: qpca, algorithm-search. Edge: qpca guess needs exactly 1 | 386. Against direct root sums, m 1..64, 15 rational phases, offset 2^-40; exact delta and positivity |
| `gcd(a, b)`, `powMod(a, k, n)` | Safe integers; non-negative results | gcd 5: ModularOrbit, fourier-support, order-finding, regev-factoring, shor. powMod 2: regev, shor | 386. Brute force and BigInt powers |
| `orbit(a, n)` | Powers of `a` mod `n` until 1; needs gcd 1 | 3: ModularOrbit, order-finding, shor | 386. n 2..60, a -5..40, rejects when gcd > 1 |
| `periodOdds(m, r)` | Law of `y` after tracing the residue register; exact zeros | 1: order-finding | 386. Direct lane sums, including r > m |
| `convergents(y, m)` | Continued fraction convergents of `y/m`; `y>=0`, `m>=1` | 1: order-finding. Edge: y = 0 gives [0,1] | Euclid gives the partial quotients and `p_k = a_k p_(k-1) + p_(k-2)` (same for q) is the standard recurrence. All y for m = 1, 16, 64, 256 against backward evaluation |

**P4.** Input `|x_0 ... x_(n-1)>`. H on wire `i`, then the controlled phases from wires `j>i` (still basis states), leave wire `i` in `(|0> + e^(2 pi i 0.x_i...x_(n-1)) |1>)/sqrt 2`. After the swaps wire `k` holds `0.x_(n-1-k)...x_(n-1)`, which is `x/2^(k+1)` mod 1. The product over wires is `sum_y e^(2 pi i xy/2^n) |y>/sqrt(2^n)`. The reverse list is the adjoint.

### fourier-support.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `exactFourierSupport(n, reverse, exponents, den, steps): void` | Writes exact zero where the exact amplitude is zero, keeps the rest; throws on a mismatch. n 1..5, den 1..20 with root order 2^a or 5*2^a | 2: qft, phase-estimation | 386 (cyclotomic remainder). n 1..5, both directions, den 1,2,4,5,8,10,16,20 with every numerator, sparse and huge exponents, against own dense run with a clear gap (below 1e-11 or above 1e-4); both labs against the DFT; 10 rejects |

### spectral-polynomial.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `spectralPrefixes(x, phi, ops, wx): [C, C][]` | Column 0 of each prefix product; `\|x\|<=1`; exact zeros for dyadic menu x at phi = 0, pi/4, pi/2 | 4: qsp, qubitization, qsvt, SpectralCurve. Edge: exact zeros in the three labs | batch-10.md recurrence. Own 2x2 products for menu x, the curve grids, d 1..5, all op patterns; Chebyshev; `p(x) = T3(x) cos phi - i x sin phi`; all lab states |
| `validateSpectral(x, d, phi)` | Menu check only | 2: qsp, qubitization | Full menu accepted, 6 rejects |

### algorithm-hamiltonian.ts

| Function | Promise and assumptions | Callers | Proof and check |
|---|---|---|---|
| `twoTerm(a, b)` | `aX + bZ`, finite | 2: vqe, adapt-vqe | 387. Exact |
| `twoEvolution(a, b, t)` | `exp(-it(aX+bZ))`; I for t=0 or H=0 | 6: simulation, analog-simulation, trotter, qdrift, adiabatic-optimization, EvolutionCurve. Edge: t=0 and a=b=0 | 387 proof 1. Lab values, negative t, degenerate H=0, against Jacobi; subnormal cases; 4 rejects |
| `density`, `sandwich`, `combine`, `expectation` | `ss†`; `U rho U†`; `pA+(1-p)B`; `Re <s\|h s>`. No input checks; `expectation` assumes Hermitian `h` | qdrift (first three); expectation 4: vqe, adapt-vqe, classical-shadows, parameter-shift | Each is its definition. Random complex inputs; `expectation = tr(rho H)` |
| `block(a, b)`, `signal(x)`, `walk(a, b)` | Real contractions in [-1,1]; unitary | block: block-encoding, BlockEncodingPicture. signal: qsp. walk: qsvt | 387 proof 2. Exact layouts, endpoints and values 2^-50 inside them, unitarity; rejects |
| `pow(m, d)` | Square finite matrix, whole `d>=0` | 0 (tests only) | 387 proof 3. d 0..8, MAX_SAFE_INTEGER; 6 rejects |

Noncommuting cases (the file makes no error bound itself): trotter (first order `e^(-iXdt) e^(-iZdt)`, Z acts first; second order symmetric), qdrift (mean channel, state and error row), adiabatic (512 midpoint steps) match own products for every menu setting. Trotter error is nonzero and falls from r=1 to r=32.

## The script can fail

Each run used a copy of `src/lib` outside the repo with one change. All exited 1.

| Change | Caught by |
|---|---|
| Walk sign, `exp(+itH)` | evolve rows |
| `density` conjugates the wrong factor | density row, noncommuting row |
| `reflect` uses `<s\|a>` | reflect |
| Exact support reads wires in reversed order | exactFourierSupport, Fourier labs |
| QFT drops the swaps | qftOps (also two labs fail to load) |
| Spectral phase sign reversed | spectralPrefixes, spectral labs |
| `estimateOdds` divides by 3, not 2 | estimateOdds |
| Cube layout long arcs made straight | hypercubeLayout |
| `periodOdds` divides by m, not m^2 | periodOdds |

## Coverage

`node --test --experimental-test-coverage`: all lines and functions of the seven files run; branches are 100% except search 98.3% and Fourier 99.0%. Not run:

- `algorithm-search.ts` `ratio`, shift of the denominator (`quantum > 0`): needs a value of 2^53 or more, but the ratios here are at most `sqrt N`.
- `algorithm-search.ts` "search amplitude exceeds finite nonzero representation": needs a nonzero amplitude below the smallest double. No accepted setting is known to do it.
- `algorithm-fourier.ts` `sinc(0)`: needs a nonzero subnormal grid offset whose product underflows.

## Not covered

- No browser run. The `.astro` pictures were read, not executed.
- Lesson text, and lab math outside these files (for example the glued trees column reduction and the spatial search reference rate), is not audited here.
- Float accuracy is not proven, and is not checked outside the listed inputs (for example walks above 32 vertices, very large angles).

## Observations, not defects

- `reflect`, `fourier` and `pow` have no non-test caller.
- `hypercubeLayout(4)` gives NaN heights. No caller sends it (menu 8, 16, 32).
- `twoEvolution` returns the shared `I` object at t=0 or H=0. No caller changes it.
- 32 vertex cube picture: edges 0-2 and 0-4 (and alike) run about 2.5 px apart until vertex 1, and vertical edges cross some vertex numbers. In a standalone render of the paths each edge can still be followed. This was not checked on the live page.
- ctqw "Cycle" with 2 vertices is one edge, the same as "Path".
