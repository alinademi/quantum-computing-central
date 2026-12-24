// Average (mean) and middle (median) of a list of deal sizes. The deals in the lab are made up.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export const MAX_DEALS = 20;
export const MAX_SIZE = 100000;
const START = [5, 5, 5, 5, 5, 5, 5, 5, 5, 465];

export const mean = (sizes: number[]): number => sizes.reduce((a, x) => a + x, 0) / sizes.length;

export function median(sizes: number[]): number {
  const s = [...sizes].sort((a, b) => a - b), mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function parseDeals(text: string): number[] {
  const parts = numericInput(text).split(/[\s,;]+/).filter(Boolean);
  if (parts.length < 1 || parts.length > MAX_DEALS) throw new InputError(`Deal sizes: enter from 1 to ${MAX_DEALS} numbers.`);
  return parts.map((p) => {
    if (!/^\d{1,6}$/.test(p) || Number(p) > MAX_SIZE) throw new InputError(`Deal sizes: use whole numbers from 0 to ${MAX_SIZE}, with spaces between them.`);
    return Number(p);
  });
}

const show = (x: number): string => `${x.toLocaleString('en-US', { maximumFractionDigits: 2 })} million`;

export const mathLab: MathLab = {
  controls: [{ key: 'deals', label: `Made-up deal sizes in millions, up to ${MAX_DEALS}, with spaces between them`, initial: START.join(' ') }],
  run: ({ deals }) => {
    const sizes = parseDeals(deals), average = mean(sizes);
    return [
      { label: 'Number of deals', value: String(sizes.length) },
      { label: 'All the money together', value: show(sizes.reduce((a, x) => a + x, 0)) },
      { label: 'Average deal', value: show(average) },
      { label: 'Median deal, the middle one', value: show(median(sizes)) },
      { label: 'Deals smaller than the average', value: `${sizes.filter((x) => x < average).length} of ${sizes.length}` },
      { label: 'What a machine can do', value: 'Not in these numbers' },
    ];
  },
};

const sizes = [5, 51, 235] as const;
export const guess = makeGuess({
  question: 'Nine deals of 5 million and one of 465 million. What is the average deal?',
  choices: sizes.map(show),
  answer: sizes.findIndex((x) => x === mean(START)),
  why: `The ten deals add up to 510 million, so the average is ${show(mean(START))}. The middle deal is only ${show(median(START))}.`,
});
