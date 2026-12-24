import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LINES, READ, errorFree, guess, matches, mathLab } from './roadmaps.ts';
import { InputError, defaults, runMathLab } from './math-lab.ts';

const page = () => readFileSync(new URL('../../content/stops/roadmaps.mdx', import.meta.url), 'utf8');

test('Given each quoted line, when listed, then it has a source address and a document date no later than the day read', () => {
  for (const x of LINES) {
    assert.match(x.url, /^https:\/\//, x.what);
    if (x.date !== 'undated') assert.ok(Date.parse(x.date) <= Date.parse(READ), x.what);
  }
});

test('Given the list, when ordered, then makers are alphabetical and nobody is ranked', () => {
  const makers = LINES.map((x) => x.maker);
  assert.deepEqual(makers, [...makers].sort((a, b) => a.localeCompare(b)));
  assert.equal(new Set(makers).size, 7);
});

test('Given the page, when a reader checks a line, then its address and date stand in one list item', () => {
  const items = page().split('\n').filter((l) => l.startsWith('- '));
  for (const x of LINES) {
    assert.ok(items.some((l) => l.startsWith(`- **${x.maker}, ${x.when}.**`) && l.includes(`](${x.url}`) && l.includes(x.date)), `${x.maker} ${x.when}`);
  }
});

test('Given a filter, when a year and both a count and a figure are asked, then only such lines remain', () => {
  assert.deepEqual(matches('2027', 'both').map((x) => `${x.maker} ${x.when}`), ['IonQ 2027', 'Pasqal 2027 (estimate)', 'Quantinuum 2027']);
  assert.equal(matches('any', 'any').length, LINES.length);
  assert.ok(matches('2030', 'any').every((x) => x.year !== null && x.year <= 2030));
  const shown = runMathLab(mathLab, { year: '2027', need: 'both' });
  assert.equal(shown[0].value, '3 of 10, from 3 makers');
  assert.ok(shown.slice(1).every((r) => r.value.includes('per what: not said') && r.value.includes(`read ${READ}`)));
  for (const bad of [{ year: '2026' }, { need: 'best' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
  }
});

test('Given the guess, when marked, then the answer is the number of makers with all three in one line', () => {
  const makers = [...new Set(matches('2030', 'both').map((x) => x.maker))];
  assert.deepEqual(makers, ['IonQ', 'Pasqal', 'Quantinuum', 'QuEra']);
  assert.equal(guess.choices[guess.answer], '4');
});

test('Given one chance in a million per operation, when a million independent operations run, then about 37% of runs have no error', () => {
  assert.ok(Math.abs(errorFree(1e-6, 1e6) - 0.3679) < 1e-4);
});
