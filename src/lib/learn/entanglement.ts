// "Which pairs split?": the reader gives A and B one state each; their products must make the wanted table. No DOM.
// A = (cos α, sin α), B = (cos β, sin β); the product state has the amplitudes a_j·b_k. The match is |⟨wanted|product⟩|².
// Angles from −90 to 90 degrees hold every real state up to its sign, with the first number never below 0.
import { pct } from '../draw.ts';

export type Table = readonly [number, number, number, number]; // 00, 01, 10, 11
const R = Math.SQRT1_2;
/** The wanted pairs, and whether one state for A and one for B can make them. */
export const PAIRS: readonly { table: Table; splits: boolean }[] = [
  { table: [0.5, 0.5, 0.5, 0.5], splits: true },
  { table: [R, 0, 0, R], splits: false },
  { table: [0.5, -0.5, 0.5, -0.5], splits: true },
  { table: [Math.sqrt(0.8), 0, 0, Math.sqrt(0.2)], splits: false },
];
export const ANGLE = { min: -90, max: 90, step: 15 } as const;
export const START = { pair: 0, a: 0, b: 0 } as const;

const rad = (d: number) => (d * Math.PI) / 180;
export const one = (deg: number): [number, number] => [Math.cos(rad(deg)), Math.sin(rad(deg))];
export function product(a: number, b: number): Table {
  const [a0, a1] = one(a), [b0, b1] = one(b);
  return [a0 * b0, a0 * b1, a1 * b0, a1 * b1];
}
export function match(pair: number, a: number, b: number): number {
  const m = PAIRS[pair].table.reduce((s, w, i) => s + w * product(a, b)[i], 0) ** 2;
  return m < 1e-12 ? 0 : m; // an exact 0 must not show as "<0.1%"
}
/** The best match any two states reach: the larger squared singular value of the 2×2 table, from s1² + s2² = 1 and s1·s2 = |det|. */
export function best(pair: number): number {
  const [p, q, r, s] = PAIRS[pair].table;
  return (1 + Math.sqrt(Math.max(0, 1 - 4 * (p * s - q * r) ** 2))) / 2;
}

/** Two decimals, a real minus sign, never "−0.00". */
export const num = (x: number): string => { const t = Math.abs(x).toFixed(2); return x < 0 && +t ? `−${t}` : t; };
export const ket = (deg: number): string => { const [x, y] = one(deg); return `${num(x)}|0⟩ ${num(y).startsWith('−') ? '−' : '+'} ${num(Math.abs(y))}|1⟩`; };

/** So many settings the reader tries before a pair that does not split is called entangled: the start is already its best match. */
export const TRIES = 4;

export function report(pair: number, a: number, b: number, tries = TRIES): string {
  const m = match(pair, a, b), top = best(pair), head = `Match ${pct(m)}.`;
  if (m < top - 1e-9 || (!PAIRS[pair].splits && tries < TRIES)) return `${head} Your two states do not make the wanted pair. Turn A and B: can you reach 100%?`;
  return PAIRS[pair].splits
    ? `${head} This pair splits: A has a state of its own, and so has B. Four boxes are full, and still it is not entangled.`
    : `${head} No two states get further than ${pct(top)}. This pair does not split: it is entangled, though only two boxes are full.`;
}
/** One report of each kind and the longest numbers, for the room the lab keeps. */
export const reports = (): string[] => [report(0, 0, 0), report(0, 45, 45), report(1, 0, 0), report(3, 0, 0)];
