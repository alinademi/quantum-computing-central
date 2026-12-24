import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { G0, OMEGA_S, accelError, gyroError, mathLab, guess } from './inertial-navigation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** Step the tilt equations directly (RK4): x' = v, v' = b + g·tilt, tilt' = gyro − v/R. Independent of the closed forms. */
function stepped(b: number, gyro: number, t: number): number {
  const R = G0 / OMEGA_S ** 2, n = 20000, h = t / n;
  const f = ([, v, p]: number[]) => [v, b + G0 * p, gyro - v / R];
  let s = [0, 0, 0];
  const add = (k: number[], c: number) => s.map((y, i) => y + c * k[i]);
  for (let i = 0; i < n; i++) {
    const k1 = f(s), k2 = f(add(k1, h / 2)), k3 = f(add(k2, h / 2)), k4 = f(add(k3, h));
    s = s.map((y, j) => y + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  return s[0];
}

test('Given constant biases, then the closed forms equal the stepped equations', () => {
  for (const t of [60, 600, 3600, 21600]) {
    const b = 7.7e-6 * G0, w = 1e-9;
    assert.ok(Math.abs(accelError(b, t) - stepped(b, 0, t)) < 1e-6 * (1 + accelError(b, t)), `a ${t}`);
    assert.ok(Math.abs(gyroError(w, t) - stepped(0, w, t)) < 1e-6 * (1 + gyroError(w, t)), `g ${t}`);
  }
});

test('Given 7.7 millionths of g, then 13 m at 10 minutes, at most 98 m, period 84.4 minutes', () => {
  const b = 7.7e-6 * G0;
  assert.equal(accelError(b, 600).toFixed(0), '13');
  assert.equal((2 * b / OMEGA_S ** 2).toFixed(0), '98');
  assert.equal(((2 * Math.PI) / OMEGA_S / 60).toFixed(1), '84.4');
  assert.equal(((b * 600 ** 2) / 2).toFixed(0), '14');
});

test('Given short times, then the error goes as t² and t³', () => {
  assert.ok(Math.abs(accelError(1, 10) - 50) < 0.01);
  assert.ok(Math.abs(gyroError(1, 10) - (G0 * 1000) / 6) < 0.1);
  assert.equal(guess.choices[guess.answer], '4 times as large');
});

test('the lab: the start, every setting, and bad input', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, '13.0 m');
  const [times, accels, gyros] = mathLab.controls.map((c) => c.options!.map((o) => o.value));
  for (const minutes of times) for (const accel of accels) for (const gyro of gyros) {
    const rows = runMathLab(mathLab, { minutes, accel, gyro });
    assert.ok(rows.every((r) => r.value && !/NaN|Infinity|undefined/.test(r.value)), JSON.stringify(rows));
  }
  assert.throws(() => runMathLab(mathLab, { minutes: '-1', accel: '0', gyro: '0' }), InputError);
});

test('Given the page, then statements are marked and the static test is not a navigation test', () => {
  const page = readFileSync(new URL('../../content/stops/inertial-navigation.mdx', import.meta.url), 'utf8');
  for (const text of ['standing still in a laboratory', 'so it is not a navigation test', 'Government statement, 13 May 2024', 'Company statement, 11 March 2025',
    'a constant sensor bias and nothing else wrong', 'This is not inertial sensing', 'it is not a result without GPS', 'not a full list or a ranking']) assert.ok(page.includes(text), text);
  assert.equal(page.match(/No measured position error given/g)?.length, 3);
  assert.doesNotMatch(page, /tens of (metres|meters)|replaces? GPS|first flight|Anthropic/i);
});
