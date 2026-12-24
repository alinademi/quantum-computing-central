// The backlog model: rounds of checks arrive one every `round` microseconds, one decoder works through
// them in order, `decode` microseconds each, and each waiting gate needs all the rounds made before it.
// With the next wait starting at once, the pile at wait k is f^(k-1) times the first, f = decode/round
// (Terhal, arXiv:1302.3428v7, p. 23). Rounds are counted as a continuous amount.
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, InputError, numericInput, type MathLab } from './math-lab.ts';

export function backlog(round: number, decode: number, first: number, waits: number) {
  const f = decode / round;
  let pile = first, waited = 0;
  for (let k = 1; k <= waits; k++) {
    if (k > 1) pile *= f;
    waited += pile * decode;
  }
  return { f, pile, lastWait: pile * decode, waited };
}

/** Rounds left after one second if nothing ever waits and the decoder never stops. */
export const memoryPile = (round: number, decode: number) => Math.max(0, 1e6 / round - 1e6 / decode);

export function parseCount(text: string, label: string, high: number): number {
  const s = numericInput(text);
  if (!/^\d{1,7}$/.test(s) || Number(s) < 1 || Number(s) > high) throw new InputError(`${label}: enter a whole number from 1 to ${high}.`);
  return Number(s);
}

const TOO_BIG = 1e300;
export function count(x: number): string {
  if (!(x < TOO_BIG)) return 'more than 10^300';
  return x >= 1e15 ? x.toExponential(2) : x.toLocaleString('en-US', { maximumSignificantDigits: 4 });
}

/** A time given in microseconds, in the largest unit that reads well. */
export function time(us: number): string {
  if (!(us < TOO_BIG)) return 'more than 10^300 µs';
  const units: [number, string][] = [[31_557_600e6, 'years'], [3600e6, 'hours'], [1e6, 's'], [1e3, 'ms'], [1, 'µs']];
  const [size, name] = units.find(([s]) => us >= s) ?? units[units.length - 1];
  return `${count(us / size)} ${name}`;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'round', label: 'A new round of checks every (µs)', initial: '1' },
    { key: 'decode', label: 'The decoder needs, per round (µs)', initial: '2' },
    { key: 'first', label: 'Rounds not yet decoded at the first wait', initial: '100' },
    { key: 'waits', label: 'Number of waits, one right after another (1 to 100)', initial: '11' },
  ],
  run: (values) => {
    const round = parseBoundedDecimal(values.round, 'Round time', 0, 1_000_000, 12);
    const decode = parseBoundedDecimal(values.decode, 'Decoder time', 0, 1_000_000, 12);
    if (!(round > 0 && decode > 0)) throw new InputError('Both times must be above 0.');
    const waits = parseCount(values.waits, 'Waits', 100);
    const b = backlog(round, decode, parseCount(values.first, 'Rounds at the first wait', 1_000_000), waits);
    return [
      { label: 'Decoder time divided by round time', value: count(b.f) },
      { label: `Rounds not yet decoded at wait ${waits}`, value: count(b.pile) },
      { label: `Length of wait ${waits}`, value: time(b.lastWait) },
      { label: 'All waits added up', value: time(b.waited) },
      { label: 'If nothing ever waits: rounds left after 1 second', value: count(memoryPile(round, decode)) },
    ];
  },
};

const choices = ['About 10 times', 'About 20 times', 'About 1,000 times'] as const;
const growth = backlog(1, 2, 100, 11).pile / 100;
export const guess = makeGuess({
  question: 'The decoder is 2 times slower than the rounds arrive. The program waits for it again and again. Ten waits after the first one, how much bigger is the pile?',
  choices,
  answer: growth > 500 ? 2 : growth > 15 ? 1 : 0,
  why: 'Each wait doubles the pile, so ten waits multiply it by 2^10 = 1,024. The starting settings of the lab show it.',
});
