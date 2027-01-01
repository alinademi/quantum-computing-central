// "Choose late": the photon goes in, and only then the reader puts the second beam splitter in or leaves it out. No DOM.
// BS2 in: D1 clicks with chance sin²(φ/2). BS2 out: each arm runs straight into one detector, so D1 clicks half the time.
import { chances } from '../sims/mach-zehnder.ts';

export const PHASE = { min: 0, max: 360, step: 30, start: 60 } as const;
export const BATCH = 200;
/** Photons of each choice at one φ before the two cases are told apart in words. */
export const ENOUGH = 20;

export type Choice = 'in' | 'out';
export const odds = (deg: number, bs2: Choice): number => (bs2 === 'in' ? chances(deg)[1] : 0.5);
/** Clicks at D1 and photons sent, for each φ and choice. */
export type Tally = Record<string, readonly [number, number]>;
export const count = (tally: Tally, deg: number, bs2: Choice): readonly [number, number] => tally[`${deg} ${bs2}`] ?? [0, 0];

export function shoot(tally: Tally, deg: number, bs2: Choice, rand: () => number): { tally: Tally; d1: boolean } {
  const d1 = rand() < odds(deg, bs2), [k, n] = count(tally, deg, bs2);
  return { tally: { ...tally, [`${deg} ${bs2}`]: [k + (d1 ? 1 : 0), n + 1] }, d1 };
}
/** BATCH photons at one φ, a coin choosing for each. */
export function batch(tally: Tally, deg: number, rand: () => number): Tally {
  for (let i = 0; i < BATCH; i++) tally = shoot(tally, deg, rand() < 0.5 ? 'in' : 'out', rand).tally;
  return tally;
}
/** Has the reader enough photons at two phases that the closed box tells apart well? */
export function found(tally: Tally): boolean {
  const full = Array.from({ length: PHASE.max / PHASE.step + 1 }, (_, i) => i * PHASE.step)
    .filter((d) => count(tally, d, 'in')[1] >= ENOUGH && count(tally, d, 'out')[1] >= ENOUGH).map((d) => odds(d, 'in'));
  return full.length > 1 && Math.max(...full) - Math.min(...full) > 0.4;
}

export const READY = 'Send a photon. You decide about BS2 only when it is inside. Is that too late to change the odds?';
export const INSIDE = 'The photon is inside, past BS1, and no detector has clicked yet. Now choose: BS2 in, or out?';
export function counts(tally: Tally, deg: number): string {
  const [a, b] = count(tally, deg, 'in'), [c, d] = count(tally, deg, 'out');
  return `Clicks at D1, φ = ${deg}°: BS2 in, ${a} of ${b}. Out, ${c} of ${d}.`;
}
export function report(tally: Tally, deg: number, d1?: boolean): string {
  return `${d1 === undefined ? '' : `D${+d1} clicked. `}${counts(tally, deg)} ${found(tally) ? 'In: D1\'s share follows φ. Out: about half at every φ. So it was not too late.' : 'Now try other values of φ.'}`;
}
/** The longest words of each kind, for the room the lab keeps. */
export const reports = (): string[] => {
  const t: Tally = { '330 in': [8888, 8888], '330 out': [8888, 8888], '180 in': [20, 20], '180 out': [10, 20] };
  return [READY, report({}, 330, true), report(t, 330, true)];
};
