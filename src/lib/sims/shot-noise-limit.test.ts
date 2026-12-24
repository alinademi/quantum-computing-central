import test from 'node:test';
import assert from 'node:assert/strict';
import { error, floor, mathLab, guess } from './shot-noise-limit.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance * Math.abs(b), `${a} != ${b}`);
/** Chance that one probe reads 1: phase phi, the last pulse at the steepest point. */
const chance = (phi: number) => (1 + Math.sin(phi)) / 2;

/** Mean and variance of the share of 1s among N probes, by listing all 2^N results, averaged over one shared Gaussian phase jitter. */
function share(N: number, s: number, phi: number) {
  let mean = 0, square = 0, total = 0;
  for (let k = -800; k <= 800; k++) {
    const z = k / 100, weight = Math.exp(-z * z / 2), p = chance(phi + s * z);
    for (let bits = 0; bits < 2 ** N; bits++) {
      let ones = 0, odds = 1;
      for (let i = 0; i < N; i++) { const one = (bits >> i) & 1; ones += one; odds *= one ? p : 1 - p; }
      mean += weight * odds * (ones / N);
      square += weight * odds * (ones / N) ** 2;
    }
    total += weight;
  }
  mean /= total;
  return { mean, variance: square / total - mean * mean };
}
/** Spread of the share divided by the slope of its mean: the straight-line error of the phase. */
function counted(N: number, s: number, phi: number) {
  const h = 1e-5;
  return Math.sqrt(share(N, s, phi).variance) / Math.abs((share(N, s, phi + h).mean - share(N, s, phi - h).mean) / (2 * h));
}

test('Given independent probes and no shared noise, then the phase error is 1/√N at any point with a slope', () => {
  for (const N of [1, 2, 5, 8]) for (const phi of [0, 0.7, -1.2, 2.5]) near(counted(N, 0, phi), 1 / Math.sqrt(N), 1e-6);
  for (const N of [1, 100, 1e6]) near(error(N, 0), 1 / Math.sqrt(N), 1e-12);
});

test('Given one Gaussian jitter shared by all probes, then the formula matches counting every result', () => {
  for (const N of [1, 2, 5, 8]) for (const s of [0.01, 0.1, 0.5]) near(error(N, s), counted(N, s, 0), 1e-6);
});

test('Given shared noise, then more probes stop helping at the floor', () => {
  for (const s of [0.01, 0.1]) {
    near(floor(s), Math.sqrt(Math.sinh(s * s)), 1e-12);
    assert.ok(error(1e12, s) >= floor(s));
    near(error(1e12, s), floor(s), 1e-6);
  }
  assert.equal(floor(0), 0);
  near(error(100, 0.1), 0.1414, 1e-3);
  near(error(10000, 0.1), 0.1005, 1e-3);
});

test('Given this probe, then each one carries Fisher information 1, so the reading used here reaches the bound', () => {
  for (const phi of [0, 0.4, -1]) {
    const h = 1e-6, slope = (chance(phi + h) - chance(phi - h)) / (2 * h), p = chance(phi);
    near(slope * slope / p + slope * slope / (1 - p), 1, 1e-6);
    // Pure state (|0⟩ + e^{iφ}|1⟩)/√2: 4(⟨ψ'|ψ'⟩ − |⟨ψ|ψ'⟩|²) = 4(1/2 − 1/4).
    assert.equal(4 * (1 / 2 - (1 / 2) ** 2), 1);
  }
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [probes, jitter] = mathLab.controls;
  let count = 0;
  for (const n of probes.options!) for (const s of jitter.options!) {
    const rows = runMathLab(mathLab, { probes: n.value, jitter: s.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined/.test(x.value)), JSON.stringify(rows));
    count++;
  }
  assert.equal(count, probes.options!.length * jitter.options!.length);
  assert.deepEqual(runMathLab(mathLab, { probes: '100', jitter: '0.1' }).slice(0, 4).map((x) => x.value), ['0.141 rad', '0.1 rad', '0.1 rad', '0.0141 rad']);
  assert.match(runMathLab(mathLab, { probes: '100', jitter: '0' })[2].value, /^none/);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), probes: '7' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), jitter: 'toString' }), InputError);
});

test('Guess: going from 100 to 10,000 probes with shared noise of 0.1 rad helps only about 1.4 times', () => {
  near(error(100, 0.1) / error(10000, 0.1), 1.41, 5e-3);
  assert.match(guess.choices[guess.answer], /1\.4/);
});
