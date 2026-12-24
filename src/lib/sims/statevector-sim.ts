// Gate fusion on a 3-qubit list: the same final list, a different number of trips and multiplications.
// Multiplications are complex ones with dense gate blocks: 2^n x 2^k for a k-qubit block on n qubits.
import { makeGuess } from '../guess.ts';
import { H, T, basis, matMul, type State } from '../quantum.ts';
import { apply, complex, cx, op, runOps, type Op } from './gate-lab.ts';
import { InputError, type MathLab } from './math-lab.ts';

const N = 3; // qubits; wire 2 is the rightmost bit
export const SETS = {
  one: { label: 'H, T, H, all on one qubit', ops: [op('H', H, 2), op('T', T, 2), op('H', H, 2)] },
  three: { label: 'H on each of three qubits', ops: [op('H', H, 0), op('H', H, 1), op('H', H, 2)] },
  ghz: { label: 'H, then CNOT, then CNOT', ops: [op('H', H, 0), cx(0, 1), cx(1, 2)] },
};
export type SetName = keyof typeof SETS;

/** All the gates multiplied into one block on the qubits they touch: one qubit, or all three. */
export function fuse(ops: Op[]): Op {
  const wires = [...new Set(ops.flatMap((o) => o.wires))];
  if (wires.length === 1) return op('fused', ops.reduce((m, o) => matMul(o.matrix, m), ops[0].matrix.map((r, i) => r.map((_, j) => ({ re: +(i === j), im: 0 })))), wires[0]);
  const columns = Array.from({ length: 2 ** N }, (_, j) => runOps(basis(N, j), ops));
  return op('fused', columns.map((_, i) => columns.map((col) => col[i])), 0, 1, 2);
}
export const multiplications = (ops: Op[]): number => ops.reduce((sum, o) => sum + 2 ** N * 2 ** o.wires.length, 0);
export const final = (ops: Op[]): State => ops.reduce(apply, basis(N, 0));

const list = (s: State) => s.map((a, i) => ({ a, i })).filter(({ a }) => Math.hypot(a.re, a.im) > 1e-12)
  .map(({ a, i }) => `${i.toString(2).padStart(N, '0')}: ${complex(a)}`).join('\n');

export const mathLab: MathLab = {
  controls: [{ key: 'set', label: 'Gates, on 3 qubits starting at 000', initial: 'three', options: Object.entries(SETS).map(([value, s]) => ({ value, label: s.label })) }],
  run: (values) => {
    if (!Object.hasOwn(SETS, values.set)) throw new InputError('Gates: choose one of the listed sets.');
    const ops = SETS[values.set as SetName].ops, block = fuse(ops);
    const apart = final(ops), together = final([block]);
    const same = apart.every((a, i) => Math.hypot(a.re - together[i].re, a.im - together[i].im) < 1e-12);
    return [
      { label: 'Trips through the list, one gate at a time', value: String(ops.length) },
      { label: 'Complex multiplications, one gate at a time', value: String(multiplications(ops)) },
      { label: 'Size of the fused block', value: `${2 ** block.wires.length} by ${2 ** block.wires.length}` },
      { label: 'Trips through the list, fused', value: '1' },
      { label: 'Complex multiplications, fused', value: String(multiplications([block])) },
      { label: 'Same final list both ways', value: same ? 'yes' : 'no' },
      { label: 'Amplitudes that are not zero', value: list(together) },
    ];
  },
};

const before = multiplications(SETS.three.ops), after = multiplications([fuse(SETS.three.ops)]);
export const guess = makeGuess({
  question: 'Three H gates on three different qubits are multiplied into one 8 by 8 block, and every block is treated as dense. What happens to the number of complex multiplications?',
  choices: ['It goes down', 'It stays the same', 'It goes up'],
  answer: after < before ? 0 : after === before ? 1 : 2,
  why: `One gate at a time takes ${before} complex multiplications in 3 trips. The 8 by 8 block takes ${after} in 1 trip. Fewer trips is not the same as less arithmetic.`,
});
