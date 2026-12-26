import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './minimum-finding.ts';

const list = [9, 4, 6, 1, 8, 3, 1, 7];
// Indices with a lower value, and the chance of a lower value after 0 to 4 rounds, from a separate program.
const lower = ['1, 2, 3, 4, 5, 6, 7', '3, 5, 6', '1, 3, 5, 6', 'none', '1, 2, 3, 5, 6, 7', '3, 6', 'none', '1, 2, 3, 5, 6'];
const odds = [
  ['0.875', '0.21875', '0.0546875', '0.669922', '0.987793'], ['0.375', '0.84375', '0.0234375', '0.990234', '0.118652'],
  ['0.5', '0.5', '0.5', '0.5', '0.5'], ['0', '0', '0', '0', '0'], ['0.75', '0', '0.75', '0.75', '0'],
  ['0.25', '1', '0.25', '0.25', '1'], ['0', '0', '0', '0', '0'], ['0.625', '0.15625', '0.976563', '0.00976563', '0.881348'],
];

test('minimum lab, all 40 settings: states from exact fractions, every row and text', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.label).join()]),
    [['i', 'Current candidate index', list.map((x, i) => i + ' (value ' + x + ')').join()], ['j', 'Grover rounds', '1,0,2,3,4']]);
  list.forEach((v, i) => [0, 1, 2, 3, 4].forEach(j => {
    const steps = lab.run({ i: String(i), j: String(j) });
    assert.equal(steps.length, 1 + 2 * j);
    let a = list.map(() => 1);
    steps.forEach((s, k) => {
      if (k % 2) a = a.map((x, n) => list[n] < v ? -x : x);
      else if (k) { const m = a.reduce((x, y) => x + y) / 8; a = a.map(x => 2 * m - x); }
      s.state!.forEach((z, n) => assert.ok(Math.abs(z.re - a[n] / Math.sqrt(8)) < 1e-12 && z.im === 0, [i, j, k, n].join()));
      const good = a.reduce((x, y, n) => x + (list[n] < v ? y * y / 8 : 0), 0), rows = s.rows ?? [];
      assert.equal(s.title, k === 0 ? 'Uniform input' : 'Round ' + Math.ceil(k / 2) + (k % 2 ? ': oracle' : ': diffusion'));
      if (k % 2) assert.equal(rows.length, 0);
      else {
        assert.equal(rows[0].label, 'Marked probability'); assert.ok(Math.abs(+rows[0].value - good) < 1e-6);
        assert.deepEqual(rows.slice(1), k ? [{ label: 'Oracle queries', value: String(k / 2) }]
          : [{ label: 'Marked indices', value: lower[i] }, { label: 'Values by index', value: '9, 4, 6, 1, 8, 3, 1, 7' }, { label: 'Current threshold', value: String(v) }]);
      }
    });
    assert.equal(steps.at(-1)!.rows![0].value, odds[i][j]);
  }));
  for (const v of [{ i: '8', j: '1' }, { i: '-1', j: '1' }, { i: '1.0', j: '1' }, { i: '', j: '1' }, { i: '1', j: '5' }]) assert.throws(() => lab.run(v), /^Error: invalid minimum-finding setting$/);
});

/** Chance that each item is ever the threshold, and the average of √(N/t) over all searches, by the chain itself. */
function chain(vals: number[]) {
  const n = vals.length, at = vals.map(() => 0); let cost = 0;
  const order = vals.map((_, i) => i).sort((a, b) => vals[b] - vals[a]);
  vals.forEach((_, i) => { at[i] = 1 / n; });
  // Higher thresholds first: each one hands its chance to all lower items in equal parts.
  for (const i of order) {
    const low = vals.flatMap((x, k) => x < vals[i] ? [k] : []);
    if (low.length) { cost += at[i] * Math.sqrt(n / low.length); for (const k of low) at[k] += at[i] / low.length; }
  }
  return { at, cost };
}
test('lesson: chance 1/r that an item is ever the threshold, also with equal values, and total cost below 2√N', () => {
  let seed = 1; const next = (k: number) => (seed = seed * 48271 % 2147483647) % k;
  const lists = [list, [5], [2, 2, 2], Array.from({ length: 200 }, (_, i) => i), ...Array.from({ length: 60 }, (_, n) => Array.from({ length: 1 + n % 20 }, () => next(1 + n)))];
  for (const vals of lists) {
    const { at, cost } = chain(vals);
    vals.forEach((v, i) => assert.ok(Math.abs(at[i] - 1 / vals.filter(x => x <= v).length) < 1e-12));
    assert.ok(cost < 2 * Math.sqrt(vals.length));
  }
  for (let s = 1; s < 1000; s++) assert.ok(1 / ((s + 1) * Math.sqrt(s)) <= 2 * (1 / Math.sqrt(s) - 1 / Math.sqrt(s + 1)));
});

test('minimum guess: one round is certain for 2 of 8 marked', () => {
  assert.deepEqual([1, 2, 3].map(j => Math.round(4 * Math.sin((2 * j + 1) * Math.PI / 6) ** 2) / 4), [1, 0.25, 0.25]);
  assert.deepEqual(guess, { question: 'The current candidate is index 5 with value 3. How many Grover rounds make it certain to measure a lower value?', choices: ['1', '2', '3'], answer: 0,
    why: 'Choose Current candidate index 5. Two of the eight values are below 3, so sin²θ = 1/4 and θ = 30°. With Grover rounds 1, the angle 3θ is 90° and the chance is 1. With 2 or 3 rounds it is only 1/4.' });
});

test('given an index written in another way, when the minimum lab runs, then it refuses', () => {
  for (const i of ['01', '007', '+1', ' 1']) assert.throws(() => lab.run({ i, j: '1' }), /^Error: invalid minimum-finding setting$/);
});
