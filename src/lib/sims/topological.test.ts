import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEVICES, WAITS, guess, mathLab, noFlip, percent, sameValue } from './topological.ts';
import { defaults, runMathLab } from './math-lab.ts';

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} is not ${b}`);

test('the times are the ones in the two preprints', () => {
  assert.deepEqual([DEVICES.al.z, DEVICES.al.x, DEVICES.pb.z, DEVICES.pb.x], [0.0124, 0.0000145, 22, null]);
});

test('a wait of one mean time: no flip about 37%, starting value read about 57%', () => {
  close(noFlip(22, 22), Math.exp(-1));
  close(sameValue(22, 22), (1 + Math.exp(-2)) / 2);
});

test('the formulas match a sum over the number of flips', () => {
  // Poisson flips with mean t/tau: none is the first term, an even number is every other term.
  for (const m of [0.01, 0.5, 1, 3]) {
    let term = Math.exp(-m), even = 0;
    for (let k = 0; k < 60; k++) {
      if (k % 2 === 0) even += term;
      term *= m / (k + 1);
    }
    close(noFlip(m, 1), Math.exp(-m));
    close(sameValue(m, 1), even);
  }
});

test('no wait changes nothing, and a very long wait leaves a coin toss', () => {
  assert.equal(noFlip(0, 1), 1);
  assert.equal(sameValue(0, 1), 1);
  close(sameValue(1000, 1), 0.5);
  assert.equal(noFlip(1000, 1), 0);
});

test('the lab at its start: Z mostly untouched after 1 ms, X certainly flipped', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['92.3%', '92.6%', 'below 0.001%', '50%']);
});

test('the second device shows no X figure at any wait', () => {
  for (const t of WAITS) {
    const rows = runMathLab(mathLab, { device: 'pb', wait: String(t) });
    assert.deepEqual(rows.slice(2).map((r) => r.value), ['none given in the preprint read', 'none given in the preprint read']);
  }
});

test('tiny and near-certain chances are not printed as 0% or 100%', () => {
  assert.equal(percent(1e-30), 'below 0.001%');
  assert.equal(percent(1 - 1e-9), 'above 99.999%');
  assert.equal(percent(0.5), '50%');
});

test('a value outside the lists is refused', () => {
  assert.throws(() => mathLab.run({ device: 'x', wait: '0.001' }), /two devices/);
  assert.throws(() => mathLab.run({ device: 'al', wait: '2' }), /listed waits/);
  assert.throws(() => runMathLab(mathLab, { device: 'al', wait: '' }), Error);
});

test('the guess answer is that one time is not enough', () => {
  assert.equal(guess.choices[guess.answer], 'This number alone cannot tell');
});
