import test from 'node:test';
import assert from 'node:assert/strict';
import { WAITS, K_EFF, phase, smallestChange, fallDistance, mathLab, guess } from './atom-interferometry.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Typed apart from the model: two opposite 780 nm beams give a kick of 4 pi / 780 nm,
// and g is taken as 9.81 m/s^2. Then k g T^2 at T = 0.1 s is 1,580,463 radians,
// and 10 mrad of noise is worth 6.2069e-8 m/s^2.
const close = (a: number, b: number, rel = 1e-5) => assert.ok(Math.abs(a / b - 1) < rel, `${a} is not ${b}`);

test('Given two opposite beams of 780 nm, then the kick is 1.61e7 per metre', () => {
  close(K_EFF, 1.611073e7);
});

test('Given a wait of 0.1 s, then gravity gives about 1.58 million radians', () => {
  close(phase(0.1), 1580463);
});

test('Given twice the wait, then the phase is four times larger', () => {
  for (const T of WAITS) close(phase(2 * T) / phase(T), 4, 1e-12);
});

test('Given no acceleration, then the phase is zero', () => {
  for (const T of WAITS) assert.equal(phase(T, 0), 0);
});

// The proof on the page: the laser phase k z(t) at 0, T and 2T, combined as 1, -2, 1.
test('Given any start point and speed, then the three laser phases leave only k a T^2', () => {
  for (const [z0, v, a, T] of [[0, 0, 9.81, 0.1], [2, -3, 9.81, 0.5], [-1, 7, 0.5, 0.2], [5, 1, 0, 0.3]]) {
    const z = (t: number) => z0 + v * t + (a * t * t) / 2;
    const sum = z(0) - 2 * z(T) + z(2 * T);
    assert.ok(Math.abs(sum - a * T * T) < 1e-12, String([z0, v, a, T]));
    close(phase(T, a) || 1, K_EFF * sum || 1, 1e-9);
  }
});

test('Given phase noise, then the change in g of one shot is noise over k T^2', () => {
  close(smallestChange(0.01, 0.1), 6.2069e-8, 1e-4);
  for (const T of WAITS) for (const noise of [0.001, 0.01, 0.1]) close(phase(T, smallestChange(noise, T)), noise, 1e-12);
});

test('Given a wait T, then an atom dropped from rest falls g (2T)^2 / 2 before the last pulse', () => {
  close(fallDistance(0.1), 0.1962, 1e-12);
  close(fallDistance(0.5), 4.905, 1e-12);
});

const text = (waitT: string, noise: string) => runMathLab(mathLab, { wait: waitT, noise }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows the size of the phase and the labelled change in g', () => {
  assert.deepEqual(defaults(mathLab), { wait: '0.1', noise: '0.01' });
  const all = text('0.1', '0.01');
  assert.match(all, /Size of the phase/);
  assert.match(all, /1,580,000 radians/);
  assert.match(all, /noise ÷ \(k T²\), one shot, full contrast/);
  assert.match(all, /6\.21 × 10⁻⁸ m\/s²/);
  assert.match(all, /19\.6 cm/);
});

test('Given any setting, then no result is negative and the lab says the sign depends on the convention', () => {
  for (const waitT of WAITS.map(String))
    for (const noise of ['0.001', '0.01', '0.1']) {
      const rows = runMathLab(mathLab, { wait: waitT, noise });
      for (const row of rows.slice(0, -1)) assert.doesNotMatch(row.value, /(^|\s)[−-]\d/, row.value);
      assert.match(rows.at(-1)!.value, /sign/);
      assert.match(rows.at(-1)!.value, /rotation/i);
    }
});

test('Given a setting that is not listed, then the lab refuses it', () => {
  for (const waitT of ['', '0', '1', '-0.1', '__proto__'])
    assert.throws(() => runMathLab(mathLab, { wait: waitT, noise: '0.01' }), InputError, waitT);
  assert.throws(() => runMathLab(mathLab, { wait: '0.1', noise: '0' }), InputError);
});

test('Given the Guess, then the answer is four times', () => {
  assert.equal(guess.choices[guess.answer], '4 times');
  assert.equal(guess.choices.length, 3);
});
