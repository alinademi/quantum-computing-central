import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mean, median, parseDeals, mathLab, guess } from './investment.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given nine deals of 5 and one of 465, then the average is 51 and the median is 5', () => {
  const sizes = parseDeals('5 5 5 5 5 5 5 5 5 465');
  assert.equal(mean(sizes), 51);
  assert.equal(median(sizes), 5);
  assert.equal(guess.choices[guess.answer], '51 million');
});

test('Given an even or odd count in any order, then the median is the middle of the sorted list', () => {
  assert.equal(median([9, 1, 5]), 5);
  assert.equal(median([10, 2, 8, 4]), 6);
  assert.equal(median([7]), 7);
});

test('Given bad input, then it is refused', () => {
  // A comma is refused, so that 1,000 is never read as two deals.
  for (const deals of ['', 'five', '-5', '2.5', '100001', '1,000', '1, 2', Array(21).fill('1').join(' ')]) {
    assert.throws(() => runMathLab(mathLab, { deals }), InputError, deals);
  }
  assert.deepEqual(parseDeals(' 1  2\t3\n4 '), [1, 2, 3, 4]);
});

test('the lab: the start list, and no claim about a machine', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.map((r) => r.value), ['10', '510 million', '51 million', '5 million', '9 of 10', 'Not in these numbers']);
});

test('Given the page, then it gives no advice, no share price and dates the company figures', () => {
  const page = readFileSync(new URL('../../content/stops/investment.mdx', import.meta.url), 'utf8');
  assert.equal(page.match(/not investment advice/gi)!.length, 1);
  for (const text of ['as of October 2025', '5 November 2026', '30 September 2026', 'US$9.1 million', 'US$118 million', 'non-cash']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /McKinsey|share price|stock price|still losing|buy now|good investment|undervalued|overvalued/i);
});
