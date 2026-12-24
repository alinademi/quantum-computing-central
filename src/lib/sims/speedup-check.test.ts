import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { breakEven, span, mathLab, guess } from './speedup-check.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const MIN = 60, H = 3600, DAY = 86400, YEAR = 31557600;
// Table I of Babbush and others (arXiv 2011.04149v2): run time at the tie, for S = 1, 1,000 and 1,000,000.
const TABLE: [number, number, number, number[]][] = [
  [2, 0.017, 33e-9, [2.4 * H, 100 * DAY, 280 * YEAR]],
  [3, 0.017, 33e-9, [12, 6.4 * MIN, 3.4 * H]],
  [4, 0.017, 33e-9, [1.4, 14, 2.3 * MIN]],
  [2, 0.44, 7e-9, [320 * DAY, 880 * YEAR, 880000 * YEAR]],
  [3, 0.44, 7e-9, [58 * MIN, 1.3 * DAY, 40 * DAY]],
  [4, 0.44, 7e-9, [2.9 * MIN, 29 * MIN, 4.9 * H]],
];

test('Given the published inputs, then the published run times come out, to their two figures', () => {
  for (const [d, tq, tc, row] of TABLE) [1, 1e3, 1e6].forEach((s, i) => {
    const got = breakEven(d, tq, tc, s).seconds;
    assert.ok(Math.abs(got / row[i] - 1) < 0.05, `d=${d} tq=${tq} S=${s}: ${got} against ${row[i]}`);
  });
});

test('Given a step count just below and above the tie, then the winner changes', () => {
  for (const d of [2, 3, 4]) for (const s of [1, 1000]) {
    const { calls } = breakEven(d, 1e-3, 1e-9, s);
    const quantum = (m: number) => m * 1e-3, classical = (m: number) => (m ** d * 1e-9) / s;
    assert.ok(quantum(calls * 0.99) > classical(calls * 0.99));
    assert.ok(quantum(calls * 1.01) < classical(calls * 1.01));
  }
});

test('Given the page’s worked example, then 17 minutes, 12 days and a tenth of a second', () => {
  assert.equal(breakEven(2, 1e-3, 1e-9, 1).seconds.toFixed(0), '1000');
  assert.equal((breakEven(2, 1e-3, 1e-9, 1000).seconds / DAY).toFixed(0), '12');
  assert.equal(breakEven(4, 1e-3, 1e-9, 1).seconds.toFixed(3), '0.100');
  assert.equal(guess.choices[guess.answer], '1,000 times');
  assert.ok(Math.abs(breakEven(4, 0.017, 33e-9, 1000).seconds / breakEven(4, 0.017, 33e-9, 1).seconds - 10) < 1e-9);
});

test('the lab: the start, every setting, and bad input', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[2].value, '2.4 hours');
  assert.equal(span(30), '30 seconds');
  const [ds, tqs, tcs, ss] = mathLab.controls.map((c) => c.options!.map((o) => o.value));
  for (const d of ds) for (const tq of tqs) for (const tc of tcs) for (const s of ss) {
    const rows = runMathLab(mathLab, { d, tq, tc, s });
    assert.ok(rows.every((r) => r.value && !/NaN|Infinity|undefined/.test(r.value)), JSON.stringify(rows));
  }
  assert.throws(() => breakEven(1, 1, 1, 1), InputError);
  assert.throws(() => breakEven(2, 0, 1, 1), InputError);
});

test('Given the page, then the formula stands with its assumptions and the estimate with its hardware', () => {
  const page = readFileSync(new URL('../../content/stops/speedup-check.mdx', import.meta.url), 'utf8');
  for (const text of ['exactly M calls', 'split perfectly over S processors', 'with $d>1$', 'No loading, no readout', 'no error bars',
    '1 µs cycle', 'code distance about 30', 'error rates around 0.1%', 'about 170 µs', 'one after another', 'by about √K', 'about 12 days']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /revolution|Google|binary operation|68/i);
});
