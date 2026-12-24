// One Pauli error in a 3-qubit GHZ circuit, followed as a Pauli frame: per qubit, a mark for a bit flip (X)
// and one for a phase flip (Z). Flipping the X-marked bits of a run without the error gives an equally
// likely run with it. Phases of the whole frame are ignored.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Gate = ['H', number] | ['CX', number, number];
export const CIRCUIT: Gate[] = [['H', 0], ['CX', 0, 1], ['CX', 1, 2]];
export const PLACES = ['before any gate', 'after H on qubit 0', 'after CNOT from 0 to 1', 'after CNOT from 1 to 2'];
const PAULIS = { X: [1, 0], Y: [1, 1], Z: [0, 1] } as const;
export type Pauli = keyof typeof PAULIS;
export type Frame = { x: number[]; z: number[] };

/** Moves the frame through one gate. H swaps X and Z; CNOT copies X to the target and Z to the control. */
export function step({ x, z }: Frame, gate: Gate): Frame {
  const out = { x: [...x], z: [...z] };
  if (gate[0] === 'H') [out.x[gate[1]], out.z[gate[1]]] = [z[gate[1]], x[gate[1]]];
  else { out.x[gate[2]] ^= x[gate[1]]; out.z[gate[1]] ^= z[gate[2]]; }
  return out;
}

/** The frame at the end of the circuit, for one error on `qubit` after the first `place` gates. */
export function follow(pauli: Pauli, qubit: number, place: number): Frame {
  const start: Frame = { x: [0, 0, 0], z: [0, 0, 0] };
  [start.x[qubit], start.z[qubit]] = PAULIS[pauli];
  return CIRCUIT.slice(place).reduce(step, start);
}

export const describe = (f: Frame): string => f.x.map((x, q) => {
  const letter = x ? (f.z[q] ? 'Y' : 'X') : f.z[q] ? 'Z' : '';
  return letter && `${letter} on qubit ${q}`;
}).filter(Boolean).join(', ');

const flip = (bits: string, x: number[]) => [...bits].map((b, q) => Number(b) ^ x[q]).join('');

export const mathLab: MathLab = {
  controls: [
    { key: 'pauli', label: 'Error', initial: 'X', options: Object.keys(PAULIS).map((v) => ({ value: v, label: v })) },
    { key: 'qubit', label: 'On qubit', initial: '1', options: ['0', '1', '2'].map((v) => ({ value: v, label: v })) },
    { key: 'place', label: 'Where in the circuit', initial: '2', options: PLACES.map((label, i) => ({ value: String(i), label })) },
  ],
  run: (values) => {
    if (!Object.hasOwn(PAULIS, values.pauli) || !['0', '1', '2'].includes(values.qubit) || !['0', '1', '2', '3'].includes(values.place)) throw new InputError('Choose an error, a qubit and a place from the lists.');
    const frame = follow(values.pauli as Pauli, Number(values.qubit), Number(values.place));
    const flipped = frame.x.map((x, q) => (x ? q : -1)).filter((q) => q >= 0);
    const unseen = frame.x.every((x) => x === frame.x[0]);
    return [
      { label: 'The error at the end of the circuit (the Pauli frame)', value: describe(frame) },
      { label: 'Result bits the frame marks as flipped', value: flipped.length ? `${flipped.length}: qubit ${flipped.join(', ')}` : 'none' },
      { label: 'A paired run without the error that reads 000 becomes', value: flip('000', frame.x) },
      { label: 'A paired run without the error that reads 111 becomes', value: flip('111', frame.x) },
      { label: 'Do the chances of the results change?', value: unseen ? 'No: still 000 or 111, half each' : `Yes: ${flip('000', frame.x)} or ${flip('111', frame.x)}, half each` },
    ];
  },
};

const answer = follow('X', 1, 2).x.filter(Boolean).length;
export const guess = makeGuess({
  question: 'The circuit is: H on qubit 0, CNOT from 0 to 1, CNOT from 1 to 2, then measure all three. An X error hits qubit 1 just after the first CNOT. How many result bits does the Pauli frame mark as flipped at the end?',
  choices: ['None', '1', '2', '3'],
  answer,
  why: `The second CNOT is controlled by qubit 1, so it copies the X to qubit 2. The frame marks ${answer} bits: qubits 1 and 2.`,
});
