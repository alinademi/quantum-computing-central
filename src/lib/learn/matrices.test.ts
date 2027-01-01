import test from 'node:test';
import assert from 'node:assert/strict';
import { c, matMul, matVec, type Matrix } from '../quantum.ts';
import { LETTER, RANGE, START, TILES, apply, covers, path, report, reports, step, type Matrix2 } from './matrices.ts';

const full = ([a, b, x, d]: Matrix2): Matrix => [[c(a), c(b)], [c(x), c(d)]];
const flat = (m: Matrix) => m.flat().map((z) => z.re);
const values = [-1, 0, 1, 2], all = values.flatMap((a) => values.flatMap((b) => values.flatMap((x) => values.map((d) => [a, b, x, d] as Matrix2))));

test('a corner lands on a column, and every point where the matrix rule sends it, for all 256 matrices', () => {
  assert.equal(all.length, 256);
  for (const m of all) {
    assert.deepEqual([apply(m, [1, 0]), apply(m, [0, 1])], [[m[0], m[2]], [m[1], m[3]]]);
    for (const p of LETTER.flat()) {
      const want = matVec(full(m), [c(p[0]), c(p[1])]), got = apply(m, p);
      got.forEach((v, i) => assert(Math.abs(v - want[i].re) < 1e-12));
    }
  }
});
test('tile 2 is tall after slant, tile 3 slant after tall: the later step stands on the left', () => {
  const slant = full([1, 1, 0, 1]), tall = full([1, 0, 0, 2]);
  assert.deepEqual(flat(matMul(tall, slant)), [...TILES[1].matrix]);
  assert.deepEqual(flat(matMul(slant, tall)), [...TILES[2].matrix]);
  // Step by step, by hand: the corner (0, 1) goes to (1, 1), then (1, 2); the other order to (0, 2), then (2, 2).
  assert.deepEqual([apply(TILES[1].matrix, [0, 1]), apply(TILES[2].matrix, [0, 1])], [[1, 2], [2, 2]]);
});
test('each tile is covered by one matrix only, and drawn alike only then', () => {
  TILES.forEach(({ matrix }, i) => {
    assert.equal(all.filter((m) => covers(i, m)).length, 1);
    assert.deepEqual(all.filter((m) => path(m, LETTER[0], 40) === path(matrix, LETTER[0], 40)), [matrix]);
  });
});
test('steps stay in the range; the words', () => {
  assert.deepEqual(step(START, 1, 1), [1, 1, 0, 1]);
  assert.deepEqual(step([2, -1, 0, 0], 0, 1), [2, -1, 0, 0]);
  assert.deepEqual(step([2, -1, 0, 0], 1, -1), [2, -1, 0, 0]);
  assert.equal(RANGE.max - RANGE.min, values.length - 1);
  assert.match(report(0, START), /^Not covered yet\. The round corner is at \(1, 0\): in place\. The square corner is at \(0, 1\): not yet right\./);
  assert.match(report(0, [1, 1, 0, 1]), /^Covered\. Each column/);
  assert.match(report(2, [0, 2, 0, 2]), /round corner is at \(0, 0\): not yet right\. The square corner is at \(2, 2\): in place\./);
  assert(all.every((m) => report(0, m).length <= reports()[0].length || covers(0, m)));
});

test('a corner is "in place" exactly when both numbers of its column are right, for every tile and setting', () => {
  const values = [-1, 0, 1, 2];
  for (const [tile, { matrix }] of TILES.entries()) for (const a of values) for (const b of values) for (const c of values) for (const d of values) {
    if (covers(tile, [a, b, c, d])) continue;
    const words = report(tile, [a, b, c, d]), said = (mark: string) => new RegExp(`The ${mark} corner is at \\([^)]*\\): in place\\.`).test(words);
    assert.deepEqual([said('round'), said('square')], [a === matrix[0] && c === matrix[2], b === matrix[1] && d === matrix[3]], words);
  }
});
