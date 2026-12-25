// Undoing two gates on one qubit: the inverses in reverse order, against the inverses in the same order.
import { apply1, basis, dagger, readoutProbs, H, S, T, X, type Matrix } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const GATES: Record<string, Matrix> = { H, S, T, X };

/** Chance of reading 0 after `first`, `second` and then the two inverses. */
export function backToZero(first: string, second: string, reverse: boolean): number {
  const inverses = reverse ? [second, first] : [first, second];
  const state = [GATES[first], GATES[second], ...inverses.map((g) => dagger(GATES[g]))].reduce((s, u) => apply1(s, u, 0), basis(1, 0));
  return readoutProbs(state)[0];
}

const names = Object.keys(GATES);
const percent = (x: number) => Math.round(100 * x) + '%';
export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'First gate', initial: 'H', options: names.map((value) => ({ value, label: value })) },
    { key: 'second', label: 'Second gate', initial: 'S', options: names.map((value) => ({ value, label: value })) },
  ],
  run: ({ first, second }) => {
    if (!Object.hasOwn(GATES, first) || !Object.hasOwn(GATES, second)) throw new InputError('Choose H, S, T or X.');
    return [
      { label: `Chance of reading 0, undone as ${second}† then ${first}†`, value: percent(backToZero(first, second, true)) },
      { label: `Chance of reading 0, undone as ${first}† then ${second}†`, value: percent(backToZero(first, second, false)) },
    ];
  },
};

const same = backToZero('H', 'S', false);
export const guess = makeGuess({
  question: 'A qubit starts in 0. You apply H, then S. To undo, you apply the inverse of H and then the inverse of S. What is the chance of reading 0?',
  choices: ['100%', '50%', '0%'],
  answer: same > 0.75 ? 0 : same > 0.25 ? 1 : 2,
  why: 'The last gate applied must be undone first. In the wrong order the qubit ends half 0 and half 1.',
});
