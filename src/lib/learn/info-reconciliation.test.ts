import test from 'node:test';
import assert from 'node:assert/strict';
import { ALICE, PASSES, START_SAY, WRONG, bit, check, differs, label, next, press, start, status, told, type Game } from './info-reconciliation.ts';

// What a listener can work out, the long way: every sum of the asked groups. 2^rank of them.
const spanSize = (asked: number[]) => asked.reduce((set, m) => { for (const s of [...set]) set.add(s ^ m); return set; }, new Set([0])).size;
const parity = (bits: (i: number) => number, group: readonly number[]) => group.reduce((s, i) => s ^ bits(i), 0);
/** Press a block until it flips a bit or matches. */
function hunt(game: Game, pass: number, block: number): Game {
  for (let n = 0; n < 8; n++) {
    const step = next(game, pass, block);
    game = press(game, pass, block).game;
    if (typeof step === 'object' || status(game, pass, block) === 'matches') return game;
  }
  throw new Error('no end');
}

test('each pass holds the 16 places once', () => {
  for (const blocks of PASSES) assert.deepEqual(blocks.flat().sort((a, b) => a - b), Array.from({ length: 16 }, (_, i) => i + 1));
});
test('an ask differs exactly when the two parities of 1s differ, for every group of every pass', () => {
  const g = start();
  for (const group of [...PASSES.flat(), [3], [6, 7], [1, 2], [5, 6]]) assert.equal(differs(g.wrong, group), parity((i) => bit(g, i), group) !== parity((i) => ALICE[i - 1], group), `${group}`);
});
test('the path of the card: 6 bits told after pass 1, 12 at the end, nothing wrong left', () => {
  let g = start();
  for (const block of [0, 1, 2, 3]) g = hunt(g, 0, block);
  assert.deepEqual([g.wrong, told(g.asked)], [[6, 7], 6]);
  assert.match(check(g), /^The lists are not the same yet\. Every block of pass 1 matches/);
  const b = press(press(g, 1, 0).game, 1, 1).game;
  assert.equal(told(b.asked), 7, 'block B follows from the earlier answers');
  g = hunt(b, 1, 0);
  assert.deepEqual([g.wrong, status(g, 0, 1), label(g, 0, 1)], [[7], 'differs', 'Ask half']);
  g = hunt(g, 0, 1);
  assert.deepEqual([g.wrong, told(g.asked), status(g, 1, 1)], [[], 12, 'matches']);
  assert.match(check(g), /^All 16 match\. Told the stranger: 12 bits\. .*fixing it gave away the other\.$/);
  assert.equal(2 ** told(g.asked), spanSize(g.asked));
});
test('"every block of pass 1 matches" needs all four to be asked and to match', () => {
  let g = start();
  for (const block of [0, 1, 2, 3]) {
    assert.doesNotMatch(check(g), /Every block of pass 1 matches/);
    g = press(g, 0, block).game;
  }
  assert.equal(status(g, 0, 0), 'differs');
  assert.doesNotMatch(check(g), /Every block of pass 1 matches/);
  assert.match(check(hunt(g, 0, 0)), /Every block of pass 1 matches/);
  assert.doesNotMatch(check(hunt(start(), 0, 0)), /Every block of pass 1 matches/, 'one asked block is not every block');
});
test('every order of presses ends with Bob equal to Alice, never makes a new error, and counts what a listener knows', () => {
  // Every state reachable with the six blocks, each counted once.
  const seen = new Set<string>(), queue = [start()];
  let done = 0;
  while (queue.length) {
    const g = queue.pop()!;
    for (const [pass, blocks] of PASSES.entries()) for (const block of blocks.keys()) {
      const h = press(g, pass, block).game;
      assert(h.wrong.every((i) => g.wrong.includes(i)));
      h.part.flatMap((x) => x).forEach((part) => { if (part) assert(differs(h.wrong, part)); });
      const asked = [...new Set(h.asked)].sort((a, b) => a - b);
      const key = JSON.stringify([h.wrong, asked, h.seen, h.part]);
      if (seen.has(key)) continue;
      seen.add(key);
      if (!h.wrong.length) { done++; assert.equal(h.flips.find((f) => f.bit === 6 || f.bit === 7)!.pass, 1); assert.match(check(h), /^All 16 match/); assert(told(h.asked) <= 16); }
      else queue.push(h);
    }
  }
  assert(done > 0 && seen.size < 100_000, `${seen.size}`);
});
test('the words', () => {
  assert.match(START_SAY, /Told the stranger: 0 bits\.$/);
  const g = start();
  assert.match(press(g, 0, 1).say, /^Bits 5 to 8 match\./);
  assert.match(press(g, 0, 0).say, /^Bits 1 to 4 differ: an odd number is wrong\. Told the stranger: 1 bit\.$/);
  assert.equal(label(press(g, 0, 0).game, 0, 0), 'Ask half');
  const half = press(press(g, 0, 0).game, 0, 0);
  assert.match(half.say, /^Bits 1 and 2 match: look in the other half\./);
  assert.match(press(half.game, 0, 0).say, /^Bit 3 differs: it is wrong\./);
  assert.equal(label(press(half.game, 0, 0).game, 0, 0), 'Flip bit 3');
  assert.deepEqual([...WRONG], [3, 6, 7]);
});
