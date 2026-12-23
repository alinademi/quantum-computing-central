---
slug: collapse
title: "Collapse"
definition: "The update rule that replaces a state after an ideal measurement with the part matching the outcome, rescaled to length 1."
lessons: [measurement, partial-measurement, measurement-problem]
sources:
  - key: dewolf-notes
    part: "Section 1.2.2, Measurement"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=16
  - key: myrvold-2022-issues
    part: "Section 4.1, The measurement problem formulated"
    link: https://plato.stanford.edu/entries/qt-issues/#MeasProbForm
---

## Notation and assumptions

For projectors $P_m$ that sum to $I$, outcome $m$ has probability $p_m=\langle\psi|P_m|\psi\rangle$. If $p_m>0$ and it occurs, the new state is $P_m|\psi\rangle/\sqrt{p_m}$. This is the ideal (Lüders) rule. Real devices can leave other states.

## Example

Measure the first qubit of $0.6|00\rangle+0.8|11\rangle$. Outcome 0, probability 0.36, leaves $|00\rangle$. Outcome 1, probability 0.64, leaves $|11\rangle$.

## Common mistake

Collapse is a rule of the model. It names no conscious observer and no physical mechanism. With only gate-like linear change, a meter ends up entangled with the qubit, not with one reading. That is the measurement problem, and interpretations answer it differently.
