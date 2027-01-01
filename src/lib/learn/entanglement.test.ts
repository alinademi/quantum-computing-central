import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, inner, tensor, fromBloch, type State } from '../quantum.ts';
import { ANGLE, PAIRS, best, ket, match, num, one, product, report } from './entanglement.ts';

const dial = Array.from({ length: (ANGLE.max - ANGLE.min) / ANGLE.step + 1 }, (_, i) => ANGLE.min + i * ANGLE.step);
const state = (t: readonly number[]): State => t.map((x) => c(x));

test('products and matches are what the tensor product gives, at every setting', () => {
  for (const a of dial) for (const b of dial) {
    const pair = tensor(state(one(a)), state(one(b)));
    product(a, b).forEach((x, i) => assert(Math.abs(x - pair[i].re) < 1e-12));
    PAIRS.forEach(({ table }, i) => assert(Math.abs(match(i, a, b) - abs2(inner(state(table), pair))) < 1e-12));
  }
});
test('each wanted table is a state; the split test tells which can be made', () => {
  for (const { table: [p, q, r, s], splits } of PAIRS) {
    assert(Math.abs(p * p + q * q + r * r + s * s - 1) < 1e-12);
    assert.equal(Math.abs(p * s - q * r) < 1e-12, splits);
  }
});
test('the best match: 100, 50, 100 and 80%, met on the dial and never passed, also with complex states', () => {
  assert.deepEqual(PAIRS.map((_, i) => +best(i).toFixed(12)), [1, 0.5, 1, 0.8]);
  PAIRS.forEach(({ table }, i) => {
    const top = Math.max(...dial.flatMap((a) => dial.map((b) => match(i, a, b))));
    assert(Math.abs(top - best(i)) < 1e-12, `${i}`);
    // Every direction of both Bloch spheres, in steps of 30 degrees.
    for (let t = 0; t <= 180; t += 30) for (let f = 0; f < 360; f += 30) for (let u = 0; u <= 180; u += 30) for (let g = 0; g < 360; g += 30) {
      const rad = Math.PI / 180, pair = tensor(fromBloch(t * rad, f * rad), fromBloch(u * rad, g * rad));
      assert(abs2(inner(state(table), pair)) <= best(i) + 1e-12);
    }
  });
});
test('a full match means equal tables, sign and all', () => {
  PAIRS.forEach(({ table, splits }, i) => { for (const a of dial) for (const b of dial) if (match(i, a, b) > 1 - 1e-9) {
    assert(splits);
    product(a, b).forEach((x, j) => assert(Math.abs(x - table[j]) < 1e-9));
  } });
});
test('no setting shows the best percent, or a full match, without reaching it', () => {
  PAIRS.forEach((_, i) => { for (const a of dial) for (const b of dial) {
    const shown = report(i, a, b).split('.')[0], top = `Match ${Math.round(best(i) * 100)}%`;
    if (shown === top) assert(match(i, a, b) > best(i) - 1e-9, `${i} ${a} ${b}`);
  } });
});
test('the verdict stands exactly at the best match, and for a pair that does not split only after four settings', () => {
  const verdict = (words: string) => /splits:|does not split:/.test(words);
  PAIRS.forEach(({ splits }, i) => { for (const a of dial) for (const b of dial) {
    const top = match(i, a, b) > best(i) - 1e-9;
    assert.equal(verdict(report(i, a, b)), top, `${i} ${a} ${b}`);
    for (const tries of [0, 3]) assert.equal(verdict(report(i, a, b, tries)), top && splits);
  } });
});
test('the words', () => {
  assert.match(report(0, 0, 0), /^Match 25%\. Your two states do not make/);
  assert.match(report(0, 45, 45), /^Match 100%\. This pair splits/);
  assert.match(report(2, 45, 45), /^Match 0%\. Your two states do not make/);
  assert.match(report(2, 45, -45), /^Match 100%\. This pair splits/);
  assert.match(report(1, 45, 45), /^Match 50%\. No two states get further than 50%/);
  assert.match(report(3, 0, 0), /^Match 80%\. No two states get further than 80%/);
  assert.equal(ket(-45), '0.71|0⟩ − 0.71|1⟩');
  assert.equal(ket(0), '1.00|0⟩ + 0.00|1⟩');
  assert.equal(num(-1e-17), '0.00');
});
