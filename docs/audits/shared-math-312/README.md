# Shared math audit (#312)

Base: main `e5d80996d4a77c173f0e30fba26c7c1809a6563d`. Audit only: no lesson, code or checker changed.

## Parts

- [core.md](core.md): quantum, gate-lab and support code. Finding A1.
- [algorithms.md](algorithms.md): algorithm math code. No defect found.
- [lessons.md](lessons.md): Math toolkit links and conventions. Findings F1 to F5.

## Not covered

- core: not every float value or angle, matrices above 4 qubits, `decomposition.ts`, lesson text, browser.
- algorithms: no browser run, lesson text and lab math outside these files, float accuracy beyond the listed inputs.
- lessons: whether each claim is true, links that touch no math lesson, `Deeper` links, glossary, browser.

## Rerun (from the repo root)

    node docs/audits/shared-math-312/core-check.mjs
    node docs/audits/shared-math-312/algorithms-check.mjs
    python3.12 -B docs/audits/shared-math-312/lessons_check.py

## Findings and tickets
- F1: hermitian-matrices, [#604](https://github.com/alinademi/quantum-computing-central/issues/604). F2: calculus-odes, [#605](https://github.com/alinademi/quantum-computing-central/issues/605). F4: abelian-hsp, [#606](https://github.com/alinademi/quantum-computing-central/issues/606).
- F3 and F5: small wording, [#607](https://github.com/alinademi/quantum-computing-central/issues/607). A1: checkLabs, [#608](https://github.com/alinademi/quantum-computing-central/issues/608).

## Follow-up 2026-12-22

The text above and the ledgers are unchanged. They describe the audited revision. This section records the repairs.

| Finding | What changed | Commit |
|---|---|---|
| F1 (#604) | hermitian-matrices says the inner product conjugates the first vector, and links that lesson. inner-product added to its Needs. | `19bf8c43` |
| F2 (#605) | calculus-odes links Hermitian, matrix, ket and eigenvector. hermitian-matrices and dirac-notation added to its Needs. | `5a700c4f` |
| F4 (#606) | abelian-hsp defines "character" with the Z_12 example, and says it in plain words in the answer. discrete-log and bernstein-vazirani say it in plain words. | `e660b3b8`, `51e42f55`, `16c494c3` |
| F3 (#607) | A few words or a link for "trace" (positive-matrices, su2), "orthonormal" (commutators) and "inner product" (conjugate-transpose). | `d7e72324`, `33d1eefb`, `28e5b063`, `de138e15` |
| F5 (#607) | solovay-kitaev names the Frobenius distance where it links matrix norms. | `5ec39b3a` |
| A1 (#608) | checkLabs reads the three missed rows, and fails any row value that contains "NaN" or "Infinity". Tests: `src/lib/sims/gate-lab-checks.test.ts`. | `16470112`, `84eb0918`, `358cfb09` |

### Proofs and numbers for the new statements

- **Inner product.** For u = (i, 1) and v = (i, -1): (-i)(i) + (1)(-1) = 0 with u conjugated. Without it, (i)(i) + (1)(-1) = -2. This is the convention of the science rules and of the inner-product lesson.
- **Characters of Z_12.** A character has size 1 and χ(a+b) = χ(a)χ(b). So χ(0) = 1 and χ(h) = χ(1)^h. Since 12 = 0 mod 12, χ(1)^12 = 1. So the characters are χ_y(h) = e^(2πiyh/12), y from 0 to 11. χ_y(3) = e^(2πiy/4) is 1 only when 4 divides y, and then χ_y is also 1 at 0, 6 and 9. So y = 0, 4, 8.
- **The peaks.** On the coset a+H the amplitude at y is a multiple of the sum of χ_y over H, times χ_y(a). The sum is 4 when χ_y is 1 on H and 0 otherwise. So the peaks are y = 0, 4, 8 for every shift a.
- **Discrete log.** The amplitude at (u, v) adds the Fourier phases over the coset, which is a multiple of the sum over k of e^(2πik(su+v)/r). It is not zero only when su + v = 0 mod r.
- **Sign patterns.** The sum over x of (-1)^(s·x) (-1)^(t·x) is 2^n when s = t and 0 otherwise, so these patterns are orthogonal.
- **Frobenius against operator norm.** The lab's distance is the smallest value over α of the Frobenius norm of U - e^(iα)V. Take U = I and V = RZ(30°) = diag(e^(-iπ/12), e^(iπ/12)). The squared distance is 4 - 4 cos(π/12) cos α, smallest at α = 0, so the distance is 0.36918. In the operator norm the larger of the two entry sizes is smallest at α = 0 too: 2 sin(π/24) = 0.26105. The lab's search values for this target equal its `distance` function at every offered budget.
- **Trace and orthonormal.** These are the definitions: the sum of the diagonal entries; length one each and inner product zero between any two.
- **Needs and lines.** A script over `docs/curriculum.md` (530 stops, 62 lines) found 0 cycles in the Needs and 0 cases where a line puts a lesson before one of its Needs.

### Rerun results

At the audited revision `f6f5185e26aab65071b75a80f7162737382f89c6` all three scripts pass (core-check: 7994 checks, 0 failures).

After the repairs, two of them report a difference. This is expected:

- `core-check.mjs`: 5 failures, all in "checkLabs on a fake lab". These five rows record finding A1, that checkLabs let them pass: "NaN%", "NaN + NaNi", and 0.5 in "Braid relation gap", "Maximum entry difference" and "Gap PQ vs ±QP". checkLabs now fails them.
- `lessons_check.py`: FAIL, because three links are not in the ledger: the new Needs of hermitian-matrices (inner-product) and of calculus-odes (hermitian-matrices, dirac-notation). All 212 quotes still match.
- `algorithms-check.mjs` still passes.

### Scope of this follow-up

These are small repairs, not a whole-lesson review. The 10 changed lessons stay "historical" in `coverage.json`.
