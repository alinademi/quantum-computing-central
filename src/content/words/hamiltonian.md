---
slug: hamiltonian
title: "Hamiltonian"
definition: "The Hermitian operator for the total energy of a system. It also sets how the state changes in time."
lessons: [time-evolution, hermitian-matrices, observables]
sources:
  - key: zwiebach-2013-805
    part: "Section 2.2, Deriving the Schrödinger equation"
    link: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/79a8091ef4f18d8e3ff76a097e8db33c_MIT8_05F13_Chap_06.pdf#page=14
  - key: aaronson-2018-qclec
    part: "Section 25.2, Hamiltonians"
    link: https://www.scottaaronson.com/qclec.pdf#page=209
---

## Notation and assumptions

An isolated system obeys $i\hbar\,\frac{d}{dt}|\psi\rangle=H|\psi\rangle$ with $H=H^\dagger$, in units of energy. If $H$ is constant in time, $|\psi(t)\rangle=e^{-iHt/\hbar}|\psi(0)\rangle$. Many texts set $\hbar=1$.

## Example

Take $H=(\hbar\omega/2)Z$ and start in $|+\rangle$. At $t=\pi/\omega$ the state is $-i|-\rangle$: the state $|-\rangle$ up to a global phase.

## Common mistake

The simple exponential needs a constant $H$. If $H$ changes and does not commute with itself at different times, the exponential of its time integral is in general wrong.
