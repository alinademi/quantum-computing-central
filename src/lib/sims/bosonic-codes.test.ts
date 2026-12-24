import test from 'node:test';
import assert from 'node:assert/strict';
import { binomial, plain, gkp, lose, ZERO, ONE, mathLab, guess, type Start } from './bosonic-codes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, a + ' is not ' + b);
const STARTS: Start[] = ['0', '1', 'plus'];
const photons = (v: number[]) => v.reduce((sum, a, n) => sum + n * a * a, 0);

test('Given the two code words, then both hold 2 photons on average and are orthogonal', () => {
  close(photons(ZERO), 2);
  close(photons(ONE), 2);
  close(ZERO.reduce((s, a, n) => s + a * ONE[n], 0), 0);
});

test('Given one lost photon, then logical 0 becomes 3 photons and logical 1 becomes 1 photon', () => {
  assert.deepEqual(lose(ZERO).map((a) => Math.round(a * 1e9) / 1e9), [0, 0, 0, 1, 0]);
  assert.deepEqual(lose(ONE).map((a) => Math.round(a * 1e9) / 1e9), [0, 1, 0, 0, 0]);
});

test('Given no loss or one loss, then every stored state comes back', () => {
  for (const start of STARTS) for (const lost of [0, 1] as const) close(binomial(start, lost).same, 1);
  assert.equal(binomial('plus', 1).parity, 'odd');
});

test('Given two losses, then the check reads even and the state is wrong, as worked by hand', () => {
  for (const start of STARTS) assert.equal(binomial(start, 2).parity, 'even');
  // Logical 0 ends as two photons, which is logical 1.
  close(binomial('0', 2).one, 1);
  close(binomial('0', 2).same, 0);
  // Logical 1 ends as no photons: half logical 0, half outside the code.
  close(binomial('1', 2).zero, 0.5);
  close(binomial('1', 2).outside, 0.5);
  close(binomial('1', 2).same, 0);
  const both = binomial('plus', 2);
  close(both.zero, 1 / 8);
  close(both.one, 3 / 4);
  close(both.outside, 1 / 8);
  close(both.same, (7 + 2 * Math.sqrt(6)) / 16);
});

test('Given no code, then one lost photon destroys 1, halves plus and cannot leave 0', () => {
  assert.deepEqual(STARTS.map((s) => plain(s, 1)), [null, 0, 0.5]);
  assert.deepEqual(STARTS.map((s) => plain(s, 2)), [null, null, null]);
});

test('Given a GKP shift, then below half of √π it is corrected, above it flips, and at half it ties', () => {
  assert.deepEqual([0.2, 0.4, 0.5, 0.6, 1, 1.4, 1.6, 2, -0.4, -0.5, -0.6].map(gkp),
    ['corrected', 'corrected', 'tie', 'flip', 'flip', 'flip', 'corrected', 'corrected', 'corrected', 'tie', 'flip']);
});

test('Given every setting, then the lab answers, and unknown settings are refused', () => {
  const [a, b, c] = mathLab.controls.map((control) => control.options!.map((o) => o.value));
  for (const start of a) for (const lost of b) for (const shift of c)
    assert.equal(runMathLab(mathLab, { start, lost, shift }).length, 5);
  for (const bad of [{ start: '2' }, { lost: '3' }, { shift: '0.3' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then the check reports nothing', () => {
  assert.equal(guess.choices[guess.answer], 'That nothing happened');
});
