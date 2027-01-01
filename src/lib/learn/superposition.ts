// "Find the question with a sure answer": three boxes of qubits and a turnable question. No DOM.
// Real amplitudes, drawn as a flat arrow: (cos t, sin t). The question turned by q has answer A = (cos q, sin q) and
// answer B = (−sin q, cos q). Born rule: P(A) = cos²(t − q). The hidden coin is |0⟩ or |1⟩, half the time each.
import { pct } from '../draw.ts';

export const BOXES = ['plus', 'minus', 'coin'] as const;
export type Box = (typeof BOXES)[number];
/** The arrows in each box, as angles in degrees: |+⟩, |−⟩, and for the coin |0⟩ or |1⟩. */
export const ARROWS: Record<Box, readonly number[]> = { plus: [45], minus: [-45], coin: [0, 90] };
export const STEP = 5, MAX = 175;

const cos2 = (deg: number) => Math.round(Math.cos((deg * Math.PI) / 180) ** 2 * 1e9) / 1e9;
/** Chance of answer A for the question turned by q. */
export const chanceA = (box: Box, q: number): number => ARROWS[box].reduce((s, t) => s + cos2(t - q), 0) / ARROWS[box].length;
/** The two chances as words; they add to 100%. */
export function both(box: Box, q: number): [string, string] {
  const a = Math.round(chanceA(box, q) * 100) / 100;
  return [pct(a), pct(1 - a)];
}

export const first = (): string => 'Each qubit is |+⟩, and "0 or 1?" gives 50/50. Turn the question until one answer comes every time.';

/** So many questions the reader puts to the coin box before the verdict on it. */
export const TRIES = 4;
export function report(box: Box, q: number, tries = TRIES): string {
  const [a, b] = both(box, q), at = `At ${q}°:`, odds = `${at} A ${a}, B ${b}`;
  if (box === 'coin') return tries < TRIES
    ? `${odds}. Half of these qubits are 0 and half are 1. Does a turn help here too?`
    : `${odds}, as at every turn. No question gets a sure answer from this box.`;
  const p = chanceA(box, q);
  if (p === 1 || p === 0) return `${at} answer ${p === 1 ? 'A' : 'B'} every time, so this was never a hidden 0 or 1. ${box === 'plus' ? 'Now try |−⟩.' : 'The minus sign moves the sure answer.'}`;
  return `${odds}. Not sure yet: turn on until one answer comes every time.`;
}
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...BOXES.flatMap((box) => Array.from({ length: MAX / STEP + 1 }, (_, i) => report(box, i * STEP)))];
