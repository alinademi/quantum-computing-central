// "Pack two bits into one qubit": four messages 00, 01, 10, 11, each a state on one circle of the Bloch sphere. No DOM.
// The receiver reads along one axis for the first bit (top gives 0) and along another for the second (right gives 0).
// For a state turned by a from the top, P(top) = (1 + cos a)/2 and P(right) = (1 + sin a)/2.

export const MESSAGES = ['00', '01', '10', '11'] as const;
/** Each state turns in steps of 15 degrees, so the best placing (45, 315, 135, 225) is on the dial. */
export const STEP = 15;
/** All four at the top: nothing is sent yet. */
export const START = [0, 0, 0, 0] as const;
/** The best with one plain bit, and the best any placing on the circle reaches: cos² 22.5°. */
export const PLAIN = 0.75, BEST = (2 + Math.SQRT2) / 4;

const cos = (deg: number) => Math.cos((deg * Math.PI) / 180), sin = (deg: number) => Math.sin((deg * Math.PI) / 180);
/** Chance that the reading for one bit is right, message m in the state turned by `a` degrees. */
export const chance = (m: number, question: 0 | 1, a: number): number => {
  const bit = question === 0 ? m >> 1 : m & 1;
  return (1 + (bit ? -1 : 1) * (question === 0 ? cos(a) : sin(a))) / 2;
};

/** Over the 4 equally likely messages and the 2 questions: the mean chance to be right, and the weakest case. */
export function stats(angles: readonly number[]): { one: number; worst: number } {
  const all = angles.flatMap((a, m) => [chance(m, 0, a), chance(m, 1, a)]);
  return { one: all.reduce((s, p) => s + p, 0) / all.length, worst: Math.min(...all) };
}

/** One decimal; two where that would read as exactly 75% and is not. */
export const show = (p: number): string => {
  const short = +(p * 100).toFixed(1);
  return `${short === 75 && Math.abs(p - PLAIN) > 1e-9 ? +(p * 100).toFixed(2) : short}%`;
};

export function words({ one, worst }: { one: number; worst: number }): string {
  const verdict = one > BEST - 1e-9 ? 'That beats a plain bit, and nothing here does better. Still not two bits: reading one changes the qubit.'
    : one > PLAIN + 1e-9 ? 'That beats a plain bit (75%). Can you go higher?'
      : one > PLAIN - 1e-9 ? 'That only matches one plain bit. Can a qubit do better?'
        : 'A plain bit can get 75%. Pick a message, turn its state.';
  return `Right ${show(one)} of the time on average, ${show(worst)} at the weakest. ${verdict}`;
}
export const report = (angles: readonly number[]): string => words(stats(angles));
/** One report of each kind with the widest numbers, for the room the lab keeps. */
export const reports = (): string[] => [0.625, PLAIN, 0.8125, BEST].map((one) => words({ one, worst: 0.375 }));
