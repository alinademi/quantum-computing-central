import test from 'node:test';
import assert from 'node:assert/strict';
import { after, steady, mathLab, guess } from './leakage.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) < tol, `${a} ${b}`);

// By hand: leak 0.1, back 0.4. Long-run share 0.1/0.5 = 0.2. Wrong once: 0.2 * 1/2 = 0.1.
// Twice running: 0.2 * 0.6 * 1/4 = 0.03. Independent errors at 0.1: 0.01. So 3 times more often.
test('Given leak 0.1 and return 0.4, then the values worked by hand come out', () => {
  const s = steady(0.1, 0.4);
  near(s.share, 0.2);
  near(s.wrong, 0.1);
  near(s.twice, 0.03);
  near(s.independent, 0.01);
  near(s.rounds, 2.5);
});

// Independent check: step the two probabilities round by round, without the formulas.
test('Given the round by round rule, then the closed forms agree', () => {
  for (const [leak, back] of [[0.001, 0.05], [0.1, 0.4], [0.3, 0.9], [0.5, 1], [0.02, 0]]) {
    let leaked = 0;
    for (let n = 1; n <= 40; n++) {
      leaked = leaked * (1 - back) + (1 - leaked) * leak;
      near(leaked, after(n, leak, back));
    }
    for (let n = 0; n < 20000; n++) leaked = leaked * (1 - back) + (1 - leaked) * leak;
    near(leaked, steady(leak, back).share, 1e-9);
    near(leaked * (1 - back) * 0.25, steady(leak, back).twice, 1e-9);
  }
});

test('the lab: defaults, reset, a stuck qubit and bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[0].value, '20');
  assert.equal(rows[2].value, '1.96%');
  assert.equal(rows[6].value, '48.5 times');
  assert.equal(runMathLab(mathLab, { leak: '0.001', own: '0.05', reset: '1' })[0].value, '1');
  assert.match(runMathLab(mathLab, { leak: '0.01', own: '0', reset: '0' })[0].value, /^For good/);
  for (const bad of [{ leak: '0', own: '0.1', reset: '0' }, { leak: '0.6', own: '0.1', reset: '0' }, { leak: '0.1', own: '1.1', reset: '0' }, { leak: '0.1', own: '0', reset: 'x' }])
    assert.throws(() => runMathLab(mathLab, bad), InputError);
  assert.equal(guess.answer, 2);
});
