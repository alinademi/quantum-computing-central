import test from 'node:test';
import assert from 'node:assert/strict';
import { basis, controlled, X } from '../quantum.ts';
import { EMPTY, START, active, input, meetings, output, report, reports, slots, solved, type Bit, type Table } from './toffoli.ts';

const tables: Table[] = [false, true].flatMap((a) => [false, true].flatMap((b) => Array.from({ length: 16 }, (_, m): Table =>
  ({ a, b, ones: [(m >> 3) as Bit, ((m >> 2) & 1) as Bit, ((m >> 1) & 1) as Bit, (m & 1) as Bit] }))));
// Independent: the Toffoli gate as two controls and an X on the third qubit.
const toffoli = (k: number) => input(controlled(basis(3, k), X, [0, 1], 2).findIndex((z) => z.re === 1));

test('AND alone: three inputs meet at 0', () => {
  assert.deepEqual([...meetings(EMPTY)], [['0', [0, 2, 4]]]);
  assert.deepEqual(active(EMPTY), [0, 2, 4, 6]);
  assert.deepEqual(slots(EMPTY), ['0', '1']);
});
test('one kept bit still joins two inputs, two kept bits join none', () => {
  assert.deepEqual([...meetings({ ...EMPTY, a: true })], [['00', [0, 2]]]);
  assert.deepEqual([...meetings({ ...EMPTY, b: true })], [['00', [0, 4]]]);
  assert.deepEqual(active({ ...EMPTY, a: true, b: true }).filter((k) => k % 2 === 0).map((k) => output({ ...EMPTY, a: true, b: true }, k)), ['000', '010', '100', '111']);
});
test('of all 16 ways to send the t = 1 inputs, only one has no meeting, and it is the Toffoli gate', () => {
  const good = tables.filter(solved);
  assert.equal(good.length, 1);
  assert.deepEqual(good[0].ones, [1, 1, 1, 0]);
  for (let k = 0; k < 8; k++) assert.equal(output(good[0], k), toffoli(k));
});
test('every report matches its table', () => {
  for (const t of tables) for (const tapped of [false, true]) {
    const words = report(t, tapped);
    // Counted apart from meetings(): inputs whose output another input has too.
    const outs = active(t).map((k) => output(t, k)), shared = outs.filter((o) => outs.indexOf(o) !== outs.lastIndexOf(o)).length;
    assert.equal(/Toffoli/.test(words), t.a && t.b && shared === 0, words);
    assert.equal(words === START, !t.a && !t.b);
    assert.equal(/still meet at/.test(words), t.a !== t.b);
    if (t.a !== t.b) assert(words.includes(t.a ? 'Keeping a: the inputs 00 and 01 still meet at 00' : 'Keeping b: the inputs 00 and 10 still meet at 00'), words);
    if (t.a && t.b && shared && tapped) assert(words.startsWith(`${shared} lines still meet`), words);
    assert.equal(/^No (two )?lines meet/.test(words), t.a && t.b && shared === 0, words);
    assert.equal(/Tap the input of a thick new line to move it\.$/.test(words), t.a && t.b && shared > 0 && !tapped);
  }
  assert.doesNotMatch(START, /Toffoli|both/);
});
test('the room list holds every report', () => {
  const list = new Set(reports());
  for (const t of tables) for (const tapped of [false, true]) assert(list.has(report(t, tapped)));
});

test('with t at 1 and no change yet, three new lines meet an old one and the fourth has its own place', () => {
  const t: Table = { a: true, b: true, ones: [0, 0, 0, 0] };
  assert.deepEqual([...meetings(t).values()], [[0, 1], [2, 3], [4, 5]]);
  assert.match(report(t, false), /three of the new lines meet an old one: they are thick/);
});
