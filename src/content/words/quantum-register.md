---
slug: quantum-register
title: "Quantum register"
definition: "An ordered group of qubits that is treated as one system."
lessons: [multi-qubit, tensor-product, circuits]
sources:
  - key: dewolf-notes
    part: "Section 1.3, Qubits and quantum memory"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=19
  - key: watrous-2025-understanding
    part: "Lesson 2, ordering strings alphabetically"
    link: https://arxiv.org/pdf/2507.11536v1#page=35
  - key: watrous-2025-understanding
    part: "Lesson 3, Qiskit qubit ordering"
    link: https://arxiv.org/pdf/2507.11536v1#page=74
---

## Notation and assumptions

A register of $n$ qubits has a space of dimension $2^n$ with basis states $|q_0q_1\ldots q_{n-1}\rangle$. This site writes $q_0$ on the left, as the most significant bit. So the state is entry $\sum_j q_j2^{n-1-j}$, counting from 0.

## Example

Three qubits have 8 amplitudes. The basis state $|101\rangle$ is entry $4+0+1=5$.

## Common mistake

A register's state need not be a list of one-qubit states: $(|00\rangle+|11\rangle)/\sqrt2$ cannot be split. And qubit order is a convention: Qiskit writes qubit 0 on the right.
