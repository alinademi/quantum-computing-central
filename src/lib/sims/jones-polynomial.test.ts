import test from 'node:test';
import assert from 'node:assert/strict';
import { count, crossing, lab } from './jones-polynomial.ts';

// Sign from the drawing alone: both strands run down the braid. The screen y axis grows downward.
const down = ([x1, y1, x2, y2]: readonly number[]) => { const s = Math.sign(y2 - y1); return [s * (x2 - x1), -s * (y2 - y1)]; };

test('Given the drawn crossing, When both strands run the same way along the braid, Then its sign is positive', () => {
  const [ox, oy] = down(crossing.over), [ux, uy] = down(crossing.under);
  assert.ok(ox * uy - oy * ux > 0, 'over strand turned counterclockwise must reach the under strand');
});

test('Given a two-component link, When A turns by 90 degrees, Then t is the same but the root and the value change sign', () => {
  const read = (phi: string) => Object.fromEntries(lab.run({ n: '2', phi }).flatMap(s => s.rows ?? []).map(r => [r.label, r.value]));
  const a = read('0'), b = read('90');
  assert.deepEqual([a['t = A⁻⁴'], a['√t used = A⁻²'], a['Jones value']], ['1', '1', '-2']);
  assert.deepEqual([b['t = A⁻⁴'], b['√t used = A⁻²'], b['Jones value']], ['1', '-1', '2']);
});

test('count: one crossing is singular', () => {
  assert.equal(count(1), '1 crossing');
  assert.equal(count(1, 'positive '), '1 positive crossing');
  assert.equal(count(3, 'positive '), '3 positive crossings');
});
