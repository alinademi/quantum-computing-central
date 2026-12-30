// Photon polarization as a qubit, and ideal polarizing filters as measurements in a basis.
// Conventions:
// - |H> (horizontal) = |0>, |V> (vertical) = |1>.
// - Angles are in degrees from horizontal, counterclockwise, as the tool shows them.
// - An ideal filter with axis a measures in the basis {|a>, |a + 90>}: it passes |a> and absorbs |a + 90>.
// - A lamp photon is unpolarized (density matrix I/2). It is passed as null.
import { c, abs2, inner, draw, type State } from '../quantum.ts';

const RAD = Math.PI / 180;

/** Linear polarization at angle a: cos(a)|H> + sin(a)|V>. */
export const linear = (a: number): State => {
  if (a % 90 === 0) {
    const k = ((a / 90 % 4) + 4) % 4;
    return [c([1,0,-1,0][k]), c([0,1,0,-1][k])];
  }
  return [c(Math.cos(a * RAD)), c(Math.sin(a * RAD))];
};

/** Numerical inner-product estimate for a normalized general state; for known preparation axes use passesAxis (exact endpoints). Chance that a photon in state s passes an ideal filter with axis a: |<a|s>|^2, the Born rule. */
export const passChance = (s: State, a: number): number => Math.min(1, Math.max(0, abs2(inner(linear(a), s))));

/** Malus's law for one photon: polarized at angle d to the axis, it passes with chance cos^2(d). */
export const malus = (d: number): number => {
  const delta = between(0,d);
  return delta === 0 ? 1 : delta === 90 ? 0 : Math.cos(delta * RAD) ** 2;
};

/** Unpolarized light (density matrix I/2) passes an ideal filter at any angle with chance tr(P I/2) = 1/2. */
export const UNPOLARIZED = 0.5;

/** The angle between two filter axes, folded into 0 to 90 degrees (axes repeat every 180). */
export function between(a: number, b: number): number {
  const x = Math.abs((b - a) % 180);
  return Math.min(x, 180 - x);
}

/** One photon meets one ideal filter with axis a. Born rule draw: true means it passes and is now linear(a);
 *  false means the filter absorbed it. s = null is an unpolarized lamp photon. */
export const passes = (s: State | null, a: number, rand: () => number): boolean => {
  const p = s ? passChance(s,a) : UNPOLARIZED;
  return draw([p,1-p],rand)===0;
};

/** After a known filter, use the exact axis difference for the ideal transition.
 * Crossed and aligned axes give exactly zero and one, including at a zero draw. */
export const filterChance = (previous: number | null, a: number): number =>
  previous === null ? UNPOLARIZED : malus(a - previous);
export function passesAxis(previous: number | null, a: number, rand: () => number): boolean {
  const p = filterChance(previous,a);
  return draw([p,1-p],rand) === 0;
}

/** Send one lamp photon through filters with axes fs, in order.
 *  Returns the index of the filter that absorbed it, or fs.length if it reached the screen. */
export function shoot(fs: number[], rand: () => number): number {
  let previous: number | null = null;
  for (let k = 0; k < fs.length; k++) {
    if (!passesAxis(previous, fs[k], rand)) return k;
    previous = fs[k];
  }
  return fs.length;
}

/** Exact chances for one lamp photon: entry k is the chance that filter k absorbs it,
 *  the last entry the chance that it reaches the screen. They sum to 1. */
export function fates(fs: number[]): number[] {
  const out: number[] = [];
  let alive = 1, previous: number | null = null;
  for (const a of fs) {
    const p = filterChance(previous,a);
    const d = previous===null ? 45 : between(previous,a);
    const blocked = d===0 ? 0 : d===90 ? 1 : previous===null ? UNPOLARIZED : Math.sin(d*RAD)**2;
    out.push(alive * blocked);
    alive *= p;
    previous = a;
  }
  out.push(alive);
  return out;
}

/** Counts of each fate over many lamp photons, drawn one photon at a time. */
export function run(fs: number[], shots: number, rand: () => number): number[] {
  const n = Array.from({ length: fs.length + 1 }, () => 0);
  for (let k = 0; k < shots; k++) n[shoot(fs, rand)]++;
  return n;
}

/** Chance that a photon past the first filter gets through n more, stepped evenly from 0 to 90 degrees:
 *  cos^(2n)(90/n). It is 0 for n = 1, 1/4 for n = 2, and goes to 1 as n grows. */
export const stepped = (n: number): number => malus(90 / n) ** n;

// ---- Text for the lab: filter A is at 0 degrees and C at 90; b is the angle of B, or null when B is out.

/** Percent with one decimal. Tiny but possible odds say "under 0.1%", never "0%". */
export const pct1 = (p: number): string => p > 0 && p < 0.001 ? 'under 0.1%' : p === 0 || p === 1 ? `${p * 100}%` : `about ${+(p * 100).toFixed(1)}%`;

const stack = (b: number | null): number[] => b === null ? [0, 90] : [0, b, 90];

/** Born rule chance that a lamp photon reaches the screen, as text. */
export const predicted = (b: number | null): string => pct1(fates(stack(b)).at(-1)!);

/** The longest report for filter B at this angle, or out of the beam (null). */
export const longest = (b: number | null): string => readout(b, [1000, 1000, 1500, 1000]);

/** The sentence under the lab. piles: photons stopped by A, B and C, then photons on the screen. */
export function readout(b: number | null, piles: number[]): string {
  const num = (n: number) => n.toLocaleString('en'), n = piles.reduce((t, x) => t + x, 0);
  const setup = b === null ? 'A at 0° and C at 90°, crossed. B is out.' : `A at 0°, B at ${b}°, C at 90°.`;
  const stopped = (b === null ? [0, 2] : [0, 1, 2]).map((i) => `${'ABC'[i]} stopped ${num(piles[i])}`).join(', ');
  const formula = `½${stack(b).slice(1).map((a, i) => ` × cos²${between(stack(b)[i], a)}°`).join('')}`;
  const counts = `Of ${num(n)} lamp photons, ${stopped}, and ${num(piles[3])} reached the screen (${n ? pct1(piles[3] / n) : 'no shots yet'}).`;
  return `${setup} ${counts} Ideal lamp photons are unpolarized, so A passes half. Born rule prediction: ${formula}: ${predicted(b)}.`;
}

/** Dot grid for a pile of n dots in a w by h box: the largest pitch (up to max) that fits them all. */
export function pileGrid(w: number, h: number, n: number, max = 6): { pitch: number; cols: number; rows: number } {
  let p = Math.min(max, w, h);
  for (; p > 0.5; p -= 0.05) {
    const cols = Math.floor(w / p);
    if (cols >= 1 && Math.ceil(n / cols) * p <= h) break;
  }
  return { pitch: p, cols: Math.max(1, Math.floor(w / p)), rows: Math.floor(h / p) };
}

import { makeGuess } from "../guess.ts";
export const guess = makeGuess({question: "How many incident unpolarized photons pass ideal filters at 0°, 45°, 90° on average?", choices: ["None", "1 in 8", "1 in 2"], answer: Math.round(fates([0,45,90]).at(-1)!*8)===1 ? 1 : 0, why: 'Tick "Add filter B" and leave "Angle of filter B" at 45°: the readout predicts about 12.5%, which is 1 in 8. Each of the three filters passes half of the photons that reach it.'});
