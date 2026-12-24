import test from 'node:test';
import assert from 'node:assert/strict';
import { score, higher, mathLab, guess } from './run-on-hardware.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given the made-up table, then the scores are the ones worked by hand', () => {
  // A: 0.997^k * 0.95 * 0.96. B: 0.992^k * 0.99 * 0.99.
  assert.equal(score('A', 1).toFixed(3), '0.909');
  assert.equal(score('B', 1).toFixed(3), '0.972');
  assert.equal(score('A', 30).toFixed(3), '0.833');
  assert.equal(score('B', 30).toFixed(3), '0.770');
});

test('Given a longer circuit, then pair B leads up to 14 gates and pair A from 15', () => {
  for (let k = 0; k <= 100; k++) assert.equal(higher(k), k <= 14 ? 'B' : 'A', String(k));
});

test('Given every setting, then the lab answers, and unknown settings are refused', () => {
  for (const { value } of mathLab.controls[0].options!) assert.equal(runMathLab(mathLab, { gates: value }).length, 5);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), gates: '2' }), InputError);
});

test('Given the lab opens, then it shows the pair that does not answer the guess', () => {
  assert.equal(higher(Number(defaults(mathLab).gates)), 'B');
  assert.equal(guess.choices[guess.answer], 'Pair A');
});
