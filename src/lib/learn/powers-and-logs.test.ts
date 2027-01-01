import test from 'node:test';
import assert from 'node:assert/strict';
import { PILES, fewest, keep, report } from './powers-and-logs.ts';

/** Independent: the fewest questions by trying every cut, always getting the larger side. */
const memo = new Map<number, number>([[1, 0]]);
const search = (cards: number): number => {
  if (!memo.has(cards)) memo.set(cards, 1 + Math.min(...Array.from({ length: cards - 1 }, (_, i) => search(Math.max(i + 1, cards - i - 1)))));
  return memo.get(cards)!;
};
test('the fewest questions: the search over all cuts, the doubling count and the rounded-up logarithm agree', () => {
  for (let m = 1; m <= 64; m++) {
    assert.equal(fewest(m), search(m), `${m}`);
    assert.equal(fewest(m), Math.ceil(+Math.log2(m).toFixed(9)));
  }
  assert.deepEqual(PILES.map(fewest), [2, 3, 3, 4]);
});
test('the larger side stays; halving 9 cards goes 5, 3, 2, 1', () => {
  for (let m = 2; m <= 16; m++) for (let cut = 1; cut < m; cut++) {
    const k = keep(m, cut);
    assert.equal(k.size, Math.max(cut, m - cut));
    assert.equal(k.side, cut * 2 >= m ? 'left' : 'right');
  }
  const trail = [9];
  while (trail.at(-1)! > 1) trail.push(keep(trail.at(-1)!, Math.floor(trail.at(-1)! / 2)).size);
  assert.deepEqual(trail, [9, 5, 3, 2, 1]);
});
test('"the fewest" stands exactly when no way of cutting does better', () => {
  // Every way to play every pile: the counts that can come up at the end.
  const ends = (m: number): Set<number> => m === 1 ? new Set([0]) : new Set(Array.from({ length: m - 1 }, (_, i) => [...ends(keep(m, i + 1).size)].map((n) => n + 1)).flat());
  for (const p of PILES) for (const asked of ends(p)) {
    assert(asked >= search(p));
    assert.equal(/the fewest that always work/.test(report(p, 1, asked)), asked === search(p), `${p} ${asked}`);
  }
});
test('the words', () => {
  assert.match(report(9, 9, 0), /^9 cards, and one of them/);
  assert.match(report(9, 5, 1), /^The larger side stays: 5 cards\. 1 question so far/);
  assert.match(report(9, 1, 4), /4 answers tell 16 cards apart, 3 answers only 8\. log₂ 9 ≈ 3\.17, rounded up: 4\.$/);
  assert.match(report(4, 1, 2), /2 answers tell 4 cards apart, 1 answer only 2\. log₂ 4 = 2\.$/);
  assert.match(report(8, 1, 3), /3 answers tell 8 cards apart, 2 answers only 4\. log₂ 8 = 3\.$/);
  assert.match(report(9, 1, 6), /^Found, but it took 6 questions\. 4 are enough for 9 cards/);
});
