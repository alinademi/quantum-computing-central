import test from 'node:test';
import assert from 'node:assert/strict';
import { tag, hash, accepts, polynomial, oneSeen, sameKey, mathLab, guess, PRIMES, BLOCKS } from './authentication.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Every message of `blocks` numbers below p. */
const messages = (p: number, blocks: number): number[][] =>
  blocks === 0 ? [[]] : messages(p, blocks - 1).flatMap((m) => range(p).map((v) => [...m, v]));

test('Given the worked example with p = 11, then the tags and the key recovery match hand work', () => {
  assert.equal(tag([4], 3, 5, 11), 6);
  assert.equal(tag([7], 3, 5, 11), 4);
  const keys = range(11).flatMap((a) => range(11).filter((b) => accepts([4], 6, a, b, 11) && accepts([7], 4, a, b, 11)).map((b) => [a, b]));
  assert.deepEqual(keys, [[3, 5]]);
});

// No formula here: every key, every message pair and every tag, for a small prime.
test('Given one seen message, when every forgery is tried against every key, then the best passes for exactly L of p', () => {
  for (const [p, blocks] of [[5, 1], [5, 2], [5, 3], [7, 2]]) {
    const keys = range(p).flatMap((a) => range(p).map((b) => [a, b]));
    for (const m of messages(p, blocks)) {
      for (const t of range(p)) {
        const fit = keys.filter(([a, b]) => accepts(m, t, a, b, p));
        assert.equal(fit.length, p);
        let best = 0;
        for (const other of messages(p, blocks)) {
          if (other.join() === m.join()) continue;
          for (const u of range(p)) best = Math.max(best, fit.filter(([a, b]) => accepts(other, u, a, b, p)).length);
        }
        assert.equal(best, blocks);
      }
    }
  }
});

test('Given the same a and a fresh b for each of two messages, then p keys still fit and a change passes for L', () => {
  const p = 7, m = [3, 1], n = [2, 0], t = tag(m, 3, 5, p), u = tag(n, 3, 2, p);
  const fit = range(p).flatMap((a) => range(p).flatMap((b) => range(p).filter((c) => accepts(m, t, a, b, p) && accepts(n, u, a, c, p)).map((c) => [a, c])));
  assert.equal(fit.length, p);
  let best = 0;
  for (const other of messages(p, 2)) {
    if (other.join() !== n.join()) for (const v of range(p)) best = Math.max(best, fit.filter(([a, c]) => accepts(other, v, a, c, p)).length);
  }
  assert.equal(best, 2);
});

test('Given no seen message, then any pair passes for 1 key in p', () => {
  const p = 7;
  for (const m of messages(p, 2)) for (const t of range(p)) {
    assert.equal(range(p).flatMap((a) => range(p).filter((b) => accepts(m, t, a, b, p))).length, p);
  }
});

test('Given the same key on two messages, then twice the first minus the second always passes', () => {
  for (const [p, blocks] of [[5, 1], [5, 2], [7, 2]]) {
    for (const m of messages(p, blocks)) for (const n of messages(p, blocks)) {
      if (m.join() === n.join()) continue;
      const forged = m.map((v, i) => (2 * v - n[i] + p) % p);
      assert.ok(forged.join() !== m.join() && forged.join() !== n.join());
      for (const a of range(p)) for (const b of range(p)) {
        assert.ok(accepts(forged, (2 * tag(m, a, b, p) - tag(n, a, b, p) + p) % p, a, b, p));
      }
    }
  }
});

test('Given two tries, when the second uses what the rejection told, then both together stay within 2L of p', () => {
  const p = 11, blocks = 2;
  const r = oneSeen(p, blocks);
  assert.equal(r.good + r.next.good, 2 * blocks);
  assert.equal(r.next.keys, p - blocks);
});

test('Given messages of different length, then added zeros keep the tag', () => {
  for (const a of range(11)) assert.equal(hash([3, 1], a, 11), hash([3, 1, 0, 0], a, 11));
});

test('Given roots, then the polynomial is zero exactly there', () => {
  const c = polynomial([2, 5, 6], 11);
  assert.deepEqual(range(11).filter((a) => c.reduce((s, v, i) => (s + v * a ** i) % 11, 0) === 0), [2, 5, 6]);
});

test('Given every lab setting, then the counts follow the bounds and the forged message is new', () => {
  for (const p of PRIMES) for (const blocks of BLOCKS) {
    const one = oneSeen(p, blocks);
    assert.equal(one.good, blocks);
    assert.equal(one.keys, p);
    assert.equal(one.next.keys, p - blocks);
    assert.equal(one.next.good, Math.min(blocks, p - blocks));
    assert.notDeepEqual(one.forged.message, one.message);
    const two = sameKey(p, blocks);
    assert.ok(two.keys >= 1 && two.keys <= blocks);
    assert.equal(two.good, two.keys);
    assert.notDeepEqual(two.forged.message, two.first);
    assert.notDeepEqual(two.forged.message, two.second);
    for (const line of ['none', 'fresh', 'same-key', 'same-a']) {
      assert.ok(runMathLab(mathLab, { line, p: String(p), blocks: String(blocks) }).every((row) => row.value && !/NaN|undefined/.test(row.value)));
    }
  }
});

test('Given the lab and the guess, then the start has no check and reuse is certain', () => {
  assert.deepEqual(defaults(mathLab), { line: 'none', p: '101', blocks: '1' });
  const value = (line: string, label: string, p = '101', blocks = '1') => runMathLab(mathLab, { line, p, blocks }).find((r) => r.label.startsWith(label))!.value;
  assert.equal(value('none', 'Chance'), '100%');
  assert.equal(value('fresh', 'Chance'), '0.99% (1 of 101 keys)');
  assert.equal(value('fresh', 'If that try'), '1% (1 of 100 keys)');
  assert.equal(value('fresh', 'Chance', '11', '8'), '72.7% (8 of 11 keys)');
  assert.equal(value('fresh', 'If that try', '11', '8'), '100% (3 of 3 keys)');
  assert.equal(value('same-key', 'Chance'), '100% (1 of 1 key)');
  assert.equal(value('same-key', 'Keys that still fit'), '1');
  assert.equal(value('same-a', 'Secret randomness'), '13.3 bits, then 6.7 bits');
  assert.equal(value('same-a', 'Keys that still fit'), '101');
  assert.equal(value('same-a', 'Chance'), '0.99% (1 of 101 keys)');
  assert.equal(value('fresh', 'Secret randomness'), '13.3 bits, then 13.3 bits');
  assert.equal(guess.choices[guess.answer], 'Certain');
  assert.throws(() => runMathLab(mathLab, { line: 'other', p: '101', blocks: '1' }), InputError);
});

test('Given the 1 MB example, then 63,493 blocks of 126 bits give a forging chance near 2^-111', () => {
  const blocks = Math.ceil(8e6 / 126);
  assert.equal(blocks, 63493);
  assert.ok(Math.abs(Math.log2(blocks) - 127 + 111.046) < 1e-3);
});
