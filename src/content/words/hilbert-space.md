---
slug: hilbert-space
title: "Hilbert space"
definition: "A vector space with an inner product that is complete: if the later terms of a sequence all get as close to each other as you like, it has a limit inside."
lessons: [vector-spaces, inner-product, qubit]
sources:
  - key: zwiebach-2013-805
    part: "Section 4, Inner products: Hilbert spaces"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=18
  - key: dewolf-notes
    part: "Appendix A.3, Inner product and norms"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206
---

## Notation and assumptions

Quantum computing mostly uses $\mathbb C^d$ with $\langle u|v\rangle=\sum_j u_j^*v_j$. Every finite-dimensional inner product space is complete, so there is nothing extra to check. For $n$ qubits, $d=2^n$.

## Example

In $\mathbb C^2$, $u=(1,i)/\sqrt2$ and $v=(1,-i)/\sqrt2$ have length 1 and $\langle u|v\rangle=0$.

## Common mistake

A vector is not yet a state. All nonzero multiples of one vector form its ray, and a pure state is one ray. We write it as a unit vector, and $|\psi\rangle$ and $e^{i\theta}|\psi\rangle$ are the same state. The zero vector is no state.
