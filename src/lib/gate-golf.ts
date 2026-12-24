// Gate golf (#381): reach a target state with as few gates as possible. Each best number is proved minimal by a
// full search in tools.test.ts. Record: docs/audits/tools-376-381.md.
import { c, inner, abs2, type State } from './quantum.ts';
import { run, unphase, ketText, change, parseMove } from './state-views.ts';
export { parseMove };

/** With at most this many gates, a chance within 1e-9 of 1 is exactly 1 (the record has the proof). */
export const maxMoves = 10;
/** The gate set: H, X, Z, S, T on each wire, and CNOT both ways on two wires. */
export const legalMoves = (wires: number): string[] => [
  ...Array.from({ length: wires }, (_, q) => ['H', 'X', 'Z', 'S', 'T'].map(g => g + q)).flat(),
  ...(wires === 2 ? ['CNOT01', 'CNOT10'] : []),
];

const h = Math.SQRT1_2;
export type Challenge = { id: string; wires: 1 | 2; best: number; target: State };
export const challenges: Challenge[] = [
  { id: 'one', wires: 1, best: 1, target: [c(0), c(1)] },
  { id: 'minus', wires: 1, best: 2, target: [c(h), c(-h)] },
  { id: 'minus-i', wires: 1, best: 3, target: [c(h), c(0, -h)] },
  { id: 'bell', wires: 2, best: 2, target: [c(h), c(0), c(0), c(h)] },
  { id: 'eighth', wires: 1, best: 3, target: [c(Math.cos(Math.PI / 8)), c(0, -Math.sin(Math.PI / 8))] },
  { id: 'singlet', wires: 2, best: 4, target: [c(0), c(h), c(-h), c(0)] },
];

const refusal = (move: string, wires: number) => {
  if (/^CNOT([01])\1$/.test(move)) return 'CNOT needs two different wires: one control and one target.';
  if (move.startsWith('CNOT') && wires === 1) return 'CNOT needs two wires. This challenge has one.';
  return 'That move does not fit this challenge.';
};
export const step = (challenge: Challenge, moves: readonly string[], action: string) =>
  change(moves, action, legalMoves(challenge.wires), maxMoves, refusal(action, challenge.wires));

/** True when the circuit makes the target state, up to a global phase. */
export const reached = (challenge: Challenge, moves: readonly string[]) =>
  abs2(inner(challenge.target, run(moves, challenge.wires))) > 1 - 1e-9;

export function feedback(challenge: Challenge, moves: readonly string[]): string {
  const done = reached(challenge, moves);
  return `${done ? 'Reached.' : 'Not reached yet.'} Gates used: ${moves.length}. Fewest possible: ${challenge.best}.`
    + (done ? (moves.length === challenge.best ? ' You used the fewest.' : ' Try again with fewer.') : '');
}

/** The state the moves make, as a ket with its global phase dropped. */
export const stateText = (wires: number, moves: readonly string[]) => ketText(unphase(run(moves, wires)));
