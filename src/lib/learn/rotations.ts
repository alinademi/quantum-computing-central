// "Turn one arrow and watch the exits": a particle takes two paths between ideal 50:50 splitters and its spin is turned on path A
// (and, if asked, on path B the same way). No DOM. Exit 1 gets |(χ_A + χ_B)/2|², which for a turn by θ on A alone is
// (1 + Re⟨χ|R(θ)|χ⟩)/2 = (1 + cos(θ/2))/2, whatever the spin χ.
import { pct } from '../draw.ts';

export const MAX = 1080;
export const STEP = 15;

/** Chances of exit 1 and exit 2 for a turn of `deg` degrees. */
export function chances(deg: number, both: boolean): [number, number] {
  if (both || deg % 720 === 0) return [1, 0];
  if (deg % 720 === 360) return [0, 1];
  const p = (1 + Math.cos((deg * Math.PI) / 360)) / 2;
  return [p, 1 - p];
}

const TURNS = ['', 'One full turn', 'Two full turns', 'Three full turns'];

export function report(deg: number, both: boolean): string {
  const full = deg % 360 === 0 ? deg / 360 : 0;
  if (both) {
    if (deg === 0) return 'Now path B turns together with path A. Turn them and watch the exits.';
    if (full % 2 === 1) return `${TURNS[full]} on both paths: every particle still leaves by exit 1. Both paths got the minus sign, so you cannot see it.`;
    return `Both arrows are turned ${deg}°: every particle still leaves by exit 1. Turn both paths alike and the exits never change.`;
  }
  if (deg === 0) return 'Both arrows point the same way, and every particle leaves by exit 1. Turn path A until its arrow is back where it began, then look at the exits.';
  if (full % 2 === 1) return `${TURNS[full]}: arrow A looks as it did at the start, but every particle now leaves by exit 2. Path A got a minus sign. What do two full turns do?`;
  if (full) return `${TURNS[full]}: arrow A is back and every particle leaves by exit 1 again. It takes two turns to bring everything back. Now turn both paths together.`;
  const [one, two] = chances(deg, false);
  return `Arrow A is turned ${deg}° and arrow B is not. Exit 1 gets ${pct(one)} of the particles, exit 2 gets ${pct(two)}.`;
}

/** Every kind of report at its longest, for the room the lab keeps. */
export const reports = (): string[] => [[0, false], [0, true], [360, false], [1080, false], [720, false], [1065, false], [1080, true], [1065, true]].map(([d, b]) => report(d as number, b as boolean));
