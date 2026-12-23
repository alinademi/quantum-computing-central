---
slug: error-rate
title: "Error rate"
definition: "A number for how often, or how badly, something goes wrong. It means little until you say what, per what, and measured how."
lessons: [noise-sources, randomized-benchmarking, error-correction]
sources:
  - key: kliesch-2021-certification
    part: "Section III.A.2, average gate fidelity and average error rate, Equations 205 and 211"
    link: https://arxiv.org/pdf/2010.05925v3#page=34
  - key: magesan-2011-rb
    part: "Equation 5, average error rate"
    link: https://arxiv.org/pdf/1009.3639v1#page=2
  - key: fowler-2012-surface
    part: "Section VII, logical error rate per surface code cycle"
    link: https://arxiv.org/pdf/1208.0928v2#page=11
---

## Notation and assumptions

The average gate infidelity is $r=1-F_{\mathrm{avg}}$, where $F_{\mathrm{avg}}$ averages the fidelity between ideal and noisy outputs over all pure inputs. Depolarizing noise in dimension $d$ keeps the state with chance $p$, else replaces it by the fully mixed state: $\rho\mapsto p\rho+(1-p)I/d$. For it, $r=(1-p)(d-1)/d$. A logical error rate is counted for a code, for example per check cycle.

## Example

One qubit, $d=2$, with $p=0.98$: $r=0.02\times1/2=0.01$.

## Common mistake

A physical error chance per gate or step, an average gate infidelity and a logical error rate per cycle are different numbers. Do not compare them directly. An average also hides the worst input.
