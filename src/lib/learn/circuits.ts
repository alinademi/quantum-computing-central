// "Which circuit made this table?": two wires, three gates to choose from, and two tables to match. No DOM.
// Order |q0 q1⟩. Column j of a circuit's matrix is what the start j becomes. All numbers here are real.
import { H, apply1, basis, cnot, label } from '../quantum.ts';

export const GATES = ['h0', 'h1', 'cx'] as const;
export type Gate = (typeof GATES)[number];
export const NAMES: Record<Gate, string> = { h0: 'H on q0', h1: 'H on q1', cx: 'CNOT' };
export const MOST = 4;
/** The same two gates in both orders. */
export const TARGETS: readonly (readonly Gate[])[] = [['h0', 'cx'], ['cx', 'h0']];

/** The four columns: the state that each start 00, 01, 10, 11 becomes. */
export const columns = (gates: readonly Gate[]): number[][] => [0, 1, 2, 3].map((start) =>
  gates.reduce((s, g) => (g === 'cx' ? cnot(s, 0, 1) : apply1(s, H, g === 'h0' ? 0 : 1)), basis(2, start)).map((z) => z.re));
const fits = (a: readonly number[], b: readonly number[]) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
/** For each column, if it equals the table's column. */
export const matches = (gates: readonly Gate[], target: number): boolean[] => { const t = columns(TARGETS[target]); return columns(gates).map((c, i) => fits(c, t[i])); };

/** A column as a state, for example 0.71|00⟩ − 0.71|10⟩. */
export const written = (column: readonly number[]): string => column.flatMap((v, i) => (Math.abs(v) < 1e-9 ? [] : [{ v, i }]))
  .map(({ v, i }, k) => `${v < 0 ? (k ? ' − ' : '−') : k ? ' + ' : ''}${Math.abs(v) > 1 - 1e-9 ? '' : Math.abs(v).toFixed(2)}${label(i, 2)}`).join('');

export const first = (): string => `Table 1: the start 00 should become ${written(columns(TARGETS[0])[0])}. Your circuit has no gates yet.`;
/** `made` says which tables were made with only two gates. */
export function report(gates: readonly Gate[], target: number, made: readonly boolean[]): string {
  const fit = matches(gates, target), miss = fit.indexOf(false);
  if (miss < 0) {
    if (gates.length > 2) return `Table ${target + 1} is made, with ${gates.length} gates. Two are enough: can you find them?`;
    return `Table ${target + 1} is made: ${gates.map((g) => NAMES[g]).join(', then ')}. ${made.every(Boolean) ? 'The same two gates, in the other order, made the other table. The order matters.' : `Now make table ${2 - target}.`}`;
  }
  if (!gates.length && target === 0) return first();
  const start = label(miss, 2).slice(1, 3);
  return `Table ${target + 1}: ${fit.filter(Boolean).length} of 4 columns fit. The start ${start} should become ${written(columns(TARGETS[target])[miss])}.${gates.length > 1 && made[1 - target] ? ' The two gates of the other table are enough.' : ''}${gates.length === MOST ? ' No room for more gates: take one back.' : ''}`;
}
/** Every row of up to four gates. */
export const rows = (): Gate[][] => { const all: Gate[][] = [[]]; for (const r of all) if (r.length < MOST) all.push(...GATES.map((g) => [...r, g])); return all; };
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => rows().flatMap((r) => [0, 1].flatMap((t) => [report(r, t, [true, true]), report(r, t, [t === 0, t === 1])]));
