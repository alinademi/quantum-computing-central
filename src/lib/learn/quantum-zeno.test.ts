import test from 'node:test';
import assert from 'node:assert/strict';
import { PLACES, START, chanceOne, isBest, longest, report, reports, settings, times } from './quantum-zeno.ts';
import { RY, c, dagger, matMul, type Matrix } from '../quantum.ts';

// Independent of the model: a density matrix, turned by RY, with its off-diagonals wiped at every check.
function byMatrix(checks: number[], end = 1): number {
  let rho: Matrix = [[c(1), c(0)], [c(0), c(0)]], last = 0;
  for (const at of [...[...checks].sort((a, b) => a - b).filter((x) => x < end), end]) {
    const u = RY(Math.PI * (at - last));
    rho = matMul(matMul(u, rho), dagger(u));
    if (at < end) rho = [[rho[0][0], c(0)], [c(0), rho[1][1]]];
    last = at;
  }
  return rho[1][1].re;
}

test('every slider setting gives the chance of the density matrix, and no other is below 37.5%', () => {
  const all = settings();
  assert.equal(all.length, (PLACES - 1) ** 3);
  for (const places of all) {
    const got = chanceOne(times(places)), want = byMatrix(times(places));
    assert(Math.abs(got - want) < 1e-12, `${places}`);
    if (isBest(places)) assert(Math.abs(got - 0.375) < 1e-12);
    else assert(got > 0.375 + 1e-9, `${places} ${got}`);
  }
  assert.equal(all.filter(isBest).length, 6); // the six orders of 25%, 50%, 75%
});
test('the curve between start and end agrees too', () => {
  for (const places of [START, [6, 12, 18], [23, 1, 12]]) for (let t = 0; t <= 1; t += 0.05) assert(Math.abs(chanceOne(times([...places]), t) - byMatrix(times([...places]), t)) < 1e-12);
});
test('worked values', () => {
  const near = (checks: number[], want: number) => assert(Math.abs(chanceOne(checks) - want) < 5e-4, `${checks}`);
  near([], 1);
  near([0.5], 0.5);
  near([0.25, 0.5, 0.75], 0.375);
  near([0.1, 0.2, 0.3], 0.753);
  near([0.9], 0.952);
  near([1 / 3, 2 / 3], 0.4375);
  assert.equal(longest(times([...START])), 0.75);
});
test('each sentence: the number, the longest wait, and the ions only at the best setting', () => {
  for (const places of settings()) {
    const r = report(places), shown = byMatrix(times(places));
    const n = Number(/Chance to end at 1: ([\d.]+)%/.exec(r.replace('>99.9', '99.95'))![1]);
    assert(Math.abs(n - shown * 100) <= 0.05 + 1e-9, r);
    assert.equal(/do no better/.test(r), isBest(places), r);
    assert.equal(/1990.*33\.5%\. Their pulses were not ideal: 35\.1% was expected\.$/.test(r), isBest(places), r);
    if (!isBest(places)) assert(r.includes(`is ${+(longest(times(places)) * 100).toFixed(1)}% of the run`), r);
  }
  assert.doesNotMatch(report(START), /even|1990/);
  assert(reports().some((r) => /1990/.test(r)));
});
