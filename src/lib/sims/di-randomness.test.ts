import test from 'node:test';
import assert from 'node:assert/strict';
import { TSIRELSON, guessChance, certifiedBits, mathLab, guess } from './di-randomness.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);

// Two real qubits, built here: amplitudes in the order 00, 01, 10, 11.
type M = number[][];
const Z: M = [[1, 0], [0, -1]], X: M = [[0, 1], [1, 0]], I: M = [[1, 0], [0, 1]];
const spin = (angle: number): M => [[Math.cos(angle), Math.sin(angle)], [Math.sin(angle), -Math.cos(angle)]];
const kron = (a: M, b: M): M => [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => a[r >> 1][c >> 1] * b[r & 1][c & 1]));
const mean = (psi: number[], a: M, b: M): number => kron(a, b).reduce((sum, row, r) => sum + psi[r] * row.reduce((s, v, c) => s + v * psi[c], 0), 0);
const chsh = (psi: number[], a: M[], b: M[]): number =>
  mean(psi, a[0], b[0]) + mean(psi, a[0], b[1]) + mean(psi, a[1], b[0]) - mean(psi, a[1], b[1]);

test('Given the tilted pair state, then quantum devices reach the bound exactly', () => {
  for (const theta of [0, 0.1, 0.3, 0.6, Math.PI / 4]) {
    const psi = [Math.cos(theta), 0, 0, Math.sin(theta)], mu = Math.atan(Math.sin(2 * theta));
    const S = chsh(psi, [Z, X], [spin(mu), spin(-mu)]), bias = mean(psi, Z, I);
    close(S, 2 * Math.sqrt(1 + Math.sin(2 * theta) ** 2));
    close((1 + Math.abs(bias)) / 2, guessChance(S, 'quantum'), 1e-7);
  }
});

test('Given random states and settings, then no guess beats the bound', () => {
  let seed = 7, violations = 0;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 20000; i++) {
    const theta = random() * Math.PI / 4, mu = Math.atan(Math.sin(2 * theta)), wobble = () => (random() - 0.5) * 0.8;
    const raw = [Math.cos(theta) + wobble(), wobble(), wobble(), Math.sin(theta) + wobble()];
    const norm = Math.hypot(...raw), psi = raw.map((v) => v / norm);
    const a = [spin(wobble()), spin(Math.PI / 2 + wobble())], b = [spin(mu + wobble()), spin(-mu + wobble())];
    const S = chsh(psi, a, b);
    if (S <= 2) continue;
    violations++;
    assert.ok((1 + Math.abs(mean(psi, a[0], I))) / 2 <= guessChance(S, 'quantum') + 1e-9, `beaten at S = ${S}`);
  }
  assert.ok(violations > 1000, `only ${violations} violations were tried`);
});

test('Given a mixture of a maximal no-signalling box and a fixed answer, then the no-signalling bound is reached', () => {
  for (const p of [0, 0.25, 0.5, 1]) {
    // P(a,b|x,y) with outputs 0, 1: the box gives a XOR b = x AND y with equal odds; the fixed answer is 0, 0.
    const P = (a: number, b: number, x: number, y: number) => p * ((a ^ b) === (x & y) ? 0.5 : 0) + (1 - p) * (a === 0 && b === 0 ? 1 : 0);
    const both = [0, 1];
    for (const x of both) for (const a of both) close(P(a, 0, x, 0) + P(a, 1, x, 0), P(a, 0, x, 1) + P(a, 1, x, 1));
    for (const y of both) for (const b of both) close(P(0, b, 0, y) + P(1, b, 0, y), P(0, b, 1, y) + P(1, b, 1, y));
    const E = (x: number, y: number) => both.reduce((s, a) => s + both.reduce((t, b) => t + (a === b ? 1 : -1) * P(a, b, x, y), 0), 0);
    const S = E(0, 0) + E(0, 1) + E(1, 0) - E(1, 1);
    close(S, 2 + 2 * p);
    close(P(0, 0, 0, 0) + P(0, 1, 0, 0), guessChance(S, 'nosignal'));
  }
});

test('Given S of 2.5, 2 root 2, 2 and 4, then the bits follow', () => {
  close(certifiedBits(2.5, 'quantum'), 0.2676, 5e-5);
  close(certifiedBits(2.5, 'nosignal'), 0.1926, 5e-5);
  close(certifiedBits(TSIRELSON, 'quantum'), 1, 1e-7);
  close(certifiedBits(TSIRELSON, 'nosignal'), 0.3348, 5e-5);
  close(certifiedBits(4, 'nosignal'), 1);
  for (const theory of ['quantum', 'nosignal'] as const) for (const S of [0, 1.5, 2]) assert.equal(certifiedBits(S, theory), 0);
});

const text = (chshValue: string, theory: string) => runMathLab(mathLab, { score: chshValue, theory }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows the bits and what the adversary holds', () => {
  assert.deepEqual(defaults(mathLab), { score: '2.5', theory: 'quantum' });
  assert.match(text('2.5', 'quantum'), /83\.07%.*0\.2676.*classical or quantum/);
  assert.match(text('2.5', 'nosignal'), /87\.50%.*0\.1926/);
});

test('Given a value quantum theory cannot reach, a word or an unknown theory, then the lab refuses it', () => {
  for (const bad of ['2.83', '-1', '4.1', 'x', '']) assert.throws(() => text(bad, 'quantum'), InputError, bad);
  assert.throws(() => text('2.5', 'astrology'), InputError);
  assert.match(text('4', 'nosignal'), /50\.00%/);
});

test('Given the Guess, then the answer is about 0.27', () => {
  assert.equal(guess.choices[guess.answer], 'about 0.27 bits');
  assert.equal(guess.choices.length, 3);
});
