// Every one-qubit Clifford+T operator up to a T budget, compared with a turn about Z.
// Matsumoto and Amano: each such operator is, up to a global phase, (T or nothing)(HT or SHT)...C
// with C a Clifford gate, written once, with as few T gates as any circuit for it. So trying all
// of them finds the best error for the budget. No ancillas, no measurement. Floating point.
import { c, matMul, H, I, S, T, type Matrix } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const MAX_T = 10;
export const TARGETS = [
  { value: 'pi/4', label: '45 degrees', angle: Math.PI / 4 },
  { value: 'pi/8', label: '22.5 degrees', angle: Math.PI / 8 },
  { value: 'pi/3', label: '60 degrees', angle: Math.PI / 3 },
  { value: '0.1', label: '0.1 radians', angle: 0.1 },
  { value: '1', label: '1 radian', angle: 1 },
];

// A matrix with the gates that build it, the letter applied last written first.
type Word = { m: Matrix; letters: string };
const join = (a: Word, b: Word): Word => ({ m: matMul(a.m, b.m), letters: a.letters + b.letters });
const gate = (name: 'H' | 'S' | 'T'): Word => ({ m: { H, S, T }[name], letters: name });

// Equal for two operators exactly when they differ by a global phase (to 6 digits, enough for 24).
const key = (m: Matrix) => {
  const entries = [m[0][0], m[0][1], m[1][0], m[1][1]];
  const first = entries.find((z) => Math.hypot(z.re, z.im) > 0.3)!, size = Math.hypot(first.re, first.im);
  return entries.map((z) => `${Math.round(1e6 * (z.re * first.re + z.im * first.im) / size)},${Math.round(1e6 * (z.im * first.re - z.re * first.im) / size)}`).join(';');
};

/** The 24 one-qubit Clifford gates up to phase, each with a shortest word in H and S. */
const CLIFFORDS: Word[] = (() => {
  const all: Word[] = [{ m: I, letters: '' }], seen = new Set([key(I)]);
  for (let i = 0; i < all.length; i++) for (const g of [gate('H'), gate('S')]) {
    const next = join(g, all[i]), k = key(next.m);
    if (!seen.has(k)) { seen.add(k); all.push(next); }
  }
  return all;
})();

// Operator-norm distance from diag(1, e^(i angle)) after the best global phase. Taken from the
// difference of the matrices, so an exact circuit gives about 0 and not the square root of a rounding.
function errorOf(angle: number, m: Matrix): number {
  const w = c(Math.cos(angle), Math.sin(angle));
  const re = m[0][0].re + w.re * m[1][1].re + w.im * m[1][1].im;
  const im = m[0][0].im + w.re * m[1][1].im - w.im * m[1][1].re;
  const size = Math.hypot(re, im);
  const p = size > 1e-9 ? c(re / size, im / size) : c(1);
  const want = [[p, c(0)], [c(0), c(p.re * w.re - p.im * w.im, p.re * w.im + p.im * w.re)]];
  let squares = 0;
  for (const i of [0, 1]) for (const k of [0, 1]) squares += (m[i][k].re - want[i][k].re) ** 2 + (m[i][k].im - want[i][k].im) ** 2;
  return Math.sqrt(squares / 2);
}

export type Best = { error: number; nothing: number; tCount: number; gates: string[]; tried: number };

/** The best circuit for a turn by `angle` with at most `budget` T gates, fewest T first among equals. */
export function search(angle: number, budget: number): Best {
  if (!Number.isInteger(budget) || budget < 0 || budget > MAX_T) throw new RangeError(`Use a T budget from 0 to ${MAX_T}.`);
  const HT = join(gate('H'), gate('T')), SHT = join(gate('S'), HT);
  let syllables: Word[] = [{ m: I, letters: '' }]; // every product of k - 1, then k, of HT and SHT
  let best = { error: Infinity, tCount: 0, letters: '' }, tried = 0;
  for (let k = 0; k <= budget; k++) {
    let prefixes = syllables;
    if (k > 0) {
      const withT = syllables.map((s) => join(gate('T'), s));
      syllables = syllables.flatMap((s) => [join(s, HT), join(s, SHT)]);
      prefixes = [...withT, ...syllables];
    }
    for (const prefix of prefixes) for (const clifford of CLIFFORDS) {
      const error = errorOf(angle, matMul(prefix.m, clifford.m));
      tried++;
      if (error < best.error - 1e-12) best = { error, tCount: k, letters: prefix.letters + clifford.letters };
    }
  }
  return { error: best.error, nothing: errorOf(angle, I), tCount: best.tCount, gates: [...best.letters].reverse(), tried };
}

const number = (x: number) => (x < 1e-9 ? '0 (exact, to rounding)' : x.toFixed(4));

export const mathLab: MathLab = {
  controls: [
    { key: 'target', label: 'Turn about Z to build', initial: 'pi/8', options: TARGETS.map(({ value, label }) => ({ value, label })) },
    { key: 'budget', label: 'Most T gates allowed', initial: '4', options: Array.from({ length: MAX_T + 1 }, (_, k) => ({ value: String(k), label: String(k) })) },
  ],
  run: ({ target, budget }) => {
    const turn = TARGETS.find((t) => t.value === target);
    if (!turn || !/^(?:\d|10)$/.test(budget)) throw new InputError('Choose a listed turn and a budget from 0 to 10.');
    const best = search(turn.angle, Number(budget));
    return [
      { label: 'Best error', value: number(best.error) },
      { label: 'Best means best among', value: `one qubit, at most ${budget} T gates, no ancillas, no measurement. Floating point: errors closer than 1e-12 count as equal.` },
      { label: 'Error of doing nothing', value: number(best.nothing) },
      { label: 'T gates in the best circuit', value: String(best.tCount) },
      { label: 'Gates of the best circuit, in order', value: best.gates.join(' ') || 'none (do nothing)' },
      { label: 'Operators tried', value: best.tried.toLocaleString('en-US') },
      { label: 'Can any T budget make it exact?', value: turn.value === 'pi/4' ? 'Yes: one T gate is this turn.' : 'No. No Clifford+T circuit without measurement is exact, even with clean ancillas.' },
    ];
  },
};

const choices = ['Doing nothing at all', 'A circuit with 10 T gates and a much smaller error', 'An exact circuit'] as const;
const small = search(0.1, MAX_T);
export const guess = makeGuess({
  question: 'Turn one qubit by 0.1 radians with up to 10 T gates, no ancillas and no measurement. What is the best circuit?',
  choices,
  answer: small.error < 1e-9 ? 2 : small.gates.length ? 1 : 0,
  why: 'Up to 10 T gates, nothing in this set is closer than doing nothing, with error 0.050. Choose 0.1 radians and 10 in the lab.',
});
