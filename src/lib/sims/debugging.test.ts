import test from 'node:test';
import assert from 'node:assert/strict';
import { forbidden, caught, passes, mathLab, guess, type Bug } from './debugging.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, a + ' is not ' + b);

// Worked by hand: chance per shot of a forbidden outcome in the Z counts, the X counts and after the inverse.
const TABLE: Record<Bug, [number, number, number]> = {
  none: [0, 0, 0], 'no-h': [0, 1 / 2, 1 / 2], 'no-cnot': [1 / 2, 1 / 2, 3 / 4],
  'extra-z': [0, 1, 1], 'extra-x': [1, 0, 1], reversed: [0, 0, 0],
};

test('Given each bug, then the per-shot chances are the ones worked by hand', () => {
  for (const [bug, [z, x, inverse]] of Object.entries(TABLE)) {
    const q = forbidden(bug as Bug);
    close(q.z, z);
    close(q.x, x);
    close(q.inverse, inverse);
  }
});

test('Given N shots, then the miss chance is (1 - q) to the power N', () => {
  close(caught('no-cnot', 'z', 5), 1 - 1 / 32);
  close(caught('no-cnot', 'zx', 5), 1 - 1 / 1024);
  close(caught('no-cnot', 'inverse', 5), 1 - 1 / 1024);
  assert.equal(caught('extra-z', 'z', 100), 0);
  assert.equal(caught('none', 'zx', 100), 0);
});

// The share test by listing every 20-shot record, counted as whole numbers over 4^20.
function exactPass(ones: number): number {
  let total = 0n, choose = 1n;
  for (let k = 0n; k <= 20n; k++) {
    if (k >= 6n && k <= 14n) total += choose * BigInt(ones) ** k * BigInt(4 - ones) ** (20n - k);
    choose = (choose * (20n - k)) / (k + 1n);
  }
  return Number(total) / 4 ** 20;
}

test('Given 20 shots, then the false alarm and the miss are the exact ones', () => {
  close(passes(0.5, 20), exactPass(2));
  close(passes(0.75, 20), exactPass(3));
  assert.equal((1 - passes(0.5, 20)).toFixed(4), '0.0414');
  assert.equal(passes(0.75, 20).toFixed(3), '0.383');
});

test('Given 100 shots, then the false alarm stays under 5%', () => {
  assert.ok(1 - passes(0.5, 100) < 0.05);
});

test('Given 20 separate checks, each with a 5% false alarm, then one alarm or more has chance 64%', () => {
  assert.equal((1 - 0.95 ** 20).toFixed(2), '0.64');
});

test('Given every setting, then the lab answers, and unknown settings are refused', () => {
  const lists = mathLab.controls.map((control) => control.options!.map((o) => o.value));
  for (const bug of lists[0]) for (const check of lists[1]) for (const shots of lists[2])
    assert.equal(runMathLab(mathLab, { ...defaults(mathLab), bug, check, shots }).length, 3);
  for (const chance of lists[3]) for (const coin of lists[4])
    assert.equal(runMathLab(mathLab, { ...defaults(mathLab), chance, coin }).length, 3);
  for (const bad of [{ bug: 'other' }, { check: '' }, { shots: '3' }, { chance: '1' }, { coin: '50' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the lab opens, then it shows a bug other than the one in the guess', () => {
  assert.notEqual(defaults(mathLab).bug, 'extra-z');
  assert.equal(guess.choices[guess.answer], 'Zero');
});
