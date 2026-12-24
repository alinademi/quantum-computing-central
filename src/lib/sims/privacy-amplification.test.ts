import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { N, columns, distance, knownSets, compare, mathLab, guess } from './privacy-amplification.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Second way: list every unknown string, count how often each key comes out, compare with fair.
function byCounting(cols: number[], known: number, l: number): number {
  const counts = new Array(1 << l).fill(0);
  let total = 0;
  for (let x = 0; x < 1 << N; x++) {
    if (x & known) continue; // known bits fixed to 0; other values only shift the keys
    let key = 0;
    for (let j = 0; j < N; j++) if ((x >> j) & 1) key ^= cols[j];
    counts[key]++;
    total++;
  }
  return counts.reduce((sum, c) => sum + Math.abs(c / total - 1 / counts.length), 0) / 2;
}

test('Given any seed and known set, then the shortcut equals counting every string', () => {
  for (const l of [1, 2, 4])
    for (let seed = 0; seed < 1 << (N + l - 1); seed += 37)
      for (const known of [0, 1, 0b1111, 0b10100101, 0b11111110, 255])
        assert.ok(Math.abs(distance(columns(seed, l), known, l) - byCounting(columns(seed, l), known, l)) < 1e-12);
});

test('Given two different strings, then exactly one hash pick in 2^l makes them collide', () => {
  const l = 3, seeds = 1 << (N + l - 1);
  for (let d = 1; d < 1 << N; d++) {
    let same = 0;
    for (let seed = 0; seed < seeds; seed++) {
      let key = 0;
      columns(seed, l).forEach((c, j) => { if ((d >> j) & 1) key ^= c; });
      if (key === 0) same++;
    }
    assert.equal(same, seeds >> l, `difference ${d}`);
  }
});

test('Given every setting, then the hash average stays under the lemma ceiling', () => {
  for (const spy of ['random', 'first'] as const)
    for (let t = 0; t <= N; t++)
      for (let l = 1; l <= 4; l++) {
        const r = compare(t, l, spy);
        assert.ok(r.hash <= r.bound + 1e-12, `${spy} ${t} ${l}`);
      }
});

test('the lab: cutting against the first bits, and nothing left to hide', () => {
  assert.equal(knownSets(4, 'random').length, 70);
  // Cutting when she knows exactly the kept bits: she is off a fair 2-bit key by 1 - 1/4.
  assert.equal(compare(4, 2, 'first').cut, 0.75);
  // Random positions, worked by hand: of 28 pairs, 16 have one known bit and 6 have two.
  assert.ok(Math.abs(compare(4, 2, 'random').cut - (16 * 0.5 + 6 * 0.75) / 28) < 1e-12);
  assert.equal(compare(8, 2, 'random').hash, 0.75);
  assert.equal(compare(0, 1, 'first').cut, 0);
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, '0.4464');
  assert.throws(() => runMathLab(mathLab, { known: '9', keep: '2', spy: 'random' }), InputError);
  assert.equal(guess.answer, 1);
});

// The page's hand example: keys k1 = b1 xor b3 and k2 = b2 xor b3.
test('Given the three-bit rule, then one known bit tells nothing, but the parity b1 xor b2 does', () => {
  const rule = (b: number[]) => `${b[0] ^ b[2]}${b[1] ^ b[2]}`;
  const all = Array.from({ length: 8 }, (_, x) => [x & 1, (x >> 1) & 1, (x >> 2) & 1]);
  for (let i = 0; i < 3; i++)
    for (const v of [0, 1]) assert.equal(new Set(all.filter((b) => b[i] === v).map(rule)).size, 4);
  for (const v of [0, 1]) assert.equal(new Set(all.filter((b) => (b[0] ^ b[1]) === v).map(rule)).size, 2);
});

// The page's length example.
test('Given 700 bits of doubt, 200 bits sent and distance 1e-10, then 435 bits of key', () => {
  assert.equal(Math.floor(700 - 200 - 2 * Math.log2(1e10) + 2), 435);
});

test('Given a quantum spy, then the page gives the same bound, not a shorter key', () => {
  const page = readFileSync(new URL('../../content/stops/privacy-amplification.mdx', import.meta.url), 'utf8');
  assert.ok(page.includes('the same key length follows'));
  assert.doesNotMatch(page, /two bits less/);
});
