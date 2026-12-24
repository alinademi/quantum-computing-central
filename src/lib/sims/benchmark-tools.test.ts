import test from 'node:test';
import assert from 'node:assert/strict';
import { plainScore, normalizedScore, mixed, mathLab, guess } from './benchmark-tools.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number) => assert.ok(Math.abs(got - want) < 1e-12, `${got} is not ${want}`);
/** Ideal answer: the first k of 16 results, equally likely. */
const flat = (k: number) => Array.from({ length: 16 }, (_, i) => (i < k ? 1 / k : 0));
const uniform = flat(16);

test('Given the two ends, then exact output scores 1 and pure noise scores 0 after the correction', () => {
  for (const k of [1, 2, 8]) {
    near(plainScore(flat(k), flat(k)), 1);
    near(normalizedScore(flat(k), flat(k))!, 1);
    near(plainScore(flat(k), uniform), k / 16);
    near(normalizedScore(flat(k), uniform)!, 0);
  }
});

test('Given noise mixed into a flat ideal answer, then the corrected score is the share of signal left', () => {
  for (const k of [1, 2, 8]) for (const s of [0, 0.25, 0.5, 0.75, 1]) {
    const out = mixed(flat(k), s);
    near(out.reduce((a, b) => a + b, 0), 1);
    near(plainScore(flat(k), out), 1 - s + (s * k) / 16);
    near(normalizedScore(flat(k), out)!, 1 - s);
  }
});

test('Given an output worse than noise, then the corrected score stops at 0', () => {
  const wrong = [0, 0, 1, ...Array<number>(13).fill(0)];
  near(plainScore(flat(2), wrong), 0);
  near(normalizedScore(flat(2), wrong)!, 0);
});

test('Given an ideal answer that is already uniform, then the corrected score is not defined', () => {
  assert.equal(normalizedScore(uniform, uniform), null);
  assert.equal(normalizedScore(uniform, flat(1)), null);
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows report them', () => {
  assert.deepEqual(defaults(mathLab), { ideal: '8', noise: '1' });
  const a = rows({});
  assert.equal(a['Plain score (classical fidelity)'], '0.5');
  assert.equal(a['Plain score of pure noise'], '0.5');
  assert.equal(a['Score with noise taken out, as in QED-C'], '0');
  assert.equal(a['Share of the ideal answer you left in'], '0%');
  const b = rows({ ideal: '2', noise: '0.5' });
  assert.equal(b['Plain score (classical fidelity)'], '0.5625');
  assert.equal(b['Plain score of pure noise'], '0.125');
  assert.equal(b['Score with noise taken out, as in QED-C'], '0.5');
  assert.equal(rows({ ideal: '1', noise: '1' })['Plain score (classical fidelity)'], '0.0625');
  assert.equal(rows({ ideal: '16' })['Score with noise taken out, as in QED-C'], 'not defined');
  for (const bad of [{ ideal: '3' }, { noise: '2' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
});

test('Given half the results in the ideal answer and pure noise, then the guess answer is 0.5', () => {
  assert.equal(guess.choices[guess.answer], '0.5');
});
