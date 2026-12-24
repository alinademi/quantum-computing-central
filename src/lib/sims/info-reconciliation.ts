// Error correction with the [7,4] Hamming code: Alice sends three parity bits, Bob fixes at most one place.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** The XOR of the positions 1 to 7 that hold a 1. */
export const checkValue = (bits: number[]): number => bits.reduce((value, bit, i) => (bit ? value ^ (i + 1) : value), 0);

/** Bob's bits after flipping the position that the two check values point to. */
export function reconcile(alice: number[], bob: number[]): number[] {
  const place = checkValue(alice) ^ checkValue(bob);
  return bob.map((bit, i) => (i === place - 1 ? bit ^ 1 : bit));
}

/** Chance of two or more errors in 7 independent bits. */
export const blockFailure = (q: number): number => 1 - (1 - q) ** 7 - 7 * q * (1 - q) ** 6;

const entropy = (q: number): number => -q * Math.log2(q) - (1 - q) * Math.log2(1 - q);
/** Largest error rate with 1 - (1 + f) h(Q) above zero. */
export function usableErrorRate(f: number): number {
  let low = 0, high = 0.5;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if ((1 + f) * entropy(mid) < 1) low = mid;
    else high = mid;
  }
  return low;
}

const binary = (value: number): string => value.toString(2).padStart(3, '0');
const places = (list: number[]): string => (list.length ? list.join(', ') : 'none');

export const mathLab: MathLab = {
  controls: [
    { key: 'alice', label: "Alice's 7 bits", initial: '1011001', hint: 'Seven characters, each 0 or 1.' },
    { key: 'flips', label: "Positions where Bob's bits differ", initial: '5', hint: 'Numbers from 1 to 7 with spaces between. Leave empty for no errors.' },
  ],
  run: ({ alice, flips }) => {
    if (!/^[01]{7}$/.test(alice.trim())) throw new InputError("Alice's bits: enter seven characters, each 0 or 1.");
    const wrong = flips.trim() ? flips.trim().split(/\s+/) : [];
    if (!wrong.every((p) => /^[1-7]$/.test(p)) || new Set(wrong).size !== wrong.length)
      throw new InputError('Positions: enter different whole numbers from 1 to 7, with spaces between.');
    const a = [...alice.trim()].map(Number), b = a.map((bit, i) => (wrong.includes(String(i + 1)) ? bit ^ 1 : bit));
    const place = checkValue(a) ^ checkValue(b), fixed = reconcile(a, b);
    return [
      { label: "Bob's bits", value: b.join('') },
      { label: "Alice's check value, sent in public", value: binary(checkValue(a)) },
      { label: "Bob's check value", value: binary(checkValue(b)) },
      { label: 'Position Bob flips', value: place ? String(place) : 'none' },
      { label: 'Places still different', value: places(fixed.flatMap((bit, i) => (bit === a[i] ? [] : [i + 1]))) },
      { label: 'Bits sent in public', value: '3 of 7' },
      { label: 'What this leaves out', value: 'Long codes, Cascade, the final check, authentication and privacy amplification.' },
    ];
  },
};

const start = [1, 0, 1, 1, 0, 0, 1], twice = start.map((bit, i) => (i === 4 || i === 5 ? bit ^ 1 : bit));
const left = reconcile(start, twice).filter((bit, i) => bit !== start[i]).length;
export const guess = makeGuess({
  question: "Alice's 7 bits and Bob's differ in 2 places. Bob uses the 3 check bits. What happens?",
  choices: ['Both errors are fixed', 'One error is fixed and one stays', 'Three places are now wrong'],
  answer: left === 0 ? 0 : left === 1 ? 1 : 2,
  why: 'Three check bits can point to one place only. With two errors they point to a third place. Set the positions to 5 6.',
});
