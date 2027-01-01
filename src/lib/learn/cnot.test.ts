import test from 'node:test';
import assert from 'node:assert/strict';
import { c, cnot, inner, abs, normalize, probs, type State } from '../quantum.ts';
import { START, kind, next, report, reports, swap, type Board, type Fill } from './cnot.ts';

const fills: Fill[] = [-1, 0, 1];
const boards = fills.flatMap((a) => fills.flatMap((b) => fills.flatMap((x) => fills.map((y) => [a, b, x, y] as Board))));
const state = (b: Board): State => normalize(b.map((v) => c(v)));
const used = boards.filter((b) => b.some(Boolean));

test('the traded boxes are what the CNOT gate gives, on all 80 boards', () => {
  assert.equal(used.length, 80);
  for (const b of used) {
    const gate = cnot(state(b), 0, 1), boxes = state(swap(b));
    gate.forEach((z, i) => assert(Math.abs(z.re - boxes[i].re) < 1e-12 && Math.abs(z.im) < 1e-12, `${b}`));
  }
});
test('"Same state" is said exactly when the overlap of before and after has size 1', () => {
  for (const b of used) {
    const same = Math.abs(abs(inner(state(b), cnot(state(b), 0, 1))) - 1) < 1e-12;
    assert.equal(report(b).startsWith('Same state'), same, `${b}`);
  }
});
test('what else each report says holds on every board that gets it', () => {
  const count: Record<string, number> = {};
  for (const b of used) {
    const before = state(b), after = cnot(before, 0, 1), k = kind(b), p = probs(before), q = probs(after);
    count[k] = (count[k] ?? 0) + 1;
    const control1 = p[2] + p[3];
    assert.equal(k === 'control0', control1 < 1e-12, `${b}`);
    if (k === 'signs' || k === 'sign') p.forEach((v, i) => assert(Math.abs(v - q[i]) < 1e-12, `${b}`));
    if (k === 'sign') after.forEach((z, i) => assert(Math.abs(z.re + before[i].re) < 1e-12, `${b}`));
    if (k === 'signs') { assert.deepEqual([0, 1].map((i) => after[i].re), [0, 1].map((i) => before[i].re)); assert(Math.abs(after[2].re + before[2].re) < 1e-12 && before[2].re !== 0); }
    if (k === 'moved') assert.equal([2, 3].filter((i) => p[i] > 1e-12).length, 1);
  }
  // Counted by hand: 8 with 10 and 11 empty; 9 × 2 equal arrows; c = −d gives 2 without and 8 × 2 with an arrow above; one empty: 9 × 4.
  assert.deepEqual(count, { control0: 8, same: 18, sign: 2, signs: 16, moved: 36 });
});
test('a press goes empty, up, down, empty; the start moves; every report is reachable', () => {
  assert.deepEqual([next(0), next(1), next(-1)], [1, -1, 0]);
  assert.match(report(START), /^Not the same state\. One of the boxes/);
  assert.deepEqual([...new Set(boards.map(report))].sort(), reports().sort());
});
