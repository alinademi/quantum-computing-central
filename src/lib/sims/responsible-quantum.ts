// Three rules for sharing machine hours among three groups. All numbers are invented.
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, type MathLab } from './math-lab.ts';

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

/** The same hours for each group, whatever it asked for. */
export const equalShares = (hours: number, requests: number[]) => requests.map(() => hours / requests.length);

/** Each group gets the same fraction of its request, never more than the request. */
export const proportional = (hours: number, requests: number[]) => {
  const total = sum(requests);
  return requests.map((r) => (total > hours ? (hours * r) / total : r));
};

/** From the smallest request up: the request, or an equal split of what is left, whichever is less. */
export function smallestFirst(hours: number, requests: number[]) {
  const order = requests.map((_, i) => i).sort((i, j) => requests[i] - requests[j]);
  const out = requests.map(() => 0);
  let left = hours;
  order.forEach((i, done) => {
    out[i] = Math.min(requests[i], left / (order.length - done));
    left -= out[i];
  });
  return out;
}

const show = (x: number) => String(Number(x.toFixed(1)));

export const mathLab: MathLab = {
  controls: [
    { key: 'hours', label: 'Free machine hours', initial: '100' },
    { key: 'a', label: 'Hours group A asks for', initial: '10' },
    { key: 'b', label: 'Hours group B asks for', initial: '40' },
    { key: 'c', label: 'Hours group C asks for', initial: '150' },
  ],
  run: (values) => {
    const hours = parseBoundedDecimal(values.hours, 'Free hours', 0, 10000, 8);
    const requests = ['a', 'b', 'c'].map((key) => parseBoundedDecimal(values[key], `Group ${key.toUpperCase()}`, 0, 10000, 8));
    const equal = equalShares(hours, requests);
    return [
      { label: 'Equal shares: hours for A, B, C', value: equal.map(show).join(', ') },
      { label: 'In proportion to requests: A, B, C', value: proportional(hours, requests).map(show).join(', ') },
      { label: 'Smallest requests first: A, B, C', value: smallestFirst(hours, requests).map(show).join(', ') },
      { label: 'Equal shares: hours given beyond what was asked', value: show(sum(equal.map((x, i) => Math.max(0, x - requests[i])))) },
      { label: 'Free hours that nobody asked for', value: show(Math.max(0, hours - sum(requests))) },
    ];
  },
};

const choices = ['33', '50', '75'];

export const guess = makeGuess({
  question: 'There are 100 free hours. Three groups ask for 10, 40 and 150. The smallest requests are filled first. How many hours does the largest group get?',
  choices,
  answer: choices.indexOf(String(Math.round(smallestFirst(100, [10, 40, 150])[2]))),
  why: 'The two smaller groups get all they asked for, 10 and 40. The largest group gets the 50 that are left.',
});
