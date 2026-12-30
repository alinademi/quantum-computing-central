---
slug: physical-qubit
title: "Physical qubit"
definition: "A real system in hardware, two of whose states are used as a qubit."
lessons: [physical-vs-logical, qubit, error-correction]
sources:
  - key: dewolf-notes
    part: "Section 21.4, logical and physical qubits"
    link: https://homepages.cwi.nl/~rdewolf/qcnotes.pdf#page=197
  - key: krantz-2019-guide
    part: "Section IV.D.3, leakage out of the qubit states"
    link: https://arxiv.org/pdf/1904.06560v5#page=30
---

## Notation and assumptions

The two chosen states are called $|0\rangle$ and $|1\rangle$. The hardware can have more levels, and population that leaves the two is leakage. A logical qubit is encoded in many physical qubits. In a code $[[n,k,d]]$, $n$ data qubits hold $k$ logical qubits; check qubits are extra.

## Example

Shor's code stores 1 logical qubit in 9 physical data qubits.

## Common mistake

A device's qubit count is a count of physical qubits, not logical ones. And "two states" is a model: a transmon has higher levels, and a badly shaped pulse can leak into them.
