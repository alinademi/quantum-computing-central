import test from 'node:test';
import assert from 'node:assert/strict';
import { rng } from '../quantum.ts';
import { BATCH, SHARES, START, boxValue, draw, file, fresh, report, reports, score, send, shown, tests, type Run } from './e91.ts';

const cos = (d: number) => Math.cos((d * Math.PI) / 180);
// Independent of the sim's matrices: a clean singlet gives −cos(a − b); a pair measured by the spy along 0° gives −cos a cos b.
const byHand = (a: number, b: number, f: number) => -(1 - f) * cos(a - b) - f * cos(a) * cos(b);

test('nine pairs of settings: two make key, four test, three are not used', () => {
  const used = [0, 45, 90].flatMap((a) => [45, 90, 135].map((b) => file(fresh(), { a, b, x: 0, y: 0 })));
  assert.deepEqual([used.filter((r) => r.bits).length, used.filter((r) => tests(r)).length, used.filter((r) => !r.bits && !tests(r)).length], [2, 4, 3]);
});
test('long runs match the hand formula: each box, the score and the key errors', () => {
  for (const f of SHARES) {
    const rand = rng(11);
    let run = fresh();
    for (let i = 0; i < 90_000 / BATCH; i++) run = send(run, f, rand);
    [[0, 45], [0, 135], [90, 45], [90, 135]].forEach(([a, b], i) => assert(Math.abs(boxValue(run.test[i])! - byHand(a, b, f)) < 0.03, `${f} ${a} ${b}`));
    // |S| = √2 (2 − f), the lesson's formula.
    assert(Math.abs(score(run)! - Math.SQRT2 * (2 - f)) < 0.04, `${f} ${score(run)}`);
    // Bob flips his bit, so a key pair is wrong when the two read the same: f/4 at 45° and f/2 at 90°.
    assert(Math.abs(run.wrong / run.bits - (3 * f) / 8) < 0.01, `${f} ${run.wrong / run.bits}`);
    assert(Math.abs(tests(run) / 90_000 - 4 / 9) < 0.01);
    assert(Math.abs(run.bits / 90_000 - 2 / 9) < 0.01);
  }
});
test('the score is built from the four boxes by hand, and is missing while one box is empty', () => {
  const run: Run = { ...fresh(), test: [[1, 9], [8, 2], [3, 7], [4, 6]] };
  assert(Math.abs(score(run)! - Math.abs(-0.8 - 0.6 - 0.4 - 0.2)) < 1e-12);
  assert.equal(score({ ...run, test: [[1, 9], [0, 0], [3, 7], [4, 6]] }), null);
  assert.equal(boxValue([0, 0]), null);
  assert.equal(score({ ...fresh(), test: [[0, 1], [1, 0], [0, 1], [0, 1]] }), 4);
});
test('Bob flips his key bit, so equal bits are an error; other pairs add no key bit', () => {
  const one = (a: number, b: number, x: 0 | 1, y: 0 | 1) => { const r = file(fresh(), { a, b, x, y }); return [r.bits, r.wrong, tests(r)]; };
  assert.deepEqual([one(45, 45, 1, 0), one(90, 90, 1, 1), one(90, 135, 0, 0), one(0, 90, 0, 0)], [[1, 0, 0], [1, 1, 0], [0, 0, 1], [0, 0, 0]]);
  assert.deepEqual(file(fresh(), { a: 90, b: 135, x: 0, y: 0 }).test, [[0, 0], [0, 0], [0, 0], [1, 0]]);
});
test('every verdict matches its run', () => {
  const run = (same: number, differ: number): Run => ({ wrong: 3, bits: 17, test: [[differ, same], [same, differ], [differ, same], [differ, same]] });
  for (const f of SHARES) for (let same = 0; same <= 60; same++) for (let differ = 0; differ <= 60 - same; differ++) {
    if (!same && !differ) continue;
    const r = run(same, differ), s = Math.abs((4 * (same - differ)) / (same + differ)), words = report(r, f), n = 4 * (same + differ);
    assert(words.startsWith(`Score ${shown(s)} from ${n} test pairs.`), words);
    assert.equal(/passes 2\. So passing 2 does not rule a spy out\. 3 of 17 key bits are wrong\.$/.test(words), f === 0.5 && s > 2, words);
    assert.equal(/where does it settle/.test(words), f === 0.5 && s <= 2, words);
    assert.equal(/passing 2 here is luck/.test(words), f === 1 && s > 2, words);
    assert.equal(/does not pass 2/.test(words), f === 1 && s <= 2, words);
    assert.equal(/Above 2\.83 is luck/.test(words), f === 0 && s > 2.8285 && n < 200, words);
    assert.equal(/make it jump/.test(words), f === 0 && s <= 2.8285 && n < 200, words);
    assert.equal(/long run/.test(words), f === 0 && n >= 200, words);
  }
  assert.equal(shown(2.001), '2.001');
  assert.equal(shown(2), '2.00');
});
test('nothing before the first pairs says the finding', () => {
  assert.doesNotMatch(START, /rule a spy out|luck|jump/);
  for (const kindOf of [/^Send/, /^Score/, /^The score needs/]) assert(reports().some((r) => kindOf.test(r)), String(kindOf));
});
