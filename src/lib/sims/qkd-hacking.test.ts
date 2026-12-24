import test from 'node:test';
import assert from 'node:assert/strict';
import { count, unequal, mathLab, guess } from './qkd-hacking.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);

test('Given no spy, then no errors, nothing learned and all clicks', () => {
  assert.deepEqual(count('none'), { errors: 0, learned: 0, clicks: 1, zeros: 0.5 });
});

test('Given a spy who measures and sends on, then a quarter of the kept bits are wrong and she knows half', () => {
  assert.deepEqual(count('resend'), { errors: 0.25, learned: 0.5, clicks: 1, zeros: 0.5 });
});

test('Given steered detectors, then no errors, every kept bit known and half the clicks', () => {
  assert.deepEqual(count('steered'), { errors: 0, learned: 1, clicks: 0.5, zeros: 0.5 });
});

test('Given mixed time shifts, then bits stay balanced and each click tells 1 - h(1/(1+r)) bits', () => {
  for (const r of [0, 0.1, 0.5, 1]) {
    const u = unequal(r), q = 1 / (1 + r);
    const want = 1 - (r === 0 ? 0 : -q * Math.log2(q) - (1 - q) * Math.log2(1 - q));
    close(u.zeros, 0.5);
    close(u.learned, want);
    close(u.clicks, (1 + r) / 2);
    assert.equal(u.errors, 0);
  }
  close(unequal(0.1).learned, 0.5605, 1e-4);
});

test('Given the lab, then every attack shows four rows and bad values are refused', () => {
  for (const attack of ['none', 'resend', 'steered', 'unequal']) {
    const rows = runMathLab(mathLab, { ...defaults(mathLab), attack });
    assert.equal(rows.length, 4);
    assert.ok(rows.every((r) => !/NaN|Infinity|undefined/.test(r.value)));
  }
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['0%', '1', '50%', '50%']);
  assert.throws(() => mathLab.run({ attack: 'none ', weak: '10' }), InputError);
  for (const weak of ['-1', '101', 'x']) assert.throws(() => mathLab.run({ attack: 'unequal', weak }), InputError);
});

test('Given the guess, then 0% is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], '0%');
});
