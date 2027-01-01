// "Reach the circle with sideways steps": from 1, take n small steps, each at a right angle to the arrow. No DOM.
// Each step multiplies the arrow by (1 + iθ/n). As n grows, (1 + iθ/n)^n tends to e^(iθ) = cos θ + i sin θ.

export const STEPS = [1, 2, 3, 4, 6, 10, 20, 50, 100, 200, 500] as const;
/** The angle slider counts in quarters of π, from −2π to 2π. */
export const TURNS = 8;
export const START = { turn: 4, at: 2 };
export type Point = [x: number, y: number];
/** A walk already done to the end: with how many steps, and how far from e^(iθ) it stopped. */
export type Walk = { turn: number; n: number; miss: number };

export const theta = (turn: number): number => (turn * Math.PI) / 4;
export function angleName(turn: number): string {
  if (!turn) return '0';
  const sign = turn < 0 ? '−' : '', a = Math.abs(turn);
  const [top, under] = a % 4 === 0 ? [a / 4, 1] : a % 2 === 0 ? [a / 2, 2] : [a, 4];
  return `${sign}${top === 1 ? '' : top}π${under === 1 ? '' : `/${under}`}`;
}

/** The corners of the walk: 1, then each step's end. */
export function walk(turn: number, n: number): Point[] {
  const h = theta(turn) / n, out: Point[] = [[1, 0]];
  for (let k = 0; k < n; k++) {
    const [x, y] = out[k];
    out.push([x - h * y, y + h * x]);
  }
  return out;
}

const length = ([x, y]: Point) => Math.hypot(x, y);
/** How far the end of the whole walk is from the point at angle θ on the circle. */
export function miss(turn: number, n: number): number {
  const [x, y] = walk(turn, n)[n];
  return Math.hypot(x - Math.cos(theta(turn)), y - Math.sin(theta(turn)));
}
/** How much the arrow has turned after k steps, in degrees: each step turns it by atan(θ/n). */
export const turned = (turn: number, n: number, k: number): number => (k * Math.atan(theta(turn) / n) * 180) / Math.PI;

const num = (x: number) => x.toFixed(x < 0.01 && x > 0 ? 3 : 2);
const deg = (x: number) => `${+x.toFixed(1)}°`.replace('-', '−');
const steps = (n: number) => `${n} step${n === 1 ? '' : 's'}`;
/** Near enough to say that the walk went round the circle. */
export const NEAR = 0.1;

export function report(turn: number, n: number, k: number, before: Walk | null = null): string {
  const goal = deg(turn * 45);
  if (!turn) return 'θ = 0: the steps have no length. You stay at 1, which is e^0. Pick another θ.';
  if (!k) return `θ = ${goal}: ${steps(n)}, ${n === 1 ? '' : 'each '}${num(Math.abs(theta(turn)) / n)} times your arrow’s length, at a right angle to it.`;
  const long = num(length(walk(turn, n)[k])), now = `length ${long}, turned ${deg(turned(turn, n, k))} of ${goal}`;
  if (k < n) return `Step ${k} of ${n}: ${now}.`;
  const off = miss(turn, n), last = before && before.turn === turn && before.n !== n ? ` With ${steps(before.n)} it was ${num(before.miss)}.` : '';
  return `${steps(n)}: ${now}. Miss: ${num(off)}.${last} ${off < NEAR ? 'With enough tiny steps you get as close to e^(iθ) as you like.' : 'Try more steps.'}`;
}

/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [
  report(1, 3, 0),
  `500 steps: length 10.00, turned −359.9° of −360°. Miss: 0.079. With 200 steps it was 10.00. With enough tiny steps you get as close to e^(iθ) as you like.`,
];
