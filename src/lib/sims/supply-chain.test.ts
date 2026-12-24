import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { index, band, fraction, mathLab, guess, MAX_OTHERS } from './supply-chain.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given shares of 70, 10, 10, 10, when squared and added, then the index is 0.52; four at 25 give 0.25', () => {
  assert.equal(index(70, 3), 0.52);
  assert.equal(index(25, 3), 0.25);
  assert.equal(index(100, 3), 1);
  assert.equal(index(10, 9), 0.1);
});

test('Given any market, then the index matches a direct sum of squares and is never below 1/n', () => {
  for (let first = 1; first <= 100; first++) {
    for (let others = 1; others <= MAX_OTHERS; others++) {
      const shares = [first / 100, ...Array(others).fill((100 - first) / 100 / others)];
      const direct = shares.reduce((a, s) => a + s * s, 0);
      assert.ok(Math.abs(index(first, others) - direct) < 1e-12);
      assert.ok(index(first, others) >= 1 / shares.length - 1e-12);
    }
  }
});

test('Given the edges of the bands, then 0.25 is moderate and 0.15 is moderate', () => {
  assert.match(band(25, 3), /^Moderately/);
  assert.match(band(70, 3), /^Highly/);
  assert.match(band(10, 9), /^Below/);
  // 30% and six others: (900*6 + 4900) / 60000 = 0.1717.
  assert.match(band(30, 6), /^Moderately/);
  const exact = fraction(25, 3);
  assert.equal(4 * exact.top, exact.bottom);
});

test('Given a share or count outside the range, then it is refused', () => {
  for (const first of ['0', '101', '2.5', 'many', '']) assert.throws(() => runMathLab(mathLab, { first, others: '3' }), InputError, first);
  assert.throws(() => runMathLab(mathLab, { first: '50', others: '21' }), InputError);
});

test('the lab: the start market, and no claim about shortage', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.map((r) => r.value), ['10%', '0.52', 'Highly concentrated (above 0.25)', 'The index cannot say']);
  assert.equal(guess.choices[guess.answer], 'Market one');
});

test('Given the page, then warnings sit by the figures and "bottleneck" stays inside one quoted view', () => {
  const page = readFileSync(new URL('../../content/stops/supply-chain.mdx', import.meta.url), 'utf8');
  assert.equal(page.match(/bottleneck/gi)!.length, 1);
  assert.match(page, /Two authors argue[^\n]*bottleneck/);
  assert.ok(page.match(/^myth:[\s\S]*?truth: "(.*)"$/m)![1].includes('US government'));
  for (const text of ['24 December 2026', 'sells', 'semiconductors', 'sellers are made up', 'not whether something is short']) assert.ok(page.includes(text), text);
});
