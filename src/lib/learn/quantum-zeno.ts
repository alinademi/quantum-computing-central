// "Place the checks yourself": a drive turns a qubit from 0 to 1 (a half turn), and the reader places three ideal 0 or 1
// checks on the way; a last check is at the end. No DOM. Averaged over results, a check keeps only the z part of the
// Bloch vector, so each wait Δ (a share of the run) multiplies z by cos(πΔ), and the chance to read 1 is (1 − z)/2.
import { pct } from '../draw.ts';

/** A chance with one decimal, so near places differ: 37.5%. Never a false 100%. */
export const share = (p: number): string => p > 0.999 && p < 1 ? pct(p) : `${+(p * 100).toFixed(1)}%`;

/** The run is cut in this many places for the sliders. */
export const PLACES = 24;
export const START = [2, 4, 6] as const;
/** Table I of Itano, Heinzen, Bollinger and Wineland 1990: observed, 4 evenly spaced measurement pulses, 1 to 2. */
export const IONS = 0.335;
/** Same row: the prediction that counts the length of the pulses and optical pumping. */
export const EXPECTED = 0.351;

/** Chance that a check at time t (a share of the run) reads 1, after ideal checks at the earlier times in `checks`. */
export function chanceOne(checks: readonly number[], t = 1): number {
  let z = 1, last = 0;
  for (const at of [...checks].sort((a, b) => a - b)) {
    if (at >= t) break;
    z *= Math.cos(Math.PI * (at - last));
    last = at;
  }
  return (1 - z * Math.cos(Math.PI * (t - last))) / 2;
}
/** The longest share of the run with no check. */
export const longest = (checks: readonly number[]): number => {
  const cuts = [0, ...[...checks].sort((a, b) => a - b), 1];
  return Math.max(...cuts.slice(1).map((c, i) => c - cuts[i]));
};
export const times = (places: readonly number[]): number[] => places.map((p) => p / PLACES);
/** Evenly spaced: the best that three checks can do. */
export const isBest = (places: readonly number[]): boolean => String([...places].sort((a, b) => a - b)) === String([1, 2, 3].map((k) => (k * PLACES) / 4));

export function report(places: readonly number[]): string {
  const t = times(places), head = `Chance to end at 1: ${share(chanceOne(t))}.`;
  if (isBest(places)) return `${head} Three checks can do no better: they are evenly spaced, so no wait is long. In 1990, trapped ions checked at these same times ended at 1 with ${share(IONS)}. Their pulses were not ideal: ${share(EXPECTED)} was expected.`;
  return `${head} Your longest wait with no check is ${share(longest(t))} of the run. Move the checks and get the chance as low as you can.`;
}

/** Every setting of the three sliders. */
export const settings = (): number[][] => {
  const at = Array.from({ length: PLACES - 1 }, (_, i) => i + 1);
  return at.flatMap((a) => at.flatMap((b) => at.map((c) => [a, b, c])));
};
/** Every kind of report at its longest, for the room the lab keeps. */
export const reports = (): string[] => [report([6, 12, 18]), ...[[1, 1, 1], [2, 4, 6], [5, 11, 17], [7, 12, 18]].map(report)];
