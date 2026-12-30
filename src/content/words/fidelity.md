---
slug: fidelity
title: "Fidelity"
definition: "A score from 0 to 1 for how alike two quantum states are. This site uses the squared form."
lessons: [distance-measures, density-matrix]
sources:
  - key: wilde-qit
    part: "Section 9.2.1, Pure-state fidelity"
    link: https://arxiv.org/pdf/1106.1445v8#page=263
  - key: wilde-qit
    part: "Section 9.2, Definition 9.2.3 and Theorem 9.2.1"
    link: https://arxiv.org/pdf/1106.1445v8#page=265
  - key: watrous-2025-understanding
    part: "Lesson 12, Definition of fidelity (square-root form)"
    link: https://arxiv.org/pdf/2507.11536v1#page=369
---

## Notation and assumptions

For density matrices, $F(\rho,\sigma)=\left(\mathrm{tr}\sqrt{\sqrt\rho\,\sigma\sqrt\rho}\right)^2$. For pure states it is $|\langle\psi|\phi\rangle|^2$. $F=1$ exactly when the states are equal. $F=0$ exactly when their supports are at right angles.

## Example

$F$ between $|0\rangle$ and $|+\rangle$ is $1/2$. Between $|0\rangle$ and the fully mixed state $I/2$ it is also $1/2$.

## Common mistake

Some texts define fidelity as the square root of this number, so check before comparing. And fidelity is not a distance: equal states score 1, not 0.
