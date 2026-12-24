// How a benchmark turns a machine's output into a score: the classical (Hellinger) fidelity, and the
// QED-C version with the score of pure noise taken out. Four qubits, 16 results. The noise here is a
// plain mix with the uniform output; no suite's full procedure and no real noise is modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const uniform = Array<number>(16).fill(1 / 16);
/** Ideal answer: k of the 16 results, equally likely. */
const flat = (k: number) => Array.from({ length: 16 }, (_, i) => (i < k ? 1 / k : 0));

/** Classical fidelity of two output distributions: the square of the sum of the square roots. */
export const plainScore = (ideal: number[], out: number[]) => ideal.reduce((sum, p, i) => sum + Math.sqrt(p * out[i]), 0) ** 2;

/** QED-C: subtract the score of the uniform output, rescale, stop at 0. No value if the ideal answer is uniform. */
export function normalizedScore(ideal: number[], out: number[]): number | null {
  const floor = plainScore(ideal, uniform);
  return 1 - floor < 1e-12 ? null : Math.max(0, (plainScore(ideal, out) - floor) / (1 - floor));
}

/** The ideal output with a share of pure noise mixed in. */
export const mixed = (ideal: number[], noise: number) => ideal.map((p, i) => (1 - noise) * p + noise * uniform[i]);

const show = (x: number) => String(Number(x.toPrecision(4)));
const IDEALS = [['1', '1 result (1 of 16)'], ['2', '2 results, as for a GHZ state'], ['8', '8 results (half)'], ['16', 'All 16 results']] as const;
const NOISE = ['0', '0.25', '0.5', '0.75', '1'];

export const mathLab: MathLab = {
  controls: [
    { key: 'ideal', label: 'The ideal answer spreads evenly over', initial: '8', options: IDEALS.map(([value, label]) => ({ value, label })) },
    { key: 'noise', label: 'Share of pure noise in the output', initial: '1', options: NOISE.map((value) => ({ value, label: `${100 * Number(value)}%` })) },
  ],
  run: ({ ideal, noise }) => {
    if (!IDEALS.some(([v]) => v === ideal) || !NOISE.includes(noise)) throw new InputError('Choose from the menus.');
    const want = flat(Number(ideal)), out = mixed(want, Number(noise)), corrected = normalizedScore(want, out);
    return [
      { label: 'Plain score (classical fidelity)', value: show(plainScore(want, out)) },
      { label: 'Plain score of pure noise', value: show(plainScore(want, uniform)) },
      { label: 'Score with noise taken out, as in QED-C', value: corrected === null ? 'not defined' : show(corrected) },
      { label: 'Share of the ideal answer you left in', value: `${100 * (1 - Number(noise))}%` },
    ];
  },
};

const CHOICES = ['0', '0.0625', '0.5'];

export const guess = makeGuess({
  question: 'A circuit should give 8 of the 16 results, each equally often. The machine is broken and gives all 16 equally often: pure noise. What is its plain score (classical fidelity), where 1 is perfect?',
  choices: CHOICES,
  answer: CHOICES.indexOf(show(plainScore(flat(8), uniform))),
  why: 'Noise still lands on the right results half of the time. The lab starts at this setting: read the first and third rows.',
});
