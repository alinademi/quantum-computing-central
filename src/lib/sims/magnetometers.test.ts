import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PHI0, RB87_HZ_PER_NT, current, quanta, mathLab, guess } from './magnetometers.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given exact SI values, then the flux quantum is 2.067833848e-15 Wb', () => {
  assert.equal(PHI0.toExponential(9), '2.067833848e-15');
});

test('Given the Bohr magneton and g = 1/2, then rubidium-87 precesses at about 7 Hz per nT', () => {
  const hz = (0.5 * 9.2740100657e-24) / 6.62607015e-34 / 1e9;
  assert.equal(hz.toFixed(1), RB87_HZ_PER_NT.toFixed(1));
});

test('Given an ideal SQUID, then the limit repeats every quantum and is zero halfway', () => {
  for (const x of [0, 0.1, 0.25, 0.7]) assert.ok(Math.abs(current(x + 1) - current(x)) < 1e-12);
  assert.equal(current(0), 1);
  assert.ok(current(0.5) < 1e-12);
  assert.equal(guess.choices[guess.answer], 'The same as before');
});

test('the lab: the start, every setting, and bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[0].value, '0.00484 flux quanta');
  assert.notEqual(rows[1].value, rows[2].value);
  assert.equal(quanta(5e-5, 1e-4).toExponential(2), '2.42e+6');
  for (const c of mathLab.controls[0].options!) for (const a of mathLab.controls[1].options!) for (const e of mathLab.controls[2].options!) {
    const out = runMathLab(mathLab, { field: c.value, area: a.value, extra: e.value });
    assert.ok(out.every((r) => r.value && !/NaN|Infinity|undefined/.test(r.value)), JSON.stringify(out));
  }
  assert.throws(() => runMathLab(mathLab, { field: '-1', area: '1e-4', extra: '0' }), InputError);
});

test('Given the page, then the myth names its study and each type has its conditions', () => {
  const page = readFileSync(new URL('../../content/stops/magnetometers.mdx', import.meta.url), 'utf8');
  for (const text of ['Not in a 2018 brain study by Boto and others', 'That is a result about those sensors in that setup', 'liquid helium', 'under 10 nT',
    '0.45 cm³', 'natural bandwidth is about 3 Hz', 'two mu-metal layers', 'room temperature', 'This is not a ranking']) assert.ok(page.includes(text), text);
  assert.equal(page.match(/\*\*Diamond\.\*\*/g)?.length, 1);
  assert.doesNotMatch(page, /Anthropic|unbreakable|\brecord\b/i);
});
