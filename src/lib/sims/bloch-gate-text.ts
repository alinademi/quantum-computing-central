// Readout text of the pauli and rotations labs. ≈ stands before a rounded value, once per number; all others are exact.
import { bloch, probs, type C, type State } from '../quantum.ts';
import { pct } from '../draw.ts';
import { complex, displayProbability, kets, num } from './gate-lab.ts';
import { lab as pauliLab } from './pauli.ts';
import { lab as rotations } from './rotations.ts';

const minus = (s: string) => s.replaceAll('-', '−');
export const degrees = (angle: string | number) => minus(String(Number(angle))) + '°';
const same = (shown: string, x: number) => Math.abs(Number(shown) - x) < 1e-10;
/** Three decimals; a fourth if three would round to 1. Whole-degree turns need no more. */
export function coordinate(x: number): string {
  const s = x.toFixed(3);
  if (same(s, x)) return minus(String(Number(s)));
  return '≈ ' + minus(Math.abs(Number(s)) === 1 ? x.toFixed(4) : s);
}
export const amplitude = (a: C) => (same(num(a.re), a.re) && same(num(a.im), a.im) ? '' : '≈ ') + minus(complex(a)).replace(/^(−?)1i$/, '$1i');
export function blochReadout(start: string, action: string, state: State): string {
  const [x, y, z] = bloch(state).map(coordinate);
  return `Started as |${start}⟩, after ${action}: amplitude for 0 is ${amplitude(state[0])}, amplitude for 1 is ${amplitude(state[1])}. Bloch arrow (x, y, z) is (${x}, ${y}, ${z}). Ideal chance of 1 (rounded): ${pct(displayProbability(probs(state)[1]))}.`;
}

/** Every report these angles lead to, from each start and axis, after one gate and after two. */
export const reportsAt = (pauli: boolean, angles: string[]): string[] =>
  kets.flatMap((k) => ['X', 'Y', 'Z'].flatMap((axis) => ['Repeat Pauli', 'Hadamard'].flatMap((follow) => angles.flatMap((angle) =>
    (pauli ? pauliLab : rotations).run({ start: k, axis, angle: pauli ? '180' : angle, follow }).slice(1).map((s) =>
      blochReadout(k, pauli ? `${axis} (half turn) then ${follow === 'Hadamard' ? 'H' : axis}` : `R${axis}(${degrees(Number(angle))}) then R${axis}(${degrees(-Number(angle))})`, s.state!) + ' 100 simulated shots: 50 zeros, 50 ones.')))));

/** The angles with the longest and shortest words are enough to keep room from. */
export const roomReports = (pauli: boolean): string[] => reportsAt(pauli, ['1', '30', '90', '135', '-135', '-539', '720']);
