import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FACTORED, RUN_BITS, SIZES, formulaQubits, mathLab, guess } from './hype.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given the paper’s sizes, then the formula matches its Table I', () => {
  assert.deepEqual(SIZES.map(formulaQubits), [37, 64, 114, 205, 372]);
  assert.throws(() => formulaQubits(100), InputError);
  assert.throws(() => formulaQubits(0), InputError);
});

test('Given the number that was run, then trial division factors it and it has 48 bits', () => {
  let d = 2n;
  while (FACTORED % d !== 0n) d += 1n;
  assert.equal(d * (FACTORED / d), FACTORED);
  assert.ok(d < 1n << 24n);
  assert.equal(RUN_BITS, 48);
  assert.ok(FACTORED >= 1n << 47n && FACTORED < 1n << 48n);
  assert.equal(guess.choices[guess.answer], '48 bits');
});

test('the lab: every setting', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, '372');
  assert.equal(runMathLab(mathLab, defaults(mathLab))[2].value, '42.7');
  for (const o of mathLab.controls[0].options!) for (const row of runMathLab(mathLab, { n: o.value })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given the page, then it shows both kinds of ending and keeps each scope', () => {
  const page = readFileSync(new URL('../../content/stops/hype.mdx', import.meta.url), 'utf8');
  for (const text of ['held up', 'did not use a quantum chip', 'hybrid', 'one step for one relation', 'also closed', 'is a different method', 'Beyond brute force', 'preprint']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /revolution|debunk|scam|fooled|\bfraud/i);
});
