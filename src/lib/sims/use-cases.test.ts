import test from 'node:test';
import assert from 'node:assert/strict';
import { claims, status, mathLab, guess } from './use-cases.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given the facts of each claim, then the rule gives the status the sources support', () => {
  const expected = { search: 'Proven', averaging: 'Proven', shallow: 'Proven', factoring: 'Plausible', dynamics: 'Plausible',
    chemistry: 'Unclear', optimisation: 'Unclear', learning: 'Unclear', equations: 'Unclear' };
  assert.deepEqual(Object.fromEntries(claims.map((c) => [c.id, status(c)])), expected);
});

test('Given a proven claim, then its model is named; given any claim, then a source and an open point are', () => {
  for (const c of claims) {
    if (c.theorem) assert.match(c.theorem, /Model: /);
    assert.ok(!(c.theorem && c.reason), c.id);
    assert.ok(c.source && c.open && c.endToEnd, c.id);
  }
});

test('Given every lab choice, then it runs and shows that claim’s status', () => {
  assert.deepEqual(defaults(mathLab), { claim: 'search' });
  for (const c of claims) {
    const rows = runMathLab(mathLab, { claim: c.id });
    assert.equal(rows.length, 6);
    assert.equal(rows[2].value, status(c));
    assert.ok(rows.every((r) => r.value && !/undefined|NaN/.test(r.value)), JSON.stringify(rows));
  }
  assert.throws(() => runMathLab(mathLab, { claim: 'weather' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Plausible');
});

// The worked example in the lesson, with made-up step times.
test('Given a million items and a quantum step 10,000 times slower, then the classical search wins', () => {
  const n = 1e6, classical = (n + 1) / 2, quantum = Math.round((Math.PI / 4) * Math.sqrt(n));
  assert.equal(quantum, 785);
  assert.ok(Math.abs(classical * 1e-9 - 5e-4) < 1e-8);
  assert.ok(Math.abs(quantum * 1e-5 - 7.85e-3) < 1e-8);
  assert.ok(classical * 1e-9 < quantum * 1e-5);
});

// The classical bound proved in the evidence record: with fewer than 1/(192 ε²) samples, no test tells
// a coin with chance 1/2 + 2ε from one with 1/2 − 2ε with average error 1/3. Checked here with exact totals.
test('Given fewer than 1/(192 ε²) samples, then the two coins stay too close to tell apart', () => {
  for (const e of [0.01, 0.005, 0.002]) {
    const n = Math.ceil(1 / (192 * e * e)) - 1, p = 0.5 + 2 * e;
    // Logs keep the tiny probabilities from rounding to zero.
    let choose = 0, tv = 0, total = 0;
    for (let k = 0; k <= n; k++) {
      const a = Math.exp(choose + k * Math.log(p) + (n - k) * Math.log(1 - p));
      const b = Math.exp(choose + k * Math.log(1 - p) + (n - k) * Math.log(p));
      tv += Math.abs(a - b) / 2;
      total += a;
      choose += Math.log((n - k) / (k + 1));
    }
    assert.ok(Math.abs(total - 1) < 1e-9);
    assert.ok(n > 0 && tv > 0 && tv < 1 / 3, `${e} ${n} ${tv}`);
  }
});
