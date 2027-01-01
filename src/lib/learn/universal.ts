// "Fill the circle": the same turn taken again and again. One step is T (45° about z); the other is T then H T H,
// one turn about a tilted axis by an angle that is no fraction of a full turn (the lesson's proof). No DOM.
import { matMul, RX, RZ } from '../quantum.ts';

const quarter = Math.PI / 4;
/** The angle of one turn, in degrees, read off the trace of its matrix: tr = 2 cos(θ/2). */
const turnOf = (m: ReturnType<typeof RZ>): number => (2 * Math.acos((m[0][0].re + m[1][1].re) / 2) * 180) / Math.PI;
export const SIZES = [45, turnOf(matMul(RX(quarter), RZ(quarter)))] as const;
export const NAMES = ['45°', '62.8°'];
export const MOST = 100;
/** The mark to reach, and how near counts. */
export const MARK = 100;
export const NEAR = 1;
/** Step 45° is back where it began after this many steps. */
export const HOME = 8;

/** Where the hand has been, in degrees: the start and after each step. */
export const spots = (size: number, n: number): number[] => Array.from({ length: n + 1 }, (_, k) => (k * SIZES[size]) % 360);
export const places = (size: number, n: number): number => (size === 0 ? Math.min(n + 1, HOME) : n + 1);
const apart = (a: number, b: number) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };
/** The dot nearest the mark, and how far off it is. */
export function nearest(size: number, n: number): { at: number; miss: number } {
  return spots(size, n).map((at) => ({ at, miss: apart(at, MARK) })).reduce((a, b) => (b.miss < a.miss ? b : a));
}
/** The biggest stretch of the circle with no dot. */
export function hole(size: number, n: number): { from: number; width: number } {
  const s = [...spots(size, n)].sort((a, b) => a - b);
  // Equal places give a stretch of width 0, which never wins.
  return s.map((from, i) => ({ from, width: i + 1 < s.length ? s[i + 1] - from : s[0] + 360 - from })).reduce((a, b) => (b.width > a.width + 1e-9 ? b : a));
}
export const reached = (size: number, n: number): boolean => nearest(size, n).miss <= NEAR;
export const degrees = (x: number): string => `${+x.toFixed(1)}°`;

export const START = `No steps yet. Pick a step size, then add steps until a dot is within ${NEAR}° of the mark.`;

/** What the reader has seen: step 45° come home, and a dot on the mark. */
export type Seen = { home: boolean; hit: boolean };
export const see = (seen: Seen, size: number, n: number): Seen => ({ home: seen.home || (size === 0 && n >= HOME), hit: seen.hit || reached(size, n) });

/** The three figures under the picture. */
export const figures = (size: number, n: number): [string, string, string] =>
  [String(places(size, n)), degrees(nearest(size, n).miss), degrees(hole(size, n).width)];

export function report(size: number, n: number, seen: Seen): string {
  if (!n) return START;
  const miss = `Nearest dot: ${degrees(nearest(size, n).miss)} off.`;
  const rule = 'A step that never comes back to 0° gets as near as you like to any mark. Near, not exactly.';
  if (size === 0) {
    if (n < HOME) return `${miss} Keep going.`;
    return seen.hit ? rule : 'You are back at 0°: more steps only repeat these places. Try the other size.';
  }
  if (!reached(size, n)) return `${miss} Not there yet. Add more steps.`;
  return seen.home ? `Reached. ${rule}` : 'You reached the mark. Can 45° do it too?';
}

/** Long reports of every kind, for the room the lab keeps. */
export const reports = (): string[] => [START, ...[0, 1].flatMap((size) => Array.from({ length: MOST + 1 }, (_, n) =>
  [false, true].flatMap((home) => [false, true].map((hit) => report(size, n, see({ home, hit }, size, n))))).flat())];
