import test from 'node:test';
import assert from 'node:assert/strict';
import { P, apply1, basis, cnot, expi } from '../quantum.ts';
import { DIAL, FEEDS, GOALS, START, deg, matched, report, reports, turns, wrap } from './controlled-gates.ts';

const dial = Array.from({ length: (DIAL.max - DIAL.min) / DIAL.step + 1 }, (_, i) => DIAL.min + i * DIAL.step);
const rad = (d: number) => (d * Math.PI) / 180;
const near = (x: number, y: number) => Math.abs(x - y) < 1e-12;

test('each box turns as the real circuit turns it, at every setting, and nothing else happens', () => {
  const gates = dial.map((d) => P(rad(d))), at = (d: number) => gates[(d - DIAL.min) / DIAL.step];
  for (const a of dial) for (const b of dial) for (const g of dial) turns(a, b, g).forEach((turn, i) => {
    const out = cnot(apply1(cnot(apply1(apply1(basis(2, i), at(a), 0), at(b), 1), 0, 1), at(g), 1), 0, 1), want = expi(rad(turn));
    out.forEach((z, j) => assert(near(z.re, j === i ? want.re : 0) && near(z.im, j === i ? want.im : 0), `${a} ${b} ${g} ${i}`));
  });
});
test('each goal is met by exactly two settings of the dials: half angles, and half less half a turn', () => {
  for (const goal of GOALS) {
    const found: number[][] = [];
    for (const a of dial) for (const b of dial) for (const g of dial) {
      const all = matched(goal, a, b, g).every(Boolean);
      if (all) found.push([a, b, g]);
      assert.equal(report(goal, a, b, g).startsWith('All 4 match'), all);
    }
    assert.deepEqual(found, [[goal / 2 - 180, goal / 2 - 180, 180 - goal / 2], [goal / 2, goal / 2, -goal / 2]]);
  }
});
test('the worked values of 90° and 180°', () => {
  assert.deepEqual(turns(45, 45, -45), [0, 0, 0, 90]);
  assert.deepEqual(turns(90, 90, -90), [0, 0, 0, 180]);
  assert.deepEqual(turns(-135, -135, 135), [0, 0, 0, 90]);
});
test('a dial turns only its own boxes', () => {
  for (const [k, boxes] of Object.entries(FEEDS)) {
    const t = turns(k === 'a' ? 45 : 0, k === 'b' ? 45 : 0, k === 'g' ? 45 : 0);
    assert.deepEqual(t.map((x, i) => [i, x]).filter(([, x]) => x).map(([i]) => i), [...boxes]);
  }
});
test('the words', () => {
  assert.equal(report(START.goal, START.a, START.b, START.g), '3 of 4 boxes match. Move the sliders until every hand points at its ring.');
  assert.match(report(90, 45, 45, -45), /takes back.*α and β each give half of 90°\.$/);
  assert.match(report(90, -135, -135, 135), /α and β each give −135°, together the same turn as 90°\.$/);
  assert.match(report(180, 90, 90, -90), /This gate is CZ\.$/);
  assert.equal(deg(wrap(-180)), '180°');
  assert(reports().every((r) => r.includes('match')));
});
