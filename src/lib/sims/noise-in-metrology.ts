// How much better N entangled probes can be than N separate ones when each probe suffers its own phase noise.
// Each probe keeps a share eta of its phase contrast. Errors are for one run at the best phase, with a perfect readout.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export const PROBES = [2, 10, 13, 14, 100, 1000, 10000, 1000000] as const;
export const KEPT = [0.7, 0.9, 0.95, 0.99, 0.999, 1] as const;

export const separateError = (N: number, eta: number) => 1 / (Math.sqrt(N) * eta);
/** A GHZ state needs every probe: it keeps eta^N. */
export const ghzError = (N: number, eta: number) => 1 / (N * eta ** N);
export const ghzGain = (N: number, eta: number) => Math.sqrt(N) * eta ** (N - 1);
/** An upper limit on the gain of any state: the noise ceiling, and never more than with no noise. */
export const bestGain = (N: number, eta: number) => Math.min(Math.sqrt(N), 1 / Math.sqrt(1 - eta * eta));

const show = (x: number) => (x >= 1000 ? Math.round(x).toString() : Number(x.toPrecision(3)).toString());
const times = (x: number) => (x < 0.001 ? 'less than 0.001 times' : show(x) + ' times');
const radians = (x: number) => (x > 3.14 ? 'more than 3: the run tells almost nothing' : x < 1e-4 ? x.toExponential(2) : show(x));

export const mathLab: MathLab = {
  controls: [
    { key: 'probes', label: 'Probes N', initial: '100', options: PROBES.map((n) => ({ value: String(n), label: String(n) })) },
    { key: 'kept', label: 'Phase contrast each probe keeps, η', initial: '0.9', options: KEPT.map((k) => ({ value: String(k), label: k === 1 ? '1 (no noise)' : String(k) })) },
  ],
  run: (values) => {
    const N = Number(values.probes), eta = Number(values.kept);
    const one = separateError(N, eta), ghz = ghzGain(N, eta), best = bestGain(N, eta);
    return [
      { label: 'Gain of any entangled state over separate probes', value: 'at most ' + times(best) },
      { label: 'Gain of a GHZ state of all N probes', value: times(ghz) + (ghz < 1 ? ' (worse than separate probes)' : '') },
      { label: 'Gain with no noise would be √N', value: times(Math.sqrt(N)) },
      { label: 'Error with separate probes, one run (rad)', value: radians(one) },
      { label: 'Error with a GHZ state (rad)', value: radians(ghzError(N, eta)) },
      { label: 'No state has an error below (rad)', value: radians(one / best) },
    ];
  },
};

// The answer is computed: the ceiling at 100 probes and at a million.
const few = bestGain(100, 0.9), many = bestGain(1000000, 0.9);
export const guess = makeGuess({
  question: 'Each probe keeps 90% of its phase contrast, and you go from 100 probes to 1,000,000. What happens to the most that any entangled state can gain over separate probes?',
  choices: ['Grows 100 times', 'Stays about 2.3 times', 'Falls to no gain at all'],
  answer: many / few > 50 ? 0 : many > 1.5 ? 1 : 2,
  why: 'The noise ceiling is 1/√(1 − η²), with no N in it. Keep η at 0.9 and change the number of probes.',
});
