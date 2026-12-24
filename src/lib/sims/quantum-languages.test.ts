import test from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAMS, textRule, run, mathLab, guess } from './quantum-languages.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-12, `${a} ${b}`);

// By hand: H then copy gives (|00> + |11>)/sqrt 2. Undoing gives |+>|0>, and H turns |+> into |0>.
// Left alone, the data qubit is an even mixture, which H does not change.
test('Given a helper undone or left dirty, then the final chance is 1 or 1/2', () => {
  near(run(PROGRAMS.clean.steps).dataZero, 1);
  near(run(PROGRAMS.clean.steps).helperOne, 0);
  near(run(PROGRAMS.dirty.steps).dataZero, 0.5);
  near(run(PROGRAMS.dirty.steps).helperOne, 0.5);
});

test('Given the rule that reads the steps, then it cannot see a dirty helper but sees misuse', () => {
  assert.equal(textRule(PROGRAMS.clean.steps), '');
  assert.equal(textRule(PROGRAMS.dirty.steps), '');
  assert.match(textRule(PROGRAMS.after.steps), /after release/);
  assert.match(textRule(PROGRAMS.twice.steps), /twice/);
  assert.match(textRule([['H', 'd']]), /never released/);
});

test('the lab: two verdicts, a rejected list is not run, and an unknown list is refused', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[1].value, 'Passes.');
  assert.equal(rows[3].value, '0.5');
  assert.match(rows[4].value, /^Fails/);
  assert.match(runMathLab(mathLab, { program: 'twice' })[3].value, /^Not run/);
  assert.match(runMathLab(mathLab, { program: 'clean' })[4].value, /^Passes/);
  assert.throws(() => runMathLab(mathLab, { program: 'other' }), InputError);
  assert.equal(guess.answer, 1);
});
