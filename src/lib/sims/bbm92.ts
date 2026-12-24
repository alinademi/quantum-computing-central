// What each kind of source gives in a BBM92 run: error rates in Z and X, and the best Bell score of its state.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

// z and x are the chances that the two results differ. t lists the two largest correlations, for the Bell score.
const TABLE: Record<string, { label: string; z: number; x: number; t: [number, number]; knows: string }> = {
  ideal: { label: 'The ideal pair', z: 0, x: 0, t: [1, 1], knows: 'Nothing' },
  noisy: { label: 'A pair with 10% white noise', z: 0.05, x: 0.05, t: [0.9, 0.9], knows: 'Not fixed by the source. The error rates limit it' },
  mix: { label: '00 or 11, chosen at random', z: 0, x: 0.5, t: [1, 0], knows: 'Every Z bit, if the spy made the choice' },
  spy: { label: "A spy measures Bob's qubit in Z or X", z: 0.25, x: 0.25, t: [0.5, 0.5], knows: 'Some: her best guess of a kept bit is right 75% of the time' },
  cards: { label: 'Untrusted boxes that print bits fixed in advance', z: 0, x: 0, t: [1, 0], knows: 'Every bit, in both bases' },
};
export const SOURCES = Object.entries(TABLE).map(([value, row]) => ({ value, label: row.label }));

export const errorRates = (source: string): { z: number; x: number } => ({ z: TABLE[source].z, x: TABLE[source].x });
/** 2 sqrt(t1^2 + t2^2) for a two-qubit state (Horodecki criterion). */
export const bestChsh = (source: string): number => 2 * Math.hypot(...TABLE[source].t);

const entropy = (q: number): number => (q <= 0 || q >= 1 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
/** Long-key bits per kept Z pair, for trusted qubit measurements. */
export const formulaKey = (z: number, x: number): number => Math.max(0, 1 - entropy(z) - entropy(x));

export const mathLab: MathLab = {
  controls: [{ key: 'source', label: 'What the source and boxes do', initial: 'ideal', options: SOURCES }],
  run: ({ source }) => {
    if (!Object.hasOwn(TABLE, source)) throw new InputError('Choose a listed source.');
    const { z, x, knows } = TABLE[source], percent = (q: number) => (100 * q).toFixed(1) + '%';
    return [
      { label: 'Results that differ, Z basis', value: percent(z) },
      { label: 'Results that differ, X basis', value: percent(x) },
      { label: 'Largest Bell score S possible', value: bestChsh(source).toFixed(3) },
      { label: 'Key formula, per kept Z pair', value: source === 'cards' ? 'Does not apply: the boxes are not trusted qubit measurements' : formulaKey(z, x).toFixed(3) + ' bit' },
      { label: 'What the spy knows', value: knows },
      { label: 'What this leaves out', value: 'Lost and extra photons, finite statistics, error correction, privacy amplification and authentication.' },
    ];
  },
};

const answer = errorRates('mix').x;
export const guess = makeGuess({
  question: 'A source sends both qubits as 0 or both as 1, at random. In the X basis, how often do the two results differ?',
  choices: ['0%', '25%', '50%'],
  answer: [0, 0.25, 0.5].indexOf(answer),
  why: 'Each qubit is 0 or 1, so in the X basis each result is a coin flip of its own. Pick that source in the lab.',
});
