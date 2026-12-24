# hermitian-matrices: claim records for changed claims

The lesson's audit of record is [batch 01](../batch-01.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Break the claim": `src/components/tools/BreakClaim.astro`, `src/lib/learn/hermitian-matrices.ts`, and one tag in `src/content/stops/hermitian-matrices.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| hermitian-matrices-r01 | "If A and B are Hermitian, then AB is Hermitian" is false; a pair breaks it exactly when AB ≠ BA | PROVEN | (AB)† = B†A† = BA. So (AB)† = AB exactly when BA = AB. X and Z do not commute. 16 of the 36 menu pairs break it |
| hermitian-matrices-r02 | "If all eigenvalues of A are real, then A is Hermitian" is false | PROVEN | T = (1 1; 0 2) is triangular, so its eigenvalues are 1 and 2, and T† ≠ T |
| hermitian-matrices-r03 | "If A and B are Hermitian, then A + B is Hermitian" is true | PROVEN | (A + B)† = A† + B† = A + B |
| hermitian-matrices-r04 | Each product and sum that a message shows | PROVEN | Exact Gaussian integer arithmetic over all pairs |

`src/lib/learn/hermitian-matrices.test.ts` checks every pair again with the matrices of `src/lib/quantum.ts`.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Komatsu, Sakamaki 2014, [PME 38, vol. 4, pp. 17-24](https://files.eric.ed.gov/fulltext/ED599910.pdf) (pp. 17-20 read): counterexample tasks in one class. It measures no learning gain. Body read on 2026-12-24, SHA-256 `7458917ffef3fdd581da5b0b0e1c47b4cd8e5c65dce049a147565aff2dfb9c7c`, not committed.

The evidence for this tool is weak. It is kept as a trial.
