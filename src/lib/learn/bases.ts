// "Turn the ruler under the arrow": one state with real amplitudes, ψ = 0.6|0⟩ + 0.8|1⟩, and a turnable pair of axes. No DOM.
// Ruler turned by r degrees: b₀ = (cos r, sin r), b₁ = (−sin r, cos r), and each new amplitude is ⟨b|ψ⟩.
// At r = −45 the two axes are |−⟩ = (1, −1)/√2 and |+⟩ = (1, 1)/√2.
import { pct } from '../draw.ts';

export const STATE = [0.6, 0.8] as const;
export const RANGE = { min: -90, max: 90, step: 1 } as const;
/** The ruler turns that have names: 0 and 1, and + and −. */
export const NAMED = { zero: 0, plus: -45 } as const;
/** The two turns that lay an axis along the arrow, to the nearest degree: the arrow stands at 53.13 degrees. */
export const ALONG = [53, -37] as const;

const rad = (r: number) => (r * Math.PI) / 180;
/** The unit vectors of the two axes. */
export const axes = (r: number): [[number, number], [number, number]] => [[Math.cos(rad(r)), Math.sin(rad(r))], [-Math.sin(rad(r)), Math.cos(rad(r))]];
/** The state's two numbers along the two axes. */
export const amplitudes = (r: number): [number, number] => axes(r).map(([x, y]) => x * STATE[0] + y * STATE[1]) as [number, number];
/** Names of the two axes: kets where they are known states, else A and B. */
export const names = (r: number): [string, string] => (r === NAMED.zero ? ['|0⟩', '|1⟩'] : r === NAMED.plus ? ['|−⟩', '|+⟩'] : ['axis A', 'axis B']);

/** Two decimals, with a true minus sign. */
export const num = (v: number): string => (Math.round(v * 100) / 100 + 0).toFixed(2).replace('-', '−');

/** The two chances as whole percents that add to 100. */
export function chances(r: number): [string, string] {
  const first = Math.round(amplitudes(r)[0] ** 2 * 100) / 100;
  return [pct(first), pct(1 - first)];
}

export const first = (): string => `One state: ${STATE[0]}|0⟩ + ${STATE[1]}|1⟩. Turn the ruler until one number is as large as it can get. What is the other one then?`;

export function report(r: number): string {
  const [a, b] = amplitudes(r), [p, q] = chances(r);
  if (r === NAMED.zero) return `The same arrow, read with |0⟩ and |1⟩: ${num(a)}|0⟩ + ${num(b)}|1⟩. Squared, the numbers give the chances ${p} and ${q}.`;
  if (r === NAMED.plus) {
    const [x, y] = STATE;
    return `The arrow did not move. With |+⟩ and |−⟩ it is ${num(b)}|+⟩ ${a < 0 ? '−' : '+'} ${num(Math.abs(a))}|−⟩: (${x} + ${y})/√2 and (${x} − ${y})/√2. Chances ${q} and ${p}.`;
  }
  if (r === ALONG[0] || r === ALONG[1]) return `Axis ${r > 0 ? 'A' : 'B'} now lies along the arrow, as near as this ruler can: about 1 on it, about 0 on the other. With this ruler the state has one almost sure answer.`;
  return `The arrow did not move. Its numbers did: ${num(a)} on axis A, ${num(b)} on axis B. Squared: chances about ${p} and ${q}.`;
}
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...Array.from({ length: (RANGE.max - RANGE.min) / RANGE.step + 1 }, (_, i) => report(RANGE.min + i * RANGE.step))];

// ---- The picture, 320 wide, the middle at (160, 160). The arrow has length R.
export const R = 108;
const at = (x: number, y: number): [number, number] => [+(160 + R * x).toFixed(1), +(160 - R * y).toFixed(1)];
export const TIP = at(STATE[0], STATE[1]);
/** For axis i at turn r: its line, its name's place, the foot of the arrow on it. */
export function drawn(r: number, i: 0 | 1): { line: string; label: [number, number]; foot: [number, number]; negative: boolean } {
  const [x, y] = axes(r)[i], v = amplitudes(r)[i];
  return { line: `M${at(-1.08 * x, -1.08 * y)}L${at(1.08 * x, 1.08 * y)}`, label: at(1.24 * x, 1.24 * y), foot: at(v * x, v * y), negative: v < -1e-9 };
}
