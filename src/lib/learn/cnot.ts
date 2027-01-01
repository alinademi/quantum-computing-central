// "Fill four boxes and run CNOT": the reader fills the four amplitudes of two qubits with equal arrows, up (+) or down (−). No DOM.
// CNOT|0,b⟩ = |0,b⟩ and CNOT|1,b⟩ = |1,1−b⟩, so by linearity (a, b, c, d) goes to (a, b, d, c): only boxes 10 and 11 trade.
export type Fill = -1 | 0 | 1;
/** Boxes 00, 01, 10, 11, control first. Arrows are equally long; the state is this list divided by √(number of arrows). */
export type Board = readonly [Fill, Fill, Fill, Fill];
export const NAMES = ['00', '01', '10', '11'] as const;
export const START: Board = [1, 0, 1, 0];

export const next = (v: Fill): Fill => (v === 0 ? 1 : v === 1 ? -1 : 0);
export const swap = ([a, b, c, d]: Board): Board => [a, b, d, c];

export type Kind = 'none' | 'control0' | 'same' | 'sign' | 'signs' | 'moved';
export function kind([a, b, c, d]: Board): Kind {
  if (!a && !b && !c && !d) return 'none';
  if (!c && !d) return 'control0';
  if (c === d) return 'same';
  if (c !== -d) return 'moved'; // one of the two is empty
  return a || b ? 'signs' : 'sign';
}

const WORDS: Record<Kind, string> = {
  none: 'No arrow, no state. Put an arrow in at least one box.',
  control0: 'Same state. But boxes 10 and 11 are empty, so the control is surely 0 and nothing can move. Use one of those two.',
  same: 'Same state, though the control can be 1. Boxes 10 and 11 hold the same, so trading them changes nothing.',
  sign: 'Same state. Every arrow turned over together, and a minus sign on the whole state can never be seen.',
  signs: 'Not the same state. All 0/1 chances are as before, but the arrows in 10 and 11 turned over and the rest did not.',
  moved: 'Not the same state. One of the boxes 10 and 11 is full and the other is empty, and they traded places. Can you use them and still keep the state?',
};
export const report = (board: Board): string => WORDS[kind(board)];
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => Object.values(WORDS);
