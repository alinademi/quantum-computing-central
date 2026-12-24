import test from 'node:test';
import assert from 'node:assert/strict';
import { spyGets, mathLab, guess } from './qkd-vs-pqc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Written from the definitions on the page, one row per way of making the key.
// Columns: nothing wrong, math solved later, QKD device off its model, trusted node taken over.
const TABLE = {
  qkd: ['No', 'No', 'Yes', 'Yes'],
  pqc: ['No', 'Yes', 'No', 'No'],
  both: ['No', 'No', 'No', 'No'],
};
const FAILURES = ['none', 'later', 'device', 'node'] as const;

test('Given each way and each single failure, then the lab matches the table', () => {
  for (const [method, row] of Object.entries(TABLE))
    FAILURES.forEach((failure, i) => {
      const rows = runMathLab(mathLab, { method, failure });
      assert.equal(rows[0].value, row[i], `${method} ${failure}`);
      assert.ok(rows[1].value.length > 20);
    });
});

test('Given two failures that open both parts, then the combined key is open too', () => {
  assert.equal(spyGets('both', ['later', 'node']), true);
  assert.equal(spyGets('both', ['later', 'device']), true);
  assert.equal(spyGets('both', ['device', 'node']), false);
  assert.equal(spyGets('both', []), false);
});

test('Given the lab defaults, then the spy does not get the key', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, 'No');
});

test('Given an unknown choice, then the lab says so', () => {
  for (const bad of [{ method: 'other' }, { failure: 'fire' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then only the post-quantum exchange opens later', () => {
  assert.equal(guess.choices[guess.answer], 'Only with the post-quantum key exchange');
});
