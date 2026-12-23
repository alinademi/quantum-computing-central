---
slug: born-rule
title: "Born rule"
definition: "The rule that gives the probability of each measurement outcome from a quantum state."
lessons: [measurement, probability, postulates, povm]
sources:
  - key: dewolf-notes
    part: "Section 1.2.2, Measurement"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16
  - key: watrous-2025-understanding
    part: "Lesson 1, Measuring quantum states"
    link: https://arxiv.org/pdf/2507.11536v1#page=23
  - key: watrous-2025-understanding
    part: "Lesson 11, General measurements"
    link: https://arxiv.org/pdf/2507.11536v1#page=330
---

## Notation and assumptions

For a unit state $|\psi\rangle$ measured ideally in an orthonormal basis, outcome $j$ has probability $|\langle j|\psi\rangle|^2$.

With projectors $P_m$ that sum to $I$, it is $\langle\psi|P_m|\psi\rangle$. With a density matrix $\rho$ and a general measurement (POVM), positive operators $E_m$ that sum to $I$, it is $\mathrm{tr}(E_m\rho)$.

## Example

The state $0.6|0\rangle+0.8|1\rangle$ gives 0 with probability 0.36 and 1 with probability 0.64.

## Common mistake

An amplitude is not a probability: it can be negative or complex, and amplitudes for one outcome add before you square. The rule gives the odds only. What state is left is a separate rule, and a POVM alone does not fix it.
