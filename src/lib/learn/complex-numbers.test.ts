import test from 'node:test';
import assert from 'node:assert/strict';
import { c, mul } from '../quantum.ts';
import { IZ, JOBS, RANGE, Z, end, report, show, there, walk, type Pair } from './complex-numbers.ts';

const product = (a: Pair, b: Pair) => { const p = mul(c(...a), c(...b)); return [p.re, p.im].map((v) => v + 0); };
const counts = Array.from({ length: RANGE.max - RANGE.min + 1 }, (_, i) => RANGE.min + i), all = counts.flatMap((u) => counts.map((v) => [u, v] as Pair));

test('u copies of z and v copies of iz end at (u + iv)·z, for all 25 walks', () => {
  assert.equal(all.length, 25);
  assert.deepEqual(product([0, 1], Z), [...IZ]);
  for (const at of all) {
    assert.deepEqual(end(at).map((v) => v + 0), product(at, Z));
    const steps = walk(at);
    assert.equal(steps.length, Math.abs(at[0]) + Math.abs(at[1]));
    assert.deepEqual((steps.at(-1)?.to ?? [0, 0]).map((v) => v + 0), product(at, Z));
    steps.forEach((s, i) => { if (i) assert.deepEqual(s.from, steps[i - 1].to); });
  }
});
test('the three products, by hand; each has one walk only', () => {
  assert.deepEqual(JOBS.map((j) => end(j.w)), [[1, 3], [3, 4], [5, 0]]);
  JOBS.forEach((j, i) => {
    assert.equal(all.filter((at) => there(i, at)).length, 1);
    assert.equal(all.filter((at) => String(end(at)) === String(end(j.w))).length, 1);
    assert(j.done.includes(`= ${show(end(j.w))}.`));
  });
  // Both z·z and z times its mirror image are |z|² = 5 long; only the second is on the flat line.
  assert.deepEqual(JOBS.slice(1).map((j) => Math.hypot(...end(j.w))), [5, 5]);
});
test('numbers in words', () => {
  assert.deepEqual(([[0, 0], [0, 1], [0, -1], [0, 5], [-1, 2], [2, -1], [-3, 0], [1, -4]] as Pair[]).map(show), ['0', 'i', '−i', '5i', '−1 + 2i', '2 − i', '−3', '1 − 4i']);
  assert.match(report(0, [0, 0]), /^You are at 0, the start\. The ring is at 1 \+ 3i/);
  assert.match(report(0, [2, 0]), /^You are at 4 \+ 2i\. The ring is at 1 \+ 3i/);
  assert.match(report(2, [2, -1]), /flat line, at its size squared/);
});
