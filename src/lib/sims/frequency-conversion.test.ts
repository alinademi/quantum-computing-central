import test from 'node:test';
import assert from 'node:assert/strict';
import { LENGTHS, EFFICIENCIES, plain, converted, breakEven, mathLab, guess } from './frequency-conversion.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Typed from Krutyanskiy and others (arXiv:1901.06317v1), apart from the model:
// PDF p. 1: about 3 dB/km at 854 nm, so 50 km would let 10^-15 through; about 0.18 dB/km at 1550 nm.
// PDF p. 6: the conversion stage with its filters passes 0.25.
const close = (a: number, b: number, rel = 1e-9) => assert.ok(Math.abs(a / b - 1) < rel, `${a} is not ${b}`);

test('Given 50 km without converting, then one photon in 10^15 arrives', () => {
  close(plain(50), 1e-15);
});

test('Given 50 km after a 25% converter, then about 3% arrive', () => {
  close(converted(50, 0.25), 0.25 * 10 ** -0.9);
  close(converted(50, 0.25), 0.031473, 1e-4);
});

test('Given no fiber, then everything arrives unconverted and the converted share is the efficiency', () => {
  assert.equal(plain(0), 1);
  for (const eta of EFFICIENCIES) assert.equal(converted(0, eta), eta);
});

test('Given a 25% converter, then converting wins beyond about 2.13 km', () => {
  close(breakEven(0.25), 2.134964, 1e-6);
  for (const eta of EFFICIENCIES) {
    const L = breakEven(eta);
    close(plain(L), converted(L, eta), 1e-12);
    assert.ok(converted(L + 0.01, eta) > plain(L + 0.01));
    if (L > 0) assert.ok(converted(L - 0.01, eta) < plain(L - 0.01));
  }
});

test('Given a converter that loses nothing, then converting wins from the start', () => {
  assert.equal(breakEven(1), 0);
});

const text = (km: string, efficiency: string) => runMathLab(mathLab, { km, efficiency }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab says which way wins and from what length', () => {
  assert.deepEqual(defaults(mathLab), { km: '1', efficiency: '0.25' });
  assert.match(text('1', '0.25'), /not converting/);
  assert.match(text('1', '0.25'), /2\.13 km/);
  assert.match(text('10', '0.25'), /Better here: converting/);
  assert.match(text('50', '0.25'), /1 × 10⁻¹⁵/);
});

test('Given any setting, then the lab says it counts loss only and names one converter', () => {
  for (const km of LENGTHS.map(String))
    for (const efficiency of EFFICIENCIES.map(String)) {
      assert.match(text(km, efficiency), /one converter/);
      assert.match(text(km, efficiency), /no noise/i);
    }
});

test('Given a setting that is not listed, then the lab refuses it', () => {
  assert.throws(() => runMathLab(mathLab, { km: '3', efficiency: '0.25' }), InputError);
  assert.throws(() => runMathLab(mathLab, { km: '1', efficiency: '0' }), InputError);
});

test('Given the Guess, then the answer is about 2 km', () => {
  assert.equal(guess.choices[guess.answer], 'about 2 km');
  assert.equal(guess.choices.length, 3);
});
