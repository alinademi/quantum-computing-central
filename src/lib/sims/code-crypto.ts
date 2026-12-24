// A toy code-based system on the [7,4] Hamming code, in the syndrome (Niederreiter) form.
// Vectors are 3-bit numbers, added with XOR. The toy gives no security: 7 columns can simply be searched.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const POSITIONS = [1, 2, 3, 4, 5, 6, 7];
/** Secret scramble S and its inverse, one row per output bit: S(x1, x2, x3) = (x1+x2, x2+x3, x3). */
export const S = [0b110, 0b011, 0b001];
export const S_INVERSE = [0b111, 0b011, 0b001];
/** Secret column order: public column i is the scrambled secret column ORDER[i - 1]. */
export const ORDER = [5, 2, 7, 1, 4, 6, 3];

const parity = (x: number): number => [...x.toString(2)].filter((b) => b === '1').length % 2;
export const times = (matrix: readonly number[], v: number): number => matrix.reduce((out, row) => (out << 1) | parity(row & v), 0);
export const bits = (v: number): string => v.toString(2).padStart(3, '0');

/** Column j of the Hamming parity-check matrix is the number j, so the public column is S times ORDER. */
export const PUBLIC = ORDER.map((j) => times(S, j));
export const syndrome = (errors: number[]): number => errors.reduce((sum, p) => sum ^ PUBLIC[p - 1], 0);
/** The receiver: undo the scramble, read the secret column number, undo the order. */
export function decode(s: number): { unscrambled: number; position: number } {
  const unscrambled = times(S_INVERSE, s);
  return { unscrambled, position: ORDER.indexOf(unscrambled) + 1 };
}
/** Every set of one or two positions with this syndrome. */
export function sameSyndrome(s: number): number[][] {
  const sets = [...POSITIONS.map((p) => [p]), ...POSITIONS.flatMap((p) => POSITIONS.filter((q) => q > p).map((q) => [p, q]))];
  return sets.filter((set) => syndrome(set) === s);
}

// ---- The lab

const named = (set: number[]) => set.join(' and ');
const choices = POSITIONS.map((p) => ({ value: String(p), label: String(p) }));

export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'Marked position', initial: '3', options: choices },
    { key: 'second', label: 'A second mark', initial: 'none', options: [{ value: 'none', label: 'None' }, ...choices] },
  ],
  run: ({ first, second }) => {
    const a = Number(first), b = second === 'none' ? a : Number(second);
    if (!POSITIONS.includes(a) || !POSITIONS.includes(b)) throw new InputError('Choose a listed position.');
    const errors = a === b ? [a] : [a, b].sort((x, y) => x - y);
    const s = syndrome(errors);
    const { unscrambled, position } = decode(s);
    const right = errors.length === 1;
    const others = sameSyndrome(s).filter((set) => named(set) !== named(errors));
    return [
      { label: 'Public columns 1 to 7', value: PUBLIC.map(bits).join(', ') },
      { label: 'Ciphertext: the marked columns added', value: `${bits(s)} (marked: ${named(errors)})` },
      { label: 'Receiver 1: undo the scramble', value: `${bits(unscrambled)}, the number ${unscrambled}` },
      { label: 'Receiver 2: undo the column order', value: `secret column ${unscrambled} is public position ${position}` },
      { label: 'Receiver reads', value: right ? `position ${position}: correct` : `position ${position}: wrong, two errors are more than this code corrects` },
      { label: 'Outsider, with the public columns only', value: `looks through 7 columns and finds ${bits(s)} at position ${position}` },
      { label: 'Other marks giving the same ciphertext', value: others.map(named).join('; ') },
    ];
  },
};

const read = decode(syndrome([1, 2])).position;
const CHOICES = ['Positions 1 and 2', `Only position ${read}`, 'No result at all'];
export const guess = makeGuess({
  question: 'The sender marks positions 1 and 2. What does the receiver read?',
  choices: CHOICES,
  answer: CHOICES.indexOf(`Only position ${read}`),
  why: 'Columns 1 and 2 add to 001, which is column 3. This code corrects one error, so two errors look like a different single one.',
});
