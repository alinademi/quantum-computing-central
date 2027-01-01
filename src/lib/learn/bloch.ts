// "Find every state with these odds": the way back from the odds of 0 to the places on the Bloch sphere. No DOM.
// P(0) = cos²(θ/2) = (1 + z)/2, so P(0) = p holds exactly at height z = 2p − 1: a ring for 0 < p < 1, one point for p = 0 or 1.
import { odds } from '../sims/bloch.ts';
import { pct } from '../draw.ts';

export type Spot = { theta: number; phi: number };
/** Both dials turn in steps of 15 degrees; every clue is met at such a step. */
export const STEP = 15;
/** The clues: the chance of 0. */
export const CLUES = [0.75, 0.5, 0.25, 1, 0] as const;
/** This many places on a ring, then the whole ring is drawn. */
export const ENOUGH = 3;
export const START: Spot = { theta: 45, phi: 90 };

const pole = (theta: number) => theta === 0 || theta === 180;
/** At a pole every φ is the same place. */
export const place = ({ theta, phi }: Spot): Spot => ({ theta, phi: pole(theta) ? 0 : phi % 360 });
export const chance = (theta: number): number => odds(theta, 0)[0];
export const fits = (p: number, theta: number): boolean => Math.abs(chance(theta) - p) < 1e-9;
const same = (a: Spot, b: Spot) => a.theta === b.theta && a.phi === b.phi;
/** The places tried so far, with a new one at the end. A place tried again only moves to the end. */
export const add = (tried: Spot[], spot: Spot): Spot[] => [...tried.filter((s) => !same(s, place(spot))), place(spot)];

/** The angle down from |0⟩ where P(0) = p, once the reader has found enough of it; else null. */
export function ring(p: number, tried: Spot[]): number | null {
  const found = tried.filter((s) => fits(p, s.theta));
  return found.length >= (p === 0 || p === 1 ? 1 : ENOUGH) ? found[0].theta : null;
}

export function report(p: number, tried: Spot[]): string {
  const last = tried.at(-1);
  if (!last) return `The clue: this qubit gives 0 with chance ${pct(p)}. Where on the sphere can its state be? Set both angles, then try the place.`;
  if (!fits(p, last.theta)) {
    const q = chance(last.theta);
    return `No: θ = ${last.theta}° gives 0 with chance ${pct(q)}, not ${pct(p)}. That is too ${q > p ? 'often, so go further down' : 'rare, so go further up'}.`;
  }
  if (p === 1 || p === 0) return `Yes, and it is the only place. A qubit that always gives ${p === 1 ? 0 : 1} is in the state ${p === 1 ? '|0⟩' : '|1⟩'}.`;
  const n = tried.filter((s) => fits(p, s.theta)).length;
  if (n < ENOUGH) return `Yes, this place gives 0 with chance ${pct(p)}. Places found: ${n} of ${ENOUGH}. Is there another? Turn φ and try again.`;
  return `Every place on this ring gives 0 with chance ${pct(p)}. The odds of 0 and 1 fix the height, but not the place on the ring.`;
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => CLUES.flatMap((p) => {
  const all = Array.from({ length: 180 / STEP + 1 }, (_, i) => report(p, [{ theta: i * STEP, phi: 0 }]));
  const t = all.findIndex((_, i) => fits(p, i * STEP)) * STEP;
  return [report(p, []), ...all, report(p, [0, 15, 30].map((phi) => ({ theta: t, phi })))];
});
