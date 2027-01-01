import test from 'node:test';
import assert from 'node:assert/strict';
import { LONG, TURN, report, second, sum } from './vectors.ts';

const dial = Array.from({ length: TURN.max / TURN.step + 1 }, (_, i) => i * TURN.step);

test('the length is that of the two columns added, at every turn', () => {
  for (const t of dial) {
    const [x, y] = second(t);
    assert(Math.abs(Math.hypot(x, y) - LONG) < 1e-12);
    assert(Math.abs(sum(t) - Math.hypot(LONG + x, y)) < 1e-12, `${t}`);
  }
});
test('worked values, by hand', () => {
  assert.deepEqual([0, 120, 180].map(sum), [10, 5, 0]);
  assert(Math.abs(sum(60) - 5 * Math.sqrt(3)) < 1e-12);
  assert(Math.abs(sum(90) - 5 * Math.SQRT2) < 1e-12);
});
test('only 120 degrees gives one arrow, and the length falls all the way from 10 to 0', () => {
  assert.deepEqual(dial.filter((t) => Math.abs(sum(t) - LONG) < 1e-9), [120]);
  for (let i = 1; i < dial.length; i++) assert(sum(dial[i]) < sum(dial[i - 1]));
});
test('the words', () => {
  assert.match(report(90), /^The sum is about 7\.07 long, longer than one arrow/);
  assert.match(report(135), /^The sum is about 3\.83 long, shorter than one arrow/);
  assert.match(report(120), /^The sum is 5 long, exactly as long as each arrow/);
  assert.match(report(180), /^The sum is 0\./);
});
