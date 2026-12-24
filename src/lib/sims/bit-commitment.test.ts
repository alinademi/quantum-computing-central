import test from 'node:test';
import assert from 'node:assert/strict';
import { c, apply1, H } from '../quantum.ts';
import { commit, switched, planAhead, passChance, bobState, mathLab, guess, S_VALUES } from './bit-commitment.ts';
import { traceDistanceMatrix } from './distance-measures.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`); }

test('Given each s, then Bob’s two views differ by trace distance s', () => {
  assert.deepEqual(S_VALUES, [0, 0.2, 0.4, 0.6, 0.8, 1]);
  for (const s of S_VALUES) {
    near(traceDistanceMatrix(bobState(commit(0, s)), bobState(commit(1, s))), s);
    for (const bit of [0, 1] as const) near(commit(bit, s).reduce((t, z) => t + z.re ** 2 + z.im ** 2, 0), 1);
  }
});

test('Given an honest Alice, then both openings pass every time', () => {
  for (const s of S_VALUES) for (const bit of [0, 1] as const) near(passChance(bit, commit(bit, s), s), 1);
});

test('Given Alice turns only her own qubit with H, then Bob’s view is unchanged and opening 1 passes 1 − s²', () => {
  for (const s of S_VALUES) {
    const cheat = switched(s);
    cheat.forEach((z, i) => near(z.re, apply1(commit(0, s), H, 0)[i].re));
    bobState(cheat).forEach((row, i) => row.forEach((z, j) => near(z.re, bobState(commit(0, s))[i][j].re)));
    near(passChance(1, cheat, s), 1 - s * s);
    assert.ok(passChance(1, cheat, s) >= (1 - s) ** 2 - 1e-12, 'the proved bound');
  }
  near(passChance(1, switched(0), 0), 1);
  near(passChance(1, switched(1), 1), 0);
});

test('Given Alice says 1 and turns nothing, then the check never passes', () => {
  for (const s of S_VALUES) near(passChance(1, commit(0, s), s), 0);
});

test('Given Alice chooses only at the end, then each bit passes (1 + √F)/2 with F = 1 − s²', () => {
  for (const s of S_VALUES) for (const bit of [0, 1] as const) near(passChance(bit, planAhead(bit), s), (1 + Math.sqrt(1 - s * s)) / 2);
  near(passChance(0, planAhead(0), 0.6), 0.9);
});

test('lab rows for every menu setting; anything else is an input error', () => {
  assert.deepEqual(mathLab.controls.map((x) => x.options!.map((o) => o.value)), [['0', '0.2', '0.4', '0.6', '0.8', '1']]);
  for (const s of S_VALUES) {
    const rows = runMathLab(mathLab, { s: String(s) });
    const find = (start: string) => rows.find((r) => r.label.startsWith(start))!.value;
    assert.equal(find('Bob’s best chance'), Number(((50 * (1 + s))).toFixed(4)) + '%');
    assert.equal(find('Honest opening'), '100%');
    assert.equal(find('Alice turns her qubit'), Number((100 * (1 - s * s)).toFixed(4)) + '%');
  }
  assert.deepEqual(defaults(mathLab), { s: '0' });
  for (const s of ['0.3', '0.60', '.6', '2', '-0.2', '', 'x']) assert.throws(() => runMathLab(mathLab, { s }), InputError);
  assert.throws(() => runMathLab(mathLab, {}), InputError);
  assert.throws(() => runMathLab(mathLab, { s: '0', extra: '1' }), InputError);
});

test('Guess: at s = 0.6 the switched opening passes 64%', () => {
  assert.equal(guess.choices[guess.answer], '64%');
});
