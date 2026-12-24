// Certified randomness from a trapped-ion run, Liu and coauthors, arXiv 2503.20498v1. Nothing is simulated or sampled.
// TABLE is the preprint's Table II (PDF page 5): smooth min-entropy per raw bit. The ratio is the preprint's
// expression A·t/B (page 3) with its run's numbers; reading it on its own is ours, not part of the security proof.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export const powers = [1, 2, 4, 6, 8]; // attacker's computing, in Frontier supercomputers
export const TABLE: Record<string, number[]> = {
  '1e-2': [0.19, 0.16, 0.11, 0.06, 0.01],
  '1e-4': [0.15, 0.12, 0.07, 0.02, 0],
  '1e-6': [0.12, 0.09, 0.04, 0, 0],
  '1e-8': [0.10, 0.07, 0.02, 0, 0],
  '1e-10': [0.08, 0.05, 0, 0, 0],
};
export const rate = (power: number, error: string) => TABLE[error][powers.indexOf(power)];
/** Share of one circuit's exact simulation that `power` Frontiers finish in the 2.2 s limit (100.3 s for all of it). */
export const share = (power: number) => (power * 2.2) / 100.3;

const two = (v: number) => (v === 0 ? '0.00 (to two decimals)' : v.toFixed(2));

export const mathLab: MathLab = {
  controls: [
    { key: 'power', label: 'Cheater’s computing, in Frontier supercomputers', initial: '4', options: powers.map((p) => ({ value: String(p), label: String(p) })) },
    { key: 'error', label: 'Allowed chance of error', initial: '1e-6', options: [['1e-2', '1 in 100'], ['1e-4', '1 in 10,000'], ['1e-6', '1 in a million'], ['1e-8', '1 in 100 million'], ['1e-10', '1 in 10 billion']].map(([value, label]) => ({ value, label })) },
  ],
  run: (values) => {
    const power = Number(values.power), error = values.error;
    return [
      { label: 'Preprint’s table: certified entropy per raw bit', value: two(rate(power, error)) },
      { label: 'Preprint’s bit count at this setting', value: power === 4 && error === '1e-6' ? '71,313 bits of smooth min-entropy' : 'None printed' },
      { label: 'Our simple reading: share of one exact circuit simulation a cheater could do in 2.2 s', value: share(power).toFixed(3) },
    ];
  },
};

const before = rate(4, '1e-6'), after = rate(8, '1e-6');
export const guess = makeGuess({
  question: 'At an error allowance of 1 in a million, give the cheater 8 Frontier supercomputers instead of 4. What does the preprint’s table certify?',
  choices: ['About as much', 'About half as much', 'Nothing, to two decimals'],
  answer: after === 0 ? 2 : after > 0.75 * before ? 0 : 1,
  why: 'The table prints 0.00 at 8. Choose 8 for the cheater’s computing and 1 in a million for the error.',
});
