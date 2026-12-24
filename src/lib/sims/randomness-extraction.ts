// Von Neumann's trick on two kinds of source: independent flips with a fixed bias, and fair bits that
// repeat the one before with a fixed chance. All values are exact closed forms; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

type Kind = 'bias' | 'memory';
/** rate: the chance of a 1 for independent flips, or the chance of repeating the bit before. */
export const SOURCES: Record<string, { name: string; kind: Kind; rate: number }> = {
  fair: { name: 'Fair, no memory', kind: 'bias', rate: 0.5 },
  bias70: { name: '70% ones, no memory', kind: 'bias', rate: 0.7 },
  bias90: { name: '90% ones, no memory', kind: 'bias', rate: 0.9 },
  memory70: { name: 'Repeats the last bit 70%', kind: 'memory', rate: 0.7 },
  memory90: { name: 'Repeats the last bit 90%', kind: 'memory', rate: 0.9 },
};

/** Chance of the best guess for the next raw bit, knowing the bits before. */
export const guessRaw = (rate: number): number => Math.max(rate, 1 - rate);
/** Output bits per raw bit: one bit per pair of unequal bits. */
export const keptPerRaw = (kind: Kind, rate: number): number => (kind === 'bias' ? rate * (1 - rate) : (1 - rate) / 2);
/** Chance that the next output bit equals the one before. */
export const repeatOutput = (kind: Kind, rate: number): number => (kind === 'bias' ? 0.5 : 1 / (1 + 2 * rate));
const guessOutput = (kind: Kind, rate: number) => Math.max(repeatOutput(kind, rate), 1 - repeatOutput(kind, rate));

const percent = (v: number) => Number((100 * v).toFixed(1)) + '%';
const short = (v: number) => Number(v.toFixed(3));

export const mathLab: MathLab = {
  controls: [{ key: 'source', label: 'Source of raw bits', initial: 'bias70', options: Object.entries(SOURCES).map(([value, { name }]) => ({ value, label: name })) }],
  run: ({ source }) => {
    if (!Object.hasOwn(SOURCES, source)) throw new InputError('Source: choose one of the listed sources.');
    const { kind, rate } = SOURCES[source], raw = guessRaw(rate), entropy = short(-Math.log2(raw));
    return [
      { label: 'Share of 1s in the raw bits', value: percent(kind === 'bias' ? rate : 0.5) },
      { label: 'Chance to guess the next raw bit', value: percent(raw) },
      { label: 'Min-entropy of each new raw bit', value: entropy + (entropy === 1 ? ' bit' : ' bits') },
      { label: 'Bits kept by von Neumann, per raw bit', value: String(short(keptPerRaw(kind, rate))) },
      { label: 'Share of 1s after von Neumann', value: '50%' },
      { label: 'Chance to guess the next output bit, from the last one', value: percent(guessOutput(kind, rate)) },
      { label: 'What happened', value: kind === 'bias'
        ? 'The flips are independent with a fixed bias, so the output bits are fair and independent.'
        : 'The output is still half 1s, yet you can guess it better than a coin: the flips are not independent, so von Neumann’s condition fails.' },
      { label: 'Precision', value: 'Exact odds for a long run, rounded. No bits are drawn.' },
    ];
  },
};

const choices = ['50%', '64%', '90%'] as const;
const answer = guessOutput('memory', 0.9);
export const guess = makeGuess({
  question: 'Half of a source’s bits are 1s, but each repeats the one before 90% of the time. You clean it with von Neumann’s trick. How often can you now guess the next output bit from the last one?',
  choices,
  answer: [0.5, 0.64, 0.9].reduce((best, v, i, list) => (Math.abs(v - answer) < Math.abs(list[best] - answer) ? i : best), 0),
  why: 'Choose “Repeats the last bit 90%”: guessing the opposite of the last output wins about 64% of the time. The trick needs independent flips.',
});
