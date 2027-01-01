import test from 'node:test';
import assert from 'node:assert/strict';
import { COUNTS, MAX, START, first, fits, found, passed, pmf, range, report, reports, span, tails, type Count } from './shots.ts';

// Independent: the chances by adding one shot at a time, and the ends by halving the interval.
function byShots(n: number, p: number): number[] {
  let f = [1];
  for (let s = 0; s < n; s++) f = Array.from({ length: f.length + 1 }, (_, k) => (f[k] ?? 0) * (1 - p) + (f[k - 1] ?? 0) * p);
  return f;
}
const sum = (f: number[]) => f.reduce((a, b) => a + b, 0);
/** The p where an increasing yes/no turns to yes. */
function turn(yes: (p: number) => boolean): number {
  let lo = 0, hi = 1;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (yes(m)) hi = m; else lo = m; }
  return hi;
}
const exact = ([k, n]: Count) => [
  k === 0 ? 0 : turn((p) => sum(byShots(n, p).slice(k)) >= 0.025),
  turn((p) => sum(byShots(n, p).slice(0, k + 1)) < 0.025),
];

test('the chances of the counts are binomial, also for 400 shots', () => {
  for (const [, n] of COUNTS) for (const p of [0, 0.001, 0.05, 0.3]) {
    const a = pmf(n, p), b = byShots(n, p);
    assert(a.every((x, k) => Math.abs(x - b[k]) < 1e-12) && Math.abs(sum(a) - 1) < 1e-9, `${n} ${p}`);
  }
});
test('the exact 95% ends of the four counts', () => {
  const card = [[0, 0.0362], [0.0013, 0.2487], [0.0164, 0.1128], [0.0308, 0.0762]];
  COUNTS.forEach((c, i) => {
    exact(c).forEach((end, j) => assert(Math.abs(end - card[i][j]) < 5e-5, `${c} ${end}`));
    // The slider's ends are the last whole steps inside them.
    const [lo, hi] = exact(c);
    assert.deepEqual(range(c), [Math.ceil(lo * 1000), Math.floor(hi * 1000)]);
    for (let s = 0; s <= MAX; s++) assert.equal(fits(c, s), s / 1000 >= lo - 1e-9 && s / 1000 <= hi + 1e-9, `${c} ${s}`);
  });
  assert.deepEqual(COUNTS.map(span), ['0% to 3.6%', '0.2% to 24.8%', '1.7% to 11.2%', '3.1% to 7.6%']);
  // 0 of 100 at p = 2%: the lesson's "about 13%".
  assert(Math.abs(tails(COUNTS[0], 0.02)[0] - 0.98 ** 100) < 1e-12);
});
test('a range counts as found only after the reader has crossed both ends', () => {
  for (const c of COUNTS) {
    const [lo, hi] = range(c);
    assert(found(c, new Set(passed(0, MAX))));
    assert(!found(c, new Set(passed(lo, hi))), 'never stepped outside');
    assert(!found(c, new Set(passed(lo + 1, MAX))), 'the low end not reached');
    assert(!found(c, new Set(passed(0, hi - 1))), 'the high end not reached');
    assert(found(c, new Set(passed(Math.max(0, lo - 1), hi + 1))));
  }
  // One move from the start (20%) down to 0 passes both ends of every range but the widest.
  assert.deepEqual(COUNTS.map((c) => found(c, new Set(passed(START, 0)))), [true, false, true, true]);
});
test('each sentence shows at its own condition, at every step, with and without the found ranges', () => {
  const longest = Math.max(...reports().map((r) => r.length));
  const sets = [new Set<Count>(), ...COUNTS.map((c) => new Set([c])), new Set([COUNTS[2], COUNTS[3]]), new Set(COUNTS)];
  for (const c of COUNTS) {
    const [lo, hi] = exact(c);
    for (let s = 0; s <= MAX; s++) for (const done of sets) {
      const said = report(c, s, done), inside = s / 1000 >= lo - 1e-9 && s / 1000 <= hi + 1e-9;
      assert.equal(/: it fits\./.test(said), inside, said);
      assert.equal(/so no fit\./.test(said), !inside, said);
      assert.equal(/Find both ends/.test(said), !done.has(c), said);
      if (!inside && c[0]) assert.match(said, s / 1000 < lo ? /or more comes in/ : /or fewer comes in/);
      assert.equal(/All that fit/.test(said), done.has(c), said);
      assert.equal(/One count, a whole range/.test(said), done.has(c) && !(done.has(COUNTS[2]) && done.has(COUNTS[3]) && COUNTS.indexOf(c) > 1), said);
      assert.equal(/a narrower range/.test(said), done.has(COUNTS[2]) && done.has(COUNTS[3]) && COUNTS.indexOf(c) > 1 && done.has(c), said);
      assert(said.length <= longest, `${said.length} ${said}`);
    }
  }
  assert(range(COUNTS[3])[1] - range(COUNTS[3])[0] < range(COUNTS[2])[1] - range(COUNTS[2])[0]);
});
test('the first words give no range away', () => {
  for (const c of COUNTS) {
    assert.doesNotMatch(first(c), /fit|range|%/);
    assert.match(first(c), /^A secret circuit gave \d+ ones? in \d+ shots\. Move p/);
  }
});
