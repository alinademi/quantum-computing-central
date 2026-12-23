---
slug: ancilla
title: "Ancilla"
definition: "A helper qubit or register that a circuit uses beside its input, usually started in a known state such as |0⟩."
lessons: [ancillas, uncomputation]
sources:
  - key: aaronson-2018-qclec
    part: "Section 4.2, ancilla qubits"
    link: https://www.scottaaronson.com/qclec.pdf#page=30
  - key: aaronson-2018-qclec
    part: "Section 17.2, Quantum garbage collection"
    link: https://www.scottaaronson.com/qclec.pdf#page=135
  - key: watrous-2025-understanding
    part: "Cleaning up the garbage"
    link: https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage
---

## Notation and assumptions

The start state, often $|0\rangle$, is an assumption: it must be prepared. To reuse a helper, copy the answer out with CNOT gates, then run the earlier gates backwards. This is uncomputing. It returns the helper to its start state.

## Example

Start with $|1,1\rangle$, a helper $0$ and an output $0$. A Toffoli gate writes AND into the helper (1), a CNOT copies it to the output (1), and a second Toffoli clears the helper (0).

## Common mistake

An ancilla is not a free copy of an unknown state. No unitary copies every qubit state: CNOT on $(\alpha|0\rangle+\beta|1\rangle)|0\rangle$ gives $\alpha|00\rangle+\beta|11\rangle$, not two copies. A helper left holding a temporary value can spoil interference.
