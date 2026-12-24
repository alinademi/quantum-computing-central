// The counting step of a resource estimator, by the formulas of Beverland and others (arXiv:2211.07629v1):
// logical qubits (eq. D1), logical time steps (D3), T states (D4) and the code distance (p. 31).
// A is the constant of the error formula A (p / 0.01)^((d+1)/2): 0.03 in that paper, 0.1 in another preset
// that Qualtran offers (Harrigan and others, arXiv:2409.04643v1, p. 32). Neither tool is run.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export type Program = { qubits: number; rotations: number; layers: number; tGates: number; toffolis: number; measurements: number };

/** The chemistry example of the paper, p. 33-34, as printed. */
export const CHEMISTRY: Program = { qubits: 1318, rotations: 2.06e8, layers: 2.05e8, tGates: 5.53e7, toffolis: 1.35e11, measurements: 1.37e9 };

/** Each of the three parts of the failure budget gets a third. */
export function count(p: Program, budget: number) {
  const each = p.rotations ? Math.ceil(0.53 * Math.log2(p.rotations / (budget / 3)) + 5.3) : 0;
  return {
    logical: 2 * p.qubits + Math.ceil(Math.sqrt(8 * p.qubits)) + 1,
    each,
    steps: p.measurements + p.rotations + p.tGates + each * p.layers + 3 * p.toffolis,
    tStates: each * p.rotations + 4 * p.toffolis + p.tGates,
  };
}

/** The smallest odd distance, 3 or more, at which storing every logical qubit for every step fits a third of the budget. */
export function distance(logical: number, steps: number, budget: number, error: number, a: number): number {
  let d = 3;
  while (a * (error / 0.01) ** ((d + 1) / 2) * logical * steps > budget / 3) d += 2;
  return d;
}

const MOST = 1e13;
function whole(text: string, label: string, least: number): number {
  const s = numericInput(text).replaceAll(',', '');
  const n = Number(s);
  if (!/^\d{1,14}$/.test(s) || n < least || n > MOST)
    throw new InputError(label + ': enter a whole number from ' + least + ' to ' + MOST.toLocaleString('en-US') + '.');
  return n;
}

const FIELDS: [keyof Program, string][] = [
  ['qubits', 'Qubits the method uses'], ['rotations', 'Rotations by arbitrary angles'], ['layers', 'Layers that hold those rotations'],
  ['tGates', 'T gates'], ['toffolis', 'Toffoli gates'], ['measurements', 'Measurements'],
];
const BUDGETS: Record<string, number> = { '3': 1 / 3, '100': 0.01, '1000': 0.001 };

export const mathLab: MathLab = {
  controls: [
    ...FIELDS.map(([key, label]) => ({ key, label, initial: CHEMISTRY[key].toLocaleString('en-US') })),
    { key: 'budget', label: 'Failure chance allowed for the whole run', initial: '100', options: [
      { value: '3', label: '1 in 3' }, { value: '100', label: '1 in 100' }, { value: '1000', label: '1 in 1,000' }] },
    { key: 'error', label: 'Physical error rate', initial: '0.001', options: [{ value: '0.001', label: '0.1%' }, { value: '0.0001', label: '0.01%' }] },
    { key: 'a', label: 'Constant A of the error formula', initial: '0.03', options: [
      { value: '0.03', label: '0.03, the 2022 preprint' }, { value: '0.1', label: '0.1, another preset' }] },
  ],
  run: (values) => {
    const program = Object.fromEntries(FIELDS.map(([key, label]) => [key, whole(values[key], label, key === 'qubits' ? 1 : 0)])) as Program;
    if (program.layers > program.rotations || (program.rotations > 0 && program.layers === 0))
      throw new InputError('Layers: use 0 without rotations, otherwise from 1 up to the number of rotations.');
    const budget = BUDGETS[values.budget], c = count(program, budget);
    const d = distance(c.logical, c.steps, budget, Number(values.error), Number(values.a));
    return [
      { label: 'Logical qubits, with room to move information', value: c.logical.toLocaleString('en-US') },
      { label: 'T gates for each rotation', value: c.each ? String(c.each) : 'No rotations' },
      { label: 'Logical time steps, at least', value: c.steps.toLocaleString('en-US') },
      { label: 'T states', value: c.tStates.toLocaleString('en-US') },
      { label: 'Code distance d', value: String(d) },
    ];
  },
};

// The answer is computed: the chemistry example with each constant.
const c = count(CHEMISTRY, 0.01);
const low = distance(c.logical, c.steps, 0.01, 0.001, 0.03), high = distance(c.logical, c.steps, 0.01, 0.001, 0.1);
const choices = ['It stays ' + low, 'It grows to ' + (low + 2), 'It grows to about ' + Math.round((low * 10) / 30) * 10];
export const guess = makeGuess({
  question: 'Two error formulas differ only in a constant: 0.03 or 0.1, more than three times as large. For the chemistry example at a 0.1% error rate, what happens to the code distance with the larger one?',
  choices,
  answer: high === low ? 0 : high === low + 2 ? 1 : 2,
  why: `At a 0.1% error rate, each step of 2 in the distance cuts the error 10 times. A factor of about 3 often fits in the slack of one step, and here the distance is ${high} with both. For some programs it grows by 2.`,
});
