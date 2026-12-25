// Readout text of the pauli and rotations labs. 0, 1 and −1 stand for exact values; a rounded value always has decimals.
import { bloch, probs, type C, type State } from '../quantum.ts';
import { pct } from '../draw.ts';
import { complex, displayProbability } from './gate-lab.ts';

const minus = (s: string) => s.replaceAll('-', '−');
export const degrees = (angle: string | number) => minus(String(Number(angle))) + '°';
/** Three decimals; a fourth if three would round to 1. Whole-degree turns need no more. */
export function coordinate(x: number): string {
  const whole = Math.round(x);
  if (Math.abs(x - whole) < 1e-10) return minus(String(whole || 0));
  const s = x.toFixed(3);
  return minus(Math.abs(Number(s)) === 1 ? x.toFixed(4) : s);
}
export const amplitude = (a: C) => minus(complex(a)).replace(/^(−?)1i$/, '$1i');
export function blochReadout(start: string, action: string, state: State): string {
  const [x, y, z] = bloch(state).map(coordinate);
  return `Started as |${start}⟩, after ${action}: amplitude for 0 is ${amplitude(state[0])}, amplitude for 1 is ${amplitude(state[1])}. Bloch arrow (x, y, z) is (${x}, ${y}, ${z}). Ideal Z odds of 1 (rounded): ${pct(displayProbability(probs(state)[1]))}.`;
}
