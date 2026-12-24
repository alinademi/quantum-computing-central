// One probe: start at 0, make a half-and-half state, wait, undo, read. A small frequency turns a phase during the wait,
// and dephasing shrinks the swing by exp(−t/T2). Times are in microseconds, frequencies in Hz. Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const US = 1e-6, SIGNAL = 100; // Hz, the offset shown in the lab
/** What is left of the swing after the wait. T2 = Infinity means no noise. */
const keep = (t: number, T2: number) => Math.exp(-t / T2);

/** Chance of reading 1 when the frequency is df above the guess and the probe is set to its steepest point. */
export const chance = (t: number, T2: number, df: number): number => (1 + keep(t, T2) * Math.sin(2 * Math.PI * df * t * US)) / 2;

/**
 * Typical error of the frequency at the steepest point. The share of 1s spreads by 1/(2√N) with N = total/t tries,
 * and the chance moves by π · t · keep per Hz, so the error is 1/(2π · keep · √(t · total)).
 */
export const error = (t: number, T2: number, total: number): number => 1 / (2 * Math.PI * keep(t, T2) * Math.sqrt(t * US * total * US));

/** The wait with the smallest error: √t · e^(−t/T2) peaks at T2/2. With no noise it only grows. */
export const bestWait = (T2: number, total: number): number => Math.min(T2 / 2, total);

// ---- The lab

const WAITS = ['1', '2', '5', '10', '20', '50', '100', '200', '500', '1000'];
const NOISE: Record<string, [string, number]> = { '100': ['T2 = 100 µs', 100], '1000': ['T2 = 1,000 µs (quieter)', 1000], '20': ['T2 = 20 µs (noisier)', 20], none: ['No noise', Infinity] };
const TOTALS: Record<string, string> = { '10000': '10 ms', '1000000': '1 s' };
const options = (values: string[], label: (v: string) => string) => values.map((value) => ({ value, label: label(value) }));
const three = (v: number) => Number(v.toPrecision(3)).toLocaleString('en-US');

export const mathLab: MathLab = {
  controls: [
    { key: 'wait', label: 'Wait in each try', initial: '10', options: options(WAITS, (v) => Number(v).toLocaleString('en-US') + ' µs') },
    { key: 'noise', label: 'Noise', initial: '100', options: options(['100', '1000', '20', 'none'], (v) => NOISE[v][0]) },
    { key: 'total', label: 'Total time for all tries', initial: '10000', options: options(['10000', '1000000'], (v) => TOTALS[v]) },
  ],
  run: ({ wait, noise, total }) => {
    if (!WAITS.includes(wait)) throw new InputError('Wait: choose one of the listed times.');
    if (!Object.hasOwn(NOISE, noise)) throw new InputError('Noise: choose one of the listed settings.');
    if (!Object.hasOwn(TOTALS, total)) throw new InputError('Total time: choose one of the listed times.');
    const t = Number(wait), all = Number(total), T2 = NOISE[noise][1], best = bestWait(T2, all);
    return [
      { label: 'Tries that fit in the total time', value: (all / t).toLocaleString('en-US') },
      { label: 'Chance of reading 1 if the frequency is ' + SIGNAL + ' Hz above your guess (50% if your guess is right)', value: Number((100 * chance(t, T2, SIGNAL)).toFixed(1)) + '%' },
      { label: 'Swing left after noise', value: keep(t, T2) < 0.001 ? 'under 0.1%' : Number((100 * keep(t, T2)).toPrecision(3)) + '%' },
      // Past ±1/(4t) the straight-line error rule no longer holds, so no number is shown.
      { label: 'Typical error of the frequency, at the steepest point', value: error(t, T2, all) > 1 / (4 * t * US) ? 'too large to use: noise has washed the swing out, so the result adds nothing to what you had to know already' : three(error(t, T2, all)) + ' Hz' },
      { label: 'You must already know the frequency to within', value: '±' + three(1 / (4 * t * US)) + ' Hz' },
      { label: 'Best wait for this noise and total time', value: T2 === Infinity ? 'the whole total time, ' + TOTALS[total] + ': one single try, so the error formula is only a rough guide there' : best.toLocaleString('en-US') + ' µs' },
      { label: 'Error at the best wait', value: three(error(best, T2, all)) + ' Hz' },
      { label: 'Precision', value: 'Ideal values, no shots, three digits. Time to prepare and read the probe is ignored.' },
    ];
  },
};

const choices = ['Yes: about 2 times better', 'It makes no difference', 'No: about 2 times worse'] as const;
const ratio = error(200, 100, 10000) / error(50, 100, 10000);
export const guess = makeGuess({
  question: 'Your probe keeps its phase for about 100 µs (T2). You have 10 ms in total. You wait 200 µs in each try instead of 50 µs. Do you get a better measurement?',
  choices,
  answer: ratio < 0.95 ? 0 : ratio > 1.05 ? 2 : 1,
  why: 'Set noise to 100 µs and compare the waits: the error goes from 371 Hz to 832 Hz. Without noise the long wait would be 2 times better, but noise has washed much of the swing out.',
});
