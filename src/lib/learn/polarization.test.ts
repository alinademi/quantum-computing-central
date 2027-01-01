import test from 'node:test';
import assert from 'node:assert/strict';
import { STEP, MAX, best, fit, first, narrow, passChance, photons, report, reports, send, type Tally } from './polarization.ts';
import { abs2, apply1, basis, inner, RY, rng, type State } from '../quantum.ts';

// Independent: the states as vectors, RY(2a)|0> = cos a |0> + sin a |1>, and the Born rule.
const ket = (deg: number): State => apply1(basis(1, 0), RY((2 * deg * Math.PI) / 180), 0);
const born = (theta: number, axis: number) => abs2(inner(ket(axis), ket(theta)));
const one = (axis: number, clicks: number, blocks: number) => ({ axis, clicks, blocks });
const axes = Array.from({ length: MAX / STEP + 1 }, (_, i) => i * STEP);

test('the chance of a click is the Born rule at every setting, exact at the ends', () => {
  for (const t of axes) for (const a of axes) assert(Math.abs(passChance(t, a) - born(t, a)) < 1e-12, `${t} ${a}`);
  assert.equal(passChance(90, 0), 0);
  assert(Math.abs(passChance(30, 0) - 0.75) < 1e-12);
});
test('one click rules out the crossed angle only; one block the aligned one', () => {
  for (const a of axes) for (const [clicks, out] of [[1, (a + 90) % 180], [0, a]]) {
    const tally = [one(a, clicks, 1 - clicks)];
    assert.deepEqual(fit(tally).flatMap((x, t) => (x === 0 ? [t] : [])), [out], `${a} ${clicks}`);
  }
});
test('the fit is the product of the chances (a likelihood with no angle favored)', () => {
  const tally = [one(0, 8, 2), one(45, 3, 1)];
  const product = Array.from({ length: 180 }, (_, t) => tally.reduce((s, c) => s * born(t, c.axis) ** c.clicks * born(t, c.axis + 90) ** c.blocks, 1));
  const top = Math.max(...product), got = fit(tally);
  for (let t = 0; t < 180; t++) assert(Math.abs(got[t] - product[t] / top) < 1e-9, `${t}`);
});
test('8 clicks and 2 blocks at 0° leave the twins 27° and 153° (tan² θ = 2/8); at 45° they pass 90% and 10%', () => {
  const t = (Math.atan(Math.sqrt(2 / 8)) * 180) / Math.PI;
  assert.deepEqual(best([one(0, 8, 2)]), [Math.round(t), Math.round(180 - t)]);
  assert(Math.abs(born(t, 45) - 0.9) < 1e-12 && Math.abs(born(180 - t, 45) - 0.1) < 1e-12);
  assert.equal(narrow([one(0, 80, 20)]), false);
  assert.deepEqual(best([one(0, 80, 20), one(45, 90, 10)]), [27]);
  assert.equal(narrow([one(0, 80, 20), one(45, 90, 10)]), true);
});
test('ties that only differ by the grid count once, also across 0°', () => {
  assert.deepEqual(best([one(0, 1, 0), one(45, 1, 0)]), [23]);
  assert.deepEqual(best([one(10, 5, 0)]), [10]);
  assert.deepEqual(best([one(0, 5, 0)]), [0]);
  assert.deepEqual(best([one(0, 1, 0), one(175, 1, 0)]), [178]);
});
test('each verdict shows at its own condition and no other, for every kind of tally', () => {
  const rand = rng(7);
  const seen = new Set<string>();
  for (let k = 0; k < 2000; k++) {
    const secret = axes[Math.floor(rand() * axes.length)], used = 1 + Math.floor(rand() * 3);
    const pool = k % 3 === 0 ? [0, 90] : k % 3 === 1 ? axes : [0, 60, 120];
    let tally: Tally = [], last = null;
    for (let i = 0; i < used; i++) ({ tally, last } = send(tally, pool[Math.floor(rand() * pool.length)], secret, [1, 2, 10, 60][Math.floor(rand() * 4)], rand));
    const n = photons(tally), said = report(tally, last);
    // Independent: the true top from the products in logs, and how far the good angles spread.
    const l = Array.from({ length: 180 }, (_, t) => tally.reduce((s, c) => s + (c.clicks ? c.clicks * Math.log(Math.max(born(t, c.axis), 1e-300)) : 0) + (c.blocks ? c.blocks * Math.log(Math.max(born(t, c.axis + 90), 1e-300)) : 0), 0));
    const top = Math.max(...l);
    const spread = (c: number) => Math.max(...l.map((x, t) => (x - top >= Math.log(0.05) ? Math.min(Math.abs(t - c), 180 - Math.abs(t - c)) : 0)));
    assert.equal(/One photon cannot tell/.test(said), n === 1, said);
    const found = said.match(/Narrowed to about (\d+)° with (\d+) filter angle/);
    if (found) { assert(n > 1 && spread(+found[1]) <= 12, said); assert.equal(+found[2], tally.length); seen.add('near'); }
    else if (n > 1) assert(!best(tally).some((b) => best(tally).length === 1 && spread(b) <= 12), said);
    const tie = said.match(/(\d+)° and (\d+)° fit equally well/);
    if (tie) for (const t of [+tie[1], +tie[2]]) assert(l[t] > top - 1e-6, said);
    if (/one filter angle cannot split/.test(said)) { assert.equal(tally.length, 1, said); seen.add('one'); }
    if (/A quarter turn cannot split/.test(said)) { assert(tally.length === 2 && Math.abs(tally[0].axis - tally[1].axis) === 90, said); seen.add('quarter'); }
    if (/equally well\. Try another/.test(said)) seen.add('other');
    if (/Several angles tie/.test(said)) seen.add('several');
    if (/but other angles still fit/.test(said)) { assert.equal(best(tally).length, 1); seen.add('loose'); }
    assert(said.length <= Math.max(...reports().map((r) => r.length)), said);
  }
  assert.deepEqual([...seen].sort(), ['loose', 'near', 'one', 'other', 'quarter']);
  // Three filters 60° apart with one click each: cos²θ cos²(θ − 60°) cos²(θ − 120°) has three tops.
  const three = [0, 60, 120].map((a) => one(a, 1, 0));
  assert.equal(best(three).length, 3);
  assert.match(report(three, three[2]), /Several angles tie\. Try another filter angle\.$/);
});
test('after a quarter turn the next filter angle is halfway, at every start angle', () => {
  assert.match(report([one(0, 8, 2), one(90, 2, 8)], one(90, 2, 8)), /equally well\. A quarter turn cannot split them\. Try 45°\.$/);
  assert.match(report([one(45, 8, 2), one(135, 2, 8)], one(135, 2, 8)), /^20 photons\. .*18° and 72° fit equally well\. A quarter turn cannot split them\. Try 90°\.$/);
  assert.match(report([one(135, 2, 8), one(45, 8, 2)], one(45, 8, 2)), /Try 0°\.$/);
});
test('before any photon nothing is told; the secret shows only when asked', () => {
  assert.equal(report([], null), first);
  assert.doesNotMatch(first, /ruled|cannot|can't|Secret/);
  assert.equal(report([], null, 40), `${first} Secret: 40°.`);
  assert.equal(report([one(0, 1, 0)], one(0, 1, 0)), 'Click at filter 0°. Only one angle is ruled out: 90°. One photon cannot tell you the angle.');
  assert.match(report([one(30, 0, 1)], one(30, 0, 1)), /^Blocked at filter 30°\. Only one angle is ruled out: 30°/);
});
test('sending adds to the count of that filter angle', () => {
  const a = send([], 0, 0, 10, () => 0.5);
  assert.deepEqual(a.tally, [one(0, 10, 0)]);
  assert.deepEqual(send(a.tally, 0, 90, 10, () => 0.5).tally, [one(0, 10, 10)]);
});
