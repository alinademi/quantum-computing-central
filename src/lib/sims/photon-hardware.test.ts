import test from 'node:test';
import assert from 'node:assert/strict';
import { SQUEEZING_DB, noiseAfter, squeezingAfter, ceiling, mathLab, guess } from './photon-hardware.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Noise is counted against vacuum = 1, so s dB of squeezing is a variance of 10^(-s/10).
const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);

test('Given a beam splitter with vacuum at the other input, then the variance out is the mixture', () => {
  // Build the output covariance by rotating two independent inputs, diag(V, 1), and read the signal port.
  for (const V of [0.03, 0.5, 4])
    for (const loss of [0, 0.25, 0.5, 1]) {
      const t = Math.sqrt(1 - loss), r = Math.sqrt(loss), M = [[t, r], [-r, t]], D = [V, 1];
      close(noiseAfter(V, loss), M[0][0] * D[0] * M[0][0] + M[0][1] * D[1] * M[0][1]);
    }
});

test('Given 15 dB of squeezing and half the light lost, then about 2.88 dB remain', () => {
  close(squeezingAfter(15, 0.5), 2.875, 1e-3);
});

test('Given 10 dB of squeezing and a tenth lost, then the variance is 0.19', () => {
  close(squeezingAfter(10, 0.1), -10 * Math.log10(0.19));
});

test('Given no loss or total loss, then all the squeezing or none remains', () => {
  for (const dB of SQUEEZING_DB) {
    close(squeezingAfter(dB, 0), dB);
    close(squeezingAfter(dB, 1), 0);
  }
});

test('Given a loss, then no input squeezing can beat the ceiling', () => {
  close(ceiling(0.1), 10);
  close(ceiling(0.5), 3.0103, 1e-4);
  assert.ok(squeezingAfter(200, 0.5) <= ceiling(0.5));
  close(squeezingAfter(200, 0.5), ceiling(0.5), 1e-12);
});

const text = (squeezing: string, loss: string) => runMathLab(mathLab, { squeezing, loss }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows 15 dB through half loss as 2.88 dB', () => {
  assert.deepEqual(defaults(mathLab), { squeezing: '15', loss: '50' });
  assert.match(text('15', '50'), /2\.88 dB/);
  assert.match(text('15', '50'), /3\.01 dB/);
});

test('Given no loss, then the lab says there is no ceiling', () => {
  assert.match(text('6', '0'), /6\.00 dB/);
  assert.match(text('6', '0'), /No limit/);
  assert.match(text('6', '100'), /0\.00 dB/);
});

test('Given a loss outside 0 to 100, a word or an unlisted squeezing, then the lab refuses it', () => {
  for (const loss of ['-1', '101', 'x', '']) assert.throws(() => text('15', loss), InputError, loss);
  assert.throws(() => text('7', '50'), InputError);
});

test('Given the Guess, then the answer is about 3 dB', () => {
  assert.equal(guess.choices[guess.answer], 'about 3 dB');
  assert.equal(guess.choices.length, 3);
});
