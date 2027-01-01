import test from 'node:test';
import assert from 'node:assert/strict';
import { abs2, inner, ket0, ket1, plus, minus, rng } from '../quantum.ts';
import { SIZE, many, manyReport, read, report, reports, signals, tally, type Read } from './intercept-resend.ts';

const STATES = [ket0(), ket1(), plus(), minus()];
// A coin that says what we tell it: 0.25 is the first answer, 0.75 the second.
const coins = (...c: number[]) => { let i = 0; return () => (c[i++] ? 0.75 : 0.25); };

test('what the spy sends and Bob reads has the Born chances, for every signal and basis', () => {
  for (let alice = 0; alice < 4; alice++) for (let basis = 0; basis < 2; basis++) {
    const got = new Map<string, number>();
    for (const c of [0, 1]) for (const d of [0, 1]) { const r = read(alice, basis, coins(c, d)); got.set(`${r.sent}${r.bob}`, (got.get(`${r.sent}${r.bob}`) ?? 0) + 0.25); }
    for (const sent of [2 * basis, 2 * basis + 1]) for (const bob of [2 * (alice >> 1), 2 * (alice >> 1) + 1]) {
      const born = abs2(inner(STATES[sent], STATES[alice])) * abs2(inner(STATES[bob], STATES[sent]));
      assert(Math.abs((got.get(`${sent}${bob}`) ?? 0) - born) < 1e-12, `${alice} ${basis} ${sent} ${bob}`);
    }
  }
});
test('Alice\'s basis never shows; the other basis shows in half; 1 read signal in 4 over all', () => {
  const all: Read[] = [];
  for (let alice = 0; alice < 4; alice++) for (let basis = 0; basis < 2; basis++) for (const c of [0, 1]) for (const d of [0, 1]) all.push(read(alice, basis, coins(c, d)));
  const t = tally(all);
  assert.deepEqual([t.read, t.other, t.shown, t.same], [32, 16, 8, 0]);
});
test('1,000 random signals stay near the average, within 5 standard deviations', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const t = many(rng(seed));
    assert(Math.abs(t.other - 500) < 80 && Math.abs(t.shown - 250) < 69 && t.same === 0, `${seed}`);
  }
});
test('16 signals, one of four states each', () => {
  const s = signals(rng(3));
  assert.equal(s.length, SIZE);
  assert(s.every((x) => [0, 1, 2, 3].includes(x)));
});
test('the words', () => {
  assert.match(report([]), /^Read 0 of 16\. Pick a basis for signal 1\./);
  const wrong = read(0, 1, coins(0, 1)), right = read(0, 1, coins(0, 0)), same = read(0, 0, coins());
  assert.deepEqual([wrong.other, wrong.wrong, right.other, right.wrong, same.other, same.wrong], [true, true, true, false, false, false]);
  assert.equal(report([wrong, right, same]), 'Read 3 of 16. Other basis: 2. Of those, Bob wrong: 1.');
  assert.doesNotMatch(report(Array(15).fill(wrong)), /coin/);
  assert.match(report([...Array(8).fill(wrong), ...Array(8).fill(same)]), /^All 16 read\. Other basis: 8\. Bob is wrong in 8 of those, in 0 of the rest\..*coin flip: on average 1 read signal in 4 makes an error/);
  assert.equal(manyReport({ read: 1000, other: 503, shown: 248, same: 0 }), '1,000 read, basis at random. Other basis: 503. Bob wrong in 248 of those, in 0 of the rest: 24.8% in all.');
  assert.equal(reports().length, 2);
});
