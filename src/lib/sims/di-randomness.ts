// The best chance of guessing one output of an untrusted two-box pair, from its CHSH value S.
// One round, S known exactly. No statistics and no extraction.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export type Theory = 'quantum' | 'nosignal';
export const TSIRELSON = 2 * Math.SQRT2;

export function guessChance(S: number, theory: Theory): number {
  if (S <= 2) return 1;
  return theory === 'quantum' ? 0.5 + 0.5 * Math.sqrt(Math.max(0, 2 - (S * S) / 4)) : 1.5 - S / 4;
}
/** Min-entropy of the output, in bits. */
export const certifiedBits = (S: number, theory: Theory): number => Math.abs(Math.log2(guessChance(S, theory)));

export const mathLab: MathLab = {
  controls: [
    { key: 'score', label: 'CHSH value S', initial: '2.5', hint: 'From 0 to 4. Quantum theory stops at about 2.828.' },
    { key: 'theory', label: 'What the boxes and the adversary obey', initial: 'quantum', options: [
      { value: 'quantum', label: 'Quantum theory' }, { value: 'nosignal', label: 'Only no signalling' }] },
  ],
  run: ({ score, theory }) => {
    if (theory !== 'quantum' && theory !== 'nosignal') throw new InputError('Choose a listed theory.');
    const S = parseBoundedDecimal(score, 'S', 0, 4, 8);
    if (theory === 'quantum' && S > TSIRELSON) throw new InputError('Quantum theory allows at most 2 times the square root of 2, about 2.828.');
    return [
      { label: 'Best chance to guess the output', value: (100 * guessChance(S, theory)).toFixed(2) + '%' },
      { label: 'Certified bits in one round', value: certifiedBits(S, theory).toFixed(4) },
      { label: 'Side information allowed', value: theory === 'quantum' ? 'Yes: classical or quantum' : 'Yes: any that cannot be used to signal' },
      { label: 'What this leaves out', value: 'Estimating S from many rounds, finite statistics, the extractor and any real experiment.' },
    ];
  },
};

const bits = certifiedBits(2.5, 'quantum'), guesses = [1, 0.27, 0];
export const guess = makeGuess({
  question: 'Two boxes reach S = 2.5. Under quantum theory, about how many certified bits does one round give?',
  choices: ['about 1 bit', 'about 0.27 bits', '0 bits'],
  answer: guesses.map((g) => Math.abs(bits - g)).reduce((best, d, i, all) => (d < all[best] ? i : best), 0),
  why: 'An adversary can still guess the output about 83% of the time, so it is worth much less than a fair coin. Set the lab to 2.5.',
});
