// "Put a lamp at the slits": each electron meets one photon of a lamp there; what is left of the stripes. No DOM.
// The photon comes in along the electrons' way (z) and leaves along n with the unpolarized dipole weight 1 + n_z².
// The slits are d apart along x, so the two photon states overlap by B = <cos(k d n_x)>, with k = 2π/λ.
// n_x = u has density 3(3 − u²)/16 on [−1, 1], and integrating cos(x u) over it gives the closed form below, x = 2πd/λ.
// Slits much narrower than d: one slit alone lights the shown screen evenly, so the screen is 1 + B cos φ.
import { pct } from '../draw.ts';

/** The lamp's wavelength λ, counted in slit gaps d. */
export const WAVES = [0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 10, 20] as const;
/** A long wave, as a place in WAVES. */
export const START = 8;

/** B for a wavelength of `wave` slit gaps. A minus sign means bright and dark have changed places.
 *  For the waves above, x is at least 0.31, far from the 0/0 point. */
export function overlap(wave: number): number {
  const x = (2 * Math.PI) / wave;
  return (3 / 4) * (Math.sin(x) / x - Math.cos(x) / x ** 2 + Math.sin(x) / x ** 3);
}

/** What stands before the reader does anything: the experiment, not yet the finding. */
export const first = (): string => `Every electron meets one photon of the lamp. Stripe depth ${pct(Math.abs(overlap(WAVES[START])))}. Now change the wavelength of the light.`;

export function report(wave: number): string {
  const b = overlap(wave), depth = Math.abs(b);
  const head = `Stripe depth ${pct(depth)}.${b < 0 ? ' Bright and dark have changed places.' : ''}`;
  if (depth >= 0.8) return `${head} A long wave tells less about which slit, so most of the stripe depth stays, though every electron meets a photon. Many such photons on each electron would add up and fade it.`;
  if (depth <= 0.2) return `${head} A short wave tells much more about which slit, so most of the stripe depth is gone.`;
  return `${head} This wave tells something about which slit, so part of the stripe depth is gone.`;
}
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...WAVES.map(report)];

// ---- The picture, in the units of its viewBox (320 wide).
/** The slit gap d as drawn: the lamp's wave is drawn on the same scale. */
export const GAP = 48;
/** The lamp's wave, `wave` slit gaps long, across the picture around height y. */
export const wavePath = (wave: number, y = 46, height = 13): string =>
  'M' + Array.from({ length: 297 }, (_, i) => `${12 + i} ${(y - height * Math.sin((2 * Math.PI * i) / (wave * GAP))).toFixed(1)}`).join(' L');
/** Electrons landing at place i of 0 to 296 across four stripes, 1 being the average: 1 + g cos φ. */
const density = (g: number, i: number): number => 1 + g * Math.cos((2 * Math.PI * (i - 148)) / 74);
/** The same as a line, drawn from `base` up, 2 being `height` tall. */
export const curvePath = (g: number, base = 216, height = 96): string =>
  'M' + Array.from({ length: 297 }, (_, i) => `${12 + i} ${(base - (height * density(g, i)) / 2).toFixed(1)}`).join(' L');
/** The same as the screen itself: how strong each of 74 thin strips is, from 0 to 1. */
export const band = (g: number): number[] => Array.from({ length: 74 }, (_, i) => +(density(g, 4 * i + 2) / 2).toFixed(3));
