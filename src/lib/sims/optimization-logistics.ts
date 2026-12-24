// Choose exactly two of four investments. Cost = price of holding A and B together, minus gains, plus a penalty.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const NAMES = 'ABCD', GAINS = [5, 4, 3, 2];

export function choices(penalty: number): { name: string; count: number; cost: number }[] {
  if (!(penalty >= 0)) throw new InputError('The penalty cannot be negative.');
  return Array.from({ length: 16 }, (_, x) => {
    const held = [...NAMES].filter((_, i) => (x >> i) & 1);
    const gain = held.reduce((sum, n) => sum + GAINS[NAMES.indexOf(n)], 0);
    const together = held.includes('A') && held.includes('B') ? 3 : 0;
    return { name: held.join(' ') || 'nothing', count: held.length, cost: together - gain + penalty * (held.length - 2) ** 2 };
  }).sort((a, b) => a.cost - b.cost);
}

const winners = (penalty: number) => { const all = choices(penalty); return all.filter((c) => c.cost === all[0].cost); };
const minus = (n: number) => String(n).replace('-', '−');

export const mathLab: MathLab = {
  controls: [{ key: 'p', label: 'Penalty P', initial: '0', options: ['0', '1', '3', '12'].map((v) => ({ value: v, label: v })) }],
  run: (values) => {
    const best = winners(Number(values.p));
    return [
      { label: 'Cheapest choice', value: best.map((c) => c.name).join(' or ') },
      { label: 'Keeps the rule (exactly two)?', value: best.every((c) => c.count === 2) ? 'yes' : 'no' },
      ...choices(Number(values.p)).map((c) => ({ label: `Cost of ${c.name}`, value: minus(c.cost) })),
    ];
  },
};

export const guess = makeGuess({
  question: 'With the penalty set to zero, the cheapest choice…',
  choices: ['holds exactly two', 'holds all four', 'holds nothing'],
  answer: winners(0)[0].count === 4 ? 1 : 0,
  why: 'Each investment adds gain, and nothing yet punishes a broken rule. Set P to 3 to see the best pair win.',
});
