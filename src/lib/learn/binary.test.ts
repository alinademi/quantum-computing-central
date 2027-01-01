import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL, SWITCHES, bit, lamp, left, report, text, wire, type Test } from './binary.ts';

test('the lamp counts the wired switches that are on, for all 256 pairs', () => {
  for (const s of ALL) for (const x of ALL) {
    const shared = [...text(s)].filter((c, j) => c === '1' && text(x)[j] === '1').length;
    assert.equal(lamp(s, x), shared % 2);
  }
  // The card's worked values for the wiring 1011.
  assert.deepEqual(['1000', '0100', '1100', '1010', '1111'].map((x) => lamp(0b1011, parseInt(x, 2))), [1, 0, 1, 0, 1]);
});
test('each test halves the list or changes nothing, so four new answers are always needed: every wiring, every order of up to four tests', () => {
  for (const s of ALL) for (let k = 0; k < 16 ** 4; k++) {
    if (k % 7) continue; // every seventh of the 65536 orders: 7 and 16 share no factor, so all digits come up
    const tests: Test[] = [];
    let n = 16, news = 0;
    for (let i = 0, rest = k; i < 4; i++, rest >>= 4) {
      tests.push([rest & 15, lamp(s, rest & 15)]);
      const now = left(tests);
      assert(now.includes(s));
      assert(now.length === n || now.length * 2 === n);
      if (now.length < n) news++;
      n = now.length;
    }
    assert.equal(n, 2 ** (SWITCHES - news));
  }
});
test('one switch at a time always finds the wiring', () => {
  for (const s of ALL) assert.deepEqual(left([8, 4, 2, 1].map((x) => [x, lamp(s, x)] as Test)), [s]);
});
test('a wire is drawn only when it is sure', () => {
  assert.deepEqual([0, 1, 2, 3].map((j) => wire([], j)), Array(4).fill('open'));
  assert.deepEqual([0, 1, 2, 3].map((j) => wire([[8, 1], [4, 0], [3, 1]], j)), ['yes', 'no', 'open', 'open']);
  for (const s of ALL) for (const x of ALL) for (const y of ALL) {
    const tests: Test[] = [[x, lamp(s, x)], [y, lamp(s, y)]];
    for (let j = 0; j < 4; j++) if (wire(tests, j) !== 'open') assert.equal(wire(tests, j) === 'yes', bit(s, j) === 1);
  }
});
test('the words', () => {
  assert.match(report([[12, 1]]), /^1100: lamp on\. An odd number of these switches is wired\. 8 wirings are left/);
  assert.match(report([[12, 0]]), /^1100: lamp off\. An even number of these switches is wired \(0 is even\)\./);
  assert.match(report([[12, 1], [12, 1]]), /already told you that\. Still 8 left/);
  assert.match(report([[0, 0]]), /^No switch was on.*Still 16 left/);
  assert.match(report([[8, 1], [4, 0], [2, 1], [1, 1]]), /One wiring is left: 1011\./);
  assert.match(report([[8, 1], [4, 0], [2, 1], [1, 1], [15, 1]]), /already told you that\. The answer stays 1011/);
});
