// N probes, each (|0⟩ + e^{iφ}|1⟩)/√2, each read once at the steepest point. Optionally one Gaussian phase jitter
// of spread s (radians) that all probes in a run share and that is new in each run. Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Straight-line error of the phase from one run of N probes, at phase 0: sqrt(sinh(s²) + cosh(s²)/N). */
export const error = (N: number, s: number): number => Math.sqrt(Math.sinh(s * s) + Math.cosh(s * s) / N);
/** What is left as N grows without end. */
export const floor = (s: number): number => Math.sqrt(Math.sinh(s * s));

// ---- The lab

const PROBES = ['1', '10', '100', '1000', '10000', '100000', '1000000'];
const JITTERS: Record<string, string> = { '0': 'None', '0.01': '0.01 rad', '0.1': '0.1 rad' };
const rad = (v: number) => Number(v.toPrecision(3)).toLocaleString('en-US', { maximumSignificantDigits: 3 }) + ' rad';

export const mathLab: MathLab = {
  controls: [
    { key: 'probes', label: 'Probes in one run (N)', initial: '100', options: PROBES.map((value) => ({ value, label: Number(value).toLocaleString('en-US') })) },
    { key: 'jitter', label: 'Shared phase jitter', initial: '0.1', options: Object.entries(JITTERS).map(([value, label]) => ({ value, label })) },
  ],
  run: ({ probes, jitter }) => {
    if (!PROBES.includes(probes)) throw new InputError('Probes: choose one of the listed numbers.');
    if (!Object.hasOwn(JITTERS, jitter)) throw new InputError('Shared phase jitter: choose one of the listed sizes.');
    const N = Number(probes), s = Number(jitter);
    return [
      { label: 'Error of the phase from one run', value: rad(error(N, s)) },
      { label: 'With no shared jitter it would be 1/√N', value: rad(error(N, 0)) },
      { label: 'Floor that more probes in one run cannot pass', value: s ? rad(floor(s)) : 'none: the error keeps shrinking' },
      { label: 'Error after averaging 100 such runs', value: rad(error(N, s) / 10) },
      { label: 'Precision', value: 'Straight-line error rule at phase 0, three digits. It is only a rough guide when the error is large, as with very few probes.' },
    ];
  },
};

const choices = ['100 times smaller', '10 times smaller', 'Only about 1.4 times smaller'] as const;
const ratio = error(100, 0.1) / error(10000, 0.1);
export const guess = makeGuess({
  question: 'In each run all your probes share one phase jitter of 0.1 rad. You go from 100 probes to 10,000 probes in one run. How much smaller is the error of the phase?',
  choices,
  answer: ratio > 50 ? 0 : ratio > 5 ? 1 : 2,
  why: 'Set the jitter to 0.1 rad and compare: the error goes from 0.141 rad to 0.1 rad. The shared part does not average out inside one run.',
});
