---
slug: basis
title: "Basis"
definition: "A list of vectors that are linearly independent and span the space, so each vector has exactly one set of coordinates."
lessons: [vector-spaces, linear-maps, bases]
sources:
  - key: dewolf-notes
    part: "Appendix A.1, Vector spaces"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=205
  - key: zwiebach-2013-805
    part: "Section 1, basis of a vector space"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=4
  - key: zwiebach-2013-805
    part: "Section 2, Changing basis"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=9
---

## Notation and assumptions

In an ordered basis $b_1,\ldots,b_d$ of a complex space of dimension $d$, every vector is $v=\sum_j c_jb_j$ in one way only. A measurement basis is also orthonormal, $\langle b_j|b_k\rangle=\delta_{jk}$, and then $c_j=\langle b_j|v\rangle$.

## Example

$|0\rangle=(|+\rangle+|-\rangle)/\sqrt2$. In the basis $0,1$ its coordinates are $(1,0)$. In the basis $+,-$ they are $(1,1)/\sqrt2$. It is the same state.

## Common mistake

Writing a state in a new basis changes only its coordinates. A gate changes the state itself. The same matrix of numbers can describe either, so say which one you mean. Also, not every basis is orthonormal.
