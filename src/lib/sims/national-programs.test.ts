import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FIGURES, figure, blockers, mathLab, guess } from './national-programs.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = () => readFileSync(new URL('../../content/stops/national-programs.mdx', import.meta.url), 'utf8');

test('Given two years of one series, then they add; any other difference stops the sum', () => {
  assert.deepEqual(blockers(figure('us22'), figure('us23')), []);
  assert.equal(runMathLab(mathLab, { a: 'us22', b: 'us23' })[3].value, '2,077 million US dollars');
  assert.deepEqual(blockers(figure('us23'), figure('us24')), ['kind']);
  assert.deepEqual(blockers(figure('us23'), figure('uk')), ['currency', 'kind', 'coverage']);
  assert.deepEqual(blockers(figure('uk'), figure('uk')), ['it is the same figure twice']);
  assert.throws(() => figure('china'), InputError);
});

test('Given every pair, then only the US spent pair gets a sum', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[2].value, 'No');
  const added = new Set<string>();
  for (const a of FIGURES) for (const b of FIGURES) {
    const rows = runMathLab(mathLab, { a: a.id, b: b.id });
    if (rows[2].value === 'Yes') added.add([a.id, b.id].sort().join('+'));
    for (const row of rows) assert.ok(!/NaN|undefined/.test(row.value), row.value);
  }
  assert.deepEqual([...added], ['us22+us23']);
});

test('Given the page, then every figure is on it with its kind, and nothing ranks', () => {
  // Money is written \$, or MDX reads two signs as a formula.
  assert.doesNotMatch(page(), /(?<!\\)\$/);
  const text = page().replaceAll('\\$', '$');
  for (const f of FIGURES) assert.ok(text.includes(f.name.replace(/^[A-Za-z]+, /, '').replace(/ \(FY\d+\)| released/, '').replace('up to ', '')), f.id);
  // The US five-year total, added by hand.
  assert.ok(text.includes('$4,074 million'));
  assert.equal(456 + 690 + 851 + 1041 + 1036, 4074);
  for (const t of ['we found no official total', 'read on 24 December 2026', 'a proposal, not a law', 'not a list of the largest']) assert.ok(text.includes(t), t);
  assert.doesNotMatch(text, /leads the world|biggest spender|ahead of|behind|a year on average/i);
  assert.equal(guess.choices[guess.answer], '$1,036 million, US');
});
