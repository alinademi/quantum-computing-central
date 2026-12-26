import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './collision-finding.ts';

// Chance of a partner after 0 to 4 rounds, from exact fractions in a separate program.
const odds: Record<string, string[]> = {
  1: ['0.0625', '0.472656', '0.908447', '0.961319', '0.581704'], 2: ['0.125', '0.78125', '0.945313', '0.330078', '0.012207'],
  4: ['0.25', '1', '0.25', '0.25', '1'], 8: ['0.5', '0.5', '0.5', '0.5', '0.5'],
};
const table: Record<string, string> = { 1: '0 → 0', 2: '0 → 0, 2 → 1', 4: '0 → 0, 2 → 1, 4 → 2, 6 → 3', 8: '0 → 0, 2 → 1, 4 → 2, 6 → 3, 8 → 4, 10 → 5, 12 → 6, 14 → 7' };
const partners: Record<string, string> = { 1: '1', 2: '1, 3', 4: '1, 3, 5, 7', 8: '1, 3, 5, 7, 9, 11, 13, 15' };

test('collision lab, all 20 settings: states, rows and texts', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value + '=' + o.label).join()]),
    [['k', 'Stored distinct outputs', '2=2,1=1,4=4,8=8'], ['j', 'Grover rounds', '1=1,0=0,2=2,3=3,4=4']]);
  for (const k of [1, 2, 4, 8]) for (const j of [0, 1, 2, 3, 4]) {
    const steps = lab.run({ k: String(k), j: String(j) }), marked = (x: number) => x % 2 === 1 && x < 2 * k;
    assert.equal(steps.length, 1 + 2 * j);
    let a = Array.from({ length: 16 }, () => 1);
    steps.forEach((s, i) => {
      if (i % 2) a = a.map((v, x) => marked(x) ? -v : v);
      else if (i) { const m = a.reduce((x, y) => x + y) / 16; a = a.map(v => 2 * m - v); }
      s.state!.forEach((z, x) => assert.ok(Math.abs(z.re - a[x] / 4) < 1e-12 && z.im === 0));
      const rows = (s.rows ?? []).map(r => r.label + ': ' + r.value);
      assert.deepEqual(rows, i % 2 ? [] : i ? ['Marked probability: ' + odds[k][i / 2], 'Grover marking calls: ' + i / 2]
        : ['Marked probability: ' + odds[k][0], 'Marked indices: ' + partners[k], 'Stored input → value: ' + table[k], 'Promise: f(x)=floor(x/2), two to one', 'Search targets: ' + partners[k], 'Table setup queries: ' + k]);
      assert.equal(s.note, i % 2 ? 'Marked amplitudes gain a minus sign.' : i ? 'Reflect about the initial uniform state.'
        : 'Equal starting amplitudes. The stored table is prepared classically; measuring search indices samples only the ideal marked-state search.');
    });
  }
});

test('numbers in the lesson: a million inputs, the best table size and the birthday count', () => {
  const N = 1e6, cost = (k: number) => { const t = Math.asin(Math.sqrt(k / N)), j = Math.round(Math.PI / (4 * t) - 0.5); return { j, all: k + 2 * j + 1, miss: Math.cos((2 * j + 1) * t) ** 2 }; };
  assert.equal(cost(100).j, 78); assert.equal(cost(100).all, 257);
  for (let k = 1; k <= 1000; k++) assert.ok(cost(k).miss <= k / N && cost(k).all > 2.53 * Math.cbrt(N));
  const best = (Math.PI / 4) ** (2 / 3); assert.ok(Math.abs(3 * best - 2.55) < 0.005); assert.ok(cost(Math.round(best * 100)).all <= 256);
  let none = 1, q = 0; while (none > 0.5) { none *= 1 - q / (N - q); q++; }
  assert.equal(q, 1178); assert.ok(Math.abs(q / 1000 - 1.18) < 0.005);
});

test('collision guess: half of the inputs marked stays half', () => {
  assert.ok([0, 1, 2, 3, 4].every(j => Math.abs(Math.sin((2 * j + 1) * Math.PI / 4) ** 2 - 0.5) < 1e-12));
  assert.deepEqual(guess, { question: 'With 8 stored distinct outputs and 1 Grover round, what is the marked probability?', choices: ['0', '1/2', '1'], answer: 1,
    why: 'Choose Stored distinct outputs 8 and Grover rounds 1. Half of the 16 inputs are marked, so θ = 45°. One round makes this 135°, and sin² is again 1/2. With half of the inputs marked, no number of rounds helps.' });
});

test('given a value that is not in the menus, when the collision lab runs, then it refuses', () => {
  for (const v of [{ k: '3', j: '1' }, { k: '', j: '1' }, { k: '02', j: '1' }, { k: '2', j: '5' }, { k: '2', j: '' }, { k: '2', j: '1.0' }]) assert.throws(() => lab.run(v), /^Error: invalid collision-finding setting$/);
});
