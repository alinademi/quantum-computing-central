# atom-arrays: lesson build (#142)

[Issue #142](https://github.com/alinademi/quantum-computing-central/issues/142). Writer evidence for a new lesson. Audited 2026-12-24 at commit 184fd090ab91e6ef4f57bafb9e7cfcc6c0625334. Line numbers refer to `src/content/stops/atom-arrays.mdx` at that commit. Sim `src/lib/sims/atom-arrays.ts`, tests `atom-arrays.test.ts`.

**Scope:** sorting atoms into full arrays, moving them mid-circuit, atom loss and reloading. **Needs:** neutral-atoms, connectivity (built).

**Model:** M independent traps, each full with chance p; any 20 atoms can be sorted into a row; each of those 20 then survives independently with chance s, whether it moves or not. The lab does not model moves, heating, mid-circuit moves or reloading.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| atom-arrays-01 | Ordinary loading leaves a tweezer with one atom or none, one about half the time, because light-assisted collisions remove pairs (3, 6, 16, 30) | Experiment | SOURCE-VERIFIED | Shaw et al., PDF p. 1 (typical 50%); Henriet et al., PDF p. 5 | none |
| atom-arrays-02 | 50% is not a law: 84% on 95 strontium traps in 2023 (46) | Experiment | SOURCE-VERIFIED | Shaw et al., abstract: 84.02(4)% | none |
| atom-arrays-03 | A camera finds the filled tweezers and movable tweezers sort them (18, 32) | Method | SOURCE-VERIFIED | Henriet et al., PDF pp. 5-6 | none |
| atom-arrays-04 | 40 half-filled traps and a row of 20: 1 in 1,048,576 without sorting, 0.563 with it; 0.997 with 60 traps (34) | Arithmetic | PROVEN | P1, P2; tests | none |
| atom-arrays-05 | Binomial formula for at least N of M (46) | Theorem, independent traps | PROVEN | P1; test with all 4096 fillings of 12 traps | none |
| atom-arrays-06 | In 2016 p was near 0.6 and gap-free rows of 50 took under 400 ms on average; luck would take several hundred years (46) | Experiment | SOURCE-VERIFIED | Endres et al., PDF pp. 1-3 | (0.2 s cycle) / 0.6^50 is about 780 years, which agrees |
| atom-arrays-07 | Fixed tweezers from a spatial light modulator, movable ones from crossed deflectors; in one protocol rows and columns never cross (48) | Method | SOURCE-VERIFIED | Bluvstein et al., PDF p. 9 | The no-crossing rule is their protocol, and the page says so |
| atom-arrays-08 | Atoms of an entangled pair were moved 110 µm apart with no measured harm when the move took over 200 µs; faster moves lost atoms (36) | Experiment | SOURCE-VERIFIED | Bluvstein et al., Fig. 1, PDF p. 2 | none |
| atom-arrays-09 | Hyperfine states hold the qubit, echo pulses protect it during moves, loss reads like \|1⟩ in the final image, and only runs with a perfect start were kept (48) | Experiment | SOURCE-VERIFIED | Bluvstein et al., PDF pp. 2, 9 | none |
| atom-arrays-10 | Average added vibration quanta for a constant-jerk move (50-56) | Formula, approximation | PROVEN | P3; a numerical integral | The formula is an average over trap frequencies, not the value at one frequency (P3) |
| atom-arrays-11 | N atoms all survive a time t with chance e^(−Nt/τ) (58) | Theorem, independent exponential loss | PROVEN | P4 | none |
| atom-arrays-12 | τ = 22.9 min, more than 6,100 caesium atoms in 11,998 sites, 51.2% per site, published 2025; 0.64 for 6,100 atoms over 0.1 s (58) | Experiment and arithmetic | SOURCE-VERIFIED; PROVEN | Manetsch et al., PDF pp. 1-4; P4 | The atoms were not sorted: the paper only estimates about 137 ms (PDF p. 8) |
| atom-arrays-13 | In 2025 more than 3,000 rubidium atoms were kept over 2 hours with a trap lifetime near 60 s; 15,000 qubits per second with sorting; no computing circuit (60) | Experiment | SOURCE-VERIFIED | Chiu et al., PDF pp. 1-6 | **Abstract and body differ:** the abstract says over 30,000 initialized qubits per second are used to assemble and keep the array. The body gives 30,000 without rearrangement and 15,000 with it. The page uses 15,000 |
| atom-arrays-14 | Atoms are lost, for example by hitting stray gas or by too much heating (22, 38) | Experiment | SOURCE-VERIFIED | Manetsch et al. (vacuum-limited lifetime, PDF p. 4); Bluvstein et al., PDF p. 10 | none |
| atom-arrays-15 | Lab rows, Guess answer "About 56 in 100", "Ideal probabilities", not-shown list (64-66) | Model output | PROVEN | P1, P2; tests run every setting | none |

## Proofs

**P1.** M traps are full independently with chance p. A given set of k full traps and M − k empty ones has chance p^k (1 − p)^(M−k), and there are C(M, k) such sets. Summing over k ≥ N gives the formula. For M = 40, p = 1/2, N = 20, symmetry gives P(k > 20) = P(k < 20), so P(k ≥ 20) = 1/2 + C(40, 20) / 2^41 = 0.5626853...

**P2.** A chosen set of 20 traps is all full with chance p^20. With sorting, a full row is possible exactly when there are at least 20 atoms. Each of the 20 then survives independently with chance s, so the chance of a full row is P(k ≥ 20) · s^20.

**P3.** A trap whose position is moved gives, in the frame of the trap, a harmonic oscillator of frequency ω with H = ħω a†a + m a(t) x, where a(t) is the trap's acceleration and x = x_zpf (a + a†). The Heisenberg equation is da/dτ = −iω a − i m x_zpf a(t)/ħ, so a(T) is a phase times [a(0) − (i / (2 ω x_zpf)) ∫ a(t) e^(iωt) dt], using x_zpf² = ħ/(2mω). For a start with ⟨a⟩ = 0 the mean number rises by ΔN = |ã(ω)|² / (4 ω² x_zpf²). Take a(t) = −jt on [−T/2, T/2]: the trap starts and ends at rest and travels D = jT³/12. With φ = ωT/2, the integral has size (12 D / (T² ω)) |cos φ − (sin φ)/φ|. So, **exactly for every finite ω and T**,

ΔN = (6D / (x_zpf ω² T²))² · (cos φ − (sin φ)/φ)².

For φ much larger than 1 the last factor is near cos² φ, which averages 1/2 over a range of frequencies. That gives the lesson's formula. It is an average: at one frequency the value runs from near 0 to about twice it.

Numerical check, D = 55 µm, T = 200 µs, ω = 2π × 40 kHz, mass of rubidium-87 (x_zpf = 38.1 nm): the average formula gives 5.867; the exact formula gives 11.734, since cos φ = 1 there; a midpoint integral with 200,000 steps gives 11.734. At T = 400 µs the average formula gives 0.367.

**P4.** Each atom survives a time t with chance e^(−t/τ). Independent atoms multiply: e^(−Nt/τ). With N = 6,100, t = 0.1 s and τ = 1374 s this is e^(−0.444) = 0.641.

## Source errors and errata

- Chiu et al.: abstract and body differ on the reload rate (atom-arrays-13).
- Bluvstein et al. quote the heating formula with a condition on averaging; their "about 6" is that average (P3).
- On 2026-12-24 Crossref listed no correction or update for the published Bluvstein, Manetsch, Chiu, Shaw, Henriet or Endres papers (`filter=updates:DOI`). That is not a full errata search.
- The arXiv versions were read, not the Nature versions of Bluvstein, Manetsch and Chiu, so numbers or wording could differ. Chiu v2 is dated after publication.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, no cookies, logged out, all HTTP 200. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| shaw-2023-loading | https://arxiv.org/pdf/2302.10855v1 | arXiv v1 | 4488632 | `313d8279859c41bae8aeaf10352ac6e2d9eb9c13245f18a84510ffdecfa7fcb2` | Title and authors, p. 1 | PDF p. 1 |
| henriet-2020-neutral | https://quantum-journal.org/papers/q-2020-09-21-327/pdf/ | journal PDF | 8037218 | `05a6a117dd838acd2d52610770b0dd8beec3125a318fec82b7bd1798b40820ef` | Title and authors | PDF pp. 5-6, section 2.1.1 |
| endres-2016-assembly | https://arxiv.org/pdf/1607.03044v1 | arXiv v1 | 6279902 | `49cb562c664096dc20534e47c4e5f521824c841ebbaff21c9636daf3cb93ae7b` | Title and authors | PDF pp. 1-3 |
| bluvstein-2022-transport | https://arxiv.org/pdf/2112.03923v1 | arXiv v1 | 18847004 | `3919736de8a1705bb4948959568642fca461ad90260b795ac2aa6a9e97434111` | Title and authors | PDF pp. 1-2, 9-10 |
| manetsch-2024-tweezer | https://arxiv.org/pdf/2403.12021v4 | arXiv v4 | 14686003 | `abd0eef3e6be178d68037230a4e8ec8b43e88c93881d5771377cc825ea78bb70` | Title and authors | PDF pp. 1-4, 8 |
| chiu-2025-continuous | https://arxiv.org/pdf/2506.20660v2 | arXiv v2 | 22398365 | `bca8e06d14ee6f00305e689e2de8fa765d257e2d7511bbd3f8cb969fb4670542` | Title and authors | PDF pp. 1-6 |

## Independent review, 2026-12-24, revision 5a39c285ca80c620d58f56494a21d08b2eb98d2e

PASS. The review is the `Review:` line for this revision on [#142](https://github.com/alinademi/quantum-computing-central/issues/142).
