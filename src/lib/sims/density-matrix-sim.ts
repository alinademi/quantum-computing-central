// One qubit starting in |0>, hit by the bit flip channel after each of several steps.
// Two ways to get <Z>: evolve the density matrix (exact), or average random runs, each of
// which flips or does not flip at every step. Then the memory each way needs for n qubits.
import { rng } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, InputError, numericInput, type MathLab } from './math-lab.ts';

/** <Z> from the density matrix, evolved step by step: rho -> (1-p) rho + p X rho X. */
export function exactZ(p: number, steps: number): number {
  let zero = 1, one = 0; // the diagonal; the off-diagonal entries stay 0 from |0>
  for (let s = 0; s < steps; s++) [zero, one] = [(1 - p) * zero + p * one, (1 - p) * one + p * zero];
  return zero - one;
}

/** The average of Z over `runs` independent random runs. Each run returns +1 or -1. */
export function runsZ(p: number, steps: number, runs: number, seed: number): number {
  const rand = rng(seed);
  let total = 0;
  for (let r = 0; r < runs; r++) {
    let z = 1;
    for (let s = 0; s < steps; s++) if (rand() < p) z = -z;
    total += z;
  }
  return total / runs;
}

/** Standard error of that average: one run has variance 1 - <Z>^2. */
export const standardError = (p: number, steps: number, runs: number) => Math.sqrt(Math.max(0, 1 - exactZ(p, steps) ** 2) / runs);

/** Bytes at 16 per complex number: a statevector, and a full density matrix. */
export const bytes = (qubits: number) => ({ vector: 16n << BigInt(qubits), matrix: 16n << BigInt(2 * qubits) });

const UNITS = ['bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB'];
export function size(b: bigint): string {
  let i = 0;
  while (i < UNITS.length - 1 && b >= 1024n) { b /= 1024n; i++; }
  return `${b.toLocaleString('en-US')} ${UNITS[i]}`;
}

export function parseWhole(text: string, label: string, low: number, high: number): number {
  const s = numericInput(text);
  if (!/^\d{1,7}$/.test(s) || Number(s) < low || Number(s) > high) throw new InputError(`${label}: enter a whole number from ${low} to ${high}.`);
  return Number(s);
}

const show = (x: number) => x.toFixed(4);
export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Chance of a bit flip after each step (0 to 1)', initial: '0.1' },
    { key: 'steps', label: 'Noisy steps (1 to 20)', initial: '1' },
    { key: 'runs', label: 'Random runs (1 to 100000)', initial: '100' },
    { key: 'seed', label: 'Seed of the random draws', initial: '1' },
    { key: 'qubits', label: 'Qubits, for the memory count (1 to 40)', initial: '30' },
  ],
  run: (values) => {
    const p = parseBoundedDecimal(values.p, 'Flip chance', 0, 1, 12);
    const steps = parseWhole(values.steps, 'Steps', 1, 20);
    const runs = parseWhole(values.runs, 'Runs', 1, 100_000);
    const average = runsZ(p, steps, runs, parseWhole(values.seed, 'Seed', 0, 1_000_000));
    const exact = exactZ(p, steps);
    const b = bytes(parseWhole(values.qubits, 'Qubits', 1, 40));
    return [
      { label: 'Average of Z from the density matrix (exact)', value: show(exact) },
      { label: 'Average of Z over the random runs (sampled)', value: show(average) },
      { label: 'Difference', value: show(Math.abs(average - exact)) },
      { label: 'Standard error expected for this many runs', value: show(standardError(p, steps, runs)) },
      { label: 'Memory for one statevector', value: size(b.vector) },
      { label: 'Memory for one full density matrix', value: size(b.matrix) },
    ];
  },
};

const needed = [1000, 10_000, 100_000].findIndex((r) => standardError(0.1, 1, r) <= 0.006 + 1e-12);
export const guess = makeGuess({
  question: 'With a flip chance of 0.1 and one step, 100 random runs give a standard error of 0.06. How many runs bring it down to 0.006?',
  choices: ['1,000', '10,000', '100,000'],
  answer: needed,
  why: 'The error falls as one over the square root of the number of runs, so ten times less error needs a hundred times more runs.',
});
