import test from 'node:test';
import assert from 'node:assert/strict';
import { variance, ratio, mathLab, guess } from './quantum-imaging.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
const ETAS = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1], ALPHAS = [0.01, 0.05, 0.2, 0.5];

// Independent count: a Poisson number of pairs splits into three independent Poisson counts.
// Per mean detected reference photon: both caught, only the probe caught, only the reference caught.
function split(eta: number, alpha: number, weight: number): number {
  const both = eta * (1 - alpha), probe = (1 - alpha) * (1 - eta), reference = 1 - eta * (1 - alpha);
  return (1 - weight) ** 2 * both + probe + weight ** 2 * reference;
}

test('Given any setting, then the twin noise matches a count of the three kinds of pair', () => {
  for (const eta of ETAS)
    for (const alpha of ALPHAS) {
      close(variance(eta, alpha, 'plain'), split(eta, alpha, 1));
      let best = Infinity;
      for (let w = 0; w <= 1; w += 0.0005) best = Math.min(best, split(eta, alpha, w));
      close(variance(eta, alpha, 'weighted'), best, 1e-6);
    }
});

test('Given plain subtraction, then each comparison matches its own reference noise', () => {
  for (const eta of ETAS)
    for (const alpha of ALPHAS) {
      const v = split(eta, alpha, 1);
      close(ratio(eta, alpha, 'plain', 'same'), Math.sqrt((1 - alpha) / v));
      close(ratio(eta, alpha, 'plain', 'split'), Math.sqrt((2 - alpha) / v));
      // A perfect detector counts 1/eta photons where the lossy one counts 1, with the same light on the object.
      const signalPerfect = alpha / eta, noisePerfect = Math.sqrt((1 - alpha) / eta);
      close(ratio(eta, alpha, 'plain', 'perfect'), alpha / Math.sqrt(v) / (signalPerfect / noisePerfect));
    }
});

test('Given a faint object, then the known thresholds appear', () => {
  const faint = 1e-9;
  close(ratio(0.5, faint, 'plain', 'same'), 1, 1e-6);
  close(ratio(2 / 3, faint, 'plain', 'perfect'), 1, 1e-6);
  close(ratio((Math.sqrt(5) - 1) / 2, faint, 'weighted', 'perfect'), 1, 1e-6);
  for (const eta of ETAS) assert.ok(ratio(eta, 0.05, 'weighted', 'same') > 1);
});

test('Given the paper setting, then the two ratios are about 1.2 and 1.7', () => {
  // Brida and others: noise ratio 0.35 means 65 percent caught, absorption about 5 percent.
  close(ratio(0.65, 0.05, 'plain', 'same'), 1.2, 0.05);
  close(ratio(0.65, 0.05, 'plain', 'split'), 1.7, 0.05);
});

const text = (efficiency: string, absorption: string, method: string) =>
  runMathLab(mathLab, { efficiency, absorption, method }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the verdict words match the numbers', () => {
  assert.deepEqual(defaults(mathLab), { efficiency: '70', absorption: '5', method: 'plain' });
  assert.ok(text('70', '5', 'plain').includes('1.24 times: clearer'), text('70', '5', 'plain'));
  assert.ok(text('40', '5', 'plain').includes('0.89 times: less clear'));
  assert.ok(text('100', '1', 'plain').includes('9.95 times: clearer'));
});

test('Given a setting that is not on the menu, then the lab refuses it', () => {
  for (const bad of [['0', '5', 'plain'], ['70', '0', 'plain'], ['70', '5', 'other'], ['', '5', 'plain']])
    assert.throws(() => text(bad[0], bad[1], bad[2]), InputError, bad.join(','));
});

test('Given the Guess, then 40 percent detectors with plain subtraction are less clear', () => {
  assert.equal(guess.choices[guess.answer], 'Less clear');
  close(Math.sqrt(0.99 / split(0.4, 0.01, 1)), 0.909, 0.001);
});
