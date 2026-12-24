import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STEPS, budget, guess, mathLab, starting } from './qccd.ts';
import { defaults, runMathLab } from './math-lab.ts';

test('every duration is the one in the paper’s two tables', () => {
  // Typed again from Tables II and III, PDF page 8.
  assert.deepEqual(Object.fromEntries(STEPS.map((s) => [s.key, s.us])),
    { within: 58, between: 283, split: 128, swap: 200, cool1: 550, cool2: 850, cool3: 650, gate: 25 });
});

test('the starting setting: one shift, two splits or combines, three cooling stages, one gate', () => {
  // Given the starting counts, when the steps are added end to end, then the totals are the hand sums.
  assert.deepEqual(budget(starting), { move: 283 + 256, cool: 550 + 850 + 650, gate: 25, total: 2614 });
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value),
    ['2614 µs', '539 µs, 20.6%', '2050 µs, 78.4%', '25 µs, 1.0%']);
});

test('nothing chosen gives zero, and a gate alone is the whole time', () => {
  const none = Object.fromEntries(STEPS.map((s) => [s.key, '0']));
  assert.deepEqual(runMathLab(mathLab, none).map((r) => r.value), ['0 µs', '0 µs, 0%', '0 µs, 0%', '0 µs, 0%']);
  assert.equal(runMathLab(mathLab, { ...none, gate: '1' })[3].value, '25 µs, 100.0%');
});

test('each step adds exactly its own duration', () => {
  for (const s of STEPS) for (let n = 0; n <= s.max; n++) {
    const b = budget({ ...starting, [s.key]: n });
    assert.equal(b.total, 2614 + (n - s.start) * s.us);
    assert.equal(b.total, b.move + b.cool + b.gate);
  }
});

test('a count outside the list is refused', () => {
  assert.throws(() => mathLab.run({ ...defaults(mathLab), gate: '5' }), /Choose 0 to 4/);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), gate: '-1' }), /listed value/);
});

test('the guess answer is the small share', () => {
  assert.equal(guess.choices[guess.answer], 'About 1%');
});
