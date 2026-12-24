import test from 'node:test';
import assert from 'node:assert/strict';
import { coincidence, likeness, visibility, laserVisibility, timeAmplitude, mathLab, guess } from './hom.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, within = 1e-9) => assert.ok(Math.abs(got - want) < within, got + ' against ' + want);
const SHARES = [1 / 2, 2 / 3], DELAYS = [0, 1, 2, 4], ANGLES = [0, 45, 90];

test('Given hand-worked cases, then the chance of one photon at each output matches', () => {
  near(coincidence(1 / 2, 0, 0, false), 0);
  near(coincidence(1 / 2, 0, 90, false), 1 / 2);
  near(coincidence(1 / 2, 0, 45, false), 1 / 4);
  near(coincidence(1 / 2, 0, 0, true), 1 / 4);
  near(coincidence(2 / 3, 0, 0, false), 1 / 9);
  near(coincidence(2 / 3, 0, 90, false), 5 / 9);
  near(visibility(2 / 3, 0, 0, false), 4 / 5);
});

test('Given every setting, then the state sum equals T² + R² − 2TRx with x = cos²θ (or 1/2) times exp(−delay²/4)', () => {
  for (const T of SHARES) for (const d of DELAYS) for (const a of ANGLES) for (const random of [false, true]) {
    const x = (random ? 0.5 : Math.cos((a * Math.PI) / 180) ** 2) * Math.exp(-(d * d) / 4), R = 1 - T;
    near(likeness(d, a, random), x);
    near(coincidence(T, d, a, random), T * T + R * R - 2 * T * R * x);
  }
});

test('Given two equal Gaussian pulses, then their overlap by numerical integration is exp(−delay²/8)', () => {
  const f = (t: number) => Math.exp(-(t * t) / 4) / (2 * Math.PI) ** 0.25;
  for (const d of DELAYS) {
    let sum = 0, norm = 0;
    for (let t = -15; t <= 20; t += 0.001) { sum += f(t) * f(t - d) * 0.001; norm += f(t) ** 2 * 0.001; }
    near(norm, 1, 1e-6);
    near(sum, timeAmplitude(d), 1e-6);
  }
});

// Independent of the model: average the product of the two output brightnesses over the phase.
test('Given classical waves with a random phase, then the visibility is 2TRx and never above 2TR', () => {
  const rate = (T: number, I1: number, I2: number, x: number) => {
    let total = 0;
    const steps = 360;
    for (let k = 0; k < steps; k++) {
      const cross = 2 * Math.sqrt(T * (1 - T) * I1 * I2 * x) * Math.cos((2 * Math.PI * k) / steps);
      total += (T * I1 + (1 - T) * I2 + cross) * ((1 - T) * I1 + T * I2 - cross);
    }
    return total / steps;
  };
  for (const T of SHARES) {
    for (const d of DELAYS) for (const a of ANGLES) near(1 - rate(T, 1, 1, likeness(d, a, false)) / rate(T, 1, 1, 0), laserVisibility(T, d, a, false));
    for (const I1 of [0.1, 0.5, 1, 2, 7]) for (const I2 of [0.1, 1, 3]) assert.ok(1 - rate(T, I1, I2, 1) / rate(T, I1, I2, 0) <= 2 * T * (1 - T) + 1e-9);
  }
});

test('Given two different causes, then the visibility is the same 1/2', () => {
  near(visibility(1 / 2, 0, 45, false), 1 / 2);
  near(visibility(1 / 2, 0, 0, true), 1 / 2);
});

test('Given the lab settings, then every one runs and the guess answer is 1/9', () => {
  assert.deepEqual(defaults(mathLab), { light: 'photons', splitter: 'half', delay: '0', angle: '0', mixing: 'fixed' });
  for (const light of ['photons', 'laser']) for (const splitter of ['half', 'twothirds']) for (const delay of ['0', '1', '2', '4'])
    for (const angle of ['0', '45', '90']) for (const mixing of ['fixed', 'random']) {
      const rows = runMathLab(mathLab, { light, splitter, delay, angle, mixing });
      assert.ok(rows.every((r) => r.value && !/NaN|undefined|Infinity|-\d/.test(r.value)), JSON.stringify(rows));
    }
  const value = (change: Record<string, string>, label: string) => runMathLab(mathLab, { ...defaults(mathLab), ...change }).find((r) => r.label.startsWith(label))!.value;
  assert.equal(value({}, 'Chance of one'), '0%');
  assert.equal(value({ splitter: 'twothirds' }, 'Chance of one'), '11.1%');
  assert.equal(value({ splitter: 'twothirds' }, 'Visibility'), '80%');
  assert.equal(value({ delay: '2' }, 'Visibility'), '36.8%');
  assert.equal(value({ light: 'laser' }, 'Visibility'), '50%');
  assert.equal(value({ light: 'laser', splitter: 'twothirds' }, 'Most that'), '44.4%');
  assert.equal(guess.choices[guess.answer], '1/9');
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), splitter: 'third' }), InputError);
});
