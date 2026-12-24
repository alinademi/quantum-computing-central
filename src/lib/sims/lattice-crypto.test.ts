import test from 'node:test';
import assert from 'node:assert/strict';
import { publicRows, roundTrip, mathLab, guess } from './lattice-crypto.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const coefficients = [[3, 9], [14, 2], [7, 11], [10, 5]], errors = [1, 0, -1, 1];
const subsets = [...Array(15).keys()].map((n) => [1, 2, 3, 4].filter((i) => ((n + 1) >> (i - 1)) & 1));

test('Given the secret 5, 8 and small errors, then the public rows are those of the worked example', () => {
  assert.deepEqual(publicRows(1), [[3, 9, 19], [14, 2, 17], [7, 11, 7], [10, 5, 22]]);
});

test('Given rows 1, 3 and 4 and the bit 1, then the owner reads 1 from 12', () => {
  assert.deepEqual(roundTrip(1, [1, 3, 4], 1), { u: [20, 2], v: 13, difference: 12, errorSum: 1, read: 1 });
});

test('Given any bit, rows and error size, then the bit read depends only on the errors added', () => {
  for (const bit of [0, 1])
    for (const rows of subsets)
      for (const size of [0, 1, 4, 7]) {
        // Adding 0 turns the -0 of size 0 times -1 into 0.
        const sum = size * rows.reduce((s, i) => s + errors[i - 1], 0) + 0;
        // 11 stands for the bit 1. Of the numbers 0 to 22, those from 6 to 16 are nearer 11 than 0.
        const at = (((bit * 11 + sum) % 23) + 23) % 23, read = at >= 6 && at <= 16 ? 1 : 0;
        const run = roundTrip(bit, rows, size);
        assert.equal(run.errorSum, sum);
        assert.equal(run.difference, at);
        assert.equal(run.read, read);
        if (Math.abs(sum) <= 5) assert.equal(run.read, bit);
      }
});

test('Given the public rows, then trying all 529 secrets finds one that fits', () => {
  const fits: number[][] = [];
  for (let s = 0; s < 23; s++)
    for (let t = 0; t < 23; t++)
      if (publicRows(1).every(([a, c, b]) => [0, 1, 22].includes((((b - a * s - c * t) % 23) + 23) % 23))) fits.push([s, t]);
  assert.deepEqual(fits, [[5, 8]]);
});

const text = (bit: string, rows: string, size: string) => runMathLab(mathLab, { bit, rows, size }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows the worked example and says it is not secure', () => {
  assert.deepEqual(defaults(mathLab), { bit: '1', rows: '1 3 4', size: '1' });
  const out = text('1', '1 3 4', '1');
  for (const part of ['(3, 9, 19), (14, 2, 17), (7, 11, 7), (10, 5, 22)', 'u = (20, 2), v = 13', 'v − u·s, mod 23: 12', 'Bit read: 1, as sent', 'The toy is not secure']) assert.ok(out.includes(part), part + ' in ' + out);
});

test('Given errors seven times larger, then the lab reads the wrong bit', () => {
  assert.match(text('1', '1 3 4', '7'), /Bit read: 0, wrong/);
});

test('Given bad rows, a bad bit or a bad size, then the lab refuses them', () => {
  for (const rows of ['', '0', '5', '1 1', 'a', '1.5']) assert.throws(() => text('1', rows, '1'), InputError, rows);
  assert.throws(() => text('2', '1', '1'), InputError);
  assert.throws(() => text('1', '1', '3'), InputError);
});

test('Given the Guess, then errors seven times larger give the wrong bit', () => {
  assert.equal(guess.choices[guess.answer], '0, the wrong bit');
  assert.equal(guess.choices.length, 3);
});
