import test from 'node:test';
import assert from 'node:assert/strict';
import { nameReason } from './bell-test.ts';

// Built here on its own: all 16 plans fixed in advance, as [a0, a1, b0, b1].
const plans = Array.from({ length: 16 }, (_, i) => [...i.toString(2).padStart(4, '0')].map(Number));
const pairs = [[0, 0], [0, 1], [1, 0], [1, 1]];
const won = (a: number, b: number, x: number, y: number) => (a ^ b) === (x & y);
const wins = ([a0, a1, b0, b1]: number[]) => pairs.filter(([x, y]) => won([a0, a1][x], [b0, b1][y], x, y)).length;
// The menu order.
const [quarter, average, talking, fixed, parity] = [0, 1, 2, 3, 4];

test('Given every plan, then it wins 1 or 3 of the 4 question pairs, so a mix stays between 1/4 and 3/4', () => {
  assert.deepEqual([...new Set(plans.map(wins))].sort(), [1, 3]);
});

test('Given each counterexample, then it breaks only its own assumption and wins every time', () => {
  // Bob sees x.
  assert.equal(pairs.filter(([x, y]) => won(0, x & y, x, y)).length, 4);
  // Only (0, 0) is asked.
  assert.ok(won(0, 0, 0, 0));
  // The plan is chosen for each pair, the pairs still 1/4 each.
  assert.equal(pairs.filter(([x, y]) => plans.some(([a0, a1, b0, b1]) => won([a0, a1][x], [b0, b1][y], x, y))).length, 4);
  assert.match(nameReason.without[talking], /x AND y.*4 of the 4/);
  assert.match(nameReason.without[quarter], /\(0, 0\).*every round/);
  assert.match(nameReason.without[fixed], /depend on the question pair.*1\/4 each.*4 of 4/);
});

test('Given the five lines, then each has one reason from the menu, and the menu is not in line order', () => {
  assert.deepEqual(nameReason.lines.map(line => line.answer), [talking, parity, quarter, fixed, average]);
  assert.equal(nameReason.reasons.length, 5);
  assert.equal(new Set(nameReason.reasons).size, 5);
});

test('Given each of the 25 picks, then its message says what that reason does and what rests on it', () => {
  nameReason.lines.forEach((line, i) => {
    assert.equal(nameReason.messages[i].length, 5);
    nameReason.messages[i].forEach((message, j) => {
      assert.equal(message.startsWith('Right.'), j === line.answer, `line ${i + 1}, reason ${j + 1}`);
      assert.ok(message.endsWith('\n' + nameReason.without[j]), 'the counterexample follows every pick');
      assert.doesNotMatch(message, /\bbound\b/, 'plain word: limit');
    });
  });
  assert.equal(new Set(nameReason.messages.flat()).size, 25);
});

test('Given the task text, then it explains every sign that the lines and reasons use', () => {
  for (const said of ['a ⊕ b is 0 when the two answers are equal and 1 when they differ.', 'x AND y is 1 only when both questions are 1.', 'p(λ) is the chance of that plan.',
    'a(x, λ) is Alice’s answer, set by her question x and the plan; b(y, λ) is Bob’s.', 'Parity means even or odd. Mod 2 keeps only that: 0 for even, 1 for odd.']) assert.ok(nameReason.task.includes(said), said);
});
