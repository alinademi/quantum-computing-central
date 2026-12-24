// A spy knows some of 8 uniform bits exactly. The key is either some of the bits as they are
// ("cut") or parities picked by a random Toeplitz matrix ("hash"). Distances are exact.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const N = 8;

// Column j of the l by 8 Toeplitz matrix of this seed, as l bits. Entry (i, j) is seed bit i - j + 7.
export const columns = (seed: number, l: number): number[] =>
  Array.from({ length: N }, (_, j) => (seed >> (N - 1 - j)) & ((1 << l) - 1));

// The key is uniform on whatever the unknown bits can reach, shifted by the known part.
// So her distance from a fair l-bit key is 1 - reached / 2^l.
export function distance(cols: number[], known: number, l: number): number {
  const reached = new Set([0]);
  cols.forEach((col, j) => {
    if (!((known >> j) & 1)) for (const k of [...reached]) reached.add(k ^ col);
  });
  return 1 - reached.size / (1 << l);
}

export type Spy = 'random' | 'first';

// Which sets of t positions the spy knows: every set (picked at random) or the first t.
export function knownSets(t: number, spy: Spy): number[] {
  if (spy === 'first') return [(1 << t) - 1];
  return Array.from({ length: 1 << N }, (_, m) => m).filter((m) => m.toString(2).replaceAll('0', '').length === t);
}

export function compare(t: number, l: number, spy: Spy) {
  const sets = knownSets(t, spy);
  // Cutting keeps the first l bits: column j is the j-th unit vector, or nothing.
  const cut = Array.from({ length: N }, (_, j) => (j < l ? 1 << j : 0));
  const seeds = 1 << (N + l - 1);
  let cutSum = 0, hashSum = 0, clean = 0;
  for (const known of sets) cutSum += distance(cut, known, l);
  for (let seed = 0; seed < seeds; seed++) {
    const cols = columns(seed, l);
    for (const known of sets) {
      const d = distance(cols, known, l);
      hashSum += d;
      if (d === 0) clean++;
    }
  }
  return {
    cut: cutSum / sets.length,
    hash: hashSum / (seeds * sets.length),
    clean: clean / (seeds * sets.length),
    bound: 0.5 * 2 ** ((l - (N - t)) / 2),
  };
}

function whole(text: string, label: string, low: number, high: number): number {
  const n = Number(text);
  if (!/^\d$/.test(text) || n < low || n > high) throw new InputError(`${label}: pick a whole number from ${low} to ${high}.`);
  return n;
}

const numbers = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => ({ value: String(from + i), label: String(from + i) }));
const num = (x: number) => String(Number(x.toFixed(4)));

export const mathLab: MathLab = {
  controls: [
    { key: 'known', label: 'Bits the spy knows, out of 8', initial: '4', options: numbers(0, N) },
    { key: 'keep', label: 'Bits of key kept', initial: '2', options: numbers(1, 4) },
    { key: 'spy', label: 'Which bits she knows', initial: 'random', options: [{ value: 'random', label: 'Picked at random' }, { value: 'first', label: 'The first ones (bad for cutting)' }] },
  ],
  run: (values) => {
    const t = whole(values.known, 'Bits the spy knows', 0, N);
    const l = whole(values.keep, 'Bits kept', 1, 4);
    if (values.spy !== 'random' && values.spy !== 'first') throw new InputError('Choose which bits she knows.');
    const r = compare(t, l, values.spy);
    return [
      { label: 'Cut (keep the first bits): her distance from a fair key', value: num(r.cut) },
      { label: 'Hash: her distance from a fair key, averaged over all hash picks', value: num(r.hash) },
      { label: 'Hash picks that tell her nothing at all', value: `${(100 * r.clean).toFixed(1)}%` },
      { label: 'Ceiling for the hash average, from the lemma', value: num(r.bound) },
    ];
  },
};

const four = compare(4, 2, 'random');
const choices = ['Nothing, whichever hash is picked', 'A little on average, because some picks leak'];
export const guess = makeGuess({
  question: 'The spy knows 4 of 8 bits, picked at random. You hash the 8 bits down to 2. What does she learn?',
  choices,
  answer: four.clean === 1 ? 0 : 1,
  why: `Her average distance from a fair key is about ${num(four.hash)}, against ${num(four.cut)} for keeping two of the bits. It is small, not zero: ${(100 * four.clean).toFixed(1)}% of the hash picks leak nothing.`,
});
