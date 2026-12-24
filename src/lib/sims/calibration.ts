// A 20 ns flat pulse meant to turn 0 into 1, on an ideal two-level qubit, repeated with no gap.
// A strength error scales the drive; a frequency offset adds a turn about z. Exact formula, nothing sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const PULSE = 20e-9; // s
const DRIVE = Math.PI / PULSE; // rad/s: the Rabi rate that turns half a circle in one pulse

/** Chance of reading 0 after n pulses (the ideal reading is 1 for odd n). */
export function wrong(strengthPercent: number, offsetMHz: number, n: number): number {
  const drive = DRIVE * (1 + strengthPercent / 100), offset = 2 * Math.PI * offsetMHz * 1e6, rate = Math.hypot(drive, offset);
  return 1 - (drive / rate) ** 2 * Math.sin((rate * n * PULSE) / 2) ** 2;
}

const STRENGTH = ['0', '0.5', '1', '2'], OFFSET = ['0', '0.5', '1', '5'], PULSES = ['1', '5', '11', '25'];
const options = (values: string[], label: (v: string) => string) => values.map((value) => ({ value, label: label(value) }));
const percent = (v: number) => (v < 1e-9 ? '0%' : Number((100 * v).toPrecision(3)) + '%');

export const mathLab: MathLab = {
  controls: [
    { key: 'strength', label: 'Pulse too strong by', initial: '1', options: options(STRENGTH, (v) => v + '%') },
    { key: 'offset', label: 'Qubit frequency moved since tuning', initial: '0', options: options(OFFSET, (v) => v + ' MHz') },
    { key: 'pulses', label: 'Pulses in a row, no gap', initial: '25', options: options(PULSES, (v) => v) },
  ],
  run: ({ strength, offset, pulses }) => {
    if (!STRENGTH.includes(strength)) throw new InputError('Strength: choose one of the listed errors.');
    if (!OFFSET.includes(offset)) throw new InputError('Frequency: choose one of the listed offsets.');
    if (!PULSES.includes(pulses)) throw new InputError('Pulses: choose one of the listed odd numbers.');
    return [
      { label: 'Ideal answer', value: 'Always 1, because the number of pulses is odd' },
      { label: 'Wrong answers after your pulses', value: percent(wrong(Number(strength), Number(offset), Number(pulses))) },
      { label: 'Wrong answers after one pulse', value: percent(wrong(Number(strength), Number(offset), 1)) },
      { label: 'Precision', value: 'Exact two-level formula, three digits. Flat pulses with no gap; no noise, no readout errors, no shots.' },
    ];
  },
};

const choices = ['About 0.6%', 'About 15%', 'About 100%'] as const;
const after = wrong(1, 0, 25);
export const guess = makeGuess({
  question: 'A pulse meant to flip a qubit turns 1% too far. One pulse gives the wrong answer only 0.025% of the time. What about 25 pulses in a row?',
  choices,
  answer: [0.006, 0.15, 1].reduce((best, v, i, list) => (Math.abs(v - after) < Math.abs(list[best] - after) ? i : best), 0),
  why: 'The angle errors add up, so while the wrong answers are few they grow about with the square of the pulse count: 0.025% × 625 is 15.4%, and the exact value is 14.6%. Choose 1% and 25 pulses.',
});
