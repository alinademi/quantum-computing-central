import test from 'node:test';
import assert from 'node:assert/strict';
import { GAIN, KEPT, CELLS, SETTINGS, ratio, errorBound, verdict, mathLab, guess } from './quantum-illumination.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const receivers = Object.keys(GAIN) as (keyof typeof GAIN)[];
const losses = Object.keys(KEPT) as (keyof typeof KEPT)[];
const all = receivers.flatMap((r) => losses.flatMap((l) => CELLS.map((k) => [r, l, k] as const)));
const row = (r: string, l: string, k: number, start: string) => runMathLab(mathLab, { receiver: r, lost: l, cells: String(k) }).find((x) => x.label.startsWith(start))!.value;

test('Given the best receiver, a whole idler and one cell, then the exponent is 4 times the coherent one', () => {
  assert.equal(ratio('best', 'none', 1), 4);
  assert.equal(row('best', 'none', 1, 'Error exponent'), '4 times (6.0 dB)');
  assert.equal(ratio('simpler', 'none', 1), 2);
});

test('Given the idler loss that the review names for each receiver, then no gain is left', () => {
  assert.equal(ratio('best', 'quarter', 1), 1); // 6 dB of loss
  assert.equal(ratio('simpler', 'half', 1), 1); // 3 dB of loss
});

test('Given the number of cells that the review names for each receiver, then no gain is left', () => {
  assert.equal(ratio('best', 'none', 4), 1);
  assert.equal(ratio('simpler', 'none', 2), 1);
});

test('Given idler loss and several cells together, then they multiply and the coherent signal wins', () => {
  for (const [r, l, k] of all) assert.equal(ratio(r, l, k), GAIN[r] * KEPT[l] / k);
  assert.equal(ratio('best', 'quarter', 4), 0.25);
  assert.equal(row('best', 'quarter', 4, 'Which is better'), 'The plain coherent signal is better');
  assert.equal(row('best', 'quarter', 4, 'Error exponent'), '0.25 times (-6.0 dB)');
});

test('Given every setting, then the verdict and the two bounds agree with the ratio', () => {
  for (const [r, l, k] of all) {
    const x = ratio(r, l, k);
    assert.equal(verdict(x), x > 1 ? 'The entangled signal is ahead' : x === 1 ? 'Tie: no gain' : 'The plain coherent signal is better');
    assert.equal(Math.sign(errorBound(1) - errorBound(x)), Math.sign(x - 1));
    assert.ok(errorBound(x) > 0 && errorBound(x) < 0.5);
  }
});

test('Given the paper settings and a million modes, then the bounds are those of the bright-noise formulas', () => {
  assert.deepEqual(SETTINGS, { kappa: 0.01, ns: 0.01, nb: 20, modes: 1e6 });
  const a = SETTINGS.modes * SETTINGS.kappa * SETTINGS.ns / SETTINGS.nb;
  assert.ok(Math.abs(errorBound(1) - Math.exp(-a / 4) / 2) < 1e-12);
  assert.ok(Math.abs(errorBound(4) - Math.exp(-a) / 2) < 1e-12);
  assert.ok(Math.abs(errorBound(1) - 0.1433) < 1e-4);
  assert.ok(Math.abs(errorBound(4) - 0.00337) < 1e-5);
  assert.equal(row('best', 'none', 1, 'Coherent signal'), 'at most 14.3%');
  assert.equal(row('best', 'none', 1, 'Entangled signal'), 'at most 0.337%');
});

test('lab: anything outside the menus is an input error', () => {
  assert.equal(mathLab.controls.length, 3);
  for (const bad of [{ ...defaults(mathLab), receiver: 'x' }, { ...defaults(mathLab), lost: 'toString' }, { ...defaults(mathLab), cells: '3' }, { ...defaults(mathLab), cells: '' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: with three quarters of the idler lost, the best receiver only ties', () => {
  assert.equal(guess.choices[guess.answer], 'No gain: a tie');
});
