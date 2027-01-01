import test from 'node:test';
import assert from 'node:assert/strict';
import { RANGE, START, WHEN1, areas, chances, report, show, type Cuts } from './probability.ts';

const steps = Array.from({ length: (RANGE.max - RANGE.min) / RANGE.step + 1 }, (_, i) => RANGE.min + i * RANGE.step);
const all: Cuts[] = steps.flatMap((first) => steps.map((when0) => ({ first, when0 })));
// Independent: 10,000 tickets laid out one by one, then counted.
const count = ({ first, when0 }: Cuts) => {
  let one = 0, two = 0, both = 0;
  for (let x = 0; x < 100; x++) for (let y = 0; y < 100; y++) {
    const a = x < first, b = y < (a ? WHEN1 : when0);
    one += +a; two += +b; both += +(a && b);
  }
  return { one, two, both };
};

test('at every setting both chances are what counting tickets gives, and "equal" is said exactly when they are equal', () => {
  assert.equal(all.length, 361);
  for (const c of all) {
    const { one, two, both } = count(c), { down, back } = chances(c);
    assert.equal(down, both / one);
    assert.equal(back, both / two);
    assert.equal(report(c).startsWith('Both chances are 90%'), both / one === both / two, JSON.stringify(c));
    if (down === back) assert.equal(one, two);
    else assert.notEqual(show(down), show(back), JSON.stringify(c));
  }
});
test('worked values', () => {
  assert.deepEqual(chances(START), { down: 0.9, back: 3 / 7 });
  assert.equal(show(3 / 7), '42.9%');
  assert.deepEqual(chances({ first: 50, when0: 10 }), { down: 0.9, back: 0.9 });
  assert.deepEqual(areas(START), { both: 1800, onlyFirst: 200, onlySecond: 2400, none: 5600 });
  // By hand: equal needs 10·first = (100 − first)·when0.
  assert.deepEqual(all.filter((c) => chances(c).down === chances(c).back).map((c) => [c.first, c.when0]), [[50, 10], [60, 15], [75, 30], [80, 40], [90, 90]]);
});
