// Small two-qubit programs on the site's own state vector: ideal chances, seeded shots, and the two
// ways of writing a result. The coin choice is not a circuit of its own: it starts the qubits at 00 or 11,
// half each, so there is no entanglement.
import { apply1, basis, controlled, readoutProbs, rng, sample, H, X } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const CIRCUITS: Record<string, string> = {
  bell: 'H, then CNOT (a Bell pair)',
  h: 'H on the first qubit only',
  x: 'X on the first qubit only',
  coin: 'A coin picks 00 or 11 (no entanglement)',
};

/** Ideal chances of 00, 01, 10, 11, first qubit written on the left. */
export function chances(circuit: string, extraH: boolean): number[] {
  const finish = (s: ReturnType<typeof basis>) => readoutProbs(extraH ? apply1(apply1(s, H, 0), H, 1) : s);
  if (circuit === 'coin') {
    const zeros = finish(basis(2, 0)), ones = finish(basis(2, 3));
    return zeros.map((p, i) => (p + ones[i]) / 2);
  }
  const start = basis(2, 0);
  if (circuit === 'x') return finish(apply1(start, X, 0));
  const split = apply1(start, H, 0);
  return finish(circuit === 'bell' ? controlled(split, X, [0], 1) : split);
}

/** Seeded draws: the same run number gives the same counts again. */
export const shoot = (p: number[], shots: number, run: number): number[] => sample(p, shots, rng(run));

export const cirqKey = (i: number) => i.toString(2).padStart(2, '0');
export const qiskitKey = (i: number) => [...cirqKey(i)].reverse().join('');

const write = (values: number[], key: (i: number) => string, unit: (v: number) => string) =>
  values.map((v, i) => ({ v, at: key(i) })).filter((r) => r.v > 1e-12).sort((a, b) => a.at.localeCompare(b.at)).map((r) => unit(r.v).replace('#', r.at)).join(', ');

const SHOTS = ['10', '100', '1000'], RUNS = ['1', '2', '3'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

export const mathLab: MathLab = {
  controls: [
    { key: 'circuit', label: 'Program', initial: 'bell', options: Object.entries(CIRCUITS).map(([value, label]) => ({ value, label })) },
    { key: 'last', label: 'Before measuring', initial: 'none', options: [{ value: 'none', label: 'Nothing more' }, { value: 'h', label: 'H on each qubit' }] },
    { key: 'shots', label: 'Shots', initial: '1000', options: options(SHOTS) },
    { key: 'run', label: 'Run number', initial: '1', options: options(RUNS) },
  ],
  run: ({ circuit, last, shots, run }) => {
    if (!Object.hasOwn(CIRCUITS, circuit)) throw new InputError('Program: choose one of the listed programs.');
    if (last !== 'none' && last !== 'h') throw new InputError('Before measuring: choose nothing or H.');
    if (!SHOTS.includes(shots)) throw new InputError('Shots: choose 10, 100 or 1000.');
    if (!RUNS.includes(run)) throw new InputError('Run number: choose 1, 2 or 3.');
    const p = chances(circuit, last === 'h'), counts = shoot(p, Number(shots), Number(run));
    return [
      { label: 'Ideal chances, first qubit on the left', value: write(p, cirqKey, (v) => `# ${Math.round(100 * v)}%`) },
      { label: 'Counts, first qubit on the left (as the Cirq listing writes)', value: write(counts, cirqKey, (v) => `#: ${v}`) },
      { label: 'Counts, first qubit on the right (as Qiskit writes)', value: write(counts, qiskitKey, (v) => `#: ${v}`) },
    ];
  },
};

const coin = chances('coin', true).filter((p) => p > 1e-12).length;
export const guess = makeGuess({
  question: 'A coin picks 00 or 11 for two qubits. You then apply H to each and measure. What can show up?',
  choices: ['Only 00 and 11', 'All four results'],
  answer: coin === 4 ? 1 : 0,
  why: 'The coin pair then gives all four results, each with chance one quarter. The Bell pair after the same two H still gives only 00 and 11. Try both in the lab.',
});
