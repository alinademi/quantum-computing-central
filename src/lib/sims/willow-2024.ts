// Error per cycle at larger code distances, from the paper's distance-7 point and its fitted factor
// (arXiv:2408.13687v1, PDF p. 1). Everything past distance 7 is an extrapolation.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const MEASURED = { distance: 7, errorPerCycle: 0.00143, qubits: 101 };
const FACTOR = 2.14;
export const DISTANCES = Array.from({ length: 13 }, (_, i) => 7 + 2 * i);

export const errorPerCycle = (d: number): number => MEASURED.errorPerCycle / FACTOR ** ((d - MEASURED.distance) / 2);
/** A distance-d surface code: d * d data qubits and d * d - 1 measure qubits. */
export const physicalQubits = (d: number): number => 2 * d * d - 1;
export const smallestDistance = (target: number): number | undefined => DISTANCES.find((d) => errorPerCycle(d) <= target);

const count = (n: number) => Math.round(n).toLocaleString('en-US');

export const mathLab: MathLab = {
  controls: [{ key: 'distance', label: 'Code distance', initial: '7', options: DISTANCES.map((d) => ({ value: String(d), label: 'Distance ' + d })) }],
  run: ({ distance }) => {
    const d = DISTANCES.find((x) => String(x) === distance);
    if (d === undefined) throw new InputError('Code distance: choose one of the listed distances.');
    const error = errorPerCycle(d), measured = d === MEASURED.distance;
    return [
      { label: 'Kind', value: measured ? 'measured' : 'extrapolated from one measured point and one fitted factor' },
      { label: 'Logical error per cycle', value: Number((error * 100).toPrecision(3)) + '%' },
      { label: 'About one error in this many cycles', value: count(1 / error) },
      { label: 'At most one error in a million cycles?', value: error <= 1e-6 ? 'yes' : 'no' },
      { label: 'Physical qubits for one logical qubit, 2d\u00b2 \u2212 1', value: count(physicalQubits(d)) + (measured ? '. The experiment used ' + MEASURED.qubits + ': four more to remove leakage.' : '') },
      { label: 'What this leaves out', value: 'The paper found rare bursts of correlated errors in separate repetition code tests. They set a floor of about 10\u207b\u00b9\u2070 there (PDF pp. 1, 2 and 6). This rule does not include them.' },
    ];
  },
};

const first = smallestDistance(1e-6), choices = [11, 17, 27];
export const guess = makeGuess({
  question: 'The chip reached 0.143% error per cycle at distance 7, and each step of two divided the error by 2.14. If that holds, what distance gives one error in a million cycles?',
  choices: choices.map((d) => 'Distance ' + d),
  answer: choices.findIndex((d) => d === first),
  why: 'From 0.143% to one in a million is a factor of 1,430, which takes ten steps of two, from 7 to 27. Set the lab to 25 and then 27. This is an extrapolation.',
});
