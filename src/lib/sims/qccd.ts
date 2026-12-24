// A time budget for moving ions, from one published table pair: Pino and others (arXiv:2003.01293v4, Tables II and III,
// PDF p. 8), Honeywell's machine as reported in 2021. The lab adds the chosen steps end to end. It does not model parallel
// moves, the roughly 10% of electronics delay the paper mentions, routing or errors.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

/** Durations in microseconds. */
export const STEPS = [
  { key: 'within', label: 'Shifts within one zone', us: 58, kind: 'move', max: 4, start: 0 },
  { key: 'between', label: 'Shifts between zones', us: 283, kind: 'move', max: 4, start: 1 },
  { key: 'split', label: 'Splits or combines', us: 128, kind: 'move', max: 4, start: 2 },
  { key: 'swap', label: 'Swaps', us: 200, kind: 'move', max: 4, start: 0 },
  { key: 'cool1', label: 'Cooling rounds, stage 1', us: 550, kind: 'cool', max: 2, start: 1 },
  { key: 'cool2', label: 'Cooling rounds, stage 2', us: 850, kind: 'cool', max: 2, start: 1 },
  { key: 'cool3', label: 'Cooling rounds, stage 3', us: 650, kind: 'cool', max: 4, start: 1 },
  { key: 'gate', label: 'Two-qubit gates', us: 25, kind: 'gate', max: 4, start: 1 },
] as const;

export type Counts = Record<(typeof STEPS)[number]['key'], number>;
export const starting = Object.fromEntries(STEPS.map((s) => [s.key, s.start])) as Counts;

export function budget(n: Counts) {
  const sum = (kind: string) => STEPS.filter((s) => s.kind === kind).reduce((total, s) => total + s.us * n[s.key], 0);
  const move = sum('move'), cool = sum('cool'), gate = sum('gate');
  return { move, cool, gate, total: move + cool + gate };
}

const share = (part: number, total: number) => (total ? `${((100 * part) / total).toFixed(1)}%` : '0%');

export const mathLab: MathLab = {
  controls: STEPS.map((s) => ({
    key: s.key,
    label: `${s.label} (${s.us} µs each)`,
    initial: String(s.start),
    options: Array.from({ length: s.max + 1 }, (_, i) => ({ value: String(i), label: String(i) })),
  })),
  run(values: MathValues) {
    const n = Object.fromEntries(STEPS.map((s) => {
      const count = Number(values[s.key]);
      if (!Number.isInteger(count) || count < 0 || count > s.max) throw new InputError(`Choose 0 to ${s.max} for ${s.label}.`);
      return [s.key, count];
    })) as Counts;
    const b = budget(n);
    return [
      { label: 'Total, one step after another', value: `${b.total} µs` },
      { label: 'Moving', value: `${b.move} µs, ${share(b.move, b.total)}` },
      { label: 'Cooling', value: `${b.cool} µs, ${share(b.cool, b.total)}` },
      { label: 'Two-qubit gates', value: `${b.gate} µs, ${share(b.gate, b.total)}` },
    ];
  },
};

const first = budget(starting);
const gatePercent = (100 * first.gate) / first.total;

export const guess = makeGuess({
  question: 'In the lab’s starting setting, two ions are brought together, cooled, given one two-qubit gate and separated. What share of the time is the gate itself?',
  choices: ['About 1%', 'About 30%', 'About 90%'],
  answer: gatePercent < 10 ? 0 : gatePercent < 60 ? 1 : 2,
  why: 'The lab’s starting setting gives the gate 25 µs out of more than two milliseconds. Cooling takes most of it, and moving takes most of the rest.',
});
