import test from 'node:test';
import assert from 'node:assert/strict';
import { ALONG, NAMED, RANGE, STATE, amplitudes, axes, chances, first, names, num, report, reports } from './bases.ts';
import { apply1, basis, c, H, minus, plus, RY, type State } from '../quantum.ts';

const psi: State = STATE.map((v) => c(v));
const turns = Array.from({ length: (RANGE.max - RANGE.min) / RANGE.step + 1 }, (_, i) => RANGE.min + i * RANGE.step);

// Independent: reading along a turned ruler is turning the state back by the same angle (RY takes twice the flat angle).
test('the new numbers match turning the state back under a fixed ruler, at every turn', () => {
  for (const r of turns) {
    const back = apply1(psi, RY((-2 * r * Math.PI) / 180), 0);
    amplitudes(r).forEach((v, i) => assert(Math.abs(v - back[i].re) < 1e-12 && Math.abs(back[i].im) < 1e-12, `${r} ${i}`));
    assert(Math.abs(amplitudes(r).reduce((s, v) => s + v * v, 0) - 1) < 1e-12);
  }
});
test('at + and − the numbers are those a Hadamard gate gives', () => {
  const [plus, minus] = apply1(psi, H, 0).map((z) => z.re);
  const [onMinus, onPlus] = amplitudes(NAMED.plus);
  assert(Math.abs(onPlus - plus) < 1e-12 && Math.abs(onMinus - minus) < 1e-12);
  assert.equal(plus.toFixed(3), '0.990');
  assert.equal(minus.toFixed(3), '-0.141');
});
test('the worked values: 0 and 1, + and −, and an axis along the arrow', () => {
  assert.deepEqual(amplitudes(0), [0.6, 0.8]);
  assert.deepEqual(chances(0), ['36%', '64%']);
  assert(Math.abs(amplitudes((Math.atan2(0.8, 0.6) * 180) / Math.PI)[0] - 1) < 1e-12);
  assert.equal(num(-0.0001), '0.00');
});
test('each name stands on its own axis', () => {
  const states: Record<string, State> = { '|0⟩': basis(1, 0), '|1⟩': basis(1, 1), '|+⟩': plus(), '|−⟩': minus() };
  for (const r of turns) names(r).forEach((name, i) => {
    if (r !== 0 && r !== -45) assert.equal(name, ['axis A', 'axis B'][i]);
    else axes(r)[i].forEach((v, j) => assert(Math.abs(v - states[name][j].re) < 1e-12, `${r} ${name}`));
  });
});
test('"along the arrow" stands at the two turns with the largest number, and only there', () => {
  const top = Math.max(...turns.flatMap((r) => amplitudes(r)));
  for (const r of turns) {
    const best = Math.max(...amplitudes(r)) > top - 1e-12;
    assert.equal(/now lies along the arrow/.test(report(r)), best, `${r}`);
    if (best) assert.equal(report(r).startsWith('Axis A'), amplitudes(r)[0] > amplitudes(r)[1]);
  }
  assert.deepEqual([...ALONG], [53, -37]);
  assert(top < 1 && top ** 2 > 0.9999);
});
test('the reports', () => {
  assert.match(first(), /^One state: 0\.6\|0⟩ \+ 0\.8\|1⟩\. Turn/);
  assert.match(report(0), /0\.60\|0⟩ \+ 0\.80\|1⟩\..*36% and 64%/);
  assert.match(report(-45), /it is 0\.99\|\+⟩ − 0\.14\|−⟩: \(0\.6 \+ 0\.8\)\/√2 and \(0\.6 − 0\.8\)\/√2\. Chances 98% and 2%/);
  assert.match(report(30), /^The arrow did not move\. Its numbers did: 0\.92 on axis A, 0\.39 on axis B\. Squared: chances about 85% and 15%\.$/);
  assert.equal(reports().length, turns.length + 1);
});
