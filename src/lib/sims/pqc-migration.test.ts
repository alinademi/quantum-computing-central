import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHECKED, ISSUERS, YEARS, lookup, mathLab, guess } from './pqc-migration.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const lesson = () => readFileSync(new URL('../../content/stops/pqc-migration.mdx', import.meta.url), 'utf8');

test('Given each date in the lab, then its year is on the page and in its own text', () => {
  const page = lesson();
  for (const issuer of ISSUERS) for (const [year, text] of issuer.dates) {
    assert.ok(text.includes(String(year)), text);
    assert.ok(page.includes(String(year)), text);
  }
});

test('Given a body and a year, then dates are split at that year', () => {
  assert.match(lookup('nist', 2029).reached, /^none$/);
  assert.match(lookup('nist', 2030).reached, /deprecated/);
  assert.match(lookup('nist', 2030).ahead, /disallowed/);
  assert.match(lookup('order', 2030).ahead, /signatures/);
  assert.equal(lookup('uk', 2035).ahead, 'none');
});

test('the lab: the start, every choice, and bad input', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, 'IR 8547, October 2026');
  for (const { id } of ISSUERS) for (const year of YEARS) {
    const rows = runMathLab(mathLab, { body: id, year: String(year) });
    assert.equal(rows.at(-1)!.value, `${CHECKED}. Not legal advice.`);
    assert.ok(rows.every((r) => r.value && !/NaN|undefined/.test(r.value)), JSON.stringify(rows));
  }
  assert.throws(() => runMathLab(mathLab, { body: 'nsa', year: '2030' }), InputError);
  assert.throws(() => runMathLab(mathLab, { body: 'uk', year: '2025' }), InputError);
});

test('Guess: 2035 does not bind every company', () => {
  assert.equal(guess.choices[guess.answer], 'No');
});

test('Given the page, then it is dated, says what was not read and gives no table', () => {
  const page = lesson();
  for (const text of [`Checked on ${CHECKED}`, 'It is not legal advice', `We could not open the NSA pages on ${CHECKED}, so its dates are not here`,
    'asks for a proposed rule', 'A proposed rule is not a rule', 'A proposal is not a law', '"high value assets" and "high impact systems"']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /^\|/m);
  assert.doesNotMatch(page, /Anthropic|unbreakable|quantum[- ]proof/i);
});
