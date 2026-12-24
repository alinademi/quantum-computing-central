import test from 'node:test';
import assert from 'node:assert/strict';
import { FLUX_QUANTUM, current, inductance, energy, josephsonGHz, mathLab, guess } from './josephson-junction.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Expected values are worked from the SI's exact h and e, not from the sim:
// h/2e = 2.067833848e-15 Wb, and for 30 nA, (h/2e)/(2π·30e-9) = 10.970 nH and 30e-9/(4πe) = 14.900 GHz.
const close = (a: number, b: number, rel = 1e-6) => assert.ok(Math.abs(a - b) <= rel * Math.abs(b), `${a} is not ${b}`);

test('Given the exact SI constants, then the flux quantum is h/2e', () => {
  close(FLUX_QUANTUM, 2.067833848e-15, 1e-9);
});

test('Given 30 nA and no bias, then the inductance is about 10.97 nH and the energy about 14.90 GHz', () => {
  close(inductance(30e-9, 0), 10.970e-9, 1e-4);
  close(josephsonGHz(30e-9), 14.900, 1e-4);
});

test('Given a bias of 60% and of 80%, then the inductance grows by 5/4 and by 5/3', () => {
  close(inductance(30e-9, 0.6) / inductance(30e-9, 0), 1.25, 1e-12);
  close(inductance(30e-9, 0.8) / inductance(30e-9, 0), 5 / 3, 1e-12);
});

test('Given the current-phase relation, then its slope gives the same inductance', () => {
  for (const x of [0, 0.3, 0.9]) {
    const d = Math.asin(x), h = 1e-6;
    const slope = (current(30e-9, d + h) - current(30e-9, d - h)) / (2 * h);
    close(FLUX_QUANTUM / (2 * Math.PI) / slope, inductance(30e-9, x), 1e-6);
  }
});

test('Given a phase that goes out and comes back, then the energy put in is all returned', () => {
  // Work done is the integral of current times voltage, and voltage is (flux quantum / 2π) times the phase rate.
  const work = (from: number, to: number, steps = 20000) => {
    let sum = 0;
    for (let k = 0; k < steps; k++) sum += current(30e-9, from + ((k + 0.5) / steps) * (to - from)) * (FLUX_QUANTUM / (2 * Math.PI)) * ((to - from) / steps);
    return sum;
  };
  close(work(0, 2), energy(30e-9, 2) - energy(30e-9, 0), 1e-6);
  assert.ok(Math.abs(work(0, 2) + work(2, 0)) < 1e-30);
});

const text = (critical: string, bias: string) => runMathLab(mathLab, { critical, bias }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows the unbiased junction', () => {
  assert.deepEqual(defaults(mathLab), { critical: '30', bias: '0' });
  assert.match(text('30', '0'), /10\.97 nH/);
  assert.match(text('30', '0'), /14\.90 GHz/);
  assert.match(text('30', '0'), /1\.000 times/);
});

test('Given a bias of 90%, then the lab shows about 2.29 times the inductance', () => {
  assert.match(text('30', '90'), /2\.294 times/);
  assert.match(text('30', '90'), /25\.17 nH/);
  assert.match(text('30', '90'), /64\.16°/);
});

test('Given a bias of 100% or more, then the lab says to stay below 100%', () => {
  for (const bias of ['100', '100.0', '101', '5000']) assert.throws(() => text('30', bias), (e: Error) => e instanceof InputError && /below 100/.test(e.message), bias);
  assert.match(text('30', '99.9'), /22\.366 times/);
});

test('Given a negative bias, a word or an unlisted current, then the lab refuses it', () => {
  for (const bias of ['-1', 'x', '']) assert.throws(() => text('30', bias), InputError, bias);
  assert.throws(() => text('31', '0'), InputError);
});

test('Given the Guess, then the answer is about 2.3 times', () => {
  assert.equal(guess.choices[guess.answer], 'about 2.3 times');
  assert.equal(guess.choices.length, 3);
});
