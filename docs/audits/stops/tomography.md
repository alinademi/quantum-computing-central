# tomography: adversarial re-audit (#656)

[Issue #656](https://github.com/alinademi/quantum-computing-central/issues/656). Audited commit `45aae724e8f4cc2290464c0245f4e040373f11b5`, date 2026-12-25. The aim was to prove the lesson wrong, not only to look for errors. L is `src/content/stops/tomography.mdx`, S is `src/lib/sims/tomography.ts`, with line numbers at the audited commit. The earlier audit is [batch 05](../batch-05.md); it was opened only after the attacks below. Result: FIX. No P1. Six P2, all fixed.

Checks ran with own code for complex matrices (double precision, Node 24). No lesson code produced an expected value.

## Claim ledger

| ID | Claim (file:line) | Type and hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| to-01 | The averages in X, Y, Z estimate the Bloch vector and so ρ (L:3, 30, 40-43) | Theorem; identical independent copies, ideal measurements | PROVEN | 100,000 random cases | P1; Watrous course PDF 351-352 |
| to-02 | One ideal 0/1 measurement gives one bit; repeated at once it gives the same (L:6, 18) | Fact | PROVEN | Projective measurement only, as the lesson says | The state left is the basis state |
| to-03 | \|+⟩ with 100 shots per basis: X all +1, Y and Z spread 0.1, almost always outside the ball (L:32) | Worked example | PROVEN | Exact chance 0.99367 | P2 |
| to-04 | Variance (1−r_k²)/n; mean squared error (3−r²)/n; typical raw error ½√((3−r²)/n) (L:40, 48) | Theorem; n > 0 shots per basis | PROVEN | Recomputed from the binomial sum | P2 |
| to-05 | ρ̃ has trace 1, eigenvalues ½(1±\|α\|), a state only if \|α\| ≤ 1 (L:46) | Theorem | PROVEN | 100,000 random counts | P1 |
| to-06 | Clip and renormalize moves α to α/\|α\|, the nearest point, never farther from the truth (L:46) | Theorem; one qubit, \|α\| > 1 | PROVEN | 100,000 random counts | P3; Watrous course PDF 352 |
| to-07 | Maximum likelihood gives a state (L:46) | Reported method | SOURCE-VERIFIED | What it picks was not said: see F2 | James et al., Section IV, PDF p. 8 |
| to-08 | One basis fixes one coordinate; two leave usually a line; three two-answer Pauli bases are needed (L:34, 48) | Theorem | PROVEN | Surface case: one point is left, so "usually" is right | P1 |
| to-09 | The four-outcome tetrahedral measurement does it alone, r = 3Σp_kn_k (L:6, 34, 48) | Theorem | PROVEN | Random r | P4; Watrous course PDF 353-354 |
| to-10 | m qubits: 4^m−1 real numbers; 3^m product X, Y, Z settings are needed and enough; n3^m copies (L:50) | Theorem; fixed product settings | PROVEN | Two qubits: only setting XY sees the string XY | P5; James et al. PDF p. 4 |
| to-11 | Classical shadows estimate "selected observables, not all the matrix entries" (L:50) | Limit claim | FALSE | Each entry is itself such an average, with tr O² ≤ 1 | F1; P6 |
| to-12 | Measurement errors leak in; gate set tomography addresses that (L:52) | Fact | PROVEN | Flipping each answer with chance q shrinks every average by 1 − 2q | A pure state then looks mixed |
| to-13 | Lab numbers and verdicts (S:27-200) | Sampled from the ideal model | PROVEN | 100,000 random cases. None wrong | Lab comparison |
| to-14 | Lab words (S:220-272) | Text | FALSE | See F3 | F3 |
| to-15 | Guess: Z only cannot tell \|+⟩ from \|−⟩ (S:274) | Quiz | PROVEN | Both give ½ | The reason named no control: F5 |

## Proofs

**P1.** Tr σ_jσ_k = 2δ_jk, so r_k = Tr σ_kρ and the chance of +1 is ½(1+r_k). The map from (α_x, α_y, α_z) to ½(I+α·σ) is linear with inverse, and (α·σ)² = |α|²I with trace 0 gives eigenvalues ½(1±|α|). Data in one basis depend on one r_k only, so states with the same r_k cannot be told apart.

**P2.** One result is ±1 with mean r_k and variance 1−r_k². The mean of n has variance (1−r_k²)/n. Sum over k: (3−r²)/n. For |+⟩ and n = 100 the point is outside unless Y and Z both average exactly 0. That has chance (C(100,50)/2¹⁰⁰)² = 0.00633.

**P3.** For |α| > 1 the positive eigenvalue belongs to the pure state along α, so clipping and dividing by the trace gives α/|α|. This is the nearest point of the ball. The ball is convex, so for any r in it the nearest point b satisfies (α−b)·(r−b) ≤ 0, and |α−r|² ≥ |b−r|² + |α−b|².

**P4.** The four n_k sum to 0, so Σ E_k = I. Σ_k n_k n_k^T = (4/3)I gives 3Σ_k p_k n_k = (3/4)Σ_k (n_k·r)n_k = r.

**P5.** The 4^m strings are orthogonal under Tr, with Tr P² = 2^m, and the identity has the fixed average 1. A string with some I is the average of a product of results from any setting that agrees on the other places. A string with no I needs the setting with the same letters: for another setting, the states 2^−m(I ± P) give the same results. There are 3^m such strings.

**P6.** ⟨j|ρ|k⟩ has real part Tr Oρ with O = ½(|j⟩⟨k|+|k⟩⟨j|), imaginary part the same way, and Tr O² ≤ 1. With random Clifford measurements the shadow norm squared is at most 3Tr O² (Huang et al., Eq. S16), so their Theorem 1 gives all of the about 4^m entries to error ε from order m/ε² copies. This still does not give ρ to small trace distance: with D = 2^m, I/D and the even mix of half the basis states differ by 1/D in every entry on the diagonal and 0 elsewhere, but their trace distance is ½.

## Lab comparison

100,000 random cases (state, bases, counts) against own numbers: point, length, eigenvalues, verdict, rounded point, distance. No number or verdict was wrong. The text was wrong as in F3. After the fix the same cases give none of these faults. The built page was opened with Playwright at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no automated accessibility problem. 346 browser readouts of the three labs of this ticket part agreed with the lab files. The route named in the Guess reason was followed in the page.

Planted errors: a script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time (420 changes), and ran the lab's tests. 42 passed. Each of the 42 was then run and compared with the real lab over 610,758 settings: the presets and 90 more states, with no, one and two bases unticked. With two unticked, each possible count was used for the preset states at 10, 20, 30, 100, 200, 1,000, 2,000 and 10,000 shots; elsewhere all counts at 10 shots and samples up to 10,000. Compared were the readout, each cell of the table, the typical error and the points that match the data. One of the 42 gives another result: it mirrors the faint dots of the states that match the data, which is the same disc. The other 41 gave the same output at every one of these settings. The `>=` in the eigenvalue words can matter only at exactly ±0.005; 498 further settings with that value, from 28 shot counts, never met it to the last bit. An earlier form of this paragraph was wrong: two unseen changes did change what a reader sees (F12). Not tried: changes in the component and in shared files.

## Findings

| ID | Severity | Place | Note | Fixed in |
|---|---|---|---|---|
| F1 | P2 | L:50 | The limit of classical shadows was stated wrongly (to-11) | 0dae3a76 |
| F2 | P2 | L:46 | "Maximum likelihood" was not explained; now: a density matrix that makes the data most likely | 0dae3a76 |
| F3 | P2 | S:227-272 | "length 1.00. The length is above 1"; eigenvalue 0.00 for one above 0; distance 0.000 for one that is not 0 | 6f14feb8 |
| F4 | P2 | L:30-32 | The scope asks for copies against settings; no level below engineer said it. Now 3 settings and 300 copies in the example | 0dae3a76 |
| F5 | P3 | S:274 | The Guess reason did not name the controls | 6f14feb8 |
| F6 | P3 | S:255 | "in one of Z" for a single basis | babd901c |
| F7 | P3 | `src/components/tools/StateRebuild.astro`:68, 328 | "That is the most this tool runs: 10000 shots" at 9,110 shots | babd901c |
| F8 | P3 | L:50 | Pauli strings not said in words | 7850264a |
| F9 | P2 | S:274, `src/components/tools/StateRebuild.astro` | The student text says that Z alone is not enough, so it answered the Guess. The new one asks how many shots halve the error; the key under the picture no longer gives that | 2bd7d69b, 38bfcbc3 |
| F10 | P3 | S | A coordinate of 0.998 shown as 1.00 and one of 0.002 as 0.00 | c513ffc8, d53f747f |
| F11 | P3 | L:20, S | "The edge" of an arrow without a meaning; "completely mixed" where the other lessons say "fully mixed" | 229d59a4, 2bd7d69b, 854c44a0 |
| F12 | P2 | tests | No test had X unticked for the typical error: `n[k] > 0` changed to `n[0] > 0` showed 0.50 for 0.34 (tilted pure state, Y and Z, 100 shots) and passed. A distance of exactly 0.0005 (fully mixed, only Y, 5,005 of 10,000) had no test | 78c84cec |
| F13 | P3 | L:56 | "Almost always lands just outside the ball": at 10 shots per basis about 6% of the runs from \|0⟩ do not leave it, and the distance is not always small. Now "usually lands outside the ball" | ea9e4090 |

## Source manifest

Fetched on 2026-12-25 with `curl`, logged out; all answered HTTP 200. Copies are kept outside Git because redistribution was not checked. Refetch: get the URL and compare the hash. Where the version column says latest or only, the arXiv listing was read. No erratum was looked for unless a row says so.

| Key | URL | Version | SHA-256 | Pages read (PDF / printed) and what they say |
|---|---|---|---|---|
| james-2001-qubits | https://arxiv.org/pdf/quant-ph/0103121v1 | v1, only version | `6573f5680d5d687a1b6810e886f1b66da1228e0f3c552ed77df60c09747401c0` | 3, Section II.A; 4, Section II.B, 4^n−1 numbers; 8, negative eigenvalues of the linear result, and Section IV, maximum likelihood |
| huang-2020-shadows | https://arxiv.org/pdf/2002.08953v2 | v2, latest listed | `7d0b0d0896354d6261fa36f3e4b5ed79c5b0334c966310d5d516e53671e0eef5` | 3-4, Theorem 1 (informal) and the Clifford norm; 13, Eq. S16; 24, Eq. S39 |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 351-352 / 345-346, Pauli tomography and clipping; 353-354 / 347-348, tetrahedral measurement |

## Not checked

- The lesson claims no optimal number of copies and nothing on the bias of maximum likelihood; the scope does not ask for them.
- Screen readers: tracked in #587.
- Text cuts and drawn pictures are not read by the tests; the pictures were looked at only through the page checks (load, overflow, contrast, keyboard names).

## Changed claims, 2026-12-25, revision ea9e4090968c55da04a1350d6f787a31b0beea1f

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| to-r01 | Each basis is one setting, each shot uses one copy; 100 shots per basis are 3 settings and 300 copies | PROVEN | 3 × 100 |
| to-r02 | Classical shadows estimate many chosen averages, each to a small error; small errors there do not by themselves make the trace distance small | PROVEN | P6; Huang et al., Theorem 1 |
| to-r03 | Maximum likelihood looks among density matrices for one that makes the data most likely, so its estimate is a state | SOURCE-VERIFIED | James et al., PDF p. 8 |
| to-r04 | Lab: "just above 1", "just under 1", "just above 0", "under 0.001" where rounding would show 1, 0 or 0.000 | PROVEN | Edge cases in the tests |
| to-r05 | Guess: 4 times the shots halve the typical error; for the start state about 0.071 at 100 shots per basis and about 0.035 at 400 | PROVEN | ½√(2/n) |

## Independent review, 2026-12-25, revision 233bb0517fb4ea165abebae7543750f94e90484d

PASS. The review is the `Review:` line for this revision on [#656](https://github.com/alinademi/quantum-computing-central/issues/656). The lab was worked out again with separate code for 40,000 tallies, with 0 wrong. The review found that no test had a basis without shots; after the repair the 42 unseen changes were compared over 694,326 settings, and one changes the faint dots only.

Open, small (P3): a comment in `src/lib/sims/tomography.test.ts`:559 says 0.440116; the right number is 0.440118.
