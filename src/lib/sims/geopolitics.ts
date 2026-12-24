// Which line of US entry 4A906.a a machine's two numbers match, if any.
// Lines a.1 to a.8 as in 15 CFR 774, Supplement No. 1, up to date as of 22 December 2026
// (same as in 89 FR 72926 of 6 September 2024). This compares numbers only; it is not a legal test.
// The error is held as a whole number of ten-thousandths of a percent, so comparisons are exact.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

/** `from` qubits or more, fewer than `below`; error at most `max` (in 0.0001%), or no error limit. */
export const LINES: { id: string; from: number; below: number; max: number | null }[] = [
  { id: 'a.1', from: 34, below: 100, max: 100 },
  { id: 'a.2', from: 100, below: 200, max: 1000 },
  { id: 'a.3', from: 200, below: 350, max: 2000 },
  { id: 'a.4', from: 350, below: 500, max: 3000 },
  { id: 'a.5', from: 500, below: 700, max: 4000 },
  { id: 'a.6', from: 700, below: 1100, max: 5000 },
  { id: 'a.7', from: 1100, below: 2000, max: 6000 },
  { id: 'a.8', from: 2000, below: Infinity, max: null },
];
export const MAX_QUBITS = 10_000_000;

export const match = (qubits: number, error: number) =>
  LINES.find((l) => qubits >= l.from && qubits < l.below && (l.max === null || error <= l.max));

export function parseQubits(text: string): number {
  const s = numericInput(text);
  if (!/^\d{1,8}$/.test(s) || Number(s) < 1 || Number(s) > MAX_QUBITS)
    throw new InputError('Physical qubits: enter a whole number from 1 to 10000000, without commas.');
  return Number(s);
}

/** A percent with at most four decimals, from 0 to 100, as a whole number of 0.0001%. */
export function parseError(text: string): number {
  const s = numericInput(text);
  const parts = /^(\d{0,3})(?:\.(\d{0,4}))?$/.exec(s);
  const units = parts && /\d/.test(s) ? Number(parts[1]) * 10000 + Number((parts[2] ?? '').padEnd(4, '0')) : NaN;
  if (!(units >= 0 && units <= 1_000_000)) throw new InputError('Gate error: enter a percent from 0 to 100, with at most four decimals.');
  return units;
}

const count = (n: number): string => n.toLocaleString('en-US');
export function describe(l: (typeof LINES)[number]): string {
  const qubits = l.below === Infinity ? `${count(l.from)} qubits or more` : `${count(l.from)} or more, but fewer than ${count(l.below)} qubits`;
  return `${qubits}; ${l.max === null ? 'no error limit' : `error at most ${l.max / 10000}%`}`;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Physical qubits of a made-up gate-based machine', initial: '150' },
    { key: 'error', label: 'Its average two-qubit (C-NOT) gate error, in percent', initial: '0.1' },
  ],
  run: ({ qubits, error }) => {
    const line = match(parseQubits(qubits), parseError(error));
    return [
      { label: 'Result', value: line ? `Matches the numbers of line ${line.id}` : 'Matches the numbers of none of lines a.1 to a.8' },
      { label: 'What that line says', value: line ? describe(line) : 'No line to show' },
      { label: 'Words in the rule that are not tested here', value: '“Fully controlled”, “connected” and “working” qubits, and which gate error counts (the average C-NOT error between neighboring qubits)' },
      { label: 'Also not tested', value: 'Other entries, rules about the buyer or place, and license exceptions' },
    ];
  },
};

const choices = ['No, the error is far too high', 'Yes, the top line has no error limit'] as const;
export const guess = makeGuess({
  question: 'A made-up machine has 2,000 physical qubits and a two-qubit gate error of 5%. Do its numbers match a line of the US entry?',
  choices,
  answer: match(2000, parseError('5')) ? 1 : 0,
  why: 'Line a.8 covers 2,000 qubits or more and names no error limit. Below 2,000, each line has one.',
});
