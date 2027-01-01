import test from 'node:test';
import assert from 'node:assert/strict';
import { QUANTUM, ROUNDS, STEP, counted, report, rounds, score } from './bell-test-own.ts';

const STEPS = Array.from({ length: 100 / STEP + 1 }, (_, i) => i * STEP);
// Independent of the model: play the strategy out. Each of 10 parts is a trick part or an honest one, the guess is 0
// or 1, and both questions are fair. 10 × 2 × 4 = 80 equally likely rounds, the rule of the game written out here.
function playOut(q: number) {
  let won = 0, lost = 0, silent = 0;
  for (let part = 0; part < 10; part++) for (const g of [0, 1]) for (const x of [0, 1]) for (const y of [0, 1]) {
    const trick = part < q / 10;
    if (trick && x !== g) { silent++; continue; }
    const a = 0, b = trick ? g & y : 0;
    if ((a ^ b) === (x & y)) won++; else lost++;
  }
  return { won: won / 2, lost: lost / 2, silent: silent / 2 };
}

test('the 40 rounds are the strategy played out, at every slider step', () => {
  for (const q of STEPS) {
    const want = playOut(q);
    assert.deepEqual(rounds(q), want, `${q}`);
    assert.equal(want.won + want.lost + want.silent, ROUNDS);
    assert.equal(score(q, false), want.won / (want.won + want.lost));
    assert.equal(score(q, true), want.won / ROUNDS);
    assert.equal(counted(q, false), ROUNDS - want.silent);
  }
});
test('worked values: honest 75%, full trick 100% of half the rounds, 2 − √2 meets the quantum score', () => {
  assert.equal(score(0, false), 0.75);
  assert.equal(score(100, false), 1);
  assert.equal(counted(100, false), 20);
  assert.equal(score(100, true), 0.5);
  const q = 2 - Math.SQRT2, win = (3 - q) / (4 - 2 * q);
  assert(Math.abs(win - QUANTUM) < 1e-12 && Math.abs(QUANTUM - Math.cos(Math.PI / 8) ** 2) < 1e-12);
  assert(score(50, false) < QUANTUM && score(60, false) > QUANTUM);
});
test('each sentence matches its setting, and the trick is judged only after it is used', () => {
  for (const q of STEPS) for (const all of [false, true]) {
    const r = report(q, all), want = playOut(q), of = all ? 40 : 40 - want.silent;
    assert(r.includes(`${+((want.won / of) * 100).toFixed(1)}%, ${want.won} of ${of} ${all || q === 0 ? '' : 'counted '}rounds`), r);
    assert.equal(/You beat the quantum 85\.4%/.test(r), !all && want.won / of > Math.cos(Math.PI / 8) ** 2, r);
    assert.equal(/still wins more/.test(r), !all && q > 0 && want.won / of < Math.cos(Math.PI / 8) ** 2, r);
    assert.equal(/the trick only hurts/.test(r), all && q > 0, r);
  }
});
