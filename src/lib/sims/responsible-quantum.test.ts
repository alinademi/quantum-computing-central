import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { equalShares, proportional, smallestFirst, mathLab, guess } from './responsible-quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number[], b: number[]) => a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) <= 1e-9, `${a} is not ${b}`));
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

test('Given 100 hours and requests of 10, 40 and 150, then the three rules all differ', () => {
  close(equalShares(100, [10, 40, 150]), [100 / 3, 100 / 3, 100 / 3]);
  close(proportional(100, [10, 40, 150]), [5, 20, 75]);
  close(smallestFirst(100, [10, 40, 150]), [10, 40, 50]);
  close(smallestFirst(100, [150, 10, 40]), [50, 10, 40]);
});

test('Given any requests, then two rules give nobody more than asked and hand out all they can', () => {
  const values = [0, 1, 10, 33, 34, 40, 150, 999];
  for (const hours of values) for (const a of values) for (const b of values) for (const c of values) {
    const requests = [a, b, c];
    for (const rule of [proportional, smallestFirst]) {
      const out = rule(hours, requests);
      out.forEach((x, i) => assert.ok(x <= requests[i] + 1e-9));
      assert.ok(Math.abs(sum(out) - Math.min(hours, sum(requests))) <= 1e-9);
    }
    const out = smallestFirst(hours, requests), level = Math.max(...out);
    close(out, requests.map((r) => Math.min(r, level)));
    assert.ok(Math.abs(sum(equalShares(hours, requests)) - hours) <= 1e-9);
    if (requests.every((r) => r >= hours / 3)) close(out, equalShares(hours, requests));
  }
});

test('the lab: it shows each rule and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['33.3, 33.3, 33.3', '5, 20, 75', '10, 40, 50', '23.3', '0']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), c: '20' }).map((r) => r.value), ['33.3, 33.3, 33.3', '10, 40, 20', '10, 40, 20', '36.7', '30']);
  assert.deepEqual(runMathLab(mathLab, { hours: '0', a: '0', b: '0', c: '0' }).map((r) => r.value), ['0, 0, 0', '0, 0, 0', '0, 0, 0', '0', '0']);
  for (const bad of [{ hours: '-1' }, { a: '10001' }, { b: '' }, { c: '1e3' }, { c: 'all' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], '50');
});

test('Given the page, then it keeps the two texts apart and calls neither a law', () => {
  const page = readFileSync(new URL('../../content/stops/responsible-quantum.mdx', import.meta.url), 'utf8');
  for (const text of ['for quantum computing only', 'not legally binding', 'read on 24 December 2026', 'does not merge them', 'did not ask for', 'Rules can also agree']) assert.ok(page.includes(text), text);
  assert.ok(!/\bshould\b/i.test(page.replace(/WEF text says[^.]*should[^.]*\./g, '')), 'no should of our own');
});
