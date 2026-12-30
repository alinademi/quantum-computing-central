// E91 on the singlet: Alice measures at 0°, 45° or 90°, Bob at 45°, 90° or 135° (spin directions in the X-Z plane).
// Our model of trouble: white noise v at the source, then a spy who, on a share f of pairs, measures Bob's qubit
// along one direction and sends the result on. Exact 4 x 4 state matrices (all real); nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const ALICE = [0, 45, 90], BOB = [45, 90, 135];

type Matrix = number[][];
const mul = (a: Matrix, b: Matrix) => a.map((row) => b[0].map((_, j) => row.reduce((s, x, k) => s + x * b[k][j], 0)));
const kron = (a: Matrix, b: Matrix) => a.flatMap((p) => b.map((q) => p.flatMap((x) => q.map((y) => x * y))));
const trace = (a: Matrix) => a.reduce((s, row, i) => s + row[i], 0);
const identity = [[1, 0], [0, 1]];

/** Projector on result +1 or −1 of cos θ Z + sin θ X. */
function projector(degrees: number, result: number): Matrix {
  const t = (degrees * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
  return [[(1 + result * c) / 2, (result * s) / 2], [(result * s) / 2, (1 - result * c) / 2]];
}

export type Setup = { noise?: number; spied?: number; angle?: number };

/** The two-qubit state that reaches Alice and Bob, averaged over spied and unspied pairs. */
function state({ noise = 1, spied = 0, angle = 0 }: Setup): Matrix {
  const psi = [0, 1, -1, 0];
  const rho = psi.map((x, i) => psi.map((y, j) => (noise * x * y) / 2 + (i === j ? (1 - noise) / 4 : 0)));
  const kept = [1, -1].map((r) => kron(identity, projector(angle, r))).map((P) => mul(mul(P, rho), P));
  return rho.map((row, i) => row.map((x, j) => (1 - spied) * x + spied * (kept[0][i][j] + kept[1][i][j])));
}

/** Chance that Alice (at a) gets r and Bob (at b) gets s. */
const joint = (rho: Matrix, a: number, r: number, b: number, s: number) => trace(mul(rho, kron(projector(a, r), projector(b, s))));
const results = [1, -1];

/** E(a, b): the average of Alice's result times Bob's, with results +1 and −1. */
export function correlation(a: number, b: number, setup: Setup = {}) {
  const rho = state(setup);
  return results.reduce((sum, r) => sum + results.reduce((t, s) => t + r * s * joint(rho, a, r, b, s), 0), 0);
}

export const TEST_PAIRS = [[0, 45, 1], [0, 135, -1], [90, 45, 1], [90, 135, 1]];
export const KEY_PAIRS = [[45, 45], [90, 90]];

export const pairKind = (a: number, b: number): 'key' | 'test' | 'unused' =>
  a === b ? 'key' : TEST_PAIRS.some(([x, y]) => x === a && y === b) ? 'test' : 'unused';

export const chsh = (setup: Setup = {}) => TEST_PAIRS.reduce((sum, [a, b, sign]) => sum + sign * correlation(a, b, setup), 0);

/** Share of key pairs whose bits differ after Bob flips his: both gave the same result. */
export function keyError(setup: Setup = {}) {
  const rho = state(setup);
  return KEY_PAIRS.reduce((sum, [a, b]) => sum + joint(rho, a, 1, b, 1) + joint(rho, a, -1, b, -1), 0) / KEY_PAIRS.length;
}

/** Her best chance to name Alice's key bit, once the settings are public: her result where she measured, else a coin. */
export function spyGuess({ noise = 1, spied = 0, angle = 0 }: Setup = {}) {
  const rho = state({ noise, spied: 1, angle });
  // Her result is what Bob's qubit now carries along her direction.
  const measured = KEY_PAIRS.reduce((sum, [a]) =>
    sum + results.reduce((t, s) => t + Math.max(joint(rho, a, 1, angle, s), joint(rho, a, -1, angle, s)), 0), 0) / KEY_PAIRS.length;
  return spied * measured + (1 - spied) / 2;
}

const noises = ['1', '0.95', '0.9', '0.8', '0.7', '0.5'], shares = ['0', '0.25', '0.5', '0.75', '1'], directions = ['0', '22.5', '45', '67.5', '90'];
const options = (values: string[], label: (value: string) => string) => values.map((value) => ({ value, label: label(value) }));
const percent = (x: number) => (100 * Math.abs(x)).toFixed(1) + '%'; // a probability: abs only drops a rounding -0
const signed = (x: number) => (Math.abs(x) < 5e-4 ? '0' : x.toFixed(3).replace('-', '−'));
const count = (kind: string) => ALICE.flatMap((a) => BOB.map((b) => pairKind(a, b))).filter((k) => k === kind).length;

export const mathLab: MathLab = {
  controls: [
    { key: 'noise', label: 'Source quality v (1 is a clean singlet)', initial: '1', options: options(noises, (v) => v) },
    { key: 'spied', label: 'Share of pairs the spy measures', initial: '0', options: options(shares, (v) => 100 * Number(v) + '%') },
    { key: 'angle', label: 'Direction the spy measures along', initial: '0', options: options(directions, (v) => v + '°') },
  ],
  run: (values) => {
    if (!noises.includes(values.noise) || !shares.includes(values.spied) || !directions.includes(values.angle)) throw new InputError('Choose from the menus.');
    const setup = { noise: Number(values.noise), spied: Number(values.spied), angle: Number(values.angle) };
    const S = chsh(setup);
    return [
      { label: 'The four test correlations', value: TEST_PAIRS.map(([a, b]) => `Alice ${a}°, Bob ${b}°: ${signed(correlation(a, b, setup))}`).join('\n') },
      { label: 'S, from those four (first − second + third + fourth)', value: signed(S) },
      { label: 'Is |S| above 2?', value: Math.abs(S) > 2 + 1e-9 ? 'Yes' : 'No' },
      { label: 'Key pairs where the bits differ (after Bob flips his)', value: percent(keyError(setup)) },
      { label: 'Spy’s chance to guess a key bit (50% is a coin flip)', value: percent(spyGuess(setup)) },
      { label: 'Where the setting pairs go', value: `Key: ${count('key')} of 9\nTest: ${count('test')} of 9\nNot used: ${count('unused')} of 9` },
    ];
  },
};

const half = Math.abs(chsh({ spied: 0.5 }));
const choices = [`Yes, about ${half.toFixed(2)}`, 'No, exactly 2', 'No, about 1.41'];

export const guess = makeGuess({
  question: 'A spy measures one particle in half of all pairs and sends the result on. Is |S| still above 2?',
  choices,
  answer: half > 2 + 1e-9 ? 0 : half < 2 - 1e-9 ? 2 : 1,
  why: 'Untouched pairs alone give 2.83 and spied pairs alone give 1.41. Half of each gives 2.12. So passing 2 does not mean that nobody listened.',
});
