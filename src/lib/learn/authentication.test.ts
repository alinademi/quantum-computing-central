import test from 'node:test';
import assert from 'node:assert/strict';
import { P, SAID, START, after, before, both, first, fitting, keys, newKey, passing, tag } from './authentication.ts';
import { rng } from '../quantum.ts';

test('the lesson\'s worked example: tags 6 and 4, 11 keys, then one', () => {
  const lesson = [3, 5] as const;
  assert.equal(tag(lesson, 4), 6);
  assert.equal(tag(lesson, 7), 4);
  assert.equal(fitting(lesson, false).length, 11);
  assert.deepEqual(fitting(lesson, true), [lesson]);
  assert.match(before(lesson, false, 9, 0), /^Alice: message 4, tag 6\. Your fake: message 9, tag 0\./);
  assert.match(before(lesson, true, 9, 0), /^Alice: message 4, tag 6; message 7, tag 4\. Only one key fits\./);
});
test('the tool starts with another key: 8 · 4 + 2 = 34, tag 1', () => {
  assert.match(first(), /message 4 with tag 1\. The dots are the 11 /);
  assert.match(before(START, true, 9, 0), /^Alice: message 4, tag 1; message 7, tag 3\./);
});
test('for every key: 11 keys fit one tag, one for each a, and one key fits two', () => {
  assert.equal(keys.length, 121);
  for (const key of keys) {
    assert.deepEqual(fitting(key, false).map(([a]) => a).sort((x, y) => x - y), Array.from({ length: P }, (_, i) => i));
    assert.deepEqual(fitting(key, true), [key]);
  }
});
test('for every key and every fake, just one fitting key lets it pass', () => {
  for (const key of keys) for (let m = 0; m < P; m++) for (let t = 0; t < P; t++) {
    const n = both(key, false, m, t).length;
    if (m !== SAID[0]) assert.equal(n, 1);
    // Independent: solve a(m − 4) = t − t₄ by trying each a.
    else assert.equal(n, t === tag(key, m) ? P : 0);
    assert.equal(passing(m, t).length, P);
  }
});
test('the words are true for every key and fake', () => {
  for (const key of keys) for (let m = 0; m < P; m++) for (let t = 0; t < P; t++) for (const twice of [false, true]) {
    const own = m === 4 || (twice && m === 7), passes = (key[0] * m + key[1]) % 11 === t, now = before(key, twice, m, t);
    assert.equal(/Alice's own/.test(now), own);
    if (own) continue;
    if (twice) assert.equal(/Your fake passes with it/.test(now), passes);
    else assert.match(now, /It passes with 1 of the 11 keys that fit\.$/);
    for (const sent of [1, 2]) {
      const then = after(key, twice, m, t, sent);
      assert.equal(/^It passed/.test(then), passes);
      assert.equal(/Whatever fake you choose/.test(then), !twice && sent > 1);
      assert(then.includes(`a = ${key[0]}, b = ${key[1]}`));
    }
  }
});
test('new keys are even over all 121', () => {
  const random = rng(5), n = new Map<string, number>();
  for (let i = 0; i < 24200; i++) { const k = String(newKey(random)); n.set(k, (n.get(k) ?? 0) + 1); }
  assert.equal(n.size, 121);
  for (const v of n.values()) assert(Math.abs(v - 200) < 75);
});
