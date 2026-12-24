// Concentration of a market: the sum of squared market shares (Herfindahl-Hirschman index).
// Definition and the two bands: EPO and OECD, Mapping the Global Quantum Ecosystem (2025), p. 109.
// The sellers in the lab are made up. Exact integer arithmetic on whole percents.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export const MAX_OTHERS = 20;

/** One seller has `first` percent; `others` sellers split the rest equally. Index = top / bottom. */
export function fraction(first: number, others: number): { top: number; bottom: number } {
  if (!Number.isInteger(first) || first < 1 || first > 100) throw new InputError('Share of the first seller: enter a whole number from 1 to 100.');
  if (!Number.isInteger(others) || others < 1 || others > MAX_OTHERS) throw new InputError('Choose a number of other sellers from the list.');
  return { top: first * first * others + (100 - first) ** 2, bottom: 10000 * others };
}

export const index = (first: number, others: number): number => {
  const { top, bottom } = fraction(first, others);
  return top / bottom;
};

/** The bands as the study gives them: above 0.25 highly, 0.15 to 0.25 moderately. */
export function band(first: number, others: number): string {
  const { top, bottom } = fraction(first, others);
  if (4 * top > bottom) return 'Highly concentrated (above 0.25)';
  if (20 * top >= 3 * bottom) return 'Moderately concentrated (0.15 to 0.25)';
  return 'Below both of the study’s bands';
}

const percent = (x: number): string => `${Number(x.toFixed(2))}%`;

export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'Share of the first seller, in percent (1 to 100)', initial: '70' },
    { key: 'others', label: 'Other sellers, who split the rest equally', initial: '3', options: Array.from({ length: MAX_OTHERS }, (_, i) => ({ value: String(i + 1), label: String(i + 1) })) },
  ],
  run: (values) => {
    const text = numericInput(values.first);
    const first = /^\d{1,3}$/.test(text) ? Number(text) : NaN;
    const others = Number(values.others);
    const value = index(first, others);
    return [
      { label: 'Share of each other seller', value: percent((100 - first) / others) },
      { label: 'Concentration index (at most 1)', value: String(Number(value.toFixed(4))) },
      { label: 'The study’s words for this number', value: band(first, others) },
      { label: 'Is anything short?', value: 'The index cannot say' },
    ];
  },
};

const one = index(70, 3), two = index(25, 3);
const choices = ['Market one', 'Market two', 'They are the same, both have four sellers'] as const;
export const guess = makeGuess({
  question: 'Market one: one seller has 70% and three have 10% each. Market two: four sellers have 25% each. Which index is higher?',
  choices,
  answer: one > two ? 0 : one < two ? 1 : 2,
  why: `Market one is ${one} and market two is ${two}. Squaring makes a large share count for much more than several small ones.`,
});
