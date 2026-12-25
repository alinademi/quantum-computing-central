// Readout text of the pauli and rotations labs. ≈ stands before a rounded value, once per number; all others are exact.
import { bloch, probs, type C, type State } from '../quantum.ts';
import { pct } from '../draw.ts';
import { complex, displayProbability, num } from './gate-lab.ts';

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
