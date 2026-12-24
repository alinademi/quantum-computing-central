// The surface-code resource model of Beverland and others (arXiv:2211.07629v1), for the gate-based qubits of its
// Table II. Distance, data qubits and run time are worked out here from its formulas. The totals with T factories
// are the published ones of Table IV: factories are not modelled.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

type Task = { name: string; logical: number; steps: number; tStates: number; budget: number; budgetText: string };
export const TASKS = {
  factoring: { name: 'Factoring RSA-2048', logical: 25481, steps: 1.2e10, tStates: 1.5e10, budget: 1 / 3, budgetText: '1 in 3' },
  chemistry: { name: 'Chemistry', logical: 2740, steps: 4.1e11, tStates: 5.4e11, budget: 0.01, budgetText: '1 in 100' },
  spin: { name: 'Spin simulation', logical: 230, steps: 1.5e5, tStates: 2.4e6, budget: 0.001, budgetText: '1 in 1,000' },
  fewer: { name: 'Spin, fewer factories', logical: 230, steps: 1.5e6, tStates: 2.4e6, budget: 0.001, budgetText: '1 in 1,000' },
} satisfies Record<string, Task>;
type Name = keyof typeof TASKS;

// Table II: 50 ns gates with 100 ns measurement, or 100 µs for both. One logical step takes (4 gates + 2 measurements) x d.
const CLOCKS = { fast: { gate: 50e-9, measure: 100e-9 }, slow: { gate: 100e-6, measure: 100e-6 } };
type Clock = keyof typeof CLOCKS;

// Table IV, as printed: all physical qubits, share used by T factories, run time.
const PUBLISHED: Record<Name, Record<string, Record<Clock, [string, string, string]>>> = {
  factoring: {
    '0.001': { fast: ['37 million', '1.3', '1.5 days'], slow: ['37 million', '0.6', '6.2 years'] },
    '0.0001': { fast: ['8.7 million', '1.1', '18 hours'], slow: ['8.6 million', '0.8', '3.0 years'] },
  },
  chemistry: {
    '0.001': { fast: ['6.9 million', '14', '2.0 months'], slow: ['6.4 million', '6.9', '260 years'] },
    '0.0001': { fast: ['1.9 million', '15', '1.0 month'], slow: ['1.6 million', '5.9', '130 years'] },
  },
  spin: {
    '0.001': { fast: ['8.2 million', '98', '1.1 seconds'], slow: ['3.0 million', '95', '29 minutes'] },
    '0.0001': { fast: ['0.68 million', '95', '0.56 seconds'], slow: ['0.68 million', '95', '14 minutes'] },
  },
  fewer: {
    '0.001': { fast: ['0.94 million', '78', '13 seconds'], slow: ['0.46 million', '56', '5.3 hours'] },
    '0.0001': { fast: ['0.11 million', '50', '6.7 seconds'], slow: ['0.11 million', '50', '2.8 hours'] },
  },
};

/** The smallest odd distance whose failure chance per logical qubit and step, 0.03 (p/0.01)^((d+1)/2), fits the budget.
 * The model gives one third of the whole run's failure budget to logical errors. */
export function distance(task: Task, p: number): number {
  const allowed = task.budget / 3 / (task.logical * task.steps);
  let d = 3;
  while (0.03 * (p / 0.01) ** ((d + 1) / 2) > allowed) d += 2;
  return d;
}

export function bill(name: Name, error: string, clock: Clock) {
  const task = TASKS[name], d = distance(task, Number(error)), { gate, measure } = CLOCKS[clock];
  return { d, patch: 2 * d * d, dataQubits: 2 * d * d * task.logical, seconds: task.steps * (4 * gate + 2 * measure) * d };
}

/** T states from the counts of a program, by appendix D of the paper: each rotation takes
 * ceil(0.53 log2(rotations / (budget / 3)) + 5.3) T gates and each Toffoli four. */
export function formulaTStates(rotations: number, toffolis: number, tGates: number, budget: number): number {
  return Math.ceil(0.53 * Math.log2(rotations / (budget / 3)) + 5.3) * rotations + 4 * toffolis + tGates;
}
// Table IV prints 2.4 million for the spin simulation. The counts on p. 33 (30,100 rotations) do not give that.
const SPIN_T = formulaTStates(30100, 0, 0, 0.001);

export function duration(seconds: number): string {
  const [size, unit] = seconds < 60 ? [1, 'seconds'] : seconds < 3600 ? [60, 'minutes'] : seconds < 86400 ? [3600, 'hours']
    : seconds < 31557600 ? [86400, 'days'] : [31557600, 'years'];
  return Number((seconds / size).toPrecision(2)).toLocaleString('en-US') + ' ' + unit;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'task', label: 'Task', initial: 'factoring', options: (Object.keys(TASKS) as Name[]).map((value) => ({ value, label: TASKS[value].name })) },
    { key: 'error', label: 'Physical error rate', initial: '0.001', options: [{ value: '0.001', label: '0.1%' }, { value: '0.0001', label: '0.01%' }] },
    { key: 'clock', label: 'Gate speed', initial: 'fast', options: [{ value: 'fast', label: '50 ns gates' }, { value: 'slow', label: '100 µs gates' }] },
  ],
  run: ({ task: name, error, clock }) => {
    const task = TASKS[name as Name], b = bill(name as Name, error, clock as Clock);
    const [total, share, time] = PUBLISHED[name as Name][error][clock as Clock];
    return [
      { label: 'Logical qubits', value: task.logical.toLocaleString('en-US') },
      { label: 'Logical time steps', value: task.steps.toLocaleString('en-US') },
      { label: 'T states, one for each T gate', value: task.tStates.toLocaleString('en-US') },
      ...(name === 'spin' || name === 'fewer' ? [{ label: 'About this T count', value: 'Copied from the paper. Its own formula gives '
        + SPIN_T.toLocaleString('en-US') + ' from the counts it prints. The published totals below fit the printed count. '
        + 'Which is right is not known.' }] : []),
      { label: 'Failure chance allowed for the whole run', value: task.budgetText },
      { label: 'Code distance d', value: String(b.d) },
      { label: 'Physical qubits for each logical qubit (2d²)', value: b.patch.toLocaleString('en-US') },
      { label: 'Data qubits, factories not counted (worked out here)', value: b.dataQubits.toLocaleString('en-US') },
      { label: 'Run time (worked out here)', value: duration(b.seconds) },
      { label: 'Published in the paper, factories included', value: total + ' physical qubits, ' + share + '% of them for T factories, run time ' + time },
    ];
  },
};

// The answer is computed from the model: patch size for factoring against the small spin simulation.
const ratio = Math.round(bill('factoring', '0.001', 'fast').patch / bill('spin', '0.001', 'fast').patch);
const choices = ['About ' + ratio + ' times', 'About 1,000 times', 'About 10 million times'];
export const guess = makeGuess({
  question: 'In this model, factoring takes about 10 million times more logical work (logical qubits times steps) than the small spin simulation, both at a 0.1% error rate. About how many times more physical qubits does each logical qubit need?',
  choices,
  answer: choices.indexOf('About ' + ratio + ' times'),
  why: 'At a 0.1% error rate, each step of 2 in the distance cuts errors 10 times, so the patch only has to grow a little. Pick factoring, then the spin simulation: 1,458 physical qubits against 722. The two runs also allow different failure chances, 1 in 3 and 1 in 1,000.',
});
