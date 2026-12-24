// Two-qubit gate time and error from five published experiments, in a fixed order by qubit type.
// Different devices of different sizes, so this is not a ranking of the types.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Experiment = { type: string; device: string; year: number; time: number; error: number; source: string };

export const EXPERIMENTS: Experiment[] = [
  { type: 'Superconducting', device: 'one pair, Marxer and others', year: 2025, time: 33e-9, error: 7e-4, source: 'https://arxiv.org/pdf/2508.16437v1#page=6' },
  { type: 'Trapped ions, whole machine', device: 'Helios', year: 2025, time: 70e-6, error: 7.9e-4, source: 'https://arxiv.org/pdf/2511.05465v1#page=5' },
  { type: 'Trapped ions, best pair', device: 'Hughes and others', year: 2025, time: 225.8e-6, error: 8.4e-5, source: 'https://arxiv.org/pdf/2510.17286v1#page=6' },
  // Time is derived: the paper gives ΩT/2π = 1.215 and Ω/2π = 4.6 MHz.
  { type: 'Neutral atoms', device: 'pairs, up to 60 atoms, Evered and others', year: 2023, time: 1.215 / 4.6e6, error: 0.0048, source: 'https://arxiv.org/pdf/2304.05420v1#page=10' },
  { type: 'Spins in silicon', device: 'one pair, Noiri and others', year: 2022, time: 103e-9, error: 0.0049, source: 'https://arxiv.org/pdf/2108.02626v2#page=4' },
];

/** Chance that none of the gates fails, if every gate fails on its own with the same chance. */
export const cleanChance = (error: number, gates: number): number => (1 - error) ** gates;

export function duration(seconds: number): string {
  const [scale, unit] = seconds < 1e-6 ? [1e9, 'ns'] : seconds < 1e-3 ? [1e6, 'µs'] : seconds < 1 ? [1e3, 'ms'] : [1, 's'];
  return `${(seconds * scale).toLocaleString('en-US', { maximumSignificantDigits: 3 })} ${unit}`;
}

// ---- The lab

const GATES = ['1', '10', '100', '1000', '10000'];
const percent = (v: number) => (v < 1e-4 ? 'below 0.01%' : (100 * v).toLocaleString('en-US', { maximumSignificantDigits: 4 }) + '%');

export const mathLab: MathLab = {
  controls: [
    { key: 'gates', label: 'Two-qubit gates in a row', initial: '100', options: GATES.map((value) => ({ value, label: Number(value).toLocaleString('en-US') })) },
  ],
  run: ({ gates }) => {
    if (!GATES.includes(gates)) throw new InputError('Gates: choose one of the listed numbers.');
    const n = Number(gates);
    return [
      ...EXPERIMENTS.map((x) => ({
        label: `${x.type}: ${x.device}, ${x.year}`,
        value: `${duration(n * x.time)}; chance of no gate error ${percent(cleanChance(x.error, n))}`,
      })),
      { label: 'Photons', value: 'no matching number: photons are joined by measuring them, not by a timed gate' },
    ];
  },
};

const CHOICES = ['21', '2,100', '210,000'];
const fit = EXPERIMENTS[1].time / EXPERIMENTS[0].time;
export const guess = makeGuess({
  question: 'A superconducting two-qubit gate took 33 ns. An ion gate on another machine took 70 µs. About how many of the first fit in the time of the second?',
  choices: CHOICES,
  answer: CHOICES.indexOf((Math.round(fit / 100) * 100).toLocaleString('en-US')),
  why: '70,000 ns divided by 33 ns is about 2,100. These are two experiments from 2025, and speed says nothing about errors.',
});
