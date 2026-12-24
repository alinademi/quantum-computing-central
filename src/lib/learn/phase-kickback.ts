// Find the first wrong line (#629): a false proof that a CNOT leaves |+⟩|−⟩ alone.
// phase-kickback.test.ts checks each line against the state it writes down.
export const findStep = {
  title: 'Find the first wrong line',
  task: 'A false claim: a CNOT does nothing to |+⟩|−⟩. The first ket is the control, the second is the target. Each line should follow from the line above it by the step that it names. Find the first line that does not.',
  lines: [
    '|+⟩|−⟩ = (|0⟩|−⟩ + |1⟩|−⟩)/√2',
    'Apply the CNOT: (|0⟩|−⟩ + |1⟩ X|−⟩)/√2',
    'Since X|−⟩ = −|−⟩, this is (|0⟩|−⟩ + |1⟩(−|−⟩))/√2',
    'The −1 is a global phase, so drop it: (|0⟩|−⟩ + |1⟩|−⟩)/√2',
    'This is |+⟩|−⟩, so the CNOT changed nothing.',
  ],
  answer: 3,
  messages: [
    'This line is right: |+⟩ = (|0⟩ + |1⟩)/√2, and the product with |−⟩ spreads over the sum.',
    'This line is right: a CNOT leaves the target alone in the |0⟩ part and applies X to it in the |1⟩ part.',
    'This line is right: X swaps |0⟩ and |1⟩, so |−⟩ = (|0⟩ − |1⟩)/√2 becomes (|1⟩ − |0⟩)/√2, which is −|−⟩.',
    'Yes, this is the first wrong line. The −1 is on the |1⟩ part only. A phase can be dropped only when it multiplies the whole state. The true state is (|0⟩ − |1⟩)|−⟩/√2 = |−⟩|−⟩.',
    'This line does follow from line 4: (|0⟩ + |1⟩)|−⟩/√2 is |+⟩|−⟩. The mistake is earlier.',
  ],
  why: 'Line 4. The −1 is on the |1⟩ part only, so it is a relative phase, not a global phase. The CNOT turns |+⟩|−⟩ into |−⟩|−⟩: the control changes and the target does not.',
};
