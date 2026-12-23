---
slug: eigenstate
title: "Eigenstate"
definition: "A unit state that an observable only multiplies by a number, its eigenvalue."
lessons: [eigen, observables, measurement]
sources:
  - key: zwiebach-2013-805
    part: "Section 3, Eigenvalues and eigenvectors"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=11
  - key: watrous-2025-understanding
    part: "Lesson 14, Hermitian matrix observables"
    link: https://arxiv.org/pdf/2507.11536v1#page=410
  - key: dewolf-notes
    part: "Section 1.2.2, Projective measurement"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16
---

## Notation and assumptions

For an observable, a Hermitian matrix $A$, an eigenstate is a unit vector with $A|v\rangle=\lambda|v\rangle$. The number $\lambda$ is real. An ideal measurement of $A$ on it gives $\lambda$ for certain and leaves it unchanged. If two or more independent states share $\lambda$, it is degenerate.

## Example

$Z|0\rangle=|0\rangle$ and $Z|1\rangle=-|1\rangle$, results $+1$ and $-1$. But $Z|+\rangle=|-\rangle$, so $|+\rangle$ is not an eigenstate of $Z$: it gives each result half the time.

## Common mistake

"Eigenstate" always belongs to an operator: $|+\rangle$ is one of $X$, not of $Z$. With degeneracy, every unit vector of that eigenspace counts: $Z\otimes Z$ gives $+1$ on any $a|00\rangle+b|11\rangle$ of length 1.
