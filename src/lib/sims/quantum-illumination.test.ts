import test from 'node:test';
import assert from 'node:assert/strict';
import { GAIN, KEPT, CELLS, ratio, verdict, mathLab, guess } from './quantum-illumination.ts';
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

test('Given every setting, then the verdict agrees with the ratio', () => {
  for (const [r, l, k] of all) {
    const x = ratio(r, l, k);
    assert.equal(verdict(x), x > 1 ? 'The entangled signal is ahead' : x === 1 ? 'Tie: no gain' : 'The plain coherent signal is better');
  }
});

/** Independent of the sim: the quantum Chernoff quantity per mode (at s = 1/2, its minimum here) of Tan et al.'s
 * two Gaussian states, from their covariance matrices with the vacuum set to 1 (Pirandola and Lloyd 2008 formula). */
function entangled(kappa: number, ns: number, nb: number): number {
  const G = (p: number, x: number) => 2 ** p / ((x + 1) ** p - (x - 1) ** p);
  const L = (p: number, x: number) => ((x + 1) ** p + (x - 1) ** p) / ((x + 1) ** p - (x - 1) ** p);
  const S = 2 * ns + 1, B = 2 * nb + 1, A = 2 * kappa * ns + B, c = 2 * Math.sqrt(kappa * ns * (ns + 1));
  const R = Math.sqrt((A + S) ** 2 - 4 * c * c), back = (R + A - S) / 2, idler = (R - A + S) / 2;
  const x = Math.sqrt((A + S + R) / (2 * R)), y = Math.sqrt((A + S - R) / (2 * R));
  const a = L(0.5, back), b = L(0.5, idler);
  const q11 = L(0.5, B) + x * x * a + y * y * b, q22 = L(0.5, S) + y * y * a + x * x * b, q12 = x * y * (a + b);
  return -Math.log((4 * G(0.5, B) * G(0.5, S) * G(0.5, back) * G(0.5, idler)) / (q11 * q22 - q12 * q12));
}
const coherent = (kappa: number, ns: number, nb: number) => kappa * ns * (Math.sqrt(nb + 1) - Math.sqrt(nb)) ** 2;
const bound = (exponent: number, modes: number) => Math.exp(-modes * exponent) / 2;

test('Given the paper settings and a million modes, then the worked example bounds follow and the gain is 3.2, not 4', () => {
  const c = coherent(0.01, 0.01, 20), q = entangled(0.01, 0.01, 20);
  assert.ok(Math.abs(bound(c, 1e6) - 0.1477) < 5e-4);
  assert.ok(Math.abs(bound(q, 1e6) - 0.0096) < 5e-5);
  assert.ok(Math.abs(q / c - 3.244) < 5e-3);
  assert.ok(Math.abs(10 * Math.log10(q / c) - 5.1) < 0.05);
});

test('Given an ever fainter signal in ever brighter noise, then the gain climbs towards 4', () => {
  const at = (ns: number, nb: number) => entangled(0.01, ns, nb) / coherent(0.01, ns, nb);
  const steps = [at(0.01, 20), at(0.001, 600), at(0.0001, 10000)];
  assert.ok(steps[0] < steps[1] && steps[1] < steps[2] && steps[2] < 4);
  assert.ok(4 - steps[2] < 0.05);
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
