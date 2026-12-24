// A dated factoring claim: what its size formula gives, beside what was run and what a reply found.
// Yan and others, arXiv:2212.12372v1, p. 5; Khattar and Yosri, arXiv:2307.09651v2, p. 1.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const SIZES = [128, 256, 512, 1024, 2048] as const;
export const FACTORED = 261980999226229n; // the largest number in the 2022 paper's run
export const RUN_BITS = FACTORED.toString(2).length;

export function formulaQubits(bits: number): number {
  if (!SIZES.includes(bits as (typeof SIZES)[number])) throw new InputError('Choose a size from the paper’s table.');
  return Math.round((2 * bits) / Math.log2(bits));
}

export const mathLab: MathLab = {
  controls: [
    { key: 'n', label: 'Size of the number to factor', initial: '2048', options: SIZES.map((n) => ({ value: String(n), label: `${n} bits` })) },
  ],
  run: (values) => {
    const n = Number(values.n);
    return [
      { label: 'Qubits the 2022 paper’s formula gives', value: String(formulaQubits(n)) },
      { label: 'Largest case in which that paper used its chip', value: `${RUN_BITS} bits, 10 qubits, for one relation of many` },
      { label: 'Times as many bits as that case', value: (n / RUN_BITS).toFixed(1) },
      { label: 'What the 2023 reply found when it ran the method', value: 'It worked up to 70 bits and failed from 80' },
    ];
  },
};

const choices = ['48 bits', '372 bits', '2048 bits'];
export const guess = makeGuess({
  question: 'In that experiment, the chip helped with one step for a number of what size?',
  choices,
  answer: choices.indexOf(`${RUN_BITS} bits`),
  why: 'In that experiment it was 48 bits. A 10-qubit chip was used to get one number relation; the others were computed. Trying divisors one by one, at most about 17 million of them, would also find the factors.',
});
