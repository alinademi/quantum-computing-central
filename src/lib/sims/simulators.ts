// How a state-vector simulator applies a one-qubit gate: it keeps 2^n amplitudes and updates them in pairs.
// Qubit 0 is the rightmost bit. Sizes are for the list alone, at two 64-bit numbers per amplitude.
import { makeGuess } from '../guess.ts';
import { storage, formatBytes } from './classical-simulation.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type GateName = 'X' | 'H' | 'Z';

/** The pairs of places that differ only in bit k. */
export const pairs = (n: number, k: number) => Array.from({ length: 2 ** n }, (_, i) => i).filter((i) => !(i & (1 << k))).map((i) => [i, i + (1 << k)] as const);

const rules: Record<GateName, (a: number, b: number) => [number, number]> = {
  X: (a, b) => [b, a],
  H: (a, b) => [(a + b) / Math.SQRT2, (a - b) / Math.SQRT2],
  Z: (a, b) => [a, -b],
};
const words: Record<GateName, string> = {
  X: 'They swap places.',
  H: 'They become (a + b)/√2 and (a − b)/√2.',
  Z: 'The first stays and the second changes sign.',
};

/** One gate on qubit k, pair by pair, for a list of real amplitudes. */
export function apply(state: number[], k: number, gate: GateName) {
  const out = [...state];
  for (const [a, b] of pairs(Math.log2(state.length), k)) [out[a], out[b]] = rules[gate](state[a], state[b]);
  return out;
}

export const vectorBytes = storage;

const sizes = Array.from({ length: 50 }, (_, i) => String(i + 1));
const count = (x: bigint) => x.toLocaleString('en-US');

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Number of qubits', initial: '3', options: sizes.map((value) => ({ value, label: value })) },
    { key: 'target', label: 'Qubit the gate acts on', initial: '0', hint: 'A whole number from 0 up to one less than the number of qubits.' },
    { key: 'gate', label: 'Gate', initial: 'H', options: [{ value: 'H', label: 'H' }, { value: 'X', label: 'X' }, { value: 'Z', label: 'Z' }] },
  ],
  run: (values) => {
    if (!sizes.includes(values.qubits) || !(values.gate in rules)) throw new InputError('Choose from the menus.');
    const n = Number(values.qubits), text = String(values.target ?? '').trim();
    if (!/^\d{1,2}$/.test(text) || Number(text) >= n) throw new InputError(`The qubit must be a whole number from 0 to ${n - 1}.`);
    const k = Number(text), bits = (i: number) => i.toString(2).padStart(n, '0');
    return [
      { label: 'Amplitudes stored', value: count(2n ** BigInt(n)) },
      { label: 'Memory for the list, in double precision', value: formatBytes(vectorBytes(n)) },
      { label: 'Pairs one gate updates', value: count(2n ** BigInt(n - 1)) },
      { label: 'Distance between partners in the list', value: count(2n ** BigInt(k)) },
      { label: 'What happens to each pair (a, b)', value: words[values.gate as GateName] },
      { label: 'The pairs, as bit strings', value: n <= 4 ? pairs(n, k).map(([a, b]) => `${bits(a)} and ${bits(b)}`).join('\n') : 'Too many to list. Choose 4 qubits or fewer to see them.' },
    ];
  },
};

const ratio = Number(vectorBytes(50) / vectorBytes(30));

export const guess = makeGuess({
  question: '30 qubits need 16 GiB for the list. About how many times more memory do 50 qubits need, at the same precision?',
  choices: ['About 20 times', 'About 1,000 times', 'About a million times'],
  answer: ratio > 100_000 ? 2 : ratio > 100 ? 1 : 0,
  why: 'Each added qubit doubles the list, so 20 more qubits double it 20 times: 1,048,576 times as much.',
});
