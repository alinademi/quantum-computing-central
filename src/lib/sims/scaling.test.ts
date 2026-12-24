import test from 'node:test';
import assert from 'node:assert/strict';
import { allWork, expectedBad, neededEach, mathLab, guess } from './scaling.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, tol: number) => assert.ok(Math.abs(got - want) <= tol, `${got} is not ${want} within ${tol}`);

test('Given independent faults, then the chance that all work is p to the N', () => {
  near(allWork(0.999, 1000), Math.exp(1000 * Math.log1p(-0.001)), 1e-12);
  near(allWork(0.999, 1000), 0.3677, 0.00005);
  assert.equal(allWork(0.5, 2), 0.25);
  assert.equal(allWork(1, 1e6), 1);
  near(expectedBad(0.999, 1000), 1, 1e-9);
});

test('Given a wished chance of one half, then each part must reach the N-th root of it', () => {
  for (const n of [100, 1000, 1e6]) near(allWork(neededEach(0.5, n), n), 0.5, 1e-6);
  near(neededEach(0.5, 1000), 0.999307, 0.000001);
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows report them', () => {
  assert.deepEqual(defaults(mathLab), { n: '1000', p: '0.999' });
  const a = rows({});
  assert.equal(a['Chance that every qubit works'], '36.8%');
  assert.equal(a['Faulty qubits on an average chip'], '1');
  assert.equal(a['Chance each qubit needs, for half of all chips to be flawless'], '99.931%');
  assert.equal(rows({ n: '100' })['Chance that every qubit works'], '90.5%');
  const big = rows({ n: '1000000' });
  assert.equal(big['Chance that every qubit works'], 'about 1 in 10^435');
  assert.equal(big['Faulty qubits on an average chip'], '1,000');
  for (const bad of [{ n: '0' }, { p: '1.5' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
});

test('Given 1,000 qubits at 99.9%, then the guess answer is about 37%', () => {
  assert.equal(guess.choices[guess.answer], 'About 37%');
});
