import test from 'node:test';
import assert from 'node:assert/strict';
import { DISTANCES, errorPerCycle, physicalQubits, smallestDistance, mathLab, guess } from './willow-2024.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Typed from the paper (arXiv:2408.13687v1), apart from the model:
// PDF p. 1: 0.143% per cycle at distance 7, factor 2.14 per step of two, 101 qubits.
// PDF p. 6: one error in 10^6 needs distance 27 and 1,457 physical qubits.

test('Given distance 7, then the value is the measured one', () => {
  assert.equal(errorPerCycle(7), 0.00143);
});

test('Given each step of two in distance, then the error is divided by 2.14', () => {
  let expected = 0.00143;
  for (const d of DISTANCES) {
    assert.ok(Math.abs(errorPerCycle(d) / expected - 1) < 1e-12, String(d));
    expected /= 2.14;
  }
  assert.deepEqual(DISTANCES, [7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31]);
});

test('Given one error in a million cycles, then the smallest listed distance is the one the paper gives', () => {
  assert.equal(smallestDistance(1e-6), 27);
  assert.ok(errorPerCycle(25) > 1e-6 && errorPerCycle(27) < 1e-6);
  // The same distance from logarithms: 7 + 2 * ceil(ln 1430 / ln 2.14).
  assert.equal(7 + 2 * Math.ceil(Math.log(0.00143 / 1e-6) / Math.log(2.14)), 27);
  assert.equal(physicalQubits(27), 1457);
});

test('Given distance 7, then the formula counts 97 qubits, four fewer than the 101 the chip used', () => {
  assert.equal(physicalQubits(7), 101 - 4);
});

const text = (distance: string) => runMathLab(mathLab, { distance }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given distance 7, then the lab says measured and names the four extra qubits', () => {
  assert.match(text('7'), /Kind: measured/);
  assert.match(text('7'), /0\.143%/);
  assert.match(text('7'), /101/);
  assert.doesNotMatch(text('7'), /Kind: extrapolated/);
});

test('Given a larger distance, then the lab says what the number was extrapolated from', () => {
  for (const d of DISTANCES.slice(1))
    assert.match(text(String(d)), /Kind: extrapolated from one measured point and one fitted factor/, String(d));
});

test('Given any distance, then the lab counts errors per cycle and carries the paper caveat with its pages', () => {
  for (const d of DISTANCES) {
    const all = text(String(d));
    assert.match(all, /per cycle/);
    assert.doesNotMatch(all, /per computation/);
    assert.match(all, /correlated errors/);
    assert.match(all, /PDF pp\. 1, 2 and 6/);
  }
});

test('Given distances 25 and 27, then only 27 reaches one error in a million cycles', () => {
  assert.match(text('25'), /At most one error in a million cycles\?: no/);
  assert.match(text('27'), /At most one error in a million cycles\?: yes/);
  assert.match(text('27'), /1,457/);
});

test('Given a distance that is not listed, then the lab refuses it', () => {
  for (const distance of ['', '5', '8', '33', '27.0', '__proto__'])
    assert.throws(() => runMathLab(mathLab, { distance }), InputError, distance);
});

test('Given the start setting and the Guess, then the lab starts at the measured point and the answer is 27', () => {
  assert.equal(defaults(mathLab).distance, '7');
  assert.equal(guess.choices[guess.answer], 'Distance 27');
  assert.equal(guess.choices.length, 3);
});
