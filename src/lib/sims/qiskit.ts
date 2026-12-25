// Where qubits end up after routing a CNOT along a line without swapping back. The routing here is the
// plain method (swap the control towards the target), not Qiskit's router.
import { basis, cnot, apply1, readoutProbs, X } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** CNOT from wire 0 to wire d on a line of d + 1 wires. positions[qubit] is the wire that holds it afterwards. */
export function route(d: number, back: boolean) {
  const swaps: [number, number][] = [];
  for (let w = 0; w < d - 1; w++) swaps.push([w, w + 1]);
  const swap = ([a, b]: [number, number]): [number, number][] => [[a, b], [b, a], [a, b]];
  const gates: [number, number][] = [...swaps.flatMap(swap), [d - 1, d], ...(back ? [...swaps].reverse().flatMap(swap) : [])];
  const positions = Array.from({ length: d + 1 }, (_, q) => (back || q === d ? q : q === 0 ? d - 1 : q - 1));
  return { gates, positions };
}

/** The bits read wire by wire after setting qubit 0 to 1 and running the routed CNOT. */
export function wires(d: number, back: boolean): string {
  const start = apply1(basis(d + 1, 0), X, 0);
  const end = route(d, back).gates.reduce((s, [c, t]) => cnot(s, c, t), start);
  return readoutProbs(end).findIndex((p) => p > 0.5).toString(2).padStart(d + 1, '0');
}

export const byQubit = (bits: string, positions: number[]): string => positions.map((w) => bits[w]).join('');

const DISTANCES = ['1', '2', '3', '4'];
export const mathLab: MathLab = {
  controls: [
    { key: 'distance', label: 'Steps between the two qubits on the line', initial: '2', options: DISTANCES.map((value) => ({ value, label: value })) },
    { key: 'back', label: 'After the CNOT', initial: 'no', options: [{ value: 'no', label: 'Leave the qubits where they are' }, { value: 'yes', label: 'Swap them back' }] },
  ],
  run: ({ distance, back }) => {
    if (!DISTANCES.includes(distance)) throw new InputError('Steps: choose 1, 2, 3 or 4.');
    if (back !== 'no' && back !== 'yes') throw new InputError('After the CNOT: choose one of the two.');
    const d = Number(distance), { gates, positions } = route(d, back === 'yes'), bits = wires(d, back === 'yes');
    return [
      { label: 'CNOT gates used', value: String(gates.length) },
      { label: 'Wire where each qubit is now', value: positions.map((w, q) => `qubit ${q} on wire ${w}`).join(', ') },
      { label: 'Bits read wire by wire, wire 0 first', value: bits },
      { label: 'The same bits qubit by qubit, qubit 0 first', value: byQubit(bits, positions) },
    ];
  },
};

const after = route(2, false).positions[0];
export const guess = makeGuess({
  question: 'Three wires in a line. Qubit 0 needs a CNOT with qubit 2. The method swaps once and does not swap back. Which wire holds qubit 0 afterwards?',
  choices: ['Wire 0', 'Wire 1', 'Wire 2'],
  answer: after,
  why: 'The swap that brought the two together moved qubit 0 to wire 1 and qubit 1 to wire 0. Reading wire 0 as qubit 0 would give the wrong bit.',
});
