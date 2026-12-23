---
slug: syndrome
title: "Syndrome"
definition: "The results of the checks of an error-correcting code. It gives clues about the error without reading the encoded data."
lessons: [syndrome, stabilizers, classical-codes]
sources:
  - key: gottesman-2009-intro
    part: "Section 2.3, Stabilizer codes: error syndrome"
    link: https://arxiv.org/pdf/0904.2557v1#page=10
  - key: watrous-2025-understanding
    part: "Repetition code revisited: Syndromes"
    link: https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction/stabilizer-formalism/repetition-code-revisited#syndromes
---

## Notation and assumptions

A stabilizer code has checks $g_j$. For a Pauli error $E$ on an encoded state, check $j$ gives bit $s_j=0$ if $E$ commutes with $g_j$ and 1 if it anticommutes. The bits do not depend on the encoded state.

## Example

The three-qubit bit-flip code checks $Z_0Z_1$ and $Z_1Z_2$. A flip of qubit 0 gives 10, of qubit 1 gives 11, of qubit 2 gives 01.

## Common mistake

A syndrome does not name one error. Here two flips, $X_0X_1$, give 01, the same as $X_2$. And $Z_0$ gives 00 although it can damage the encoded state.
