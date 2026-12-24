// A made-up calibration table with two pairs of qubits, and a rough score for a circuit on each.
// The score multiplies the chances of no error, as if errors were independent. It is not a success chance.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

export type Pair = 'A' | 'B';
export const TABLE: Record<Pair, { gate: number; read: [number, number] }> = {
  A: { gate: 0.003, read: [0.05, 0.04] },
  B: { gate: 0.008, read: [0.01, 0.01] },
};

export function score(pair: Pair, gates: number): number {
  const { gate, read: [first, second] } = TABLE[pair];
  return (1 - gate) ** gates * (1 - first) * (1 - second);
}

export const higher = (gates: number): Pair => (score('A', gates) > score('B', gates) ? 'A' : 'B');

const GATES = ['1', '5', '14', '15', '30'];
const row = (p: Pair) => 'two-qubit error ' + percent(TABLE[p].gate) + ', readout errors ' + TABLE[p].read.map(percent).join(' and ');
function percent(x: number) { return Number((100 * x).toFixed(1)) + '%'; }

function parse({ gates }: MathValues) {
  if (!GATES.includes(gates)) throw new InputError('Choose one of the listed settings.');
  return { gates: Number(gates) };
}

export const mathLab: MathLab = {
  controls: [{ key: 'gates', label: 'Two-qubit gates in your circuit', initial: '5', options: GATES.map((v) => ({ value: v, label: v })) }],
  run: (values) => {
    const { gates } = parse(values);
    return [
      { label: 'Pair A in the made-up table', value: row('A') },
      { label: 'Pair B in the made-up table', value: row('B') },
      { label: 'Rough score of pair A (our formula)', value: score('A', gates).toFixed(3) },
      { label: 'Rough score of pair B (our formula)', value: score('B', gates).toFixed(3) },
      { label: 'Higher score', value: 'Pair ' + higher(gates) },
    ];
  },
};

export const guess = makeGuess({
  question: 'Pair A has the better two-qubit gate and worse readout. Pair B has the better readout. For a circuit with 30 two-qubit gates, which pair gets the higher rough score?',
  choices: ['Pair A', 'Pair B'],
  answer: higher(30) === 'A' ? 0 : 1,
  why: 'The gate error is paid 30 times and the readout error once for each qubit.',
});
