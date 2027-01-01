import test from 'node:test';
import assert from 'node:assert/strict';
import { H, P, abs2, apply1, basis, rng } from '../quantum.ts';
import { BATCH, PHASE, READY, batch, count, found, odds, report, shoot, type Tally } from './mach-zehnder.ts';

const phases = Array.from({ length: PHASE.max / PHASE.step + 1 }, (_, i) => i * PHASE.step);

test('the odds are those of the circuit, with and without the second H, at every φ', () => {
  for (const d of phases) {
    const arms = apply1(apply1(basis(1, 0), H, 0), P((d * Math.PI) / 180), 0);
    assert(Math.abs(abs2(apply1(arms, H, 0)[1]) - odds(d, 'in')) < 1e-12, `${d}`);
    // No second splitter: the arm is read directly. Either arm may be wired to D1.
    for (const arm of [0, 1]) assert(Math.abs(abs2(arms[arm]) - odds(d, 'out')) < 1e-12, `${d}`);
  }
});
test('the worked values of φ: 0, 60, 90 and 180 degrees', () => {
  assert.deepEqual([0, 60, 90, 180].map((d) => +odds(d, 'in').toFixed(12)), [0, 0.25, 0.5, 1]);
  assert.deepEqual([0, 60, 90, 180].map((d) => odds(d, 'out')), [0.5, 0.5, 0.5, 0.5]);
});
test('counting: one photon, and a batch split by a coin, near the odds', () => {
  assert.equal(shoot({}, 180, 'in', () => 0.99).d1, true);
  assert.equal(shoot({}, 0, 'in', () => 0).d1, false);
  const rand = rng(5);
  for (const d of phases) {
    assert.match(report({}, 60, false), /^D0 clicked\. Clicks/);
  const t = batch({}, d, rand), [a, n] = count(t, d, 'in'), [b, m] = count(t, d, 'out');
    assert.equal(n + m, BATCH);
    for (const [k, size, p] of [[a, n, odds(d, 'in')], [b, m, 0.5]]) assert(Math.abs(k - p * size) <= 5 * Math.sqrt(size * p * (1 - p)) + 1e-9, `${d}`);
  }
});
test('the finding waits for enough photons at two phases that differ', () => {
  const at = (...ds: number[]) => Object.fromEntries(ds.flatMap((d) => [[`${d} in`, [0, 20]], [`${d} out`, [10, 20]]])) as Tally;
  assert.equal(found({}), false);
  assert.equal(found(at(60)), false);
  assert.equal(found(at(60, 300)), false, 'the same odds');
  assert.equal(found(at(0, 180)), true);
  assert.equal(found({ ...at(0), '180 in': [19, 19], '180 out': [10, 20] }), false);
  assert.equal(found({ '0 in': [0, 20], '180 in': [20, 20] }), false, 'no photon with BS2 out');
  assert.equal(found({ '0 out': [10, 20], '180 out': [10, 20] }), false, 'no photon with BS2 in');
});
test('the words', () => {
  assert.match(READY, /only when it is inside/);
  assert.equal(report({}, 60), 'Clicks at D1, φ = 60°: BS2 in, 0 of 0. Out, 0 of 0. Now try other values of φ.');
  const t = batch(batch({}, 0, rng(1)), 180, rng(2));
  assert.match(report(t, 180), /follows φ\. Out: about half at every φ\./);
});
