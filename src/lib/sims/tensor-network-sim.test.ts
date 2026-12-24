import test from 'node:test';
import assert from 'node:assert/strict';
import { keptWeight, entropy, mathLab, guess } from './tensor-network-sim.ts';
import { runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`);

test('Given up to 8 pairs, then the kept weight equals the brute-force sum over all 2^k products', () => {
  for (let k = 1; k <= 8; k++) for (const degrees of [0, 10, 20, 30, 45]) {
    const s = Math.sin((degrees * Math.PI) / 180) ** 2;
    const all = Array.from({ length: 2 ** k }, (_, x) => [...x.toString(2).padStart(k, '0')].reduce((p, b) => p * (b === '1' ? s : 1 - s), 1)).sort((a, b) => b - a);
    for (let chi = 1; chi <= 2 ** k; chi *= 2) near(keptWeight(k, degrees, chi), all.slice(0, chi).reduce((a, b) => a + b, 0));
  }
});

test('Given the limits, then nothing is lost at chi = 2^k or with no entanglement, and Bell pairs keep chi / 2^k', () => {
  for (const k of [1, 2, 4, 6, 10]) {
    near(keptWeight(k, 45, 2 ** k), 1);
    near(keptWeight(k, 20, 2 ** k), 1);
    near(keptWeight(k, 0, 1), 1);
    for (let chi = 1; chi <= 2 ** k; chi *= 2) near(keptWeight(k, 45, chi), chi / 2 ** k);
  }
});

test('Given a larger bond, then the kept weight never falls; more angle means more entanglement', () => {
  for (const degrees of [10, 30, 45]) for (let chi = 1; chi < 1024; chi *= 2) assert.ok(keptWeight(10, degrees, chi * 2) >= keptWeight(10, degrees, chi));
  near(entropy(10, 45), 10);
  near(entropy(10, 0), 0);
  assert.ok(entropy(10, 10) < entropy(10, 30) && entropy(10, 30) < entropy(10, 45));
});

test('the lab: every choice runs and bad input is refused', () => {
  for (const { value: pairs } of mathLab.controls[0].options!) for (const { value: angle } of mathLab.controls[1].options!) for (const { value: chi } of mathLab.controls[2].options!)
    assert.ok(runMathLab(mathLab, { pairs, angle, chi }).every((r) => r.value && !/NaN|undefined|Infinity/.test(r.value)));
  assert.equal(runMathLab(mathLab, { pairs: '10', angle: '45', chi: '32' })[2].value, '3%');
  for (const bad of [{ pairs: '3' }, { angle: '46' }, { chi: '0' }, { chi: '3' }])
    assert.throws(() => runMathLab(mathLab, { pairs: '10', angle: '45', chi: '32', ...bad }), InputError);
});

test('the guess: about 3 percent', () => {
  assert.equal(guess.choices[guess.answer], 'About 3%');
});
