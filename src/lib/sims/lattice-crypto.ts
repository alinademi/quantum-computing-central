// A toy of public-key encryption from noisy equations (Regev's idea), with two secret numbers mod 23. It is not secure.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const P = 23, HALF = 11;
const SECRET = [5, 8], COEFFICIENTS = [[3, 9], [14, 2], [7, 11], [10, 5]], ERRORS = [1, 0, -1, 1];
const mod = (n: number): number => ((n % P) + P) % P;
const dot = (a: number[], b: number[]): number => a[0] * b[0] + a[1] * b[1];

/** Each row is two coefficients and a sum that is off by size times a fixed small error. */
export const publicRows = (size: number): number[][] => COEFFICIENTS.map((a, i) => [...a, mod(dot(a, SECRET) + size * ERRORS[i])]);

/** Hide a bit with the chosen rows (numbered from 1), then read it with the secret. */
export function roundTrip(bit: number, rows: number[], size: number) {
  const chosen = rows.map((i) => publicRows(size)[i - 1]);
  const u = [0, 1].map((k) => mod(chosen.reduce((s, row) => s + row[k], 0)));
  const v = mod(chosen.reduce((s, row) => s + row[2], 0) + bit * HALF);
  const difference = mod(v - dot(u, SECRET));
  const away = (x: number) => Math.min(mod(difference - x), mod(x - difference));
  return { u, v, difference, errorSum: rows.reduce((s, i) => s + size * ERRORS[i - 1], 0), read: away(HALF) < away(0) ? 1 : 0 };
}

const SIZES = [
  { value: '0', label: 'No errors' },
  { value: '1', label: 'Small, as in the example' },
  { value: '4', label: '4 times larger' },
  { value: '7', label: '7 times larger' },
];
const signed = (n: number): string => String(n).replace('-', '−');

export const mathLab: MathLab = {
  controls: [
    { key: 'bit', label: 'Bit to hide', initial: '1', options: [{ value: '0', label: '0' }, { value: '1', label: '1' }] },
    { key: 'rows', label: 'Public rows to add up', initial: '1 3 4', hint: 'Numbers from 1 to 4 with spaces between.' },
    { key: 'size', label: 'Size of the errors', initial: '1', options: SIZES },
  ],
  run: ({ bit, rows, size }) => {
    if (bit !== '0' && bit !== '1') throw new InputError('Bit: choose 0 or 1.');
    if (!SIZES.some((option) => option.value === size)) throw new InputError('Choose a listed error size.');
    const list = rows.trim().split(/\s+/);
    if (!list.every((r) => /^[1-4]$/.test(r)) || new Set(list).size !== list.length)
      throw new InputError('Rows: enter different whole numbers from 1 to 4, with spaces between.');
    const run = roundTrip(Number(bit), list.map(Number), Number(size));
    return [
      { label: 'Public rows (a1, a2, b)', value: publicRows(Number(size)).map((row) => '(' + row.join(', ') + ')').join(', ') },
      { label: 'Sent', value: 'u = (' + run.u.join(', ') + '), v = ' + run.v },
      { label: 'The key owner computes v − u·s, mod 23', value: String(run.difference) },
      { label: 'Errors inside it add to', value: signed(run.errorSum) },
      { label: 'Bit read', value: run.read + (run.read === Number(bit) ? ', as sent' : ', wrong') },
      { label: 'Warning', value: 'The toy is not secure: there are only 529 possible secrets.' },
    ];
  },
};

const made = roundTrip(1, [1, 3, 4], 7).read;
export const guess = makeGuess({
  question: 'Rows 1, 3 and 4 hide the bit 1. All errors are made 7 times larger. What does the key owner read?',
  choices: ['1, as sent', '0, the wrong bit', 'Nothing: the sum cannot be worked out'],
  answer: made === 1 ? 0 : 1,
  why: 'The errors add up with the rows. Once they reach about a quarter of 23, the result lands nearer the other value. Choose the largest size in the lab.',
});
