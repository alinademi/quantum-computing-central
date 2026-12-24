import test from 'node:test';
import assert from 'node:assert/strict';
import { swapChance, mathLab, guess } from './spin-qubits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number, what = '') => assert.ok(Math.abs(a - b) <= tolerance, `${what} ${a} is not within ${tolerance} of ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

/**
 * Solve the Schrödinger equation for two spins by small steps, apart from the lab's formula.
 * H/h = J S1·S2 + D (S1z - S2z)/2 in MHz, basis up-up, up-down, down-up, down-down, time in µs.
 */
function evolve(j: number, d: number, t: number, start: number) {
  const h = [
    [j / 4, 0, 0, 0],
    [0, -j / 4 + d / 2, j / 2, 0],
    [0, j / 2, -j / 4 - d / 2, 0],
    [0, 0, 0, j / 4],
  ];
  const steps = 4000, dt = t / steps;
  let re = [0, 0, 0, 0].map((_, i) => Number(i === start)), im = [0, 0, 0, 0];
  for (let s = 0; s < steps; s++) {
    // exp(-2πi H dt) as a Taylor series to eighth order.
    let termRe = re, termIm = im;
    for (let k = 1; k <= 8; k++) {
      const f = (2 * Math.PI * dt) / k;
      const nextRe = h.map((r) => f * r.reduce((sum, x, i) => sum + x * termIm[i], 0));
      const nextIm = h.map((r) => -f * r.reduce((sum, x, i) => sum + x * termRe[i], 0));
      [termRe, termIm] = [nextRe, nextIm];
      re = re.map((x, i) => x + termRe[i]);
      im = im.map((x, i) => x + termIm[i]);
    }
  }
  return re.map((x, i) => x * x + im[i] * im[i]);
}

test('Given the full two-spin equation solved step by step, then the lab formula matches it at every listed setting', () => {
  for (const j of [1, 3, 10, 19]) for (const d of [0, 10, 100, 300]) for (const ns of [7, 50, 123]) {
    near(evolve(j, d, ns / 1000, 1)[2], swapChance(j, d, ns), 1e-6, `J=${j}, D=${d}, t=${ns} ns`);
  }
});

test('Given both spins up, then exchange changes nothing', () => {
  const end = evolve(19, 100, 0.123, 0);
  near(end[0], 1, 1e-9);
});

test('Given equal spins and J of 10 MHz, then they swap fully in 50 ns and half in 25 ns', () => {
  near(swapChance(10, 0, 50), 1, 1e-12);
  near(swapChance(10, 0, 25), 0.5, 1e-12);
});

test('Given unequal spins, then the largest swap chance is J² / (J² + D²)', () => {
  const largest = (j: number, d: number) => Math.max(...Array.from({ length: 20_001 }, (_, i) => swapChance(j, d, i / 100)));
  near(largest(10, 10), 0.5, 1e-4);
  near(largest(10, 100), 1 / 101, 1e-5);
});

test('lab: start values, Noiri-like values, both spins up, and refused values', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'Chance up-down has turned into down-up'), '100%');
  assert.equal(row(start, 'Largest swap chance'), '100%');
  assert.equal(row(start, 'Time of the first largest'), '50 ns');
  assert.equal(row({ ...start, exchange: '19', difference: '300' }, 'Largest swap chance'), '0.40%');
  assert.equal(row({ ...start, difference: '100' }, 'Largest swap chance'), '0.99%');
  assert.equal(row({ ...start, exchange: '1', difference: '300' }, 'Largest swap chance'), '0.0011%'); // small, never shown as zero
  const upUp = { ...start, start: 'up-up' };
  assert.equal(row(upUp, 'Chance the two spins have swapped, starting up-up'), 'Nothing to swap: both stay up');
  assert.equal(row(upUp, 'Largest swap chance'), 'Nothing to swap: both stay up');
  for (const exchange of ['1', '3', '10', '19']) for (const difference of ['0', '10', '100', '300']) for (const time of ['0', '12.5', '1000']) for (const s of ['up-down', 'up-up']) {
    runMathLab(mathLab, { exchange, difference, time, start: s });
  }
  for (const bad of [{ ...start, exchange: '0' }, { ...start, difference: '5' }, { ...start, time: '-1' }, { ...start, time: '1001' }, { ...start, time: '' }, { ...start, start: 'down' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: with a difference of 10 J the largest swap chance is about 1 in 100', () => {
  assert.equal(guess.choices[guess.answer], 'About 1 in 100');
});
