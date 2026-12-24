import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { energyError, mathLab, guess } from './chemistry-materials.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} against ${b}`);

test('Given 1 kcal/mol at 298 K, then 1.6 mHa, a factor 5.4 and 0.043 V', () => {
  const r = energyError(1, 298);
  near(r.millihartree, 1000 / 627.5095, 1e-4);
  near(r.millivolts, 4184 / 96485.33212 * 1000, 1e-6);
  // Built another way, per mole with the gas constant.
  near(r.rateFactor, Math.exp(4184 / (8.314462618 * 298)), 1e-6);
  near(r.rateFactor, 5.4, 0.05);
  assert.equal(guess.choices[guess.answer], '5 times');
});

test('Given no error, then nothing changes; twice the error squares the rate factor', () => {
  assert.deepEqual(energyError(0, 298), { millihartree: 0, rateFactor: 1, millivolts: 0 });
  near(energyError(2, 298).rateFactor, energyError(1, 298).rateFactor ** 2, 1e-9);
  assert.ok(energyError(1, 700).rateFactor < energyError(1, 298).rateFactor);
});

test('the lab: every setting, and bad input', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[1].value, '5.4');
  const [es, ts] = mathLab.controls.map((c) => c.options!.map((o) => o.value));
  for (const e of es) for (const t of ts) for (const row of runMathLab(mathLab, { e, t })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
  assert.throws(() => energyError(-1, 298), InputError);
  assert.throws(() => energyError(1, 0), InputError);
});

test('Given the page, then the estimates carry their conditions', () => {
  const page = readFileSync(new URL('../../content/stops/chemistry-materials.mdx', import.meta.url), 'utf8');
  for (const text of ['nothing else changes', 'no formal theory', 'not the whole protein', 'It was not run', 'physical error rate of 0.1%', 'starting state is always right', 'do not settle', 'yet to be found']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /revolution|leading candidate|optimis(?!t)|favour/i);
});
