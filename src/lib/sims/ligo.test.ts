import test from 'node:test';
import assert from 'node:assert/strict';
import { noise, mathLab, guess } from './ligo.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-9) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${got} is not ${want}`);

// Independent of the formulas: the covariance of the two incoming light quadratures (vacuum is the
// identity), a squeezed axis at angle theta, and the readout b2 = a2 - K a1. The signal enters b2 with
// power 2K, in units of the standard quantum limit.
function fromMatrix(K: number, db: number, theta: number): number {
  const quiet = 10 ** (-db / 10), loud = 1 / quiet;
  const axis = [Math.cos(theta), Math.sin(theta)], other = [-axis[1], axis[0]];
  const V = [0, 1].map((i) => [0, 1].map((j) => quiet * axis[i] * axis[j] + loud * other[i] * other[j]));
  const u = [-K, 1];
  const variance = u.reduce((s, a, i) => s + u.reduce((t, b, j) => t + a * V[i][j] * b, 0), 0);
  return Math.sqrt(variance / (2 * K));
}

test('Given phase squeezing at all frequencies, then the formula matches the quadrature calculation', () => {
  for (const K of [0.1, 0.5, 1, 3, 10]) for (const db of [0, 3, 6, 10]) near(noise(K, db, false), fromMatrix(K, db, Math.PI / 2));
});

test('Given a turned angle, then the noise is the smallest any angle gives', () => {
  for (const K of [0.1, 1, 10]) for (const db of [6, 10]) {
    let best = Infinity;
    for (let k = 0; k < 200000; k++) best = Math.min(best, fromMatrix(K, db, (k * Math.PI) / 200000));
    near(noise(K, db, true), best, 1e-4);
    assert.ok(noise(K, db, true) <= best * (1 + 1e-9) + 1e-9);
  }
});

test('Given no squeezing, then the limit is touched only where K is 1', () => {
  near(noise(1, 0, false), 1);
  for (const K of [0.01, 0.5, 2, 100]) assert.ok(noise(K, 0, false) > 1);
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -1, NaN, Infinity]) assert.throws(() => noise(bad, 6, true), InputError);
  for (const bad of [-1, NaN, Infinity]) assert.throws(() => noise(1, bad, true), InputError);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { K: '0.1', db: '6', angle: 'fixed' });
  // sqrt((0.1 + 10)/2) = 2.247; with 6 dB: sqrt((2.512 + 0.398)/2) = 1.206; turned: 2.247 * 10^-0.3 = 1.126.
  for (const part of ['2.25', '1.21', 'quieter']) assert.ok(text({}).includes(part), part);
  // K = 10, fixed: sqrt((0.0251 + 39.81)/2) = 4.46. Turned: 1.13.
  for (const part of ['2.25', '4.46', 'louder']) assert.ok(text({ K: '10' }).includes(part), part);
  assert.ok(text({ K: '10', angle: 'turned' }).includes('1.13'));
  assert.ok(text({ K: '1', db: '0' }).includes('No change'));
  for (const bad of [{ K: '2' }, { db: '3' }, { angle: 'other' }] as Record<string, string>[]) assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number or words', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const K of values('K')) for (const db of values('db')) for (const angle of values('angle'))
    for (const row of runMathLab(mathLab, { K, db, angle })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given fixed squeezing where the mirror push dominates, then the noise about doubles', () => {
  near(noise(10, 6, false) / noise(10, 0, false), 1.98, 0.01);
  assert.equal(guess.choices[guess.answer], 'It about doubles');
});
