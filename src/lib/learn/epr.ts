// "Ask the 1935 questions with photons": pairs of photons with linked position and momentum. Alice's result gives a guess for
// Bob's: x_B = x_A, p_B = −p_A. How far Bob's result lands from the guess is drawn here from two Gaussians with the
// widths Howell, Bennink, Bentley and Boyd measured in 2004 (arXiv:quant-ph/0309122, page 3). Units: mm, and ħ per mm.
// A slit that pins Bob's position to the width Δx first gives him a momentum spread of at least ħ/(2 Δx) (Kennard).
import { rng } from '../quantum.ts';

export const WIDTH_X = 0.027;
export const WIDTH_P = 3.7;
/** The smallest Δx Δp of any single particle, in units of ħ. */
export const LIMIT = 0.5;
/** Momentum spread after the slit: the smallest it can be. */
export const SLIT_P = Math.round((LIMIT / WIDTH_X) * 10) / 10;
/** How many times the two widths together beat that limit. */
export const TIGHTER = Math.round(LIMIT / (WIDTH_X * WIDTH_P));

export type Kind = 'x' | 'p' | 'slit';
export const KINDS: readonly Kind[] = ['x', 'p', 'slit'];
export const WIDTH: Record<Kind, number> = { x: WIDTH_X, p: WIDTH_P, slit: SLIT_P };
/** Half the width of each picture: a miss past it is drawn at the edge. */
export const SPAN: Record<Kind, number> = { x: 0.15, p: 60, slit: 60 };
export const BATCH = 20;
export const MOST = 100;

/** Where the first `count` misses of a kind fall. The same count always gives the same places. */
export function misses(kind: Kind, count: number): number[] {
  const rand = rng(11 + KINDS.indexOf(kind));
  return Array.from({ length: count }, () => WIDTH[kind] * Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand()));
}

export type Sent = Record<Kind, number>;
export const NONE: Sent = { x: 0, p: 0, slit: 0 };
export const send = (sent: Sent, kind: Kind): Sent => ({ ...sent, [kind]: Math.min(MOST, sent[kind] + BATCH) });

const X = `${WIDTH_X} mm`, P = `${WIDTH_P} ħ per mm`, S = `${SLIT_P} ħ per mm`;
export function report({ x, p, slit }: Sent): string {
  if (slit) return p
    ? `With the slit you know where Bob’s photon was, but Alice’s momentum no longer tells you how it moves: a typical miss of at least ${S}, not ${P}. No pair gave you both.`
    : `A slit found where Bob’s photon was. Now Alice’s momentum misses his by at least ${S}. Send momentum pairs without the slit to compare.`;
  if (x && p) return `Either question gives a sharp guess. The two widths multiplied are ${TIGHTER} times smaller than one photon alone allows. But each pair answered only one question. Try to get both.`;
  if (x) return `Position: Bob’s photon is found close to Alice’s value, a typical miss of ${X}. Now ask the other question on new pairs.`;
  if (p) return `Momentum: Bob’s photon is found close to minus Alice’s value, a typical miss of ${P}. Now ask the other question on new pairs.`;
  return 'No pair sent yet. Alice’s result gives you a guess for Bob’s. Send pairs, and see how far his real result falls from the guess.';
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [0, 1].flatMap((x) => [0, 1].flatMap((p) => [0, 1].map((slit) => report({ x, p, slit }))));
