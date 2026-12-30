---
slug: gate
title: "Gate"
definition: "An ideal operation on one or a few qubits, written as a unitary matrix."
lessons: [gates, unitary-matrices, circuits]
sources:
  - key: dewolf-notes
    part: "Section 1.4, Elementary gates"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=21
  - key: watrous-2025-understanding
    part: "Lesson 1, Unitary operations"
    link: https://arxiv.org/pdf/2507.11536v1#page=24
---

## Notation and assumptions

A gate on $n$ qubits is a $2^n\times2^n$ matrix $U$ with $U^\dagger U=I$. It maps $|\psi\rangle$ to $U|\psi\rangle$. A circuit that does $U$ and then $V$ has matrix $VU$.

## Example

The Hadamard gate sends $|0\rangle$ to $|+\rangle$ and $|+\rangle$ back to $|0\rangle$.

## Common mistake

A gate is the ideal model, not the pulse on the hardware. A real operation can be noisy and is then not a unitary. Measurement and reset are not gates: they cannot be undone.
