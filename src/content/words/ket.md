---
slug: ket
title: "Ket (bra-ket notation)"
definition: "Dirac notation: a ket |v⟩ is a column vector, and the bra ⟨v| is its conjugate transpose."
lessons: [dirac-notation, inner-product, conjugate-transpose]
sources:
  - key: dewolf-notes
    part: "Appendix A.10, Dirac notation"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=210
  - key: dewolf-notes
    part: "Appendix A.3, inner and outer products"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=206
---

## Notation and assumptions

For $|v\rangle\in\mathbb C^d$, $\langle v|=|v\rangle^\dagger$. The inner product $\langle u|v\rangle$ is a number. The outer product $|u\rangle\langle v|$ is a $d\times d$ matrix. A ket need not have length 1, but a state does.

## Example

For $|v\rangle=(1,i)^{\mathsf T}/\sqrt2$, the bra is $(1,-i)/\sqrt2$ and $\langle v|v\rangle=1$. The outer product $|v\rangle\langle v|$ has rows $(1,-i)/2$ and $(i,1)/2$.

## Common mistake

The bra is not just the ket laid flat: each entry is also conjugated. Without that, $(1,i)$ times itself would give 0, not a squared length.
