// The "kernel" idea: one function with a loop writes a different circuit for each n. This is our own code,
// not CUDA-Q.
import { apply1, basis, cnot, readoutProbs, H } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** H on qubit 0, then a loop of CNOTs down the line. */
export function kernel(n: number): { gate: 'H' | 'CNOT'; on: number[] }[] {
  return [{ gate: 'H', on: [0] }, ...Array.from({ length: n - 1 }, (_, i) => ({ gate: 'CNOT' as const, on: [i, i + 1] }))];
}

export function chances(n: number): [string, number][] {
  const state = kernel(n).reduce((s, g) => (g.gate === 'H' ? apply1(s, H, g.on[0]) : cnot(s, g.on[0], g.on[1])), basis(n, 0));
  return readoutProbs(state).map((p, i): [string, number] => [i.toString(2).padStart(n, '0'), p]).filter(([, p]) => p > 1e-12);
}

const SIZES = ['2', '3', '4', '5', '6'];
export const mathLab: MathLab = {
  controls: [{ key: 'n', label: 'Number of qubits, n', initial: '3', options: SIZES.map((value) => ({ value, label: value })) }],
  run: ({ n }) => {
    if (!SIZES.includes(n)) throw new InputError('Qubits: choose 2 to 6.');
    const gates = kernel(Number(n));
    return [
      { label: 'Gates the loop wrote', value: gates.map((g) => `${g.gate} ${g.on.join(' to ')}`).join(', ') },
      { label: 'Number of gates', value: String(gates.length) },
      { label: 'Ideal results', value: chances(Number(n)).map(([bits, p]) => `${bits} ${Math.round(100 * p)}%`).join(', ') },
    ];
  },
};

const changes = kernel(6).length > kernel(3).length;
export const guess = makeGuess({
  question: 'A function applies one H and then a loop of CNOT gates, one for each next qubit. You call it with 6 qubits and not 3. What changes?',
  choices: ['The code of the function', 'The number of gates it writes', 'Nothing'],
  answer: changes ? 1 : 2,
  why: 'The code stays the same. The loop runs more times, so the circuit has more gates.',
});
