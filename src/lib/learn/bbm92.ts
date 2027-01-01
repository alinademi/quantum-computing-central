// "Build the source": the reader makes the pairs and keeps the other half of what they are made from. The source is a
// mix of the four Bell states; Alice and Bob measure Z or X. No DOM.
// Bits differ in Z for Ψ+ and Ψ−, in X for Φ− and Ψ−. With the spy holding the purification, what she can learn about
// Alice's Z bit is H(λ) − h(Q_Z) per kept pair (Scarani and others 2009, Appendix A).

export const NAMES = ['Φ+', 'Φ−', 'Ψ+', 'Ψ−'];
export const TOTAL = 8;
/** How many of the 8 pairs sit in each jar, in the order of NAMES. */
export type Jars = [number, number, number, number];
export const START_JARS: Jars = [TOTAL, 0, 0, 0];

/** Moves one pair between jar `i` (1 to 3) and the first jar; nothing happens when there is none to move. */
export function move(jars: Jars, i: number, by: 1 | -1): Jars {
  if (by === 1 ? jars[0] === 0 : jars[i] === 0) return jars;
  const next = [...jars] as Jars;
  next[i] += by;
  next[0] -= by;
  return next;
}

const entropy = (shares: number[]) => shares.reduce((h, p) => (p > 0 ? h - p * Math.log2(p) : h), 0);
/** Share of results that differ in Z and in X, and the spy's bits per kept Z pair. */
export function meters(jars: Jars): { z: number; x: number; knows: number } {
  const [, b, c, d] = jars.map((n) => n / TOTAL), z = c + d, knows = entropy(jars.map((n) => n / TOTAL)) - entropy([z, 1 - z]);
  return { z, x: b + d, knows: Math.abs(knows) < 1e-12 ? 0 : knows };
}
export const percent = (q: number): string => `${+(100 * q).toFixed(1)}%`;
export const bits = (i: number): string => (i === 0 || i === 1 ? String(i) : i.toFixed(2));

/** Goal 1: no errors in Z, and every bit known. */
export const fooled = (jars: Jars): boolean => { const m = meters(jars); return m.z === 0 && Math.abs(m.knows - 1) < 1e-12; };

export const START = 'You make the pairs, and you are the spy. Goal 1: know every bit of the Z key while Z shows no errors. Press a plus button.';

/** `done`: the reader has reached goal 1. */
export function report(jars: Jars, done: boolean): string {
  const { z, x, knows } = meters(jars);
  if (fooled(jars)) return 'Z reads the same on Φ+ and Φ−, so it shows no errors, and you know every bit. Now look at X. Goal 2: no errors in Z or X, and still know something.';
  if (!done) {
    if (jars[0] === TOTAL) return START;
    return `Errors in Z: ${percent(z)}. You know ${bits(knows)} of 1 bit. Goal 1: no errors in Z, and 1 bit.`;
  }
  if (!z && !x) return 'No errors in Z or X. Only one source does that, all Φ+, and then you know nothing. Two checks were not fooled.';
  return `Errors show in ${z && x ? 'Z and X' : z ? 'Z' : 'X'}. You know ${bits(knows)} of 1 bit. Can both be 0% while you know something?`;
}

/** Every way to fill the four jars. */
export const fillings = (): Jars[] => {
  const all: Jars[] = [];
  for (let b = 0; b <= TOTAL; b++) for (let c = 0; b + c <= TOTAL; c++) for (let d = 0; b + c + d <= TOTAL; d++) all.push([TOTAL - b - c - d, b, c, d]);
  return all;
};
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => fillings().flatMap((jars) => [report(jars, false), report(jars, true)]);
