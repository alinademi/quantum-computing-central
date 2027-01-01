// "Which chances fit these counts?": from a count back to every chance p that could easily have given it. No DOM.
// p fits k ones in n shots when both P(K ≥ k) and P(K ≤ k) are at least 2.5%: the exact (Clopper-Pearson) 95% interval.
import { pct } from '../draw.ts';

export type Count = readonly [ones: number, shots: number];
export const COUNTS: readonly Count[] = [[0, 100], [1, 20], [5, 100], [20, 400]];
/** The slider counts in steps of 0.1%, from 0% to 30%. */
export const MAX = 300, START = 200, TAIL = 0.025;

/** The chance of each count of ones, 0 to n: binomial, in logs so that 400 shots do not underflow. */
export function pmf(n: number, p: number): number[] {
  if (p === 0) return Array.from({ length: n + 1 }, (_, k) => (k ? 0 : 1));
  let logC = 0;
  return Array.from({ length: n + 1 }, (_, k) => {
    if (k) logC += Math.log((n - k + 1) / k);
    return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
  });
}

/** P(K ≤ k) and P(K ≥ k). */
export function tails([k, n]: Count, p: number): [low: number, high: number] {
  const f = pmf(n, p), sum = (from: number, to: number) => f.slice(from, to).reduce((a, b) => a + b, 0);
  return [Math.min(1, sum(0, k + 1)), k === 0 ? 1 : Math.min(1, sum(k, n + 1))];
}

export const fits = (count: Count, step: number): boolean => Math.min(...tails(count, step / 1000)) >= TAIL;

const cache = new Map<Count, [number, number]>();
/** The first and last slider step that fit. */
export function range(count: Count): [number, number] {
  let r = cache.get(count);
  if (!r) {
    const all = Array.from({ length: MAX + 1 }, (_, i) => i).filter((i) => fits(count, i));
    cache.set(count, (r = [all[0], all.at(-1)!]));
  }
  return r;
}

/** Both ends found: the reader has been on the last step that fits and on the first that does not, at each end. */
export function found(count: Count, seen: ReadonlySet<number>): boolean {
  const [lo, hi] = range(count);
  return seen.has(lo) && (lo === 0 || seen.has(lo - 1)) && seen.has(hi) && seen.has(hi + 1);
}

/** The steps a slider passes on its way from one place to another. */
export const passed = (from: number, to: number): number[] => Array.from({ length: Math.abs(to - from) + 1 }, (_, i) => Math.min(from, to) + i);

export const percent = (step: number): string => `${+(step / 10).toFixed(1)}%`;
export const span = (count: Count): string => range(count).map(percent).join(' to ');
export const name = ([k, n]: Count): string => `${k} of ${n}`;
const ones = (k: number) => `${k} one${k === 1 ? '' : 's'}`;

export const first = ([k, n]: Count): string => `A secret circuit gave ${ones(k)} in ${n} shots. Move p: which chances could easily give that?`;

/** `done` holds the counts whose whole range the reader has found. */
export function report(count: Count, step: number, done: ReadonlySet<Count>): string {
  const [k] = count, [low, high] = tails(count, step / 1000);
  const under = low <= high, p = under ? low : high;
  const what = k === 0 ? ones(0) : `${ones(k)} or ${under ? 'fewer' : 'more'}`;
  const now = `At p = ${percent(step)}, ${what} comes in ${pct(p)} of runs: ${p >= TAIL ? 'it fits' : 'under 2.5%, so no fit'}.`;
  if (!done.has(count)) return `${now} Find both ends of what fits.`;
  const pair = count[1] === 400 || (count[0] === 5 && count[1] === 100);
  const both = done.has(COUNTS[2]) && done.has(COUNTS[3]);
  return `${now} All that fit: ${span(count)}. ${pair && both ? '20 of 400 has 4 times the shots of 5 of 100: a narrower range.' : 'One count, a whole range of chances.'}`;
}

/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [
  ...COUNTS.map(first),
  'At p = 29.9%, 20 ones or fewer comes in <0.1% of runs: under 2.5%, so no fit. All that fit: 3.1% to 7.6%. 20 of 400 has 4 times the shots of 5 of 100: a narrower range.',
];
