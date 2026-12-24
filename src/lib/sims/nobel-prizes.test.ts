import test from 'node:test';
import assert from 'node:assert/strict';
import { experiments, wait, mathLab, guess } from './nobel-prizes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given an experiment, then the wait is the prize year minus the year of the experiment', () => {
  assert.deepEqual(experiments.map((e) => [e.key, wait(e)]), [
    ['freedman', 50], ['aspect', 40], ['cnot', 17], ['cat', 16], ['teleport', 25], ['circuit', 40],
  ]);
});

test('Given the data, then each experiment comes before its prize and each prize is one of the three', () => {
  for (const e of experiments) {
    assert.ok([2012, 2022, 2025].includes(e.prize), e.key);
    assert.ok(e.year < e.prize, e.key);
  }
  assert.equal(new Set(experiments.map((e) => e.key)).size, experiments.length);
});

test('the lab: every setting runs, and an unknown one is refused', () => {
  const [pick] = mathLab.controls;
  assert.equal(pick.options!.length, experiments.length);
  for (const o of pick.options!) {
    const rows = runMathLab(mathLab, { experiment: o.value });
    assert.ok(rows.every((x) => !/NaN|undefined/.test(x.value)), JSON.stringify(rows));
  }
  assert.equal(runMathLab(mathLab, defaults(mathLab))[2].value, '40');
  assert.throws(() => runMathLab(mathLab, { experiment: 'constructor' }), InputError);
});

test('Guess: the 2025 winners waited 40 years from their experiments of 1985', () => {
  assert.equal(guess.choices[guess.answer], 'About 40 years');
});
