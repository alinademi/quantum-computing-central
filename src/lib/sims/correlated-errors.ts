// A repetition code and one round of errors. With chance b the round is a burst, which makes every bit random
// (each flips with chance 1/2). Otherwise each bit flips on its own with chance p. Rounds are independent.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Flip chance outside a burst. A made-up number. */
const P = 0.01;

/** Chance that more than half of d independent bits flip. */
function majorityFails(d: number, p: number) {
  let ways = 1, sum = 0;
  for (let k = 0; k <= d; k++) {
    if (k > d / 2) sum += ways * p ** k * (1 - p) ** (d - k);
    ways = (ways * (d - k)) / (k + 1);
  }
  return sum;
}

/** For odd d a burst fails the majority with chance exactly 1/2. */
export function outcome(d: number, b: number) {
  const flip = (1 - b) * P + b / 2;
  return { flip, independent: majorityFails(d, flip), bursts: (1 - b) * majorityFails(d, P) + b / 2, floor: b / 2 };
}

const RAISED: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const power = (x: number) => {
  const [mantissa, exponent] = x.toExponential(1).split('e');
  return `${mantissa} × 10${[...String(Number(exponent))].map((c) => RAISED[c]).join('')}`;
};

const BLOCKS = ['3', '7', '15', '29'];
const BURSTS = [{ value: '0', label: 'Never' }, { value: '0.000001', label: '1 round in a million' }, { value: '0.001', label: '1 round in a thousand' }];

export const mathLab: MathLab = {
  controls: [
    { key: 'd', label: 'Bits in the repetition code', initial: '15', options: BLOCKS.map((value) => ({ value, label: value })) },
    { key: 'burst', label: 'How often a burst hits a round', initial: '0.000001', options: BURSTS },
  ],
  run: ({ d, burst }) => {
    if (!BLOCKS.includes(d)) throw new InputError('Bits: choose 3, 7, 15 or 29.');
    if (!BURSTS.some((o) => o.value === burst)) throw new InputError('Burst: choose one of the listed values.');
    const { flip, independent, bursts, floor } = outcome(Number(d), Number(burst));
    return [
      { label: 'Chance a given bit flips in a round, the same in both cases', value: (100 * flip).toFixed(2) + '%' },
      { label: 'Majority fails, if every bit flips on its own', value: power(independent) },
      { label: 'Majority fails, with bursts', value: power(bursts) },
      { label: 'What bursts alone leave, however long the code', value: floor ? power(floor) : 'Nothing: no bursts' },
      { label: 'Precision', value: 'Exact for this made-up model: 1% flips outside a burst, a burst makes all bits random, rounds are independent.' },
    ];
  },
};

const choices = ['It falls enormously', 'It halves', 'It stays about the same'] as const;
const growth = outcome(29, 1e-6).bursts / outcome(15, 1e-6).bursts;
export const guess = makeGuess({
  question: 'A burst hits 1 round in a million and makes every bit random. You grow the code from 15 bits to 29. What happens to the chance that the majority fails?',
  choices,
  answer: growth < 0.01 ? 0 : growth < 0.9 ? 1 : 2,
  why: 'A burst fails the majority half the time at any length, and at 15 bits bursts already cause almost every failure.',
});
