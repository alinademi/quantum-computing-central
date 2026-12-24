// Two short quarter-turn pulses with a wait, against one long half-turn pulse lasting the same time.
// One atom, one speed, no noise. f is the drive's offset from the atom in hertz, T is in seconds. Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Chance of a flip after two very short pulses of the same phase, a wait T apart. */
export const chanceTwo = (f: number, T: number): number => Math.cos(Math.PI * f * T) ** 2;

/** Chance of a flip after one pulse that lasts T and flips for sure on resonance (the Rabi formula). */
export const chanceOne = (f: number, T: number): number => {
  const size = Math.hypot(Math.PI, 2 * Math.PI * f * T);
  return (Math.PI / size) ** 2 * Math.sin(size / 2) ** 2;
};

/** Full width at half height, in hertz, of the middle peak. */
export const widthTwo = (T: number): number => 1 / (2 * T);

// The long pulse's peak falls steadily from 1 to 0 between f·T = 0 and f·T = 1, so bisection finds the half height.
let low = 0, high = 1;
for (let i = 0; i < 50; i++) { const mid = (low + high) / 2; if (chanceOne(mid, 1) > 0.5) low = mid; else high = mid; }
export const widthOne = (T: number): number => (2 * low) / T;

// ---- The lab

const WAITS = ['1', '10', '100', '1000'];
const OFFSETS = ['0', '0.25', '0.5', '1', '2.5', '5', '10', '25', '50', '100', '250', '500', '1000'];
const options = (values: string[], unit: string) => values.map((value) => ({ value, label: Number(value).toLocaleString('en-US') + ' ' + unit }));
const percent = (p: number) => Number((100 * p).toFixed(1)) + '%';
const hertz = (f: number) => Number(f.toPrecision(3)).toLocaleString('en-US') + ' Hz';

export const mathLab: MathLab = {
  controls: [
    { key: 'wait', label: 'Time T', initial: '100', options: options(WAITS, 'ms') },
    { key: 'offset', label: 'Drive offset from the atom', initial: '2.5', options: options(OFFSETS, 'Hz') },
  ],
  run: ({ wait, offset }) => {
    if (!WAITS.includes(wait)) throw new InputError('Time T: choose one of the listed times.');
    if (!OFFSETS.includes(offset)) throw new InputError('Offset: choose one of the listed offsets.');
    const T = Number(wait) / 1000, f = Number(offset);
    return [
      { label: 'Two short pulses, a wait T apart: chance of a flip', value: percent(chanceTwo(f, T)) },
      { label: 'One long pulse lasting T: chance of a flip', value: percent(chanceOne(f, T)) },
      { label: 'Two pulses: full width at half height of the middle peak', value: hertz(widthTwo(T)) },
      { label: 'One long pulse: full width at half height of the peak', value: hertz(widthOne(T)) },
      { label: 'The two-pulse pattern repeats every', value: hertz(1 / T) },
      { label: 'Precision', value: 'Ideal values for one atom speed, no shots, no noise. The two pulses are taken as very short next to T and next to one over the offset.' },
    ];
  },
};

const choices = ['The two short pulses, about 0.6 as wide', 'Neither: both are the same width', 'The one long pulse is narrower'] as const;
const ratio = widthTwo(1) / widthOne(1);
export const guess = makeGuess({
  question: 'You have the same time T both ways: two very short pulses with a wait T between them, or one long pulse that lasts T. You change the drive frequency and watch the chance of a flip. Which peak is narrower?',
  choices,
  answer: ratio < 0.95 ? 0 : ratio > 1.05 ? 2 : 1,
  why: 'With T at 100 ms the full width at half height is 5 Hz for two pulses and 7.99 Hz for one long pulse.',
});
