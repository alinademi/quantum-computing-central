import test from 'node:test';
import assert from 'node:assert/strict';
import { CASES, days, written, mathLab, guess } from './classical-pushback.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given two dates, then whole days are counted across months and leap days', () => {
  assert.equal(days('2023-06-14', '2023-06-26'), 12);
  assert.equal(days('2024-02-28', '2024-03-01'), 2);
  assert.equal(days('2023-02-28', '2023-03-01'), 1);
  assert.equal(written('2016-03-29'), '29 March 2016');
});

test('Given the cases, then each reply is later than its claim and the counts are the hand counts', () => {
  assert.deepEqual(CASES.map((c) => days(c.claimed, c.replied)), [743, 12, 707, 370, 371, 833]);
});

test('Given the lab, then every case shows seven rows and another value is refused', () => {
  for (const c of CASES) {
    const rows = runMathLab(mathLab, { ...defaults(mathLab), case: c.id });
    assert.equal(rows.length, 7);
    assert.ok(rows.every((r) => r.value && !/NaN|undefined/.test(r.value)));
  }
  assert.throws(() => mathLab.run({ case: 'none' }), InputError);
});

test('Given the guess, then 12 days is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], '12 days');
});
