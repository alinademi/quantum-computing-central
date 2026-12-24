// Three ways to test a two-qubit Bell program with one bug in it, and the exact chance that each test notices.
// Ideal qubits and independent shots. The amplitudes here are all real.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

export type Bug = 'none' | 'no-h' | 'no-cnot' | 'extra-z' | 'extra-x' | 'reversed';
export type Check = 'z' | 'zx' | 'inverse';

// Amplitudes of 00, 01, 10, 11. The first digit is the first qubit.
type State = number[];
const R = Math.SQRT1_2;
const h = (s: State, q: 0 | 1): State => s.map((_, i) => {
  const bit = q === 0 ? 2 : 1;
  return R * (s[i & ~bit] + (i & bit ? -1 : 1) * s[i | bit]);
});
const cnot = (s: State): State => [s[0], s[1], s[3], s[2]];
const chances = (s: State) => s.map((a) => a * a);

export function run(bug: Bug): State {
  let s: State = [1, 0, 0, 0];
  if (bug !== 'no-h') s = h(s, 0);
  if (bug !== 'no-cnot') s = cnot(s);
  if (bug === 'extra-z') s = [s[0], s[1], -s[2], -s[3]];
  if (bug === 'extra-x') s = [s[1], s[0], s[3], s[2]];
  return s;
}

/** Per shot, the chance of an outcome the test forbids: in the Z counts, the X counts, and after the inverse. */
export function forbidden(bug: Bug) {
  const s = run(bug);
  const unequal = (p: number[]) => bug === 'reversed' ? p[2] + p[1] : p[1] + p[2];
  return {
    z: unequal(chances(s)),
    x: unequal(chances(h(h(s, 0), 1))),
    inverse: 1 - chances(h(cnot(s), 0))[0],
  };
}

const clean = (x: number) => (Math.abs(x) < 1e-12 ? 0 : Math.abs(1 - x) < 1e-12 ? 1 : x);

/** Chance that a test with this many shots (in each basis it uses) sees at least one forbidden outcome. */
export function caught(bug: Bug, check: Check, shots: number): number {
  const q = forbidden(bug);
  if (check === 'inverse') return 1 - (1 - clean(q.inverse)) ** shots;
  return 1 - (1 - clean(q.z)) ** shots * (check === 'zx' ? (1 - clean(q.x)) ** shots : 1);
}

/** The share test for one coin-like qubit: pass when the count of ones is in the band. */
export const BANDS: Record<number, [number, number]> = { 20: [6, 14], 100: [40, 60] };

export function passes(chance: number, shots: number): number {
  const [low, high] = BANDS[shots];
  let total = 0, choose = 1;
  for (let k = 0; k <= shots; k++) {
    if (k >= low && k <= high) total += choose * chance ** k * (1 - chance) ** (shots - k);
    choose = (choose * (shots - k)) / (k + 1);
  }
  return total;
}

const BUGS: { value: Bug; label: string }[] = [
  { value: 'no-cnot', label: 'The CNOT is missing' },
  { value: 'no-h', label: 'The H is missing' },
  { value: 'extra-z', label: 'An extra Z: plus became minus' },
  { value: 'extra-x', label: 'An extra X on the second qubit' },
  { value: 'reversed', label: 'The two result digits are read in reverse' },
  { value: 'none', label: 'No bug' },
];
const CHECKS = [
  { value: 'z', label: 'Only 00 or 11 may appear' },
  { value: 'zx', label: 'The same, and again after an H on both qubits' },
  { value: 'inverse', label: 'Undo the correct circuit: only 00 may appear' },
];
const SHOTS = ['1', '2', '5', '10', '20', '100'], TRUE = ['0.5', '0.6', '0.75'], COIN = ['20', '100'];

const percent = (x: number) => x < 1e-12 ? '0%' : x > 1 - 1e-12 ? '100%' : x > 0.9995 ? 'more than 99.9%' : (100 * x).toFixed(1) + '%';

function parse({ bug, check, shots, chance, coin }: MathValues) {
  if (!(BUGS.some((b) => b.value === bug) && CHECKS.some((c) => c.value === check) && SHOTS.includes(shots) && TRUE.includes(chance) && COIN.includes(coin)))
    throw new InputError('Choose one of the listed settings.');
  return { bug: bug as Bug, check: check as Check, shots: Number(shots), chance: Number(chance), coin: Number(coin) };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'bug', label: 'Bell program: the bug', initial: 'no-cnot', options: BUGS },
    { key: 'check', label: 'Bell program: the test', initial: 'z', options: CHECKS },
    { key: 'shots', label: 'Shots (in each of the two runs, for the second test)', initial: '5', options: SHOTS.map((v) => ({ value: v, label: v })) },
    { key: 'chance', label: 'Share test: the true chance of a 1', initial: '0.5', options: TRUE.map((v) => ({ value: v, label: v })) },
    { key: 'coin', label: 'Share test: shots', initial: '20', options: COIN.map((v) => ({ value: v, label: v + ', pass from ' + BANDS[Number(v)].join(' to ') + ' ones' })) },
  ],
  run: (values) => {
    const { bug, check, shots, chance, coin } = parse(values);
    const pass = passes(chance, coin);
    return [
      { label: 'Chance that the Bell test fails', value: percent(caught(bug, check, shots)) },
      { label: 'On a noisy device', value: 'A correct program can fail this test too. There, set a share of allowed failures with a stated false alarm rate.' },
      { label: chance === 0.5 ? 'Share test: false alarm (a fair qubit fails)' : 'Share test: miss (this wrong qubit passes)', value: percent(chance === 0.5 ? 1 - pass : pass) },
    ];
  },
};

export const guess = makeGuess({
  question: 'A bug turns the plus of a Bell pair into a minus. You run 1,000 shots, read both qubits and allow only 00 or 11. What is the chance that the test catches the bug?',
  choices: ['Almost certain', 'About half', 'Zero'],
  answer: caught('extra-z', 'z', 1000) < 1e-9 ? 2 : caught('extra-z', 'z', 1000) < 0.9 ? 1 : 0,
  why: 'The minus sign changes no chance in these counts. It shows after an H on both qubits.',
});
