import test from 'node:test';
import assert from 'node:assert/strict';
import { run, mathLab, guess, NOISE, LAYERS } from './mitigation-tools.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { c, X, Y, Z, matMul, type Matrix } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)), `${a} is not ${b}`);

/** w·rho + v·P rho P, built from 2 by 2 matrices. */
const mix = (rho: Matrix, P: Matrix, w: number, v: number): Matrix => {
  const flipped = matMul(matMul(P, rho), P);
  return rho.map((row, i) => row.map((x, j) => c(w * x.re + v * flipped[i][j].re, w * x.im + v * flipped[i][j].im)));
};
const zOf = (rho: Matrix) => matMul(Z, rho)[0][0].re + matMul(Z, rho)[1][1].re;
const start: Matrix = [[c(1), c(0)], [c(0), c(0)]];
/** Each Pauli has the rate beta: its channel keeps rho with weight (1 + e^(-2 beta))/2. */
const noisyLayer = (rho: Matrix, beta: number) => [X, Y, Z].reduce((r, P) => mix(r, P, (1 + Math.exp(-2 * beta)) / 2, (1 - Math.exp(-2 * beta)) / 2), rho);
/** The signed mix that undoes one of those channels; the sum of the sizes of its weights is e^(2 beta). */
const inverseWeights = (beta: number) => [(Math.exp(2 * beta) + 1) / 2, -(Math.exp(2 * beta) - 1) / 2];
/** The layers as written: an X gate, then noise whose rates are scaled by gain (0 is noiseless). */
function z(noise: number, layers: number, gain: number) {
  const beta = -Math.log(1 - noise) / 4;
  let rho = start;
  for (let i = 0; i < layers; i++) rho = noisyLayer(mix(rho, X, 0, 1), gain * beta);
  return zOf(rho);
}

test('Given the signed mix applied after the noise, then the input comes back and each Z factor is 1 - noise', () => {
  for (const noise of NOISE) {
    const beta = -Math.log(1 - noise) / 4;
    near(zOf(noisyLayer(start, beta)), 1 - noise);
    let rho = noisyLayer(start, beta);
    for (const P of [X, Y, Z]) rho = mix(rho, P, inverseWeights(beta)[0], inverseWeights(beta)[1]);
    near(zOf(rho), 1);
  }
});

test('Given every lab setting, then the noisy value, the cost and the capped value match the layer by layer channel', () => {
  for (const noise of NOISE) for (const layers of LAYERS) for (const cap of [100, 1000, null]) {
    const r = run(noise, layers, cap);
    const beta = -Math.log(1 - noise) / 4;
    const sizes = inverseWeights(beta).reduce((s, w) => s + Math.abs(w), 0);
    near(r.overhead, sizes ** (2 * 3 * layers));
    near(r.noisy, z(noise, layers, 1));
    // The share of noise left is what makes the cost of the removed share equal to the cap.
    near(r.value, z(noise, layers, r.kept));
    if (cap === null || r.overhead <= cap) { assert.equal(r.kept, 0); near(r.value, 1); assert.equal(r.used, r.overhead); }
    else { near(r.overhead ** (1 - r.kept), cap); assert.equal(r.used, cap); assert.ok(r.value < 1); }
    near(r.samples, (Math.sqrt(r.overhead) / 0.03) ** 2);
  }
});

test('Given no noise, then nothing needs removing and no number breaks', () => {
  const r = run(0, 100, 100);
  assert.equal(r.overhead, 1);
  assert.equal(r.value, 1);
  assert.equal(r.noisy, 1);
  assert.ok(Number.isFinite(r.kept) && Number.isFinite(r.used));
});

test('Given 2% noise and 100 layers, then the default cap returns about 0.62, the number the Guess asks for', () => {
  // Past the cap the value is the noisy value times the cube root of the cap.
  near(run(0.02, 100, 100).value, 0.98 ** 100 * Math.cbrt(100));
  near(run(0.02, 100, 100).overhead, 0.98 ** -300);
  assert.equal(guess.choices[guess.answer], (0.98 ** 100 * Math.cbrt(100)).toFixed(2));
});

test('Given every lab setting, then the lab answers in words and numbers, and other inputs are refused', () => {
  const [noise, layers, cap] = mathLab.controls.map((control) => control.options!.map((o) => o.value));
  for (const a of noise) for (const b of layers) for (const m of cap) {
    for (const row of runMathLab(mathLab, { noise: a, layers: b, cap: m })) assert.ok(row.value && !/NaN|Infinity|undefined/.test(row.value), `${row.label}: ${row.value}`);
  }
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.match(rows.map((row) => row.value).join(' | '), /0\.1326.*429.*24\.0%.*0\.6156.*476,000/);
  for (const bad of [{ noise: '0.03' }, { layers: '3' }, { cap: '5' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
  }
});
