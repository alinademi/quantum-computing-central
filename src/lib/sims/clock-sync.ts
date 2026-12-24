// Ideal odds for clock sync with shared pairs (Jozsa et al. 2000): an unknown phase on the pairs
// looks exactly like a clock offset. No noise, loss, motion or gravity, and no sampling.
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, type MathLab } from './math-lab.ts';

export const HERTZ = 9_192_631_770; // the cesium clock transition
export const PERIOD = 1e12 / HERTZ; // picoseconds

/** For offset t (ps) and pair phase d (degrees), when Alice got + on x: the chance Bob gets + on x, or on y. */
export function odds(t: number, d: number): { x: number; y: number } {
  const angle = 2 * Math.PI * (t / PERIOD + d / 360);
  return { x: (1 - Math.cos(angle)) / 2, y: (1 - Math.sin(angle)) / 2 };
}
/** What Bob works out from both odds if he takes the phase as zero: ps, from 0 up to one period. */
export function reading({ x, y }: { x: number; y: number }): number {
  const turns = Math.atan2(1 - 2 * y, 1 - 2 * x) / (2 * Math.PI);
  return (turns < -1e-9 ? turns + 1 : Math.max(turns, 0)) * PERIOD;
}
/** The ordinary two-way exchange: how far Bob's clock is ahead, if both trips take equally long. */
export const twoWay = (t1: number, t2: number, t3: number, t4: number): number => (t2 - t1 - (t4 - t3)) / 2;

// ---- The lab

const fixed = (n: number, places = 1) => (Math.round(n * 10 ** places) / 10 ** places + 0).toFixed(places).replace('-', '−');
const CONTROLS = [
  { key: 't', label: 'True clock offset (ps)', initial: '30', hint: 'From 0 to 200 picoseconds. A picosecond is a millionth of a millionth of a second.' },
  { key: 'd', label: 'Unknown phase on the pairs (degrees)', initial: '90', hint: 'From 0 to 360. Alice and Bob do not know this number.' },
];

export const mathLab: MathLab = {
  controls: CONTROLS,
  run: (values) => {
    const t = parseBoundedDecimal(values.t, 'True offset', 0, 200, 8);
    const d = parseBoundedDecimal(values.d, 'Unknown phase', 0, 360, 8);
    const p = odds(t, d), error = ((d / 360) % 1) * PERIOD;
    return [
      { label: 'Chance of a match, both measuring x', value: fixed(p.x, 3) },
      { label: 'Chance Bob gets + measuring y instead', value: fixed(p.y, 3) },
      { label: 'Offset Bob works out, taking the phase as zero', value: `${fixed(reading(p))} ps` },
      { label: `True offset, counted within one period of ${fixed(PERIOD)} ps`, value: `${fixed(t % PERIOD)} ps` },
      { label: 'Bob is wrong by', value: `${fixed(error > PERIOD / 2 ? error - PERIOD : error)} ps` },
    ];
  },
};

const CHOICES = ['No', 'Yes, with many more pairs', 'Yes, by measuring two different ways'] as const;
const same = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) < 1e-12 && Math.abs(a.y - b.y) < 1e-12;
export const guess = makeGuess({
  question: 'The pairs picked up a phase that nobody knows. Can Alice and Bob still find their clock offset from these measurements?',
  choices: CHOICES,
  answer: same(odds(30, 90), odds(30 + PERIOD / 4, 0)) ? 0 : 2,
  why: 'A phase of 90 degrees gives exactly the same odds as a quarter of a period more offset, on both ways of measuring. More pairs only measure those same odds more sharply.',
});
