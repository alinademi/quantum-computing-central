// A phase gadget, exp(-i θ/2 Z⊗...⊗Z), written as CNOTs, one Rz on qubit 0 and the same CNOTs backwards.
// Our own circuits, not the output of tket. Any pair of qubits may interact. No noise, routing or gate times.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Shape = 'chain' | 'tree';
export type Gate = { kind: 'cx'; control: number; target: number } | { kind: 'rz' };

/** The CNOTs that leave the parity of all n bits on qubit 0. */
function collect(n: number, shape: Shape): Gate[] {
  if (shape === 'chain') return Array.from({ length: n - 1 }, (_, i) => ({ kind: 'cx', control: n - 1 - i, target: n - 2 - i }));
  const gates: Gate[] = [];
  for (let step = 1; step < n; step *= 2) {
    for (let target = 0; target + step < n; target += 2 * step) gates.push({ kind: 'cx', control: target + step, target });
  }
  return gates;
}

export const circuit = (n: number, shape: Shape): Gate[] => [...collect(n, shape), { kind: 'rz' }, ...collect(n, shape).reverse()];

/** Put each gate in the first layer where all its qubits are free. */
export function layers(gates: Gate[]) {
  const free: Record<number, number> = {}, out: Gate[][] = [];
  for (const gate of gates) {
    const wires = gate.kind === 'cx' ? [gate.control, gate.target] : [0];
    const at = Math.max(...wires.map((w) => free[w] ?? 0));
    (out[at] ??= []).push(gate);
    for (const w of wires) free[w] = at + 1;
  }
  return out;
}

export const depth = (gates: Gate[]) => layers(gates).length;

/** The largest gap between the circuit and exp(-i θ/2 Z...Z), over every basis input. */
function gap(n: number, gates: Gate[], angle: number) {
  let worst = 0;
  for (let input = 0; input < 2 ** n; input++) {
    // CNOTs move a basis state to a basis state and Rz only turns its phase, so one state and one phase are enough.
    let state = input, phase = 0;
    for (const gate of gates) {
      if (gate.kind === 'rz') phase += state & 1 ? angle / 2 : -angle / 2;
      else if (state & (1 << gate.control)) state ^= 1 << gate.target;
    }
    let parity = 0;
    for (let bits = input; bits; bits >>= 1) parity ^= bits & 1;
    const want = parity ? angle / 2 : -angle / 2;
    worst = Math.max(worst, state === input ? Math.hypot(Math.cos(phase) - Math.cos(want), Math.sin(phase) - Math.sin(want)) : Math.SQRT2);
  }
  return worst;
}

const sizes = ['2', '3', '4', '5', '6', '7', '8'];
const angles = [
  { value: 'small', label: '0.3 radians', radians: 0.3 },
  { value: 'quarter', label: 'π/4', radians: Math.PI / 4 },
  { value: 'half', label: 'π/2', radians: Math.PI / 2 },
  { value: 'pi', label: 'π', radians: Math.PI },
];
const name = (gate: Gate) => (gate.kind === 'rz' ? 'Rz on qubit 0' : `CNOT ${gate.control}→${gate.target}`);

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Number of qubits', initial: '4', options: sizes.map((value) => ({ value, label: value })) },
    { key: 'shape', label: 'How the CNOTs are arranged', initial: 'chain', options: [{ value: 'chain', label: 'Chain' }, { value: 'tree', label: 'Balanced tree' }] },
    { key: 'angle', label: 'Rotation angle θ', initial: 'quarter', options: angles.map(({ value, label }) => ({ value, label })) },
  ],
  run: (values) => {
    const angle = angles.find((a) => a.value === values.angle);
    if (!sizes.includes(values.qubits) || !['chain', 'tree'].includes(values.shape) || !angle) throw new InputError('Choose from the menus.');
    const n = Number(values.qubits), gates = circuit(n, values.shape as Shape), cnots = gates.filter((g) => g.kind === 'cx');
    const difference = gap(n, gates, angle.radians);
    return [
      { label: 'Layers, in time order (control→target)', value: layers(gates).map((layer, i) => `${i + 1}: ${layer.map(name).join(', ')}`).join('\n') },
      { label: 'CNOT gates', value: String(cnots.length) },
      { label: 'CNOT depth (layers of CNOTs only)', value: String(depth(cnots)) },
      { label: 'Layers counting the Rz too', value: String(depth(gates)) },
      { label: `Largest difference from the exact rotation, over all ${2 ** n} basis inputs`, value: difference < 1e-12 ? 'None: they agree to 12 decimal places' : difference.toExponential(2) },
    ];
  },
};

const eight = depth(circuit(8, 'tree').filter((g) => g.kind === 'cx'));
const choices = ['6', '7', '14'];

export const guess = makeGuess({
  question: 'For 8 qubits, the chain of CNOTs has depth 14, counting only layers of CNOTs. What is the depth of the balanced tree?',
  choices,
  answer: choices.indexOf(String(eight)),
  why: 'The tree halves the number of qubits still holding a part of the answer in each layer: 8, 4, 2, 1. That is 3 layers to collect and 3 to undo.',
});
