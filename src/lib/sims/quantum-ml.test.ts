import test from 'node:test';
import assert from 'node:assert/strict';
import { bill, SIZES, mathLab, guess } from './quantum-ml.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Smallest k with 2^k >= n, counted without logarithms.
function doublings(n: number): number {
  let k = 0;
  for (let reach = 1; reach < n; reach *= 2) k++;
  return k;
}

test('Given each data size, then a run takes the loading steps plus one step per doubling', () => {
  assert.deepEqual(SIZES, [1e3, 1e6, 1e9]);
  for (const n of SIZES)
    for (const outputs of [1, 100, n]) {
      assert.equal(bill(n, 'load', outputs).quantum, outputs * (n + doublings(n)));
      assert.equal(bill(n, 'ready', outputs).quantum, outputs * doublings(n));
      assert.equal(bill(n, 'load', outputs).classical, n);
    }
});

test('Given a million numbers, then the hand sums hold', () => {
  assert.equal(bill(1e6, 'load', 1).quantum, 1_000_020);
  assert.equal(bill(1e6, 'ready', 1).quantum, 20);
  assert.equal(bill(1e6, 'load', 100).quantum, 100_002_000);
  assert.equal(bill(1e6, 'ready', 1e6).quantum, 20_000_000);
});

test('Given a size or output count that is not a positive whole number, then there is no bill', () => {
  for (const bad of [0, -1, 1.5, NaN, Infinity]) {
    assert.throws(() => bill(bad, 'load', 1), InputError);
    assert.throws(() => bill(1000, 'load', bad), InputError);
  }
  assert.throws(() => bill(1000, 'ready', 1001), InputError);
});

const text = (size: string, data: string, outputs: string) =>
  runMathLab(mathLab, { size, data, outputs }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the verdict words match the counts', () => {
  assert.deepEqual(defaults(mathLab), { size: '1000000', data: 'load', outputs: '1' });
  const first = text('1000000', 'load', '1');
  assert.ok(first.includes('1,000,020') && first.includes('about the same'), first);
  assert.ok(text('1000000', 'ready', '1').includes('50,000 times fewer'), text('1000000', 'ready', '1'));
  assert.ok(text('1000000', 'load', '100').includes('100 times more'), text('1000000', 'load', '100'));
  assert.ok(text('1000000', 'ready', 'all').includes('20 times more'), text('1000000', 'ready', 'all'));
  assert.throws(() => runMathLab(mathLab, { size: '7', data: 'load', outputs: '1' }), InputError);
  assert.throws(() => runMathLab(mathLab, { size: '1000', data: 'other', outputs: '1' }), InputError);
});

test('Given the guess, then the answer follows from the count', () => {
  assert.equal(guess.choices[guess.answer], 'About a million');
});
