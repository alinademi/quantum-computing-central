import test from 'node:test';
import assert from 'node:assert/strict';
import { PAIRS, STEP, TESTS, matches, odds, report, telling, type Arrows } from './phase.ts';
import { abs2, apply1, c, dagger, expi, H, inner, matVec, mul, S, type State } from '../quantum.ts';

// Independent: the states as vectors, the questions as gates before a standard reading.
const vec = ([p, q]: Arrows): State => [expi((p * Math.PI) / 180), expi((q * Math.PI) / 180)].map((z) => mul(z, c(Math.SQRT1_2)));
const byGates = (s: State) => [s, apply1(s, H, 0), apply1(matVec(dagger(S), s), H, 0)].map((v) => abs2(v[0]));

test('the odds of the three questions match the gates', () => {
  for (const { a, b } of PAIRS) for (const state of [a, b]) odds(state).forEach((p, i) => assert(Math.abs(p - byGates(vec(state))[i]) < 1e-9, `${state} ${TESTS[i]}`));
});
test('A lands on B at some turn exactly when the two are one state', () => {
  for (const pair of PAIRS) {
    const one = Math.abs(abs2(inner(vec(pair.a), vec(pair.b))) - 1) < 1e-12;
    const fits = Array.from({ length: 360 / STEP }, (_, k) => k * STEP).filter((g) => matches(pair, g).every(Boolean));
    assert.equal(fits.length, one ? 1 : 0);
    assert.equal(telling(pair) === -1, one);
    for (const g of fits) vec(pair.a).forEach((z, i) => {
      const turned = mul(z, expi((g * Math.PI) / 180));
      assert(Math.hypot(turned.re - vec(pair.b)[i].re, turned.im - vec(pair.b)[i].im) < 1e-12);
    });
  }
});
test('two same, two different; no arrow fits before the reader turns', () => {
  assert.deepEqual(PAIRS.map(telling), [-1, 1, -1, 2]);
  PAIRS.forEach((p) => assert.deepEqual(matches(p, 0), [false, false]));
});
test('the reports', () => {
  assert.match(report(0, 180), /^Both arrows of A lie on B\. No test/);
  assert.match(report(0, 90), /^No arrow of A lies on B yet/);
  assert.match(report(1, 90), /^Only the arrow of 0 fits.*Asked "\+ or −", A says \+ 100% of the time, B 0%\.$/);
  assert.match(report(1, 270), /^Only the arrow of 1 fits/);
  assert.match(report(2, 90), /same state\.$/);
  assert.match(report(3, 90), /^Only the arrow of 0 fits.*Asked "\+i or −i", A says \+i 100% of the time, B 0%\.$/);
});
