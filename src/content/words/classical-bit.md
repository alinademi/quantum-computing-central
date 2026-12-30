---
slug: classical-bit
title: "Classical bit"
definition: "A system with two states, 0 and 1. An unsure or random bit is described by a probability for each."
lessons: [binary, probabilistic-bits, qubit]
sources:
  - key: watrous-2025-understanding
    part: "Lesson 1, Classical states and probability vectors"
    link: https://arxiv.org/pdf/2507.11536v1#page=10
  - key: dewolf-notes
    part: "Section 1.3, Qubits and quantum memory"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=19
---

## Notation and assumptions

A probabilistic bit is a vector $(p_0,p_1)$ with $p_0,p_1\ge0$ and $p_0+p_1=1$. A pure qubit is $\alpha|0\rangle+\beta|1\rangle$ with complex numbers and $|\alpha|^2+|\beta|^2=1$.

## Example

Toss a fair coin to set a bit: $(1/2,1/2)$. Replace it with a new fair toss: still $(1/2,1/2)$. A qubit that starts at $|0\rangle$ is also 50/50 after one Hadamard gate, but a second Hadamard returns $|0\rangle$ every time.

## Common mistake

A random bit is not a qubit in superposition. Probabilities are never negative, so two ways to reach a result cannot cancel. Amplitudes can cancel.
