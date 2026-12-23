---
slug: unitary
title: "Unitary"
definition: "A square matrix whose inverse is its conjugate transpose. It keeps lengths and inner products."
lessons: [unitary-matrices, gates, inner-product]
sources:
  - key: dewolf-notes
    part: "Appendix A.4, Unitary matrices"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206
  - key: zwiebach-2013-805
    part: "Section 7, Unitary operators"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/04b0570b349e84d74129eef504498472_MIT8_05F13_Chap_03.pdf#page=26
---

## Notation and assumptions

A $d\times d$ complex matrix $U$ is unitary when $U^\dagger U=I$. Then also $UU^\dagger=I$, so $U^{-1}=U^\dagger$, and $\langle Ux|Uy\rangle=\langle x|y\rangle$.

## Example

$S=\mathrm{diag}(1,i)$ has $S^\dagger=\mathrm{diag}(1,-i)$ and $S^\dagger S=I$. It sends $|+\rangle$ to $(|0\rangle+i|1\rangle)/\sqrt2$, still of length 1.

## Common mistake

Unitary does not mean Hermitian: $S$ is unitary but $S\ne S^\dagger$. Noise and measurement are in general not unitary operations on the system alone.
