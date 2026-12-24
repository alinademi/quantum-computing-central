import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PULSES, bestResponse, guess, mathLab, response } from './dynamical-decoupling.ts';
import { defaults, runMathLab } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} is not ${b}`);
const PI = Math.PI;

// Independent of the segment sum: midpoint rule, the sign taken from how many pulses have passed.
function integral(n: number, f: (u: number) => number, steps = 100000) {
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const u = (i + 0.5) / steps;
    let passed = 0;
    for (let j = 0; j < n; j++) if (u > (j + 0.5) / n) passed++;
    sum += (passed % 2 ? -1 : 1) * f(u);
  }
  return sum / steps;
}

test('given a steady field, any number of pulses leaves no phase', () => {
  close(response(0, 0, 0), 1);
  for (const n of [1, 2, 3, 4, 5, 8, 16]) close(response(n, 0, 0), 0);
});

test('given a signal in step with the pulses, the response is 2/π, and 0 a quarter cycle late', () => {
  for (const n of [1, 2, 3, 4, 8, 16]) {
    close(response(n, n / 2, 0), 2 / PI);
    close(response(n, n / 2, PI / 2), 0);
    close(response(n, n / 2, PI), -2 / PI);
    close(response(n, n / 2, PI / 4), (2 / PI) * Math.cos(PI / 4));
  }
});

test('given an odd multiple of the matched frequency, the train still picks it up', () => {
  for (const n of [1, 2, 3, 8]) {
    close(response(n, (3 * n) / 2, 0), -2 / (3 * PI));
    close(response(n, (5 * n) / 2, 0), 2 / (5 * PI));
    close(response(n, (7 * n) / 2, 0), -2 / (7 * PI));
  }
});

test('given an even number of pulses, the sum equals the closed form (Degen and others, Eq. 66)', () => {
  for (const n of [2, 4, 8])
    for (const c of [0.3, 0.9, 1.7, 3.2, 6.4])
      for (const a of [0, 0.7, 1.9]) {
        const x = PI * c;
        close(response(n, c, a), (Math.sin(x) / x) * (1 - 1 / Math.cos(x / n)) * Math.cos(a + x));
      }
});

test('given an odd number of pulses, that closed form is not the response', () => {
  const x = PI * 0.39, eq66 = (Math.sin(x) / x) * (1 - 1 / Math.cos(x / 3)) * Math.cos(x);
  close(response(3, 0.39, 0), -eq66);
  assert.ok(Math.abs(response(3, 0.39, 0) - eq66) > 0.04);
});

test('the segment sum agrees with a direct integral, odd and even', () => {
  for (const [n, c, a] of [[0, 1.3, 0.4], [1, 0.9, 1.9], [3, 0.39, 0], [4, 2, 0], [8, 12, 0], [16, 5.5, 2.5]])
    close(response(n, c, a), integral(n, (u) => Math.cos(2 * PI * c * u + a)), 1e-4);
});

test('the best response is the size over all start phases', () => {
  for (const [n, c] of [[1, 0.9], [8, 4], [8, 7.3]]) {
    let max = 0;
    for (let k = 0; k < 3600; k++) max = Math.max(max, Math.abs(response(n, c, (k / 3600) * 2 * PI)));
    close(bestResponse(n, c), max, 1e-5);
    assert.ok(bestResponse(n, c) >= max - 1e-12);
  }
});

test('given an offset changing by at most a per window, at most a/(4n) of phase is left', () => {
  // δ(u) = sin(3u + 1) changes by at most 3 per window; a straight line reaches the bound for one pulse.
  for (const n of [1, 2, 3, 4, 8, 16]) {
    assert.ok(Math.abs(integral(n, (u) => Math.sin(3 * u + 1))) <= 3 / (4 * n) + 1e-6);
    assert.ok(Math.abs(integral(n, (u) => 2 * u)) <= 2 / (4 * n) + 1e-4);
  }
  close(Math.abs(integral(1, (u) => 2 * u)), 0.5, 1e-4);
});

test('the lab at its start: matched signal kept, steady offset gone', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value),
    ['4 cycles per window', '0.6366', '0.6366', '0.6366', '0.0000', '0.7972']);
});

test('with no pulses the steady offset stays and no frequency is matched', () => {
  const rows = runMathLab(mathLab, { ...defaults(mathLab), pulses: '0' }).map((r) => r.value);
  assert.deepEqual(rows, ['none: no pulses', '0.0000', '0.0000', '0.0000', '0.5000', '0.7397']);
});

test('every setting gives numbers in range, and bad input is refused', () => {
  for (const pulses of PULSES)
    for (const start of ['0', '45', '90', '180'])
      for (const cycles of ['0', '0.000001', '4', '64']) {
        const rows = runMathLab(mathLab, { pulses: String(pulses), start, cycles, strength: '20', offset: '-20' });
        for (const row of rows.slice(1)) assert.ok(Math.abs(Number(row.value)) <= 20, row.label + row.value);
        const p = Number(rows[5].value);
        assert.ok(p >= 0 && p <= 1);
      }
  const cases: Record<string, string>[] = [{ cycles: '65' }, { cycles: '-1' }, { strength: 'x' }, { offset: '21' }, { pulses: '3' }, { start: '10' }];
  for (const bad of cases)
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), Error);
});

test('the guess answer is the middle one, 2/π of the steady phase', () => {
  assert.equal(guess.choices[guess.answer], 'About 64%');
  close(response(8, 4, 0), 0.6366, 5e-5);
});
