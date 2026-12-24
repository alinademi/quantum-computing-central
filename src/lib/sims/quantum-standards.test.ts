import test from 'node:test';
import assert from 'node:assert/strict';
import { K_J, R_K, today, mathLab, guess } from './quantum-standards.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Typed from the BIPM mise en pratique for the ampere (Appendix 2 of the SI Brochure):
// PDF p. 2: K_J = 483 597.848 416 984 GHz/V, smaller than the 1990 value by 106.665e-9.
// PDF p. 3: R_K = 25 812.807 459 3045 ohm, larger than the 1990 value by 17.793e-9.
const close = (a: number, b: number, rel: number) => assert.ok(Math.abs(a / b - 1) < rel, `${a} is not ${b}`);

test('Given the exact h and e, then the two constants are the printed ones', () => {
  close(K_J, 483597.848416984e9, 1e-14);
  close(R_K, 25812.8074593045, 1e-14);
});

test('Given a voltage stated on the 1990 value, then its number today is larger by 106.665 parts in a billion', () => {
  close(today('volt', 10), 10.000001066650, 1e-12);
  close((today('volt', 1) - 1) * 1e9, 106.665, 1e-5);
});

test('Given a resistance stated on the 1990 value, then its number today is larger by 17.793 parts in a billion', () => {
  close(today('ohm', 10000), 10000.00017793, 1e-12);
  close((today('ohm', 1) - 1) * 1e9, 17.793, 1e-4);
});

test('Given zero, then nothing changes', () => {
  assert.equal(today('volt', 0), 0);
  assert.equal(today('ohm', 0), 0);
});

const text = (quantity: string, value: string) => runMathLab(mathLab, { quantity, value }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then 10 V gains about 1.067 microvolts and the lab says why it goes up', () => {
  assert.deepEqual(defaults(mathLab), { quantity: 'volt', value: '10' });
  const all = text('volt', '10');
  assert.match(all, /10\.000001067 V/);
  assert.match(all, /\+1\.067 µV/);
  assert.match(all, /1990 volt was a little larger/);
});

test('Given 10000 ohm, then the lab shows 10000.000177937 ohm and names the ohm', () => {
  const all = text('ohm', '10000');
  assert.match(all, /10000\.000177937 Ω/);
  assert.match(all, /\+177\.9 µΩ/);
  assert.match(all, /1990 ohm was a little larger/);
});

test('Given a value out of range or not a number, then the lab refuses it', () => {
  for (const value of ['', 'ten', '-1', '100001', '1e3'])
    assert.throws(() => runMathLab(mathLab, { quantity: 'volt', value }), InputError, value);
  assert.throws(() => runMathLab(mathLab, { quantity: 'amp', value: '1' }), InputError);
});

test('Given the Guess, then the answer is about one microvolt', () => {
  assert.equal(guess.choices[guess.answer], 'about 1 microvolt');
  assert.equal(guess.choices.length, 3);
});
