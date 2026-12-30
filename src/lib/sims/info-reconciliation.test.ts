import test from 'node:test';
import assert from 'node:assert/strict';
import { checkValue, reconcile, blockFailure, usableErrorRate, mathLab, guess } from './info-reconciliation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
const words = [...Array(128).keys()].map((n) => [...n.toString(2).padStart(7, '0')].map(Number));
// The three parity checks written out, positions 1 to 7: each counts the positions whose number has that binary digit.
const parities = (w: number[]) => [w[3] ^ w[4] ^ w[5] ^ w[6], w[1] ^ w[2] ^ w[5] ^ w[6], w[0] ^ w[2] ^ w[4] ^ w[6]];
const differ = (a: number[], b: number[]) => a.map((v, i) => (v === b[i] ? 0 : i + 1)).filter(Boolean);

test('Given any 7 bits, then the check value is the three parities read as a number', () => {
  for (const w of words) assert.equal(checkValue(w), parities(w).reduce((n, bit) => 2 * n + bit, 0));
});

test('Given no error or one error, then Bob ends with the bits of Alice', () => {
  for (const alice of words)
    for (let j = 0; j <= 7; j++) {
      const bob = alice.map((v, i) => (i === j - 1 ? v ^ 1 : v));
      assert.deepEqual(reconcile(alice, bob), alice);
    }
});

test('Given two errors, then Bob ends with three wrong places', () => {
  for (const alice of [words[0], words[89]])
    for (let j = 0; j < 7; j++)
      for (let k = j + 1; k < 7; k++) {
        const bob = alice.map((v, i) => (i === j || i === k ? v ^ 1 : v));
        assert.equal(differ(alice, reconcile(alice, bob)).length, 3);
      }
});

test('Given errors at rate 0.02, then the block fails about 0.8% of the time', () => {
  // Count every error pattern with its chance, and ask the decoder.
  for (const q of [0.02, 0.05, 0.3]) {
    let failed = 0;
    for (const error of words) {
      const weight = error.reduce((s, v) => s + v, 0), bob = words[89].map((v, i) => v ^ error[i]);
      if (differ(words[89], reconcile(words[89], bob)).length) failed += q ** weight * (1 - q) ** (7 - weight);
    }
    close(blockFailure(q), failed, 1e-12);
  }
  close(blockFailure(0.02), 0.00786, 5e-5);
});

test('Given an efficiency, then the largest usable error rate solves 1 = (1 + f) h(Q)', () => {
  for (const [f, percent] of [[1, 11.0], [1.036, 10.71], [1.166, 9.77]]) close(100 * usableErrorRate(f), percent, 0.01);
});

const text = (alice: string, flips: string) => runMathLab(mathLab, { alice, flips }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then one error at position 5 is found with 3 bits sent', () => {
  assert.deepEqual(defaults(mathLab), { alice: '1011001', flips: '5' });
  const out = text('1011001', '5');
  for (const part of ["Bob's bits: 1011101", "Alice's check value, sent in public: 001", "Bob's check value: 100", 'Position Bob flips: 5', 'Places still different: none', 'Bits sent in public: 3 of 7']) assert.ok(out.includes(part), part + ' in ' + out);
});

test('Given two flips, none or a hidden triple, then the lab says what is left wrong', () => {
  assert.match(text('1011001', '5 6'), /Position Bob flips: 3 .*Places still different: 3, 5, 6/);
  assert.match(text('1011001', ''), /Position Bob flips: none .*Places still different: none/);
  assert.match(text('1011001', '1 2 3'), /Position Bob flips: none .*Places still different: 1, 2, 3/);
});

test('Given bad bits or positions, then the lab refuses them', () => {
  for (const alice of ['101100', '10110012', '10a1001', '']) assert.throws(() => text(alice, '5'), InputError, alice);
  for (const flips of ['0', '8', '5 5', 'x', '1.5']) assert.throws(() => text('1011001', flips), InputError, flips);
});

test('Given the Guess, then two errors end as three', () => {
  assert.equal(guess.choices[guess.answer], 'Three places are now wrong');
  assert.equal(guess.choices.length, 3);
});
