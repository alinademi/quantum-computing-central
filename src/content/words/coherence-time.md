---
slug: coherence-time
title: "Coherence time"
definition: "The time scale on which a qubit loses the phase between 0 and 1 (T2). T1 is the separate time scale for losing energy."
lessons: [t1-t2, decoherence]
sources:
  - key: krantz-2019-guide
    part: "Section III.B.2, Equations 41 and 42"
    link: https://arxiv.org/pdf/1904.06560v5#page=14
  - key: krantz-2019-guide
    part: "Section III.B.2, transverse relaxation"
    link: https://arxiv.org/pdf/1904.06560v5#page=16
---

## Notation and assumptions

For a cold qubit with exponential decays, the excited population falls as $e^{-t/T_1}$ and the phase term as $e^{-t/T_2}$, with $1/T_2=1/(2T_1)+1/T_\phi$. $T_\phi$ is the pure dephasing time. So $T_2\le2T_1$ in this model.

## Example

With $T_1=100$ µs and $T_\phi=200$ µs, $1/T_2=1/200+1/200$ per µs, so $T_2=100$ µs. At $t=T_2$ the phase term is down to $e^{-1}\approx0.37$ of its start.

## Common mistake

It is not a deadline: at $t=T_2$ some coherence is left. With slow $1/f$ noise the decay need not be exponential, the formula above does not apply, and the measured time depends on the pulse sequence.
