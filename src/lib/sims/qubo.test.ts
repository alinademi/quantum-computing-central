import test from 'node:test';
import assert from 'node:assert/strict';
import { pick, toIsing, quboEnergy, isingEnergy, chip, states, lowest, threshold, defaultStrength, mathLab, guess, type Qubo } from './qubo.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, what = '') => assert.ok(Math.abs(a - b) < 1e-9, `${what} ${a} ${b}`);
const count = (x: number[]) => x.reduce((a, b) => a + b, 0);

test('Given any QUBO, then its Ising form gives the same number on every assignment', () => {
  for (let n = 1; n <= 5; n++) {
    const model: Qubo = { Q: Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j < i ? 0 : ((3 * i + 5 * j) % 7) - 3))), constant: 1.5 };
    const ising = toIsing(model);
    for (const x of states(n)) near(isingEnergy(ising, x.map((b) => 2 * b - 1)), quboEnergy(model, x), `n=${n} ${x}`);
  }
});

test('Given costs of at least 0 and k of at least 1, then every lowest answer keeps the rule exactly when P is above the k-th smallest cost', () => {
  const lists = [[0], [2], [1, 2, 3], [3, 1, 2], [0, 0, 1], [2, 2, 2], [0, 1, 1, 4], [1, 1, 2, 3, 5]];
  for (const costs of lists) for (let k = 1; k <= costs.length; k++) {
    const edge = [...costs].sort((a, b) => a - b)[k - 1];
    for (const P of [edge - 0.5, edge, edge + 0.5, edge + 10].filter((p) => p >= 0)) {
      const best = lowest(states(costs.length), (x) => quboEnergy(pick(costs, k, P), x)).states;
      const kept = best.filter((x) => count(x) === k).length, what = `${costs} k=${k} P=${P}`;
      if (P > edge) assert.equal(kept, best.length, what);
      else if (P < edge) assert.equal(kept, 0, what);
      else assert.ok(kept > 0 && kept < best.length, what + ' tie');
    }
  }
});

test('Given a whole chain, then the chip number equals the logical number', () => {
  const ising = toIsing(pick([1, 2, 3], 2, 4));
  for (const [a, b, c] of states(3)) near(chip(ising, 7)([a, a, b, c].map((v) => 2 * v - 1)), quboEnergy(pick([1, 2, 3], 2, 4), [a, b, c]));
});

test('Given a chain strength above the threshold, then every lowest chip state keeps the chain, and below it none does', () => {
  for (const k of [1, 2]) for (const P of [0.5, 1.5, 2, 4, 8]) {
    const ising = toIsing(pick([1, 2, 3], k, P)), edge = threshold(ising);
    const whole = (strength: number) => {
      const best = lowest(states(4).map((x) => x.map((v) => 2 * v - 1)), chip(ising, strength)).states;
      return [best.filter((s) => s[0] === s[1]).length, best.length];
    };
    const [above, of] = whole(Math.max(edge, 0) + 0.01);
    assert.equal(above, of, `k=${k} P=${P}`);
    if (edge > 0) {
      assert.equal(whole(edge - 0.01)[0], 0, `k=${k} P=${P} below`);
      const [kept, all] = whole(edge);
      assert.ok(kept > 0 && kept < all, `k=${k} P=${P} tie`);
    }
  }
  near(threshold(toIsing(pick([1, 2, 3], 2, 4))), 1.25);
});

test("Given the lesson's worked example, then its fields, couplings, constant and total for all three items are as written", () => {
  const model = pick([1, 2, 3], 2, 4), ising = toIsing(model);
  assert.deepEqual(ising.h, [-1.5, -1, -0.5]);
  assert.deepEqual([ising.J[0][1], ising.J[0][2], ising.J[1][2], ising.constant], [2, 2, 2, 7]);
  assert.deepEqual([quboEnergy(model, [1, 1, 1]), isingEnergy(ising, [1, 1, 1])], [10, 10]);
});

test("Given five variables joined in pairs with coupling 1, then D-Wave's default formula gives its page's 2.828", () => {
  const J = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => (j > i ? 1 : 0)));
  assert.equal(defaultStrength(J).toFixed(3), '2.828');
});

const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

test('lab: the values the lesson states', () => {
  const at = (k: string, penalty: string, strength: string) => ({ k, penalty, strength });
  assert.equal(row(at('2', '1.5', '2'), 'Lowest answers'), 'item 1 (total 2.5)');
  assert.equal(row(at('2', '1.5', '2'), 'The rule'), 'broken');
  assert.equal(row(at('2', '2', '2'), 'The rule'), 'broken in some of them (a tie)');
  assert.equal(row(at('2', '4', '2'), 'Lowest answers'), 'items 1 and 2 (total 3)');
  assert.equal(row(at('2', '4', '2'), 'The rule'), 'kept');
  assert.equal(row(at('2', '4', '2'), 'The penalty weight'), '2');
  assert.equal(row(at('2', '4', '2'), 'The chain strength'), '1.25');
  assert.equal(row(at('2', '4', '2'), 'Item 1’s chain'), 'whole');
  assert.equal(row(at('2', '4', '1'), 'Item 1’s chain'), 'broken');
  assert.equal(row(at('2', '4', '2'), 'D-Wave'), '4.00');
  assert.equal(row(at('1', '0.5', '0'), 'The chain strength'), 'any value, 0 too');
  assert.equal(guess.choices[guess.answer], 'Item 1 only');
});

test('lab: refused values', () => {
  const start = defaults(mathLab);
  for (const bad of [{ k: '3' }, { penalty: '3' }, { strength: '-1' }, { costs: '1' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...start, ...bad }), InputError);
});
