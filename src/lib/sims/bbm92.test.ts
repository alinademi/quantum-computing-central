import test from 'node:test';
import assert from 'node:assert/strict';
import { SOURCES, errorRates, bestChsh, formulaKey, mathLab, guess } from './bbm92.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
const r = Math.SQRT1_2;
// Two qubits as four amplitudes, order 00, 01, 10, 11. A mixture is a list of [chance, amplitudes].
type State = [number, number[]][];
const pair = [r, 0, 0, r];
const hadamardBoth = (v: number[]) => [0, 1, 2, 3].map((o) => [0, 1, 2, 3].reduce((s, i) => s + v[i] * 0.5 * (-1) ** (((o >> 1) & (i >> 1)) + (o & i & 1)), 0));
const differ = (state: State, basis: 'Z' | 'X') =>
  state.reduce((sum, [p, v]) => { const w = basis === 'Z' ? v : hadamardBoth(v); return sum + p * (w[1] ** 2 + w[2] ** 2); }, 0);
const ket = (b: number, basis: 'Z' | 'X') => (basis === 'Z' ? [1 - b, b] : [r, b ? -r : r]);
const both = (a: number[], b: number[]) => [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]];
// A spy measures Bob's half of the ideal pair in a random basis. Alice's half is left in the matching state.
const spied: State = (['Z', 'X'] as const).flatMap((basis) => [0, 1].map((o): [number, number[]] => [0.25, both(ket(o, basis), ket(o, basis))]));
const noisy: State = [[0.9, pair], ...[0, 1, 2, 3].map((i): [number, number[]] => [0.025, [0, 1, 2, 3].map((j) => (i === j ? 1 : 0))])];
const states: Record<string, State> = { ideal: [[1, pair]], noisy, mix: [[0.5, [1, 0, 0, 0]], [0.5, [0, 0, 0, 1]]], spy: spied };

test('Given each qubit source, then the error rates match the state vectors', () => {
  for (const [name, state] of Object.entries(states)) {
    close(errorRates(name).z, differ(state, 'Z'));
    close(errorRates(name).x, differ(state, 'X'));
  }
});

test('Given a source of 00 or 11, then the errors are all in the X basis', () => {
  close(errorRates('mix').z, 0);
  close(errorRates('mix').x, 0.5);
});

test('Given each qubit source, then the best Bell score is what a search over settings finds', () => {
  const mean = (state: State, a: number, b: number) => {
    const spin = (t: number) => [[Math.cos(t), Math.sin(t)], [Math.sin(t), -Math.cos(t)]], A = spin(a), B = spin(b);
    return state.reduce((sum, [p, v]) => sum + p * v.reduce((s, x, i) => s + x * v.reduce((u, y, j) => u + A[i >> 1][j >> 1] * B[i & 1][j & 1] * y, 0), 0), 0);
  };
  const angles = [...Array(16).keys()].map((k) => (k * Math.PI) / 8);
  for (const [name, state] of Object.entries(states)) {
    let best = 0;
    // For fixed settings of Alice, each of Bob's settings is chosen on its own.
    for (const a0 of angles) for (const a1 of angles) {
      const value = (sign: number) => Math.max(...angles.map((b) => mean(state, a0, b) + sign * mean(state, a1, b)));
      best = Math.max(best, value(1) + value(-1));
    }
    close(bestChsh(name), best, 1e-9);
  }
});

test('Given bits fixed in advance, then the score cannot pass 2 and there are no errors', () => {
  let most = 0;
  for (let k = 0; k < 16; k++) {
    const [a0, a1, b0, b1] = [0, 1, 2, 3].map((i) => ((k >> i) & 1 ? -1 : 1));
    most = Math.max(most, Math.abs(a0 * b0 + a0 * b1 + a1 * b0 - a1 * b1));
  }
  assert.equal(most, 2);
  close(bestChsh('cards'), 2);
  assert.deepEqual(errorRates('cards'), { z: 0, x: 0 });
});

test('Given error rates, then the long-key formula gives 1 - h(z) - h(x), never below zero', () => {
  close(formulaKey(0, 0), 1);
  close(formulaKey(0.05, 0.05), 0.4272, 5e-5);
  close(formulaKey(0.25, 0.25), 0);
  close(formulaKey(0, 0.5), 0);
});

const text = (source: string) => runMathLab(mathLab, { source }).map((row) => row.label + ': ' + row.value).join(' | ');

test('Given the start setting, then the ideal pair shows no errors and a full key', () => {
  assert.deepEqual(defaults(mathLab), { source: 'ideal' });
  assert.match(text('ideal'), /0\.0%.*0\.0%.*2\.828.*1\.000 bit/);
});

test('Given the boxes with fixed bits, then the lab says the formula does not apply', () => {
  assert.match(text('cards'), /0\.0%.*0\.0%.*2\.000.*Does not apply.*every bit/i);
});

test('Given each listed source, then the lab runs, and any other is refused', () => {
  for (const source of SOURCES) assert.ok(text(source.value).length > 100, source.value);
  assert.throws(() => text('other'), InputError);
});

test('Given the Guess, then a source of 00 or 11 gives 50% errors in X', () => {
  assert.equal(guess.choices[guess.answer], '50%');
  assert.equal(guess.choices.length, 3);
});
