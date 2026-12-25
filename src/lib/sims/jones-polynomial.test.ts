import test from 'node:test';
import assert from 'node:assert/strict';
import { crossing, lab } from './jones-polynomial.ts';

// Sign from the drawing alone: both strands run down the braid. The screen y axis grows downward.
const down = ([x1, y1, x2, y2]: readonly number[]) => { const s = Math.sign(y2 - y1); return [s * (x2 - x1), -s * (y2 - y1)]; };

test('Given the drawn crossing, When both strands run the same way along the braid, Then its sign is positive', () => {
  const [ox, oy] = down(crossing.over), [ux, uy] = down(crossing.under);
  assert.ok(ox * uy - oy * ux > 0, 'over strand turned counterclockwise must reach the under strand');
});
