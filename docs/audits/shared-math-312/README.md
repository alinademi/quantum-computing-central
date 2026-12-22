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
