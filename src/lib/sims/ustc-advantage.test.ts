import test from 'node:test';
import assert from 'node:assert/strict';
import { variances, squeezingLeft, arriving, squeezed, cap, mathLab, guess } from './ustc-advantage.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, within = 1e-9) => assert.ok(Math.abs(got - want) <= within, got + ' against ' + want);
const R = [0, 0.5, 1, 1.5, 2, 3], T = [0.1, 0.3, 0.5, 0.7, 0.9, 1];

test('Given hand-worked cases, then the squeezed photons match', () => {
  near(cap(0.5), 0.125);                    // 0.25 / (4 × 0.5)
  near(squeezed(30, 0.5), 0.125, 1e-9);
  near(squeezed(1, 1), Math.sinh(1) ** 2);  // no loss: all of it stays squeezed
  near(squeezed(0, 0.5), 0);
  near(squeezed(2, 0), 0);
});

// Independent of the model: lose each photon of squeezed vacuum on its own and count what arrives.
test('Given squeezed vacuum photon counts, then the mean that arrives is t sinh² r', () => {
  for (const r of [0.5, 1, 1.5]) for (const t of T) {
    let p = 1 / Math.cosh(r), mean = 0, total = 0;          // P(2n) for n = 0
    for (let n = 0; n < 2000; n++) {
      total += p; mean += p * 2 * n;
      p *= Math.tanh(r) ** 2 * (2 * n + 1) / (2 * n + 2);
    }
    near(total, 1, 1e-6);
    near(t * mean, arriving(r, t), 1e-6);
  }
});

// Independent of the formula: search every pure one-mode state, turned by any angle, that fits inside the noisy one.
test('Given every pure part inside the arriving light, then none has less squeezing than the lab keeps', () => {
  const fits = (a: number, b: number, s: number, angle: number) => {
    const c = Math.cos(angle), n = Math.sin(angle), low = Math.exp(-2 * s), high = Math.exp(2 * s);
    const x = c * c * low + n * n * high, y = n * n * low + c * c * high, z = c * n * (low - high);
    return a - x >= -1e-12 && b - y >= -1e-12 && (a - x) * (b - y) - z * z >= -1e-12;
  };
  for (const r of [0.5, 1, 2]) for (const t of [0.3, 0.5, 0.9]) {
    const [a, b] = variances(r, t), s = squeezingLeft(r, t);
    assert.ok(fits(a, b, s + 1e-9, 0));
    for (let k = 0; k < 180; k++) for (const share of [0, 0.5, 0.9, 0.999]) assert.equal(fits(a, b, s * share, (Math.PI * k) / 180), false);
  }
});

test('Given any setting, then the parts add up, the cap holds and more drive never takes squeezed photons away', () => {
  for (const t of T) {
    let before = -1;
    for (const r of [...R, 5, 10]) {
      const left = squeezed(r, t);
      assert.ok(left >= 0 && left <= arriving(r, t) * (1 + 1e-9) + 1e-12);
      if (t < 1) assert.ok(left <= cap(t) + 1e-12);
      assert.ok(left >= before * (1 - 1e-9) - 1e-12);
      before = left;
    }
  }
});

test('Given the lab settings, then every one runs and the guess answer is that they level off', () => {
  assert.deepEqual(defaults(mathLab), { r: '1', t: '0.5' });
  for (const r of mathLab.controls[0].options!) for (const t of mathLab.controls[1].options!) {
    const rows = runMathLab(mathLab, { r: r.value, t: t.value });
    assert.equal(rows.length, 5);
    assert.ok(rows.every((x) => x.value && !/NaN|undefined|Infinity|-\d/.test(x.value)), JSON.stringify(rows));
  }
  const value = (r: string, t: string, label: string) => runMathLab(mathLab, { r, t }).find((x) => x.label.startsWith(label))!.value;
  assert.equal(value('3', '0.5', 'Photons that arrive'), '50.2');           // sinh²3 = 100.36
  assert.equal(value('3', '0.5', 'Squeezed photons'), '0.124');
  assert.equal(value('3', '0.5', 'Most squeezed'), '0.125');
  assert.equal(value('0.5', '0.1', 'Squeezed photons'), '0.00107');    // small values keep three figures
  assert.equal(value('3', '0.1', 'Most squeezed'), '0.00278');           // 0.01 / 3.6
  assert.equal(value('1', '1', 'Most squeezed'), 'No limit without loss');
  assert.equal(value('1', '1', 'Ordinary noise'), '0');
  assert.equal(guess.choices[guess.answer], 'Level off');
  assert.throws(() => runMathLab(mathLab, { r: '4', t: '0.5' }), InputError);
});
