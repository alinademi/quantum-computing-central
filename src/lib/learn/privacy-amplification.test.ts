import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL, START, aim, aimed, first, late, leaks, learns, names, pick, sound, wired, type Wiring } from './privacy-amplification.ts';
import { rng } from '../quantum.ts';

const odd = (v: number) => [0, 1, 2, 3].reduce((s, i) => s ^ ((v >> i) & 1), 0);
/** Independent: list all 16 secrets. How often each key comes, for each value the spy sees. */
const table = ([p, q]: Wiring, look: number) => [0, 1].map((seen) => {
  const n = [0, 0, 0, 0];
  for (let x = 0; x < 16; x++) if (odd(x & look) === seen) n[odd(x & p) + 2 * odd(x & q)]++;
  return n;
});
const every: Wiring[] = Array.from({ length: 256 }, (_, i) => [i & 15, i >> 4]);

test('sound means that without a look all four keys are equally likely', () => {
  for (const w of every) assert.equal(sound(w), table(w, 0)[0].every((n) => n === 4), String(w));
  assert.equal(ALL.length, 210);
});
test('she learns exactly what the list of all secrets says, for each sound wiring and each look', () => {
  for (const w of ALL) for (let look = 1; look < 16; look++) {
    const t = table(w, look), what = learns(w, look);
    assert.equal(what === '', t.every((n) => n.every((v) => v === 2)), `${w} ${look}`);
    if (!what) continue;
    for (const n of t) {
      const left = n.flatMap((v, key) => (v ? [key] : [])), told = (key: number): number => (what === 'k1' ? key & 1 : what === 'k2' ? key >> 1 : (key & 1) ^ (key >> 1));
      assert.equal(new Set(left.map(told)).size, 1);
      assert.equal(left.length, 2);
    }
  }
});
test('78 wirings are safe against each single bit, and not one of the 210 against an aimed look', () => {
  assert.equal(ALL.filter((w) => !leaks(w).length).length, 78);
  for (const w of ALL) { assert(learns(w, aim(w))); assert(names(aim(w)).split(' XOR ').length <= 2); }
});
test('a look made first helps against 42 of the 210 wirings: 1 in 5', () => {
  for (let look = 1; look < 16; look++) assert.equal(ALL.filter((w) => learns(w, look)).length, 42);
  const random = rng(3), n = 20000;
  let helped = 0;
  for (let i = 0; i < n; i++) if (learns(pick(random), 0b0101)) helped++;
  assert(Math.abs(helped / n - 0.2) < 0.01);
});
test('the words', () => {
  assert.equal(wired(START), first());
  for (const w of every) {
    assert.equal(/^Safe against/.test(wired(w)), sound(w) && [1, 2, 4, 8].every((b) => table(w, b).every((n) => n.every((v) => v === 2))));
    assert.equal(/no wire/.test(wired(w)), !w[0] || !w[1]);
    assert.equal(/always equal/.test(wired(w)), w[0] === w[1] && w[0] > 0);
  }
  assert.equal(names(0b0101), 'b1 XOR b3');
  assert.equal(wired([0b0011, 0b0010]), 'Not safe yet. A look at b1 tells her if k1 and k2 differ; a look at b2 tells her k2.');
  assert.match(aimed([0b0011, 0b0101]), /^She knew your wiring and looked at b1 XOR b2: it tells her k1\./);
  assert.match(late(5, 1, 20), /helps her with 1 of 20 wirings picked later\. Press again\.$/);
  assert.match(late(5, 9, 40), /9 of 40 .* On average it is 1 in 5\./);
});
test('the aimed look names the key bit it tells', () => {
  assert.match(aimed([0b0111, 0b0010]), /looked at b2: it tells her k2\./);
  assert.match(aimed([0b0011, 0b0111]), /looked at b3: it tells her if k1 and k2 differ\./);
});
