// Wiesner's money: each qubit of a note is |0⟩, |1⟩, |+⟩ or |−⟩ with equal chance, and only the bank has the list.
// The bank checks a qubit by projecting it on the listed state. All amplitudes here are real, and nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const R = Math.SQRT1_2;
export const NOTE_STATES = [[1, 0], [0, 1], [R, R], [R, -R]];

const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const mean = (f: (state: number[]) => number) => NOTE_STATES.reduce((s, state) => s + f(state), 0) / NOTE_STATES.length;

/** Measure in the basis turned by this angle from 0/1, then make two copies of the result. */
export function measureCopy(degrees: number) {
  const t = (degrees * Math.PI) / 180, basis = [[Math.cos(t), Math.sin(t)], [-Math.sin(t), Math.cos(t)]];
  const passes = (copies: number) => mean((state) => basis.reduce((s, result) => s + dot(state, result) ** 2 * dot(state, result) ** (2 * copies), 0));
  return { both: passes(2), one: passes(1) };
}

/** Molina, Vidick and Watrous's best copier for one note and no bank: two 4 x 2 Kraus matrices, one qubit in, two out. */
export const COPIER = [
  [[3, 0], [0, 1], [0, 1], [1, 0]],
  [[0, 1], [1, 0], [1, 0], [0, 3]],
].map((K) => K.map((row) => row.map((x) => x / Math.sqrt(12))));

export function optimalCopy() {
  // Amplitude index 2·first + second. A copy passes when it is projected on the listed state.
  const chance = (which: 'both' | 'first' | 'second') => mean((state) => {
    const other = [[1, 0], [0, 1]];
    const checks = which === 'both' ? [state.flatMap((x) => state.map((y) => x * y))]
      : other.map((o) => (which === 'first' ? state.flatMap((x) => o.map((y) => x * y)) : o.flatMap((x) => state.map((y) => x * y))));
    return COPIER.reduce((sum, K) => {
      const out = K.map((row) => dot(row, state));
      return sum + checks.reduce((s, check) => s + dot(check, out) ** 2, 0);
    }, 0);
  });
  return { both: chance('both'), first: chance('first'), second: chance('second') };
}

const flip = ([a, b]: number[]) => [b, a];

/** Lutomirski's attack on a bank that hands the note back even when it fails: one check per qubit. */
export function learnByReturns(note: number[]) {
  let checks = 0;
  const found = note.map((index) => {
    const state = NOTE_STATES[index];
    const changed = flip(state);
    checks += 1;
    const passed = Math.abs(dot(state, changed)) > 0.5;
    // Passed: the qubit is + or −, and comes back as listed. Failed: it is 0 or 1; flip it back.
    const back = passed ? state : flip(changed);
    const basis = passed ? [2, 3] : [0, 1];
    return basis.find((i) => Math.abs(dot(NOTE_STATES[i], back)) > 0.5)!;
  });
  return { note: found, checks };
}

/**
 * One run of Nagaj and others' probe on one qubit: N times, turn the probe by π/(2N), apply ±X to the money qubit
 * if the probe is 1, and hand the note to the bank. survive: every check passed. flipped: the probe then reads 1.
 */
export function probeRun(state: number[], sign: number, N: number) {
  const c = Math.cos(Math.PI / (2 * N)), s = Math.sin(Math.PI / (2 * N));
  let idle = 1, active = 0; // amplitude of the listed money state with the probe at 0 and at 1
  const effect = dot(state, flip(state)) * sign; // ⟨ψ|±X|ψ⟩
  for (let i = 0; i < N; i++) {
    // After the controlled flip, the check keeps only the part of ±Xψ that lies along ψ.
    [idle, active] = [c * idle - s * active, effect * (s * idle + c * active)];
  }
  const survive = idle ** 2 + active ** 2;
  return { survive, flipped: active ** 2 / survive };
}

/** Both runs on every qubit (2Nn checks), averaged over the four states a qubit can be in. */
export const strictSurvive = (n: number, N: number) => mean((state) => probeRun(state, 1, N).survive * probeRun(state, -1, N).survive) ** n;

const attacks = [
  { value: 'measure0', label: 'Measure in the 0/1 basis, send two copies' },
  { value: 'measure22', label: 'Measure halfway (22.5°), send two copies' },
  { value: 'measure45', label: 'Measure in the +/− basis, send two copies' },
  { value: 'copier', label: 'Best copying machine, without asking the bank' },
  { value: 'returns', label: 'Ask a bank that hands every note back' },
  { value: 'strict', label: 'Ask a strict bank that keeps failed notes (probe)' },
];
const sizes = ['1', '4', '10', '20', '100'], steps = ['10', '100', '1000'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const raised = (n: number) => String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');
function chance(p: number) {
  if (p > 1 - 1e-12) return '100%';
  if (p >= 1e-5) return (100 * p >= 1 ? (100 * p).toFixed(1) : (100 * p).toPrecision(2)) + '%';
  const power = Math.floor(Math.log10(1 / p));
  return `about 1 in ${(1 / p / 10 ** power).toFixed(1)} × 10${raised(power)}`;
}

function result(attack: string, n: number, N: number) {
  if (attack === 'returns') return { both: 1, one: 1, checks: n };
  // A strict bank: the forger ends with the whole list, so with perfect copies, or with nothing.
  if (attack === 'strict') return { both: strictSurvive(n, N), one: strictSurvive(n, N), checks: 2 * N * n };
  if (attack === 'copier') return { both: optimalCopy().both ** n, one: optimalCopy().first ** n, checks: 0 };
  const { both, one } = measureCopy(attack === 'measure45' ? 45 : attack === 'measure22' ? 22.5 : 0);
  return { both: both ** n, one: one ** n, checks: 0 };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'attack', label: 'What the forger does', initial: 'measure0', options: attacks },
    { key: 'qubits', label: 'Qubits in the note', initial: '1', options: options(sizes) },
    { key: 'steps', label: 'Probe steps N (used by the strict bank only)', initial: '100', options: options(steps) },
  ],
  run: (values) => {
    if (!attacks.some((a) => a.value === values.attack) || !sizes.includes(values.qubits) || !steps.includes(values.steps)) throw new InputError('Choose from the menus.');
    const r = result(values.attack, Number(values.qubits), Number(values.steps));
    return [
      { label: 'Chance the forger ends with two notes that both pass', value: chance(r.both) },
      { label: 'Chance that one chosen note of the two passes', value: chance(r.one) },
      { label: 'Times the forger hands a note to the bank', value: r.checks.toLocaleString('en-US') },
    ];
  },
};

const choices = ['1 in 4', '1 in 2', '5 in 8', '3 in 4'];

export const guess = makeGuess({
  question: 'A forger measures every qubit in the 0/1 basis and makes two notes from the results. Per qubit, how often do both pass?',
  choices,
  answer: [1 / 4, 1 / 2, 5 / 8, 3 / 4].findIndex((p) => Math.abs(p - measureCopy(0).both) < 1e-9),
  why: 'Half of the qubits were set in the 0/1 basis, and both copies pass. The other half give each copy a coin flip, so both pass 1 time in 4. The average is 5 in 8.',
});
