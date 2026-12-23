---
slug: amplitude
title: "Amplitude"
definition: "The complex number in front of a basis state when a quantum state is written as a sum of basis states."
lessons: [complex-numbers, qubit, superposition, measurement]
sources:
  - key: dewolf-notes
    part: "Section 1.2.1, Superposition"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=15
  - key: watrous-2025-understanding
    part: "Lesson 1, Quantum state vectors"
    link: https://arxiv.org/pdf/2507.11536v1#page=18
  - key: watrous-2025-understanding
    part: "Lesson 1, Measuring quantum states"
    link: https://arxiv.org/pdf/2507.11536v1#page=23
---

## Notation and assumptions

In an orthonormal basis, $|\psi\rangle=\sum_j\alpha_j|j\rangle$ with $\alpha_j=\langle j|\psi\rangle$, and $\sum_j|\alpha_j|^2=1$ for a unit state. In another basis the amplitudes differ. An ideal measurement in this basis gives $j$ with probability $|\alpha_j|^2$.

## Example

$|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ and $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ both read 0 or 1 at 50/50. After a Hadamard gate, $|+\rangle$ reads 0 every time and $|-\rangle$ reads 1 every time.

## Common mistake

Equal sizes do not mean the same state. The relative phase between amplitudes changes what later gates do. Only a global phase, one factor $e^{i\theta}$ on every amplitude, changes no measurement odds.
